// みんなで 協力バトル（オンライン）
// サーバーいらずの P2P（PeerJS）。へやを 作った人（ホスト）が ボスの HP を 管理して、みんなに 知らせる。
// 4けたの へや番号で 2〜4人。3分以内に 巨大ボスを たおせば みんなに ごほうび。
(() => {
  const $ = id => document.getElementById(id);
  const S = () => Game.S;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PREFIX = 'kaseki-hakkutai-raid-';
  const MAX = 4, TIME = 180; // 人数・時間（秒）
  // 勝ったときの ごほうび（ユーザーと 決めた 表。回数の 制限は なし）。たたかった 人数が 多いほど 豪華。古代の石（進化用）は 2人いじょうで。
  // その日の 1回目は 化石の石が ★4いじょう
  const RW = { exp: 1000, mvp: 50, n: [null, { gems: 100, gold: 3000, ufrag: 1, stone: 0 }, { gems: 150, gold: 5000, ufrag: 3, stone: 1 }, { gems: 200, gold: 7000, ufrag: 4, stone: 1 }, { gems: 300, gold: 10000, ufrag: 5, stone: 2 }] };
  const rwOf = n => RW.n[Math.max(1, Math.min(MAX, n || 1))];
  // ボスに ダメージを あたえた 人数（入っただけの 人は 数えない。とちゅうで ぬけた 人が いても へらさない）
  const fought = ms => (ms || []).filter(x => x.dmg > 0).length;
  const seeN = (ms, n) => { if (R) R.n = Math.max(R.n || 0, fought(ms), Math.min(MAX, Number(n) || 0)); };
  // 巨大ボス（★5 の 強い 恐竜）
  const BOSSES = [
    { id: 'terratitan', area: 'cave' }, { id: 'leviathan', area: 'coast' }, { id: 'sandstormdelta', area: 'desert' },
    { id: 'skyargent', area: 'sky' }, { id: 'pharaotitan', area: 'desert' }, { id: 'utahraptor', area: 'forest' },
  ].filter(b => DATA.species(b.id));
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

  let R = null; // いまの へや

  // PeerJS は 使うときに 読む
  function lib() {
    if (window.Peer) return Promise.resolve();
    return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'lib/peerjs.min.js'; sc.onload = res; sc.onerror = () => rej(new Error('lib')); document.head.append(sc); });
  }
  const peerOpts = () => Object.assign({ debug: 0 }, (window.CONFIG && CONFIG.PEER) || {});

  function myInfo() {
    const team = S().team.slice(0, 3).map(id => { const d = S().dex[id]; return [id, d.lv, d.star || 0, d.shiny && d.useShiny !== false ? 1 : 0]; });
    return { name: (Meta.ensure().name || 'たいいん').slice(0, 8), team, pid: Meta.ensure().id, v: 2 };
  }
  // ---------- とぎれにくい 通信（対戦・交換でも つかう）----------
  // LINE に きりかえたり 画面を けすと、番号を 知らせる サーバーとの つながりが きれる。へやは こわさず、もどってきたら つなぎなおす
  // mine()：まだ この へやを つかっているか。fatal(e)：ほんとうに つづけられない とき
  function keep(peer, mine, fatal) {
    let opened = false, t = null;
    const re = () => {
      clearTimeout(t); if (!mine() || peer.destroyed) { document.removeEventListener('visibilitychange', re); return; }
      if (!peer.disconnected || document.hidden) return;
      try { peer.reconnect(); } catch (e) {} t = setTimeout(re, 3000);
    };
    peer.on('open', () => { opened = true; });
    peer.on('disconnected', () => { clearTimeout(t); t = setTimeout(re, 800); });
    document.addEventListener('visibilitychange', re);
    peer.on('error', e => {
      if (!mine()) return;
      if (opened && /^(network|disconnected|socket-error|socket-closed|server-error|unavailable-id)$/.test(e.type)) return; // つなぎなおす
      fatal(e);
    });
  }
  const avgLv = team => team.length ? team.reduce((a, t) => a + (Number(t[1]) || 1), 0) / team.length : 1;

  // ---------- 画面（extBox を つかう）----------
  function panel() { const box = $('extBox'); box.innerHTML = ''; box.classList.add('on', 'onlinePanel'); box.scrollTop = 0; box.style.backgroundImage = ''; Art.when('bg/online', bg => { if (box.classList.contains('onlinePanel')) box.style.backgroundImage = `linear-gradient(#0008, #000a), url(${bg.src})`; }); return box; }
  function close() { const box = $('extBox'); box.classList.remove('on', 'onlinePanel'); box.style.backgroundImage = ''; }
  function open() {
    Sfx.play('tap');
    if (!S().team.length) { Game.toast('なかまが いないよ'); return; }
    const box = panel();
    const back = Game.el('button', 'small topClose', '← もどる'); back.onclick = () => { Sfx.play('tap'); leave(); if (window.Online) Online.hub(); else close(); }; box.append(back);
    box.append(Game.el('h3', '', '🤝 みんなで 協力バトル'));
    box.append(Game.el('p', 'raidNote', `友だちと 同じ <b>4けたの 番号</b>で 集まって、<b>巨大な 恐竜</b>に みんなで いどもう！（${MAX}人まで）<br>${TIME / 60}分 以内に たおせば みんなに ごほうび。<br><small>1人が「へやを つくる」→ 出てきた 番号を 友だちに 教えてね</small>`));
    const mk = Game.el('button', 'big', '🏠 へやを つくる'); mk.onclick = () => host();
    box.append(mk);
    const row = Game.el('div', 'raidJoin');
    const inp = Object.assign(Game.el('input'), { type: 'tel', inputMode: 'numeric', maxLength: 4, placeholder: '0000', id: 'raidCode' });
    const jb = Game.el('button', '', '🚪 へやに はいる'); jb.onclick = () => { const c = inp.value.replace(/\D/g, ''); if (c.length !== 4) { Game.toast('4けたの 番号を 入れてね'); return; } join(c); };
    row.append(inp, jb); box.append(row);
    const x = rewardState();
    box.append(Game.el('div', 'raidNote', `<b>🎁 勝った ときの ごほうび</b>（何回でも もらえる！）${rwTable()}<b>★3いじょうの 化石の石</b>も かならず 1こ！<br>${x.n ? '<small>1日1回目の 特別ごほうびは もらったよ</small>' : '<b>きょうの 1回目は 特別！</b> 化石の石が ★4いじょう！'}<br><small>MVPは 💎+${RW.mvp}（2人いじょうの とき）</small>`));
  }
  // ごほうびの 表。now：いまの 人数を 光らせる
  function rwTable(now) {
    return `<table class="raidRw"><tr><th>人数</th><th>${Power.stoneIcon()}<br>古代の石</th><th>💎</th><th>G</th><th>🧩<br>かけら</th></tr>${RW.n.slice(1).map((w, i) => `<tr${now === i + 1 ? ' class="now"' : ''}><td>${i + 1}人</td><td>${w.stone ? `<b>${w.stone}こ</b>` : 'なし'}</td><td>${w.gems}</td><td>${w.gold.toLocaleString()}</td><td>${w.ufrag}</td></tr>`).join('')}</table>`;
  }
  function status(t) { const e = $('raidStatus'); if (e) e.innerHTML = t; }

  // ---------- へやを つくる（ホスト）----------
  async function host() {
    Sfx.play('tap');
    try { await lib(); } catch (e) { Game.toast('通信の じゅんびが できなかった'); return; }
    leave();
    const code = String(Math.floor(1000 + Math.random() * 9000));
    R = { host: true, code, conns: [], queue: [], members: [Object.assign({ me: true }, myInfo())], boss: BOSSES[Math.floor(Math.random() * BOSSES.length)], started: false };
    R.peer = new Peer(PREFIX + code, peerOpts());
    const r0 = R; R.peer.on('open', () => { if (R === r0 && !r0.shown) { r0.shown = true; lobby(); } });
    keep(R.peer, () => R === r0, e => { if (e.type === 'unavailable-id') { leave(); host(); } else netErr(e); });
    R.peer.on('connection', conn => {
      conn.on('data', m => onHostData(conn, m));
      conn.on('close', () => { if (!R) return; R.queue = R.queue.filter(q => q.conn !== conn); const n = R.members.length; R.conns = R.conns.filter(c => c !== conn); R.members = R.members.filter(x => x.conn !== conn); if (!R.started && R.members.length !== n) lobby(); });
    });
    const box = panel(); box.append(Game.el('p', 'raidNote', 'へやを つくっています…'));
  }
  const cleanTeam = t => (Array.isArray(t) ? t : []).filter(x => Array.isArray(x) && DATA.species(x[0])).slice(0, 3).map(([id, lv, st, sh]) => [id, Math.max(1, Math.min(99, Number(lv) || 1)), Math.max(0, Math.min(6, Number(st) || 0)), sh ? 1 : 0]);
  function onHostData(conn, m) {
    if (!R || !m || typeof m !== 'object') return;
    conn.seen = Date.now();
    if (m.t === 'ping') return;
    if (m.t === 'hello') {
      const drop = x => { R.conns = R.conns.filter(c => c !== x.conn); R.members = R.members.filter(y => y !== x); try { x.conn.close(); } catch (e) {} };
      // 入りなおした 人の 古い 席は かたづける（のこっていると「いっぱい」に なる）
      for (const x of R.members.filter(x => x.conn && x.conn !== conn && m.pid && x.pid === m.pid)) drop(x);
      if (!R.started && R.members.length >= MAX) for (const x of R.members.filter(x => x.pid && x.conn && Date.now() - (x.conn.seen || 0) > 20000)) drop(x); // へんじの ない 席
      if (R.started && m.v) { R.queue = R.queue.filter(q => q.conn !== conn && q.m.pid !== m.pid).concat({ conn, m }); conn.send({ t: 'busy' }); return; } // バトル中：おわったら 入れる
      if (R.started || R.members.length >= MAX) { conn.send({ t: 'full', started: R.started }); setTimeout(() => conn.close(), 500); return; }
      const team = cleanTeam(m.team);
      R.conns.push(conn); R.members.push({ name: String(m.name || 'ともだち').slice(0, 8), team, conn, dmg: 0, pid: String(m.pid || '').slice(0, 20) });
      lobby();
    } else if (m.t === 'team' && !R.started) { // 待ち合わせ中に チームを かえた
      const mem = R.members.find(x => x.conn === conn), team = cleanTeam(m.team); if (mem && team.length) { mem.team = team; lobby(); }
    } else if (m.t === 'ready') { // 結果を 見おわって 待ち合わせに もどってきた
      const mem = R.members.find(x => x.conn === conn), team = cleanTeam(m.team); if (mem) { mem.wait = false; if (team.length) mem.team = team; lobby(); }
    } else if (m.t === 'dmg' && R.started) {
      const mem = R.members.find(x => x.conn === conn); if (!mem) return;
      hit(mem, Math.max(0, Math.min(99999, Number(m.d) || 0)), String(m.mv || '').slice(0, 16));
    }
  }
  const send = m => { if (R && R.host) for (const c of R.conns) { try { c.send(m); } catch (e) {} } };
  const pub = () => R.members.map(x => ({ name: x.name, team: x.team, dmg: x.dmg || 0, me: false, wait: !!x.wait }));

  // ---------- へやに はいる ----------
  // again：とぎれた あとの 入りなおし。n：見つからなかった 回数
  async function join(code, again) {
    if (!again) Sfx.play('tap');
    try { await lib(); } catch (e) { Game.toast('通信の じゅんびが できなかった'); return; }
    leave();
    const r0 = R = { host: false, code, members: [], started: false, miss: 0 };
    R.peer = new Peer(peerOpts());
    R.ping = setInterval(() => { if (R === r0 && r0.conn && r0.conn.open) try { r0.conn.send({ t: 'ping' }); } catch (e) {} }, 5000);
    const box = panel(); { const bk = Game.el('button', 'small topClose', '← やめる'); bk.onclick = () => { Sfx.play('tap'); leave(); open(); }; box.append(bk); }
    box.append(Game.el('p', 'raidNote', again ? `へや ${code} に つなぎなおしています…` : `へや ${code} を さがしています…`));
    // ホストが LINE などを 見ていると 少しの あいだ 見つからない ことが ある。何回か さがす
    const miss = () => { if (R !== r0 || r0.inn) return; if (++r0.miss < 6) { r0.re = setTimeout(go, 2000); return; } leave(); Game.toast('へやが 見つからない。番号と、ホストが ゲームを 開いているか たしかめてね', 3200); open(); };
    keep(R.peer, () => R === r0, e => { if (e.type === 'peer-unavailable') miss(); else netErr(e); });
    R.peer.on('open', () => go());
    const go = () => {
      if (R !== r0 || r0.inn || r0.peer.disconnected) return;
      clearTimeout(r0.re); r0.re = setTimeout(() => { if (R === r0 && !r0.inn) { try { conn.close(); } catch (e) {} miss(); } }, 9000); // つながらない まま
      const conn = R.peer.connect(PREFIX + code, { reliable: true });
      R.conn = conn;
      conn.on('open', () => { if (R !== r0 || r0.conn !== conn) return; r0.inn = true; clearTimeout(r0.re); conn.send(Object.assign({ t: 'hello' }, myInfo())); });
      conn.on('data', m => { if (R === r0 && r0.conn === conn) onClientData(m); });
      conn.on('close', () => {
        if (R !== r0 || r0.conn !== conn || !r0.inn) return;
        if (r0.ended) { r0.gone = true; return; }
        if (r0.started) { leave(); Game.toast('へやが なくなった（ホストが ぬけた）'); Battle.raidEnd(); goMuseum(); return; }
        if (r0.bye) { leave(); Game.toast('へやが なくなった（ホストが ぬけた）'); open(); return; }
        join(code, true); // 電波や きりかえで とぎれた だけ：入りなおす
      });
    };
  }
  function onClientData(m) {
    if (!R || !m || typeof m !== 'object') return;
    if (m.t === 'bye') R.bye = true;
    else if (m.t === 'busy') { const box = panel(), bk = Game.el('button', 'small topClose', '← やめる'); bk.onclick = () => { Sfx.play('tap'); leave(); open(); }; box.append(bk, Game.el('h3', '', `🤝 へや <b class="raidCode">${R.code}</b>`), Game.el('p', 'raidNote', 'いま バトル中。おわったら 自動で 入れるよ！ このまま まってね')); }
    else if (m.t === 'full') { leave(); Game.toast(m.started ? 'もう バトルが 始まっている' : 'へやが いっぱい（4人まで）'); open(); }
    else if (m.t === 'lobby') { R.members = m.members; R.boss = m.boss; lobby(); }
    else if (m.t === 'start') { R.members = m.members; begin(m); }
    else if (m.t === 'hp') { R.hp = m.hp; R.members = m.members || R.members; seeN(R.members, m.n); Battle.raidHp(m.hp, m.text); hud(); }
    else if (m.t === 'end') finish(m);
  }
  function netErr(e) { if (R && R.ended) { R.gone = true; return; } const st = R && R.started; leave(); Game.toast('通信が うまく いかなかった。電波の よい ところで もう一度'); if (st) { Battle.raidEnd(); goMuseum(); } else open(); }

  // ---------- まちあわせ ----------
  // ボスの 強さ。いちばん 強い 人の 分＋ほかの 人は 40% ずつ（人が ふえるほど 1人あたりは 楽に なる）
  function bossPower(ms) {
    const need = L => HPC(L), hp = ms.map(x => need(avgLv(x.team))).sort((a, b) => b - a);
    return { max: Math.round(hp.reduce((a, h, i) => a + h * (i ? 0.4 : 1), 0) / 100) * 100, lv: Math.min(99, Math.round(Math.max(...ms.map(x => avgLv(x.team)))) + 6) };
  }
  // 1人の チームが 3分で あたえられる ダメージの めやす（Lv99・凸MAX・★5の 3体で ひとりでも ギリギリ 勝てる くらい）
  const HPC = L => 2500 + 47500 * Math.pow(L / 99, 2.2);
  const elTag = e => `${Art.icon('el_' + e, '')}${DATA.ELEMENTS[e].name}`;
  const weakOf = e => Object.keys(DATA.ELEMENTS).find(k => DATA.ELEMENTS[k].beats === e);
  // おすすめ：ボスの 弱点を つける 子を 優先
  function bestFor(e) {
    const E = DATA.ELEMENTS, pw = id => { const st = Game.stats(id, S().dex[id].lv), el = DATA.species(id).el; return (st.hp * 0.5 + st.atk * 3 + st.def * 2) * (E[el].beats === e ? 1.5 : E[e].beats === el ? 0.7 : 1); };
    return DATA.SPECIES.map(s => s.id).filter(Game.isRevived).sort((a, b) => pw(b) - pw(a)).slice(0, 3);
  }
  async function editTeam() {
    if (!R || R.started) return; Sfx.play('tap');
    const r = R, bs = DATA.species(R.boss.id), w = weakOf(bs.el);
    await Col.prep({ name: `巨大 ${bs.name}`, team: [[bs.id, bossPower(R.members).lv, 0]] }, { must: 1, okText: '✅ この チームに する', best: () => bestFor(bs.el), note: `弱点は ${elTag(w)}タイプ！（ダメージ 1.5ばい）` });
    if (R !== r || R.started) return;
    if (R.host) Object.assign(R.members[0], myInfo()); else { try { R.conn.send({ t: 'team', team: myInfo().team }); } catch (e) {} }
    lobby();
  }
  function lobby() {
    if (!R || R.started) return;
    if (R.host) send({ t: 'lobby', members: pub(), boss: R.boss });
    const box = panel();
    const back = Game.el('button', 'small topClose', '← ぬける'); back.onclick = () => { Sfx.play('tap'); leave(); open(); }; box.append(back);
    box.append(Game.el('h3', '', `🤝 へや <b class="raidCode">${R.code}</b>`));
    box.append(Game.el('p', 'raidNote', R.host ? '番号を 友だちに 教えて、そろったら スタート！' : 'ホストが スタートするのを まってね'));
    const bs = DATA.species(R.boss.id);
    box.append(Game.el('div', 'raidBoss', `<img data-dino="${bossPower(R.members).lv},0,0,巨大ボス（HPは 人数で ふえる）" src="${Art.creatureURL(bs.id)}" alt=""><div><small>あいて</small><b>巨大 ${esc(bs.name)}</b>${Game.stars(bs.grade || bs.rare)}<div class="raidEl"><span>${elTag(bs.el)}タイプ</span><span class="wk">弱点 ${elTag(weakOf(bs.el))}</span></div>${R.members.length ? `<small>Lv${bossPower(R.members).lv}　HP ${bossPower(R.members).max.toLocaleString()}</small>` : ''}</div>`));
    const rb = Game.el('div', 'raidBtns');
    if (R.host) { const ch = Game.el('button', 'small', '🔄 ボスを かえる'); ch.onclick = () => { Sfx.play('tap'); const i = BOSSES.indexOf(R.boss); R.boss = BOSSES[(i + 1) % BOSSES.length]; lobby(); }; rb.append(ch); }
    const mt = Game.el('div', 'raidTeam', `<small>きみの チーム</small><div>${[1, 0, 2].map(i => S().team[i]).filter(Boolean).map(id => `<span><img src="${Art.thumb(Art.myURL(id))}" alt=""><b>Lv${S().dex[id].lv} ${Art.icon('el_' + DATA.species(id).el, '')}</b></span>`).join('')}</div>`);
    const te = Game.el('button', 'small', '🛡 チームを かえる'); te.onclick = editTeam; rb.append(te); box.append(mt, rb);
    const list = Game.el('div', 'raidMembers');
    for (const x of R.members) {
      const lead = x.team[0];
      list.append(Game.el('div', 'raidMem', `${lead ? `<img data-dino="${lead[1]},${lead[2] || 0},${lead[3] ? 1 : 0},${esc(x.name)} の なかま" src="${Art.creatureURL(lead[0])}" alt="">` : ''}<b>${esc(x.name)}</b><small>${x.wait ? '結果を 見ている' : 'Lv' + Math.round(avgLv(x.team))}</small>`));
    }
    for (let i = R.members.length; i < MAX; i++) list.append(Game.el('div', 'raidMem empty', '<b>…</b><small>まち</small>'));
    box.append(list);
    if (R.host) {
      const go = Game.el('button', 'big', R.members.length > 1 ? '⚔ スタート！' : '⚔ ひとりで スタート');
      go.onclick = () => startRaid(); box.append(go);
    }
    box.append(Game.el('div', 'raidNote', `<b>🎁 いまは ${R.members.length}人の ごほうび</b>${rwTable(R.members.length)}<small>ボスに ダメージを あたえた 人数で きまるよ</small>`), Game.el('p', 'raidNote', '<small id="raidStatus"></small>'));
  }

  // ---------- バトル ----------
  function startRaid() {
    if (!R || !R.host || R.started) return;
    Sfx.play('tap');
    const late = R.members.filter(x => x.wait); // まえの バトルの 結果を まだ 見ている 人
    if (late.length) {
      if (!confirm(`${late.map(x => x.name).join('・')} は まだ 結果を 見ているよ。\nまたずに 始める？（その人は へやから ぬける）`)) return;
      for (const x of late) { try { x.conn.close(); } catch (e) {} }
      R.conns = R.conns.filter(c => !late.some(x => x.conn === c)); R.members = R.members.filter(x => !late.includes(x));
    }
    // ボスの 強さ：人数と みんなの レベルで きまる
    const { max, lv } = bossPower(R.members);
    R.max = max; R.hp = R.max; R.lv = lv; R.endsAt = Date.now() + TIME * 1000; R.who = null;
    for (const x of R.members) x.dmg = 0;
    const m = { t: 'start', boss: R.boss, max: R.max, lv, left: TIME, members: pub() };
    send(m); begin(m);
    R.timer = setTimeout(() => endRaid(false), TIME * 1000);
  }
  function begin(m) {
    Col.prepClose(); // チームを えらんでいる とちゅうでも 始まる
    R.started = true; R.n = 0; R.boss = m.boss; R.max = m.max; R.hp = m.max; R.endsAt = Date.now() + m.left * 1000;
    close();
    const bs = DATA.species(m.boss.id);
    Battle.start({ enemy: { name: `巨大 ${bs.name}`, team: [[bs.id, m.lv, 0, 0]] }, area: m.boss.area, raid: { max: m.max, hp: m.max, hit: (d, mv) => myHit(d, mv), leave: () => { leave(); goMuseum(); } } }, () => {});
    hud(); R.tick = setInterval(hud, 500);
  }
  function myHit(d, mv) {
    if (!R || !R.started) return;
    if (R.host) hit(R.members[0], d, mv);
    else try { R.conn.send({ t: 'dmg', d, mv }); } catch (e) {}
  }
  // ホスト：ダメージを うけとって みんなに 知らせる
  function hit(mem, d, mv) {
    if (!R || !R.host || !R.started || R.ended || !mem) return;
    R.hp = Math.max(0, R.hp - d); mem.dmg = (mem.dmg || 0) + d; if (d > 0) (R.who = R.who || new Set()).add(mem); seeN(R.members, R.who && R.who.size);
    const text = mem.me ? null : `${mem.name} の ${mv || 'こうげき'}！ ${d} ダメージ`;
    send({ t: 'hp', hp: R.hp, text, members: pub(), n: R.n });
    Battle.raidHp(R.hp, text); hud();
    if (R.hp <= 0) endRaid(true);
  }
  function endRaid(win) {
    if (!R || !R.host || R.ended) return;
    const m = { t: 'end', win, members: pub(), n: R.n };
    for (const x of R.members) x.wait = !x.me;
    send(m); finish(m);
  }
  // 上の ボスの 名前の ところに のこり時間、ログの 上に みんなの ダメージ
  function hud() {
    if (!R || !R.started || R.ended) return;
    const left = Math.max(0, Math.ceil((R.endsAt - Date.now()) / 1000));
    const bs = DATA.species(R.boss.id);
    $('foeName').innerHTML = `巨大 ${esc(bs.name)} <small class="raidTime${left <= 30 ? ' hurry' : ''}">⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</small>`;
    let h = $('raidHud'); if (!h) { h = Game.el('div'); h.id = 'raidHud'; $('battle').insertBefore(h, $('battleLog')); }
    const ms = R.members.map((x, i) => ({ name: x.name, dmg: x.dmg || 0, me: R.host ? i === 0 : false }));
    h.innerHTML = ms.map(x => `<span>${esc(x.name)} <b>${x.dmg}</b></span>`).join('');
  }

  // ---------- おわり ----------
  function rewardState() { const x = S().raid || (S().raid = { day: '', n: 0, wins: 0 }); if (x.day !== dayKey()) { x.day = dayKey(); x.n = 0; } return x; }
  async function finish(m) {
    if (!R || R.ended) return;
    seeN(m.members, m.n); const num = Math.max(1, R.n || 1), rw = rwOf(num);
    R.ended = true; clearInterval(R.tick); clearTimeout(R.timer);
    const h = $('raidHud'); if (h) h.remove();
    const ms = (m.members || []).slice().sort((a, b) => b.dmg - a.dmg);
    await Game.sleep(600);
    Battle.raidEnd();
    const x = rewardState(), lines = [];
    const myName = myInfo().name, mvp = ms[0] && ms[0].dmg > 0 && ms[0].name === myName && ms.length > 1;
    if (m.win) {
      Sfx.play('win'); x.wins = (x.wins || 0) + 1;
      {
        const first = x.n++ === 0, st = Gacha.roll(first ? 4 : 3, 'all', true); S().items = S().items || []; S().items.push(st);
        const got = Ext.give(Object.assign({ gold: rw.gold, gems: rw.gems, ufrag: rw.ufrag }, rw.stone ? { stone: rw.stone } : {}));
        lines.push(num > 1 ? `巨大ボスを ${num}人で たおした！` : '巨大ボスを ひとりで たおした！', `ごほうび（${num}人）：${got}`, `★${st.grade}の 化石の石も 手に入れた！（もちものに 入れた）`);
        if (num < MAX) lines.push(num === 1 ? '2人いじょうで 勝つと、進化に つかう「古代の石」も もらえるよ！' : `もっと 人数が 多いと ごほうびも 豪華に なるよ！（${MAX}人で 古代の石 ${RW.n[MAX].stone}こ）`);
        if (mvp) { S().gems += RW.mvp; lines.push(`いちばん ダメージを あたえた！ MVP ボーナス 💎+${RW.mvp}`); }
      }
      for (const id of S().team.slice(0, 3)) { const nl = Game.giveExp(id, RW.exp); if (nl) lines.push(`${DATA.species(id).name} は Lv${nl} に 上がった！`); }
    } else { Sfx.play('bad'); S().gold += 500; lines.push('時間ぎれ… ボスに にげられた。', 'さんかしょう 500G'); }
    lines.push('みんなの ダメージ：' + ms.map((y, i) => `${i === 0 && y.dmg > 0 ? '👑' : ''}${y.name} ${y.dmg}`).join('・'));
    Game.save(); if (window.Gacha) Gacha.updateHead();
    const r = R;
    await Game.talk(lines);
    if (window.Meta) Meta.check();
    goMuseum();
    if (R !== r) return;
    again();
  }
  // おわったら 博物館では なく、同じ へやの 待ち合わせに もどる（つづけて 何回でも できる）
  function again() {
    if (R.gone && !R.host && !R.bye) { join(R.code, true); return; } // とぎれた だけかも しれないので 入りなおす
    if (R.gone || !R.peer) { const gone = R.gone; leave(); if (gone) Game.toast('へやが なくなった（ホストが ぬけた）'); open(); return; }
    R.started = R.ended = false;
    if (R.host) { Object.assign(R.members[0], myInfo()); const q = R.queue; R.queue = []; for (const x of q) onHostData(x.conn, x.m); } else { try { R.conn.send({ t: 'ready', team: myInfo().team }); } catch (e) {} }
    lobby();
  }
  function goMuseum() { if (window.Main) Main.museum(); }

  function leave() {
    if (!R) return;
    const r = R; R = null; Col.prepClose();
    clearInterval(r.tick); clearTimeout(r.timer); clearInterval(r.ping); clearTimeout(r.re);
    const h = $('raidHud'); if (h) h.remove();
    if (r.host && r.conns && r.conns.length) { // おわかれを 知らせてから きる
      for (const c of r.conns) { try { c.send({ t: 'bye' }); } catch (e) {} }
      setTimeout(() => { for (const c of r.conns) { try { c.close(); } catch (e) {} } try { r.peer.destroy(); } catch (e) {} }, 400); return;
    }
    try { if (r.conn) r.conn.close(); } catch (e) {}
    try { for (const c of r.conns || []) c.close(); } catch (e) {}
    try { r.peer && r.peer.destroy(); } catch (e) {}
  }

  window.Raid = { keep, open, leave, BOSSES, _finish: m => { R = R || { conns: [], members: [] }; return finish(m); }, _state: () => R, bossPower };
})();
