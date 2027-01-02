// オンライン：入口（協力・対戦・交換）と、2人で あそぶ 対戦・交換
// サーバーいらずの P2P（PeerJS）。へやを つくった人（ホスト）が すすめ役。
(() => {
  const $ = id => document.getElementById(id);
  const S = () => Game.S;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PREFIX = 'kaseki-hakkutai-';
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  window.ONLINE_ART = ['icon/menu_online', 'icon/online_raid', 'icon/online_vs', 'icon/online_trade', 'bg/online', 'ui/vs', 'fx/raid_aura'];
  let C = null; // いまの へや { kind, host, code, peer, conn, other, ... }

  function lib() {
    if (window.Peer) return Promise.resolve();
    return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'lib/peerjs.min.js'; sc.onload = res; sc.onerror = () => rej(new Error('lib')); document.head.append(sc); });
  }
  const peerOpts = () => Object.assign({ debug: 0 }, (window.CONFIG && CONFIG.PEER) || {});
  // オンラインの 画面は 背景の 絵（bg/online）を しく
  function panel() { const box = $('extBox'); box.innerHTML = ''; box.classList.add('on', 'onlinePanel'); box.scrollTop = 0; box.style.backgroundImage = ''; Art.when('bg/online', bg => { if (box.classList.contains('onlinePanel')) box.style.backgroundImage = `linear-gradient(#0008, #000a), url(${bg.src})`; }); return box; }
  const close = () => { const box = $('extBox'); box.classList.remove('on', 'onlinePanel'); box.style.backgroundImage = ''; };
  const back = (box, label, fn) => { const b = Game.el('button', 'small topClose', label); b.onclick = () => { Sfx.play('tap'); fn(); }; box.append(b); };
  const myName = () => (Meta.ensure().name || 'たいいん').slice(0, 8);
  const send = m => { try { C && C.conn && C.conn.open && C.conn.send(m); } catch (e) {} };

  // ---------- 入口 ----------
  function hub() {
    Sfx.play('tap');
    leave();
    const box = panel(); back(box, '← もどる', close);
    box.append(Game.el('h3', '', '🌐 オンライン'));
    box.append(Game.el('p', 'raidNote', '友だちと 同じ <b>4けたの 番号</b>で つながって あそぼう！<br><small>1人が「へやを つくる」→ 出てきた 番号を 友だちに 教えてね</small>'));
    const items = [
      ['🤝', 'みんなで 協力バトル', '巨大な 恐竜に 4人まで みんなで いどむ', 'online_raid', () => window.Raid && Raid.open()],
      ['⚔', '対戦', '友だちの チームと 1対1で しょうぶ', 'online_vs', () => room('vs')],
      ['🔁', '交換', 'なかまの 恐竜を 友だちと こうかん', 'online_trade', () => room('trade')],
    ];
    for (const [e, t, d, ic, fn] of items) { const im = Art.img('icon/' + ic); const b = Game.el('button', 'shopItem onlineItem' + (im ? ' hasIc' : ''), `${im ? `<img class="shopIc" src="${im.src}" alt="">` : ''}<b>${im ? '' : e + ' '}${t}</b><small>${d}</small><span>▶</span>`); b.onclick = fn; box.append(b); }
  }

  // ---------- 2人の へや（対戦・交換）----------
  const KIND = { vs: '⚔ 対戦', trade: '🔁 交換' };
  function room(kind) {
    Sfx.play('tap');
    if (kind === 'vs' && !S().team.length) { Game.toast('なかまが いないよ'); return; }
    const box = panel(); back(box, '← もどる', hub);
    box.append(Game.el('h3', '', KIND[kind]));
    box.append(Game.el('p', 'raidNote', kind === 'vs' ? '友だちと 1対1の バトル！ おたがい 3体の チームで たたかう。<br><small>勝つと 300G＋💎20（1日 5回まで）</small>' : 'なかまの 恐竜を 1体ずつ 出しあって こうかんする。<br><small>2人とも「OK」を おすと こうかん。わたした恐竜は いなくなる（頭いがいの 骨は のこる）。もう いる恐竜を もらうと 凸+1</small>'));
    const mk = Game.el('button', 'big', '🏠 へやを つくる'); mk.onclick = () => create(kind); box.append(mk);
    const row = Game.el('div', 'raidJoin');
    const inp = Object.assign(Game.el('input'), { type: 'tel', inputMode: 'numeric', maxLength: 4, placeholder: '0000', id: 'onCode' });
    const jb = Game.el('button', '', '🚪 へやに はいる'); jb.onclick = () => { const c = inp.value.replace(/\D/g, ''); if (c.length !== 4) { Game.toast('4けたの 番号を 入れてね'); return; } enter(kind, c); };
    row.append(inp, jb); box.append(row);
  }
  async function create(kind) {
    Sfx.play('tap');
    try { await lib(); } catch (e) { Game.toast('通信の じゅんびが できなかった'); return; }
    leave();
    const code = String(Math.floor(1000 + Math.random() * 9000));
    C = { kind, host: true, code };
    C.peer = new Peer(PREFIX + kind + '-' + code, peerOpts());
    const c0 = C; C.peer.on('open', () => { if (C === c0 && !c0.shown) { c0.shown = true; wait(); } });
    Raid.keep(C.peer, () => C === c0, e => { if (e.type === 'unavailable-id') { leave(); create(kind); } else netErr(); });
    C.peer.on('connection', conn => {
      const pid = conn.metadata && conn.metadata.pid;
      if (C.conn && !C.battle && (!C.conn.open || (pid && pid === C.pid))) { const old = C.conn; C.conn = null; try { old.close(); } catch (e) {} } // 入りなおした 人の 古い つながり
      if (C.conn) { conn.on('open', () => { conn.send({ t: 'full' }); setTimeout(() => conn.close(), 500); }); return; }
      C.conn = conn; C.pid = pid; wire(conn);
    });
    const box = panel(); box.append(Game.el('p', 'raidNote', 'へやを つくっています…'));
  }
  async function enter(kind, code) {
    Sfx.play('tap');
    try { await lib(); } catch (e) { Game.toast('通信の じゅんびが できなかった'); return; }
    leave();
    C = { kind, host: false, code };
    C.peer = new Peer(peerOpts());
    const box = panel(); box.append(Game.el('p', 'raidNote', `へや ${code} を さがしています…`));
    const c0 = C; let miss = 0;
    const go = () => { if (C !== c0 || (c0.conn && c0.conn.open) || c0.inn) return; c0.conn = c0.peer.connect(PREFIX + kind + '-' + code, { reliable: true, metadata: { pid: Meta.ensure().id } }); c0.conn.on('open', () => { c0.inn = true; }); wire(c0.conn); };
    // ホストが LINE などを 見ていると 少しの あいだ 見つからない ことが ある。何回か さがす
    Raid.keep(C.peer, () => C === c0, e => { if (e.type !== 'peer-unavailable') { netErr(); return; } if (c0.inn) return; if (++miss < 6) { setTimeout(go, 2000); return; } leave(); Game.toast('へやが 見つからない。番号と、ホストが ゲームを 開いているか たしかめてね', 3200); room(kind); });
    C.peer.on('open', go);
  }
  function wire(conn) {
    conn.on('open', () => send({ t: 'hi', name: myName(), team: myTeam() }));
    conn.on('data', m => { if (C && C.conn === conn) onData(m); });
    conn.on('close', () => { if (!C || C.conn !== conn) return; const k = C.kind, inBattle = C.battle && !C.done; leave(); if (inBattle) { Battle.pvpEnd(); result(true, 'あいてが いなくなった'); } else { Game.toast('あいてが ぬけた'); room(k); } });
  }
  function netErr() { const k = C && C.kind, inBattle = C && C.battle && !C.done; leave(); Game.toast('通信が うまく いかなかった。電波の よい ところで もう一度'); if (inBattle) { Battle.pvpEnd(); Main.museum(); } else if (k) room(k); }
  function leave() {
    if (!C) return;
    const c = C; C = null; Col.prepClose();
    clearTimeout(c.turnTimer);
    try { c.conn && c.conn.close(); } catch (e) {}
    try { c.peer && c.peer.destroy(); } catch (e) {}
  }
  function wait() { // ホスト：あいてを まつ
    const box = panel(); back(box, '← ぬける', () => { const k = C && C.kind; leave(); room(k); });
    box.append(Game.el('h3', '', `${KIND[C.kind]} へや <b class="raidCode">${C.code}</b>`));
    box.append(Game.el('p', 'raidNote', 'この 番号を 友だちに 教えてね。あいてが はいると 始まるよ。'));
  }
  function onData(m) {
    if (!C || !m || typeof m !== 'object') return;
    if (m.t === 'full') { const k = C.kind; leave(); Game.toast('その へやは もう いっぱい'); room(k); return; }
    if (m.t === 'hi') { if (C.battle) return; C.other = { name: String(m.name || 'ともだち').slice(0, 8), team: cleanTeam(m.team) }; C.kind === 'vs' ? vsLobby() : trade(); return; }
    if (C.kind === 'vs') vsData(m); else tradeData(m);
  }

  // ---------- 対戦 ----------
  function myTeam() {
    return S().team.slice(0, 3).map(id => { const d = S().dex[id]; return [id, d.lv, d.star || 0, d.shiny && d.useShiny !== false ? 1 : 0, Game.allMoves(id, Game.ownedParts(id).length), d.shiny ? 1 : 0]; });
  }
  function cleanTeam(t) {
    return (Array.isArray(t) ? t : []).filter(x => Array.isArray(x) && DATA.species(x[0])).slice(0, 3)
      .map(([id, lv, st, sh, mv, own]) => [id, Math.max(1, Math.min(Game.MAX_LV, Number(lv) || 1)), Math.max(0, Math.min(6, Number(st) || 0)), sh ? 1 : 0, (Array.isArray(mv) ? mv : []).filter(k => DATA.MOVES[k]).slice(0, 5), (own == null ? sh : own) ? 1 : 0]);
  }
  function vsLobby() {
    const box = panel(); back(box, '← ぬける', () => { const k = C.kind; leave(); room(k); });
    box.append(Game.el('h3', '', `⚔ 対戦 <b class="raidCode">${C.code}</b>`));
    const side = (name, team) => `<div class="vsSide"><b>${esc(name)}</b><div>${team.map(t => `<img data-dino="${t[1]},${t[2] || 0},${t[3] ? 1 : 0},${esc(name)} の なかま" src="${Art.monURL(t[0], t[3], t[2])}" alt=""><small>Lv${t[1]}</small>`).join('')}</div></div>`;
    const vs = Art.img('ui/vs');
    box.append(Game.el('div', 'vsBox', side(myName(), myTeam()) + (vs ? `<img class="vsImg" src="${vs.src}" alt="VS">` : '<i>VS</i>') + side(C.other.name, C.other.team)));
    const ed = Game.el('button', 'small', '🛡 パーティを かえる・強化する');
    ed.onclick = async () => {
      if (!C || C.battle) return; Sfx.play('tap'); const c0 = C;
      await Col.prep({ name: C.other.name, team: C.other.team }, { must: 1, okText: '✅ この チームに する' });
      if (C !== c0 || C.battle) return;
      send({ t: 'hi', name: myName(), team: myTeam() }); vsLobby(); // あいての 画面の チームも かわる
    };
    box.append(ed);
    if (C.host) { const go = Game.el('button', 'big', '⚔ しょうぶ！'); go.onclick = () => vsStart(); box.append(go); }
    else box.append(Game.el('p', 'raidNote', 'ホストが 始めるのを まってね'));
  }
  function vsStart() {
    if (!C || !C.host || C.battle) return;
    Sfx.play('tap'); close(); C.battle = true;
    let last = 0, pend = null;
    const pvp = {
      // ようすを あいてに（多すぎないように 少し まとめる）
      sync: (sn, text) => { pend = { t: 'sync', sn, text }; const now = Date.now(); if (now - last > 120 || text) { last = now; send(pend); pend = null; } else setTimeout(() => { if (pend) { send(pend); pend = null; last = Date.now(); } }, 130); },
      foeTurn: sn => new Promise(res => {
        send({ t: 'turn', sn, sec: 60 });
        C.planWait = res;
        C.turnTimer = setTimeout(() => { if (C && C.planWait === res) { C.planWait = null; res(null); } }, 62000);
      }),
      end: win => { send({ t: 'end', hostWin: win }); result(win); },
      quit: () => { send({ t: 'quit' }); result(false, 'こうさんした'); },
    };
    Battle.start({ enemy: { name: C.other.name, team: C.other.team }, area: 'coast', friend: true, pvp }, () => {});
    send({ t: 'start', name: myName() });
  }
  function vsData(m) {
    if (m.t === 'start' && !C.host) {
      C.battle = true; C.hostName = String(m.name || 'ともだち').slice(0, 8); Col.prepClose(); close(); // パーティを えらんでいる とちゅうでも 始まる
    } else if (m.t === 'sync' && !C.host && m.sn) {
      if (!C.started) { C.started = true; C.battle = true; close(); Battle.startGuest(m.sn, { area: 'coast', enemy: { name: C.hostName || C.other.name }, guest: { sendPlan: plan => send({ t: 'plan', plan }), quit: () => { send({ t: 'quit' }); result(false, 'こうさんした'); } } }, () => {}); }
      else Battle.guestSync(m.sn, m.text);
    } else if (m.t === 'turn' && !C.host) {
      if (!C.started) return; Battle.guestTurn(m.sn);
    } else if (m.t === 'plan' && C.host && C.planWait) {
      const r = C.planWait; C.planWait = null; clearTimeout(C.turnTimer); r(Array.isArray(m.plan) ? m.plan.slice(0, 8) : null);
    } else if (m.t === 'end' && !C.host) {
      Battle.pvpEnd(); result(!m.hostWin);
    } else if (m.t === 'quit') {
      if (C.battle && !C.done) { Battle.pvpEnd(); result(true, 'あいてが こうさんした'); }
    }
  }
  async function result(win, why) {
    if (!C || C.done) return;
    C.done = true;
    const x = S().pvp || (S().pvp = { day: '', n: 0, wins: 0, games: 0 }); if (x.day !== dayKey()) { x.day = dayKey(); x.n = 0; }
    x.games++; const lines = [];
    if (why) lines.push(why);
    if (win) {
      Sfx.play('win'); x.wins++;
      if (x.n < 5) { x.n++; S().gold += 300; S().gems = (S().gems || 0) + 20; lines.push(`${esc(C.other ? C.other.name : '')} に 勝った！ 300G と 💎20 を もらった`); }
      else { S().gold += 100; lines.push('勝った！（きょうの ごほうびは おわり。100G）'); }
    } else { Sfx.play('bad'); S().gold += 100; lines.push('まけた… でも いい しょうぶ だった！ 100G'); }
    lines.push(`対戦 せいせき：${x.wins}勝 / ${x.games}戦`);
    Game.save(); if (window.Gacha) Gacha.updateHead();
    setTimeout(leave, 800);
    await Game.talk(lines);
    if (window.Meta) Meta.check();
    Main.museum();
  }

  // ---------- 交換（恐竜を 1体ずつ 出しあう） ----------
  // わたした恐竜は 頭の化石ごと 相手へ（のこりの 骨は 手もとに のこる）。もらった恐竜を もう持っていたら 凸+1
  const dinoImg = it => it.shiny ? Art.shinyURL(it.sp) : Art.creatureURL(it.sp);
  const itemHTML = it => { const sp = DATA.species(it.sp); return `<img class="tSp big" data-dino="${it.lv},${it.star || 0},${it.shiny ? 1 : 0},交換に 出す 恐竜" src="${dinoImg(it)}" alt=""><b>${sp ? esc(sp.name) : '?'}</b><small>${Game.stars(sp ? sp.grade || sp.rare : 1)} Lv${it.lv}${it.star ? ' 凸' + it.star : ''}</small>`; };
  const clampN = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v) || 0)));
  const cleanItem = it => {
    if (!it || !DATA.species(it.sp)) return null;
    const parts = {}; for (const p of DATA.PART_ORDER) if (it.parts && it.parts[p] != null) parts[p] = clampN(it.parts[p], 0, 100);
    if (parts.head == null) return null;
    const book = it.book && window.Shop && Shop.BOOKS.some(b => b[0] === it.book) ? it.book : null;
    return { sp: it.sp, lv: clampN(it.lv, 1, 99), star: clampN(it.star, 0, 5), shiny: it.shiny ? 1 : 0, parts, book };
  };
  const myDino = id => { const d = S().dex[id]; return d ? { sp: id, lv: d.lv, star: d.star || 0, shiny: d.shiny ? 1 : 0, parts: d.parts, book: d.book || null } : null; };
  const myRevived = () => Object.keys(S().dex).filter(Game.isRevived);
  function trade() {
    if (!C) return;
    if (C.mine && !Game.isRevived(C.mine.sp)) C.mine = null;
    const box = panel(); back(box, '← ぬける', () => { const k = C.kind; leave(); room(k); });
    box.append(Game.el('h3', '', `🔁 ${esc(C.other.name)} と 交換`));
    const row = Game.el('div', 'tradeRow');
    const slot = (title, it, ok) => `<div class="tradeSlot${ok ? ' ok' : ''}"><small>${title}</small>${it ? itemHTML(it) : '<i>まだ えらんでいない</i>'}${ok ? '<em>OK!</em>' : ''}</div>`;
    const ti = Art.img('icon/online_trade');
    row.innerHTML = slot('きみが 出す', C.mine, C.myOk) + (ti ? `<img class="tradeIc" src="${ti.src}" alt="">` : '<span>⇄</span>') + slot(`${esc(C.other.name)} が 出す`, C.theirs, C.theirOk);
    box.append(row);
    if (C.theirs && S().dex[C.theirs.sp] && Game.isRevived(C.theirs.sp)) box.append(Game.el('p', 'raidNote', `<small>${esc(DATA.species(C.theirs.sp).name)}は もう いるので、もらうと 凸+1 に なる</small>`));
    const ok = Game.el('button', 'big' + (C.myOk ? ' on' : ''), C.myOk ? '✅ OK（もう一度 おすと やめる）' : '👍 これで OK');
    ok.disabled = !C.mine || !C.theirs;
    ok.onclick = () => {
      Sfx.play('tap');
      if (!C.myOk && !confirm(`${DATA.species(C.mine.sp).name}（Lv${C.mine.lv}）を わたして、${DATA.species(C.theirs.sp).name} を もらう？\nわたした恐竜は いなくなるよ（頭いがいの 骨は のこる）`)) return;
      C.myOk = !C.myOk; send({ t: 'ok', v: C.myOk }); trade(); maybeSwap();
    };
    box.append(ok);
    box.append(Game.el('p', 'raidNote', '<small>出す 恐竜を えらんでね（えらびなおすと OK は とりけし）</small>'));
    const ids = myRevived().filter(id => !((S().dex[id].star || 0) >= 6)); // 進化した 恐竜は 交換に 出せない
    if (ids.length < 2) { box.append(Game.el('p', 'raidNote', 'なかまが 2体いじょう いると 交換できるよ')); return; }
    const list = Game.el('div', 'tradeList');
    ids.map(myDino).sort((a, b) => { const A = DATA.species(a.sp), B = DATA.species(b.sp); return (B.grade || B.rare) - (A.grade || A.rare) || b.lv - a.lv; }).forEach(it => {
      const b = Game.el('button', 'tradeItem' + (C.mine && C.mine.sp === it.sp ? ' picked' : ''), itemHTML(it));
      b.onclick = () => { Sfx.play('tap'); C.mine = it; C.myOk = false; C.theirOk = false; send({ t: 'offer', item: cleanItem(it) }); trade(); };
      list.append(b);
    });
    box.append(list);
  }
  function tradeData(m) {
    if (m.t === 'offer') { C.theirs = cleanItem(m.item); C.theirOk = false; C.myOk = false; trade(); }
    else if (m.t === 'ok') { C.theirOk = !!m.v; trade(); maybeSwap(); }
    else if (m.t === 'swap' && !C.host) { doSwap(cleanItem(m.give)); send({ t: 'swapped' }); }
  }
  // ホストが 2人とも OK を 見て 交換を きめる
  function maybeSwap() {
    if (!C || !C.host || !C.myOk || !C.theirOk || !C.mine || !C.theirs) return;
    const give = cleanItem(myDino(C.mine.sp)), get = C.theirs;
    send({ t: 'swap', give });
    doSwap(get);
  }
  function doSwap(get) {
    if (!C || !get || !C.mine || !Game.isRevived(C.mine.sp)) return;
    const S_ = S(), gid = C.mine.sp, gave = DATA.species(gid);
    // わたす：頭の化石と 育てた ぶんが 相手へ。のこりの 骨は 手もとに
    const g = S_.dex[gid];
    delete g.parts.head; g.lv = 1; g.exp = 0; g.star = 0; delete g.shiny; delete g.useShiny; delete g.book;
    S_.team = S_.team.filter(x => x !== gid);
    if (!S_.team.length) S_.team = myRevived().slice(0, 1);
    if (S_.meta && S_.meta.partner === gid) S_.meta.partner = null;
    // もらう
    const sp = DATA.species(get.sp), d = S_.dex[get.sp];
    let msg;
    if (d && Game.isRevived(get.sp)) {
      if ((d.star || 0) < 5) d.star = (d.star || 0) + 1; else Ext.addFrag(get.sp, 10, 3); // 凸MAXなら 万能かけら 3こ
      d.lv = Math.max(d.lv, get.lv); if (get.shiny && !d.shiny) { d.shiny = Date.now(); d.useShiny = true; }
      if (!d.book && get.book) d.book = get.book;
      for (const p in get.parts) d.parts[p] = Math.max(d.parts[p] || 0, get.parts[p]);
      msg = `${sp.name} が ${d.star >= 5 ? '凸MAX' : '凸' + d.star} に なった！`;
    } else {
      const nd = S_.dex[get.sp] = d || { parts: {}, lv: 1, exp: 0 };
      for (const p in get.parts) nd.parts[p] = Math.max(nd.parts[p] || 0, get.parts[p]);
      nd.lv = get.lv; nd.exp = 0; nd.star = get.star; if (get.shiny) { nd.shiny = Date.now(); nd.useShiny = true; } if (get.book) nd.book = get.book;
      if (S_.team.length < 3) S_.team.push(get.sp);
      msg = `${sp.name} が なかまに なった！`;
    }
    S_.trades = (S_.trades || 0) + 1;
    Game.save(); Sfx.play('win');
    Game.toast(`${gave.name} を わたして ${sp.name} を もらった！ ${msg}`);
    C.mine = null; C.theirs = null; C.myOk = false; C.theirOk = false;
    if (window.Meta) { Meta.check(); Meta.sync(); }
    trade();
  }

  window.Online = { hub, leave, _state: () => C };
})();
