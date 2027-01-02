// やり込み: 毎日ミッション・ログインボーナス・色ちがい・ホネドロ団のアジト（塔）・限界突破・図鑑コンプ報酬・イベント・友だちバトル
(function () {
  const $ = id => document.getElementById(id);
  const PROF = { key: 'chara/professor', color: '#6a8fb0' };
  const X = () => {
    const s = Game.S;
    // 毎回 おなじ ものを 返す（コピーを 返すと、とちゅうで 書いた ことが きえてしまう）
    const def = { daily: null, login: { last: '', n: 0 }, ufrag: 0, charm: 0, tower: { best: 0 }, dexClaim: {}, ev: {}, friend: { date: '', n: 0 } };
    s.ext = s.ext || {}; for (const k in def) if (!(k in s.ext)) s.ext[k] = def[k];
    return s.ext;
  };
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const bump = (k, n = 1) => { const st = Game.S.meta.st; st[k] = (st[k] || 0) + n; };
  const sp = id => DATA.species(id);

  // ---------- イベント（events.json。なければ この中の一覧） ----------
  // 毎年の イベント（data.js の EVENT_THEMES）。events.json で 日にちを かえたり（同じ id）、とめたり（off: true）、たしたりできる
  const rewardsOf = t => [{ pts: 100, gold: 500, gems: 50 }, { pts: 300, ufrag: 5, gems: 50 }, { pts: 600, title: t.title[0] }, { pts: 1000, look: t.look[0] }, { pts: 1500, look: 'bg_' + t.bg[0] }, { pts: 2500, charm: 1, gems: 100 }, { pts: 3000, look: t.look2[0] }, { pts: 4000, ufrag: 20, gems: 200 }, { pts: 5000, gold: 3000, gems: 300 }, { pts: 6000, ufrag: 15, gems: 500 }, { pts: 7000, charm: 1, gems: 800 }, { pts: 8000, gold: 5000, ufrag: 20, gems: 1200 }, { pts: 9000, ufrag: 25, gems: 1800 }, { pts: 10000, gems: 3000 }];
  // 10000pt より 先（2026年の お正月から）
  const MORE_PTS = [{ pts: 11000, gold: 5000, gems: 500 }, { pts: 12000, ufrag: 25, gems: 1000 }, { pts: 13000, charm: 1, gems: 1000 }, { pts: 14000, stone: 1, gems: 1200 }, { pts: 15000, gold: 10000, gems: 1200 }, { pts: 16000, ufrag: 30, gems: 1300 }, { pts: 17000, stone: 1, gems: 1500 }, { pts: 18000, gold: 20000, gems: 1800 }, { pts: 19000, ufrag: 40, gems: 2000 }, { pts: 20000, stone: 3, gems: 5000 }];
  function fill(e) {
    const t = DATA.EVENT_THEMES.find(x => x.theme === e.theme);
    if (!t) return e;
    return Object.assign({ name: t.name, area: t.area, text: t.text, species: t.species, bonus: t.bonus, omikuji: t.omikuji, toshi: t.toshi, banner: t.banner || 'ui/ev_' + t.theme, rewards: rewardsOf(t).concat(e.id === 'winter2026' ? [] : MORE_PTS) }, e);
  }
  let EVENTS = DATA.eventsOf(2026, 2030).map(fill);
  function active() {
    const now = Date.now();
    return EVENTS.find(e => !e.off && now >= new Date(e.start + 'T00:00:00').getTime() && now < new Date(e.end + 'T00:00:00').getTime() + 864e5) || null;
  }
  // つぎの イベント（開催中で なければ 見せる）
  function next() {
    const now = Date.now();
    return EVENTS.filter(e => !e.off && new Date(e.start + 'T00:00:00').getTime() > now).sort((a, b) => a.start < b.start ? -1 : 1)[0] || null;
  }
  async function loadEvents() {
    try {
      const r = await fetch('events.json', { cache: 'no-cache' });
      if (r.ok) { const j = await r.json(); if (Array.isArray(j)) for (const e0 of j) { const e = fill(e0), i = EVENTS.findIndex(x => x.id === e.id); if (i >= 0) EVENTS[i] = fill(Object.assign({}, EVENTS[i], e0)); else EVENTS.unshift(e); } }
    } catch (e) {}
  }
  function evState(ev) { const x = X(); return (x.ev[ev.id] = x.ev[ev.id] || { pts: 0, got: {} }); }
  // 絵が まだ 入っていない 限定の恐竜は 出さない（絵を 入れると じどうで 出るように なる）
  const spOf = ev => ((ev && ev.species) || []).filter(id => sp(id) && Art.has('creature/' + id));
  function addPts(n) { const ev = active(); if (!ev) return; evState(ev).pts += n; }
  // 掘れるキャラ: イベント中は 限定キャラも出る
  function table(area) {
    const ev = active(), t = area.table.slice();
    for (const id of spOf(ev)) t.push([id, sp(id).rare >= 4 ? 1 : ev.area && ev.area !== area.id ? 2 : 4]);
    // ガチャ限定の恐竜は、頭で ふっかつさせたら のこりの骨が どのエリアでも 掘れるように なる
    const tot = t.reduce((a, x) => a + x[1], 0); // 1体ごとに 岩の 3%くらい（6こ 岩が あるので 6回に1回くらい 見つかる）
    for (const s of DATA.SPECIES) if (s.gacha && missingParts(s.id).length && Game.isRevived(s.id)) t.push([s.id, tot * 0.03]);
    return t;
  }
  const missingParts = id => { const d = Game.S.dex[id]; return DATA.PART_ORDER.filter(p => p !== 'head' && (!d || d.parts[p] == null)); };
  const goldMul = () => { const ev = active(); return (ev && ev.bonus && ev.bonus.gold) || 1; };

  // おわった イベントで 受けとって いない ごほうびは、かわりに 受けとって おく（ポイントが とどいていた ぶんだけ）
  async function settle() {
    if (!Game.S.intro || !$('museum').classList.contains('on')) return;
    for (const e of EVENTS) {
      const s = X().ev[e.id]; if (!s || s.end || Date.now() < new Date(e.end + 'T00:00:00').getTime() + 864e5) continue;
      s.end = 1; const L = e.rewards.filter(r => s.pts >= r.pts && !s.got[r.pts]); if (!L.length) { Game.save(); continue; }
      const sum = {}, out = [];
      for (const r of L) { s.got[r.pts] = Date.now(); for (const k of ['gold', 'gems', 'ufrag', 'charm', 'stone']) if (r[k]) sum[k] = (sum[k] || 0) + r[k]; if (r.title || r.look) out.push(give({ title: r.title, look: r.look })); }
      if (Object.keys(sum).length) out.unshift(give(sum));
      Game.save(); Sfx.play('win');
      await Game.talk([`「${e.name}」は おわったよ。あそんでくれて ありがとう！`, '受けとって いなかった ごほうびを とどけるね。', ...out]);
    }
  }

  // ---------- お正月：おみくじ（1日1回）と お年玉（1月1日から 3日ぶん） ----------
  // [名前, 出やすさ, ごほうび, ひとこと]
  const KUJI = [
    ['大吉', 15, { gems: 500, charm: 1 }, '今日は 神話の化石に 出会えるかも！？'],
    ['中吉', 25, { gems: 300, ufrag: 3 }, 'あせらず けずれば 大成功！'],
    ['小吉', 30, { gems: 200, ufrag: 2 }, 'レーダーの 音を よく きこう。'],
    ['吉', 20, { gems: 150, gold: 1000 }, 'なかまとの きずなが 深まる 日。'],
    ['末吉', 10, { gems: 100, gold: 2000 }, 'これから どんどん 運が よくなる！'],
  ];
  const KUJI_ART = ['daikichi', 'chukichi', 'shokichi', 'kichi', 'suekichi'];
  const TOSHI = [{ gems: 1000, gold: 3000 }, { gems: 500, ufrag: 5 }, { gems: 500, charm: 1 }];
  const kujiReady = ev => !!(ev && ev.omikuji && evState(ev).kuji !== dayKey());
  const pic = (k, emoji) => { const a = Art.img(k); return a ? `<img src="${a.src}" alt="">` : `<span>${emoji}</span>`; };
  function omikuji() {
    const ev = active(); if (!kujiReady(ev)) return;
    // きのうと 同じ けっかは 出さない（同じのが つづくと つまらないので）。kujiL が まだ ない 人は 小吉が つづいた 人が 多いので 小吉を 外す
    const s = evState(ev), last = s.kujiL != null ? s.kujiL : s.kuji ? 2 : -1, L = KUJI.filter((x, i) => i !== last);
    let r = Math.random() * L.reduce((a, x) => a + x[1], 0), k = L[0]; for (const x of L) { r -= x[1]; if (r < 0) { k = x; break; } }
    s.kujiL = KUJI.indexOf(k);
    // 先に わたして 保存（とちゅうで とじても なくならない・引きなおせない）
    s.kuji = dayKey(); const got = give(k[2]);
    const n = KUJI.indexOf(k), art = 'gacha/kuji_' + KUJI_ART[n], box = $('extBox'), ready = Art.need([art, 'bg/omikuji'], true);
    box.innerHTML = ''; box.scrollTop = 0; box.classList.add('on'); Sfx.play('tap');
    const bg = Game.el('div', 'kujiBg'), st = Game.el('div', 'kujiSt'), setBg = () => { const b = Art.img('bg/omikuji'); if (b) { bg.style.backgroundImage = `url(${b.src})`; bg.classList.add('pic'); } };
    st.innerHTML = `<div class="kujiHd">新春おみくじ</div><div class="kujiBox shake">${pic('ui/omikuji', '🎍')}</div>`;
    box.append(bg, st); setBg(); ready.then(setBg);
    Promise.all([ready, Game.sleep(1500)]).then(() => {
      if (!st.isConnected) return; // とちゅうで ほかの 画面に かわった（ごほうびは もう わたしてある）
      const im = Art.img(art);
      // たて書きは iPhone で ずれるので、1文字ずつ たてに ならべる
      const slip = im ? `<img class="kujiPic" src="${im.src}" alt="${k[0]}">` : `<div class="kujiFuda k${n}"><i>おみくじ</i><b>${[...k[0]].map(c => `<span>${c}</span>`).join('')}</b><i>化石発掘隊</i></div>`;
      st.innerHTML = `<div class="kujiHd">新春おみくじ</div><div class="kujiOut k${n}"><div class="kujiRays"></div>${slip}</div><div class="kujiMsg"><p>${k[3]}</p><b>${got}</b><small>を もらった！　つぎは また 明日</small></div>`;
      const ok = Game.el('button', 'big', 'やったね！'); ok.onclick = () => { Sfx.play('tap'); eventPanel(); }; st.append(ok);
      Sfx.play(n === 0 ? 'win' : 'found'); museum.show();
    });
  }
  // お年玉：1月1日から イベントが おわるまでに、1日1つずつ ぜんぶで 3つ（1日に 来られなくても もらえる）
  function toshiReady(ev) { if (!ev || !ev.toshi) return false; const s = evState(ev); return Date.now() >= new Date(ev.end.slice(0, 4) + '-01-01T00:00:00').getTime() && (s.toshi || 0) < TOSHI.length && s.toshiDay !== dayKey(); }
  function toshidama() {
    clearTimeout(toshidama.t);
    const ev = active(); if (!toshiReady(ev) || !Game.S.intro || !Game.S.meta.flags.tutorial || !$('museum').classList.contains('on')) return;
    if ((window.Tut && (Tut.active || Tut.pending)) || $('talk').classList.contains('on') || $('titleGet').className === 'on' || document.querySelector('.panel.on') || $('extBox').classList.contains('on')) { toshidama.t = setTimeout(toshidama, 1500); return; }
    const s = evState(ev), n = s.toshi || 0; s.toshi = n + 1; s.toshiDay = dayKey(); const got = give(TOSHI[n]);
    const box = $('extBox'); box.innerHTML = '';
    const bg = Game.el('div', 'kujiBg'), st = Game.el('div', 'kujiSt');
    Art.need(['bg/omikuji'], true).then(() => { const b = Art.img('bg/omikuji'); if (b) { bg.style.backgroundImage = `url(${b.src})`; bg.classList.add('pic'); } });
    st.innerHTML = `<div class="kujiHd">${n ? 'お年玉' : 'あけまして おめでとう！'}</div><div class="kujiOut k${n ? 1 : 0}"><div class="kujiRays"></div>${pic('ui/otoshidama', '🧧').replace('<img', '<img class="kujiPic"')}</div><div class="kujiMsg"><p>館長からの お年玉（${n + 1}つめ／${TOSHI.length}つ）</p><b>${got}</b><small>を もらった！${n + 1 < TOSHI.length ? '　また 明日も もらえるよ' : ''}</small></div>`;
    const ok = Game.el('button', 'big', 'ありがとう！'); ok.onclick = () => box.classList.remove('on'); st.append(ok); box.append(bg, st);
    box.classList.add('on'); box.scrollTop = 0; Sfx.play('win');
  }

  // ---------- 色ちがい ----------
  function rollShiny(id, score, msgs) {
    const d = Game.S.dex[id];
    // ガチャの 色ちがいの石（削るまで わからない）
    if (Ext.force && Ext.force.id === id && d) {
      Ext.force = null;
      if (d.shiny) { msgs.push(`✨ 色ちがいの 化石だった！ でも もう 色ちがいの ${sp(id).name} が いるので、${addFrag(id, 5)}`); Game.save(); return; }
      if (d.parts.head == null) { d.shinyPending = 1; msgs.push(`✨ この化石… 色ちがいだ！！ 頭の化石を 見つけて ふっかつさせると 色ちがいの ${sp(id).name} になるぞ！`); Game.save(); return; }
      score = 100; d.shinyPending = 1;
    }
    if (!d || d.parts.head == null || d.shiny) return;
    if (d.shinyPending) { delete d.shinyPending; d.shiny = Date.now(); d.useShiny = true; msgs.push(`✨✨ 色ちがいの ${sp(id).name} が ふっかつした！！ ✨✨`); if (Game.S.meta) bump('shinyGot'); Game.save(); return; }
    if (score < 70) return;
    const ev = active();
    const rate = (score >= 90 ? 0.003 : 0.001) * (1 + 0.1 * Math.min(5, X().charm)) * ((ev && ev.bonus && ev.bonus.shiny) || 1);
    if (Math.random() >= rate) return;
    d.shiny = Date.now(); d.useShiny = true;
    msgs.push(`✨ なんと！ 色ちがいの ${sp(id).name} が 生まれた！ めったに 見られない すがただ！（なかま画面で ふつうの色にも もどせるよ）`);
    if (Game.S.meta) bump('shinyGot');
    Game.save();
  }

  // ---------- 毎日ミッション ----------
  const POOL = [
    { k: 'clean', n: 3, t: '化石を 3回 クリーニングする', g: 150 },
    { k: 'clean', n: 6, t: '化石を 6回 クリーニングする', g: 300 },
    { k: 'great', n: 1, t: '大成功を 1回 出す', g: 200 },
    { k: 'great', n: 3, t: '大成功を 3回 出す', g: 400 },
    { k: 'win', n: 2, t: 'バトルに 2回 勝つ', g: 200 },
    { k: 'win', n: 4, t: 'バトルに 4回 勝つ', g: 350 },
    { k: 'revive', n: 1, t: '新しい なかまを 1体 ふっかつさせる', g: 300 },
    { k: 'part', n: 2, t: '新しい 部位の化石を 2つ 手に入れる', g: 250 },
    { k: 'rare3', n: 1, t: '★3いじょうの 化石で 成功する', g: 350 },
    { k: 'noxray', n: 1, t: 'X線を 使わずに 成功する', g: 250 },
    { k: 'el_fire', n: 2, t: '火の 化石で 2回 成功する', g: 200 },
    { k: 'el_leaf', n: 2, t: '草の 化石で 2回 成功する', g: 200 },
    { k: 'el_water', n: 2, t: '水の 化石で 2回 成功する', g: 200 },
    { k: 'el_none', n: 2, t: '無の 化石で 2回 成功する', g: 200 },
    { k: 'tower', n: 1, t: 'ホネドロ団のアジトで 1階 すすむ', g: 300, ok: () => towerOpen() },
    { k: 'friend', n: 1, t: '友だちの チームと バトルする', g: 250, ok: () => !!(window.CONFIG && CONFIG.RANKING_URL) },
    { k: 'boss', n: 1, t: 'ボスか アジトの番人に 勝つ', g: 400, ok: () => Object.keys(Game.S.cleared).length > 0 },
  ];
  function daily() {
    const x = X(), key = dayKey();
    if (!x.daily || x.daily.date !== key) {
      const r = Art.rng(Art.hash(key + (Game.S.meta.id || '')));
      const pool = POOL.map((p, i) => ({ ...p, i })).filter(p => !p.ok || p.ok());
      const pick = [], kinds = new Set();
      while (pick.length < 3 && pool.length) { const j = Math.floor(r() * pool.length), p = pool.splice(j, 1)[0]; if (kinds.has(p.k)) continue; kinds.add(p.k); pick.push({ i: p.i, have: 0, claimed: false }); }
      x.daily = { date: key, list: pick, bonus: false };
      Game.save();
    }
    return x.daily;
  }
  function progress(k, n = 1) {
    const d = daily(); let changed = false;
    for (const m of d.list) { const p = POOL[m.i]; if (p.k === k && m.have < p.n) { m.have = Math.min(p.n, m.have + n); changed = true; if (m.have >= p.n) Game.toast(`📋 ミッション「${p.t}」 クリア！`); } }
    if (changed) { Game.save(); badge(); }
  }
  const claimable = () => { const d = daily(); return d.list.some(m => !m.claimed && m.have >= POOL[m.i].n) || (!d.bonus && d.list.length > 0 && d.list.every(m => m.claimed)); };
  function badge() { const b = $('goMission'); if (b) b.classList.toggle('dot', claimable()); }

  // ログインボーナス（7日で ひとまわり）
  const LOGIN = [{ gold: 100, gems: 50 }, { ufrag: 1, gems: 50 }, { gold: 200, gems: 80 }, { ufrag: 2, gems: 80 }, { gold: 300, gems: 100 }, { ufrag: 3, gems: 100 }, { gold: 1000, ufrag: 5, gems: 300 }];
  const loginReady = () => X().login.last !== dayKey();
  // 長いリストの 上にも 「もどる」を 出す（スクロールしても 上に のこる）
  function topClose(box) { const b = Game.el('button', 'small topClose', '← もどる'); b.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(b); box.scrollTop = 0; }
  function give(r) {
    const x = X(), out = [];
    if (r.gold) { const g = r.gold; Game.S.gold += g; out.push(`${g}G`); }
    if (r.gems) { Game.S.gems = (Game.S.gems || 0) + r.gems; out.push(`💎ダイヤ ${r.gems}こ`); }
    if (r.ufrag) { x.ufrag += r.ufrag; out.push(`万能かけら ${r.ufrag}こ`); }
    if (r.stone) { x.stone = (x.stone || 0) + r.stone; out.push(`🔮古代の石 ${r.stone}こ`); }
    if (r.medal) { x.medal = (x.medal || 0) + r.medal; out.push(`🏅チャレンジメダル ${r.medal}まい`); }
    if (r.charm) { x.charm = Math.min(5, x.charm + r.charm); out.push('キラキラのお守り（色ちがいが 少し出やすくなる）'); }
    if (r.title) { Game.S.meta.flags[r.title] = Date.now(); out.push(`称号「${(META.title(r.title) || {}).name}」`); }
    if (r.look) { Game.S.meta.owned[r.look] = Date.now(); const L = [...META.AVATARS, ...META.CARD_BGS.map(b => ({ ...b, own: b.own }))].find(a => a.own === r.look); out.push(`着せかえ「${L ? L.name : r.look}」`); }
    Game.save();
    const ge = $('gold'); if (ge) ge.textContent = Game.S.gold;
    const gm = $('gems'); if (gm) gm.textContent = Game.S.gems || 0;
    return out.join('・');
  }
  async function loginBonus() {
    if (!loginReady() || !Game.S.intro || !Game.S.meta.flags.tutorial || !$('museum').classList.contains('on')) return;
    if ((window.Tut && (Tut.active || Tut.pending)) || $('talk').classList.contains('on') || $('titleGet').className === 'on' || document.querySelector('.panel.on')) { clearTimeout(loginBonus.t); loginBonus.t = setTimeout(loginBonus, 1500); return; }
    const x = X(), y = new Date(Date.now() - 864e5);
    x.login.n = x.login.last === dayKey(y) ? x.login.n + 1 : 1;
    x.login.last = dayKey();
    Game.S.meta.st.bestLogin = Math.max(Game.S.meta.st.bestLogin || 0, x.login.n);
    const day = (x.login.n - 1) % 7, got = give(LOGIN[day]);
    const box = $('extBox'); box.innerHTML = '';
    const head = Art.img('ui/login_bonus');
    box.append(head ? Object.assign(Game.el('img', 'extHead'), { src: head.src }) : Game.el('h3', '', '🎁 ログインボーナス'));
    box.append(Game.el('p', '', `${x.login.n}日 つづけて 遊んでいるね！`));
    const row = Game.el('div', 'loginRow');
    LOGIN.forEach((r, i) => row.append(Game.el('div', 'lday' + (i < day ? ' got' : i === day ? ' now' : ''), `<small>${i + 1}日目</small><b>${r.gold ? r.gold + 'G' : ''}${r.gold && r.ufrag ? '<br>' : ''}${r.ufrag ? '🧩' + r.ufrag : ''}<br>💎${r.gems}</b>`)));
    box.append(row, Game.el('p', 'big', `${got} を もらった！`));
    const ok = Game.el('button', 'big', 'やったね！'); box.append(ok);
    box.classList.add('on'); Sfx.play('found');
    await new Promise(r => ok.onclick = () => { box.classList.remove('on'); r(); });
    badge();
  }

  function missions() {
    const d = daily(), x = X(), box = $('extBox'); box.innerHTML = '';
    box.append(Game.el('h3', '', '📋 きょうの ミッション'));
    box.append(Game.el('p', 'hint', `毎日 0時に かわるよ。🧩万能かけら ${x.ufrag}こ（どのなかまの 限界突破にも 使える）`));
    for (const m of d.list) {
      const p = POOL[m.i], done = m.have >= p.n;
      const row = Game.el('div', 'mRow' + (m.claimed ? ' claimed' : done ? ' done' : ''), `<div><b>${p.t}</b><small>${m.have}/${p.n}　ごほうび ${p.g}G・🧩1・💎15</small><i class="mbar"><i style="width:${m.have / p.n * 100}%"></i></i></div>`);
      const b = Game.el('button', done && !m.claimed ? 'big' : 'small', m.claimed ? '受けとった' : done ? '受けとる' : 'ちょうせん中');
      b.disabled = !done || m.claimed;
      b.onclick = () => { m.claimed = true; give({ gold: p.g, ufrag: 1, gems: 15 }); bump('missions'); addPts(20); Sfx.play('found'); Game.toast(`${p.g}G・万能かけら1こ・ダイヤ15こ を もらった`); Meta.check(); missions(); badge(); };
      row.append(b); box.append(row);
    }
    const all = d.list.every(m => m.claimed);
    const bb = Game.el('button', all && !d.bonus ? 'big' : 'small', d.bonus ? 'ぜんぶクリアの ごほうび 受けとった' : '3つ ぜんぶクリアで 300G・🧩2・💎30');
    bb.disabled = !all || d.bonus;
    bb.onclick = () => { d.bonus = true; give({ gold: 300, ufrag: 2, gems: 50 }); bump('dailyAll'); Sfx.play('win'); Meta.check(); missions(); badge(); };
    box.append(bb);
    const ev = active();
    if (ev) { const e = Game.el('button', 'evBtn', `🎉 ${ev.name}（${evState(ev).pts}pt）`); e.onclick = () => { box.classList.remove('on'); eventPanel(); }; box.append(e); }
    const close = Game.el('button', '', 'とじる'); close.onclick = () => box.classList.remove('on'); box.append(close);
    box.classList.add('on');
  }

  // ---------- 遊んだ記録から ミッション・イベントを すすめる ----------
  function onClean(r) {
    if (r.fail) return;
    progress('clean');
    if (r.score >= 90) progress('great');
    if (r.rare >= 3) progress('rare3');
    if (!r.xray) progress('noxray');
    if (r.el) progress('el_' + r.el);
    if (r.newRevive) progress('revive');
    if (r.newPart) progress('part');
    addPts(10 + (r.score >= 90 ? 10 : 0) + (r.eventSp ? 30 : 0));
  }
  function onBattle(r) {
    if (r.win !== true) return;
    progress('win');
    if (r.boss) progress('boss');
    addPts((5 + (r.boss ? 15 : 0)) * (r.ultra ? 4 : r.hard ? 2 : 1));
  }

  // ---------- ホネドロ団のアジト（塔） ----------
  const towerOpen = () => !!Game.S.cleared.forest;
  const TOWER_K = 1.64; // ★5 Lv99 凸MAX 3体で 半分くらい 勝てる 強さ
  function floorTeam(f) {
    const r = Art.rng(Art.hash('tower' + f));
    const maxR = Math.min(4, 1 + Math.floor(f / 12)), pool = DATA.SPECIES.filter(s => s.home !== 'event' && !s.gacha && s.rare <= maxR);
    const keeper = f % 10 === 0, lv = Math.min(99, Math.round(f <= 60 ? 3 + f * 0.75 : 48 + (f - 60) * 5.1) + (keeper ? 3 : 0)); // 60階から ぐんと 上がり 70階で Lv99
    const team = [];
    while (team.length < 3) {
      const s = pool[Math.floor(r() * pool.length)];
      if (team.some(t => t[0] === s.id)) continue;
      team.push([s.id, Math.max(1, lv - (team.length ? Math.floor(r() * 3) : 0)), f >= 70 ? 5 : Math.min(5, Math.floor(f / 15))]);
    }
    if (keeper) { const big = DATA.SPECIES.filter(s => s.home !== 'event' && !s.gacha && s.rare === Math.min(4, maxR + 1)); if (big.length) team[0][0] = big[Math.floor(r() * big.length)].id; }
    const k = f >= 70 ? TOWER_K * (1 + 0.01 * (f - 70)) * (keeper ? 1.05 : 1) : 1; // 70階から ウルトラハードの かべエリアくらい むずかしく（上ほど 少しずつ 強く）
    return { name: keeper ? `アジトの番人（${f}階）` : `ホネドロ団の見はり（${f}階）`, team, keeper, k };
  }
  const floorReward = f => ({ gold: 40 + f * 15, ufrag: f % 5 === 0 ? 2 : 0, gems: f % 5 === 0 ? 20 : 0, charm: f % 25 === 0 ? 1 : 0 });
  function tower() {
    const x = X(), f = x.tower.best + 1, T = floorTeam(f), rw = floorReward(f);
    Art.when('bg/tower', bg => $('tower').style.backgroundImage = `url(${bg.src})`);
    const box = $('towerBody'); box.innerHTML = '';
    box.append(Game.el('div', 'tFloor', `<small>いま ちょうせんする階</small><b>${f}<span>階</span></b><small>さいこう記録 ${x.tower.best}階</small>`));
    const guard = Art.img(T.keeper ? 'chara/tower_keeper' : 'chara/tower_guard') || Art.img('chara/rival');
    const foes = Game.el('div', 'tFoes');
    if (guard) foes.append(Object.assign(Game.el('img', 'tGuard'), { src: guard.src }));
    for (const [id, lv, star] of T.team) foes.append(Game.el('div', 'tFoe', `<img data-dino="${lv},${star || 0},0" src="${Art.thumb(Art.creatureURL(id))}" alt=""><small>${sp(id).name}<br>Lv${lv}${star ? ' ' + '★'.repeat(star) : ''}</small>`));
    box.append(Game.el('p', 'tName', T.name), foes);
    box.append(Game.el('p', 'hint', `クリアの ごほうび: ${rw.gold}G${rw.ufrag ? '・🧩万能かけら' + rw.ufrag : ''}${rw.gems ? '・💎ダイヤ' + rw.gems : ''}${rw.charm ? '・キラキラのお守り' : ''}　/ 10階ごとに 強い番人が まっているぞ`));
    const go = Game.el('button', 'big', `${f}階に ちょうせん！`);
    go.onclick = async () => {
      if (!Game.S.team.length) { Game.toast('なかまが いないよ'); return; }
      Sfx.play('tap');
      if (!(await Col.prep({ name: T.name, team: T.team }))) return;
      Battle.start({ enemy: { name: T.name, team: T.team }, area: 'tower', boss: T.keeper, tower: true, towerK: T.k }, async win => {
        if (win) {
          x.tower.best = f; const got = give(rw); progress('tower'); addPts(10);
          Game.save(); Meta.check(); Meta.sync();
          Game.show('tower'); tower();
          await Game.talk([`${f}階を クリアした！ ${got} を 手に入れた。`, f % 10 === 0 ? 'アジトの番人を たおした！ さらに上へ すすもう！' : 'つぎの階へ すすもう！'], PROF);
        } else { Game.show('tower'); tower(); }
      });
    };
    box.append(go);
    Game.show('tower');
  }

  // ---------- 限界突破 ----------
  const LB_COST = [3, 5, 8, 12, 20];
  function lbInfo(id) { const d = Game.S.dex[id], star = d.star || 0; return { star, cost: LB_COST[star], frag: d.frag || 0, uf: X().ufrag, max: star >= 5 }; }
  // 凸MAXの子の かけらは もう 使えないので、かわりに 万能かけらを わたす（uf：万能に かえるときの 数）
  function addFrag(id, n, uf = n) {
    const d = Game.S.dex[id];
    if ((d.star || 0) >= 5) { X().ufrag += uf; return `🧩万能かけらを ${uf}こ 手に入れた（いま ${X().ufrag}こ・${sp(id).name}は もう 凸MAX）`; }
    d.frag = (d.frag || 0) + n; return `${sp(id).name} の かけらを ${n}こ 手に入れた（いま ${d.frag}こ）`;
  }
  // 前に たまった 凸MAXの子の かけら：3こで 万能かけら 1こ。id を わたさなければ ぜんぶ まとめて
  const FRAG_EX = 3;
  const exchangeable = id => (id ? [id] : Object.keys(Game.S.dex)).filter(i => { const d = Game.S.dex[i]; return sp(i) && (d.star || 0) >= 5 && (d.frag || 0) >= FRAG_EX; }).reduce((a, i) => a + Math.floor(Game.S.dex[i].frag / FRAG_EX), 0);
  function exchange(id) {
    const n = exchangeable(id); if (!n) return 0;
    for (const i of id ? [id] : Object.keys(Game.S.dex)) if (exchangeable(i)) Game.S.dex[i].frag %= FRAG_EX;
    X().ufrag += n; Game.save(); Sfx.play('win'); Game.toast(`🧩 万能かけら ${n}こに なった！（いま ${X().ufrag}こ）`, 2400);
    return n;
  }
  function limitBreak(id) {
    const d = Game.S.dex[id], i = lbInfo(id);
    if (i.max) { Game.toast('もう 凸MAX だ！'); return false; }
    if (i.frag + i.uf < i.cost) { Game.toast(`かけらが たりない（${sp(id).name}のかけら ${i.frag}＋万能 ${i.uf} / ${i.cost}こ）`); Sfx.play('bad'); return false; }
    const useOwn = Math.min(i.frag, i.cost), useU = i.cost - useOwn;
    if (!confirm(`${sp(id).name} を 限界突破する？\n${sp(id).name}のかけら ${useOwn}こ${useU ? `＋ 万能かけら ${useU}こ` : ''} を使って ${i.star + 1 >= 5 ? '凸MAX' : '凸' + (i.star + 1)} に なる（ぜんぶの 強さ +7%）`)) return false;
    d.frag -= useOwn; X().ufrag -= useU; d.star = i.star + 1;
    Game.save(); Sfx.play('win'); Game.toast(`${sp(id).name} が ${d.star >= 5 ? '凸MAX' : '凸' + d.star} に なった！`); Meta.check(); Meta.sync();
    return true;
  }

  // ---------- 図鑑コンプ報酬 ----------
  function groups() {
    const all = DATA.SPECIES.filter(s => s.home !== 'event' && !s.gacha);
    const G = DATA.AREAS.map(a => ({ id: 'area_' + a.id, name: `${a.name}の なかま`, list: all.filter(s => s.home === a.id), r: { gold: 1000, ufrag: 5, gems: 100 } }));
    for (const [e, n] of [['fire', '火'], ['leaf', '草'], ['water', '水'], ['none', '無']]) G.push({ id: 'el_' + e, name: `${n}の なかま ぜんぶ`, list: all.filter(s => s.el === e), r: { gold: 2000, ufrag: 8, charm: 1, gems: 150 } });
    G.push({ id: 'legend', name: '★4（伝説）ぜんぶ', list: all.filter(s => s.rare >= 4), r: { gold: 3000, ufrag: 10, charm: 1, gems: 300 } });
    G.push({ id: 'gacha_all', name: '💎ガチャ限定 ぜんぶ', list: DATA.SPECIES.filter(s => s.gacha), r: { gold: 10000, ufrag: 30, charm: 1, gems: 1000 } });
    G.push({ id: 'full', name: '図鑑 ぜんぶ', list: all, r: { gold: 10000, ufrag: 30, charm: 2, gems: 1000 } });
    for (const t of DATA.EVENT_THEMES) G.push({ id: 'ev_' + t.theme, name: `🎉${t.name}の なかま`, list: t.species.map(sp).filter(Boolean), r: { gold: 2000, ufrag: 8, charm: 1, gems: 150 } });
    G.push({ id: 'shiny10', name: '色ちがい 10体', list: all, shiny: 10, r: { gold: 3000, charm: 1, gems: 300 } });
    return G;
  }
  function comp() {
    const x = X(), box = $('extBox'); box.innerHTML = ''; topClose(box);
    box.append(Game.el('h3', '', '🏆 図鑑コンプ報酬'), Game.el('p', 'hint', `なかまを そろえると ごほうび！ キラキラのお守り ${x.charm}/5（色ちがいが 出やすくなる）`));
    for (const g of groups()) {
      const have = g.shiny ? Object.values(Game.S.dex).filter(d => d.shiny).length : g.list.filter(s => Game.isRevived(s.id)).length, need = g.shiny || g.list.length;
      const done = have >= need, claimed = !!x.dexClaim[g.id];
      const rt = [g.r.gold && g.r.gold + 'G', g.r.gems && '💎' + g.r.gems, g.r.ufrag && '🧩' + g.r.ufrag, g.r.charm && 'お守り' + g.r.charm].filter(Boolean).join('・');
      const row = Game.el('div', 'mRow' + (claimed ? ' claimed' : done ? ' done' : ''), `<div><b>${g.name}</b><small>${Math.min(have, need)}/${need}　${rt}</small><i class="mbar"><i style="width:${Math.min(1, have / need) * 100}%"></i></i></div>`);
      const b = Game.el('button', done && !claimed ? 'big' : 'small', claimed ? '受けとった' : done ? '受けとる' : 'あと' + (need - have));
      b.disabled = !done || claimed;
      b.onclick = () => { x.dexClaim[g.id] = Date.now(); const got = give(g.r); Sfx.play('win'); Game.toast(got + ' を もらった！'); Meta.check(); comp(); };
      row.append(b); box.append(row);
    }
    const close = Game.el('button', '', 'とじる'); close.onclick = () => box.classList.remove('on'); box.append(close);
    box.classList.add('on');
  }

  // ---------- イベント画面 ----------
  function eventPanel() {
    const ev = active(); if (!ev) return;
    const s = evState(ev), box = $('extBox'); box.innerHTML = ''; topClose(box);
    const head = Art.img(ev.banner || 'ui/ev_' + ev.id);
    box.append(head ? Object.assign(Game.el('img', 'extHead'), { src: head.src }) : Game.el('h3', '', '🎉 ' + ev.name));
    const left = Math.max(0, Math.ceil((new Date(ev.end + 'T23:59:59') - Date.now()) / 864e5));
    box.append(Game.el('p', 'hint', `${ev.start.replace(/-/g, '/')} 〜 ${ev.end.replace(/-/g, '/')}（のこり ${left}日）<br>${ev.text}`));
    if (ev.omikuji) {
      const rd = kujiReady(ev), b = Game.el('button', rd ? 'big kujiBtn' : 'small', rd ? '⛩ きょうの おみくじを 引く' : '⛩ おみくじは また 明日！'); b.disabled = !rd; b.onclick = omikuji; box.append(b);
    }
    // 限定の恐竜
    const row0 = Game.el('div', 'evSp');
    for (const id of ev.species || []) {
      const c = sp(id); if (!c) continue;
      const rev = Game.isRevived(id), d = Game.S.dex[id], soon = !Art.has('creature/' + id);
      const it = Game.el('div', 'evSpOne' + (rev ? '' : ' unk'));
      const im = Game.el('img'); im.src = Art.thumb(rev ? Art.myURL(id) : Art.creatureURL(id)); im.loading = 'lazy';
      if (soon) it.append(Game.el('div', 'evSoon', '？')); else it.append(im);
      it.append(Game.el('small', '', `${'★'.repeat(c.grade)}<br><b>${rev || d || soon ? c.name : '？？？'}</b><br>${soon ? 'もうすぐ 登場！' : rev ? 'ふっかつ ずみ' : c.rare >= 4 ? 'めったに 出ない！' : 'どのエリアにも 出る'}`));
      row0.append(it);
    }
    box.append(row0);
    box.append(Game.el('p', 'evPts', `いまの ポイント <b>${s.pts}</b>pt <small>（クリーニング10・大成功+10・限定キャラ+30・バトル5・アジト10・ミッション20）</small>`));
    for (const r of ev.rewards) {
      const done = s.pts >= r.pts, got = !!s.got[r.pts];
      const name = [r.gems && '💎' + r.gems, r.gold && r.gold + 'G', r.ufrag && '🧩万能かけら ' + r.ufrag, r.stone && '🔮古代の石 ' + r.stone, r.charm && 'キラキラのお守り', r.title && '称号「' + ((META.title(r.title) || {}).name || '') + '」', r.look && '限定 着せかえ「' + (([...META.AVATARS, ...META.CARD_BGS].find(a => a.own === r.look) || {}).name || '') + '」'].filter(Boolean).join('・');
      const row = Game.el('div', 'mRow' + (got ? ' claimed' : done ? ' done' : ''), `<div><b>${r.pts}pt</b><small>${name}</small></div>`);
      const b = Game.el('button', done && !got ? 'big' : 'small', got ? '受けとった' : done ? '受けとる' : 'あと' + (r.pts - s.pts));
      b.disabled = !done || got;
      b.onclick = () => { s.got[r.pts] = Date.now(); const t = give(r); Sfx.play('win'); Game.toast(t + ' を もらった！'); Meta.check(); eventPanel(); };
      row.append(b); box.append(row);
    }
    const close = Game.el('button', '', 'とじる'); close.onclick = () => box.classList.remove('on'); box.append(close);
    box.classList.add('on');
  }

  // ---------- 友だちバトル ----------
  async function friendBattle(r, team) {
    const t = team.filter(x => Array.isArray(x) && sp(x[0])).slice(0, 3).map(([id, lv, star, sh]) => [id, Math.max(1, Math.min(99, Number(lv) || 1)), Math.max(0, Math.min(6, Number(star) || 0)), sh ? 1 : 0]);
    if (!t.length) { Game.toast('チームが 見つからない'); return; }
    if (!Game.S.team.length) { Game.toast('なかまが いないよ'); return; }
    const name = String(r.name || 'ともだち').slice(0, 8);
    if (!(await Col.prep({ name: `${name} の チーム`, team: t }))) return;
    Battle.start({ enemy: { name: `${name} の チーム`, team: t }, area: 'coast', friend: true }, async win => {
      progress('friend');
      if (win) {
        const x = X(), key = dayKey(); if (x.friend.date !== key) x.friend = { date: key, n: 0 };
        bump('friendWins');
        let extra = '';
        if (x.friend.n < 3) { x.friend.n++; Game.S.gold += 200; extra = '（友だちボーナス +200G。1日3回まで）'; }
        Game.save(); Meta.check();
        await Game.talk([`${name} の チームに 勝った！ ${extra}`], PROF);
      }
      Meta.ranking();
    });
  }

  // ---------- 博物館に出すもの ----------
  function museum() {
    museum.show();
    if (window.Weekly) Weekly.badge();
    setTimeout(async () => { await gemFix(); await settle(); await gifts(); loginBonus(); setTimeout(toshidama, 900); }, 400);
  }
  museum.show = () => {
    const ev = active(), b = $('evBanner');
    if (b) {
      const nx = ev ? null : next();
      b.style.display = ev || nx ? '' : 'none';
      b.classList.toggle('soon', !ev); b.classList.toggle('pic', !!ev && !!Art.img(ev.banner)); b.classList.toggle('ny', !!ev && ev.theme === 'newyear' && !Art.img(ev.banner));
      if (nx) {
        const [, m, d] = nx.start.split('-').map(Number);
        b.innerHTML = `<b>🗓 つぎのイベント「${nx.name}」</b><small>${m}/${d} から・限定の恐竜と 衣装が 手に入る</small>`;
        b.onclick = () => { Sfx.play('tap'); Game.toast(`「${nx.name}」は ${m}/${d} から！`); };
      }
      if (ev) {
        const art = Art.img(ev.banner || 'ui/ev_' + ev.id);
        b.innerHTML = art ? `<img src="${art.src}" alt="${ev.name}"><span>${kujiReady(ev) ? '⛩ おみくじ 引けるよ！　' : ''}${evState(ev).pts}pt</span>` : `<b>🎉 ${ev.name} 開催中！</b><small>${kujiReady(ev) ? '⛩ おみくじ 引けるよ！　' : ''}${evState(ev).pts}pt・タップで ごほうびを見る</small>`;
        b.onclick = () => { Sfx.play('tap'); eventPanel(); };
      }
    }
    const tb = $('goTower'); if (tb) tb.classList.toggle('locked', !towerOpen());
    badge();
  };
  // ダイヤの量を ふやした（12/7）とき、それまでの 記録から もらえなかった ぶんを 1回だけ わたす
  const OLD_LOGIN = [20, 20, 30, 30, 50, 50, 150];
  function gemFixCalc() {
    const st = Game.S.meta.st, x = X(), S = Game.S;
    const ok = Math.max(0, (st.cleans || 0) - (st.fails || 0)), great = st.great || 0;
    const wins = st.wins || 0, boss = Object.keys(S.cleared || {}).length;
    let login = 0; for (let i = 0; i < (x.login.n || 0); i++) login += LOGIN[i % 7].gems - OLD_LOGIN[i % 7];
    const rows = [
      ['クリーニング成功', ok, ok * 5], ['大成功ボーナス', great, great * 5], ['バトル勝利', wins, wins * 3], ['ボスに 勝った', boss, boss * 17],
      ['ログインボーナス', x.login.n || 0, login], ['毎日ミッション', st.missions || 0, (st.missions || 0) * 10], ['ミッション ぜんぶ', st.dailyAll || 0, (st.dailyAll || 0) * 20],
      ['協力バトル', (S.raid && S.raid.wins) || 0, ((S.raid && S.raid.wins) || 0) * 30], ['友だち対戦', (S.pvp && S.pvp.wins) || 0, ((S.pvp && S.pvp.wins) || 0) * 15],
    ].filter(r => r[2] > 0);
    return { rows, total: rows.reduce((a, r) => a + r[2], 0) };
  }
  // プレゼント：gifts.json に 書いたものを、その人が 次に 博物館に きたとき 1回だけ わたす
  // [{ id, to: 'all' か プレイヤーIDの 配列, msg, items: { gems, gold, ufrag, charm, stone } }]
  // 古代の石（stone）を 入れる ときは to では なく ids に IDの 配列を 書く（古い 画面を 開いたままの 人が、石だけ もらえずに 終わるのを ふせぐ）
  let giftBusy = false;
  async function gifts() {
    if (giftBusy || !Game.S.intro || !Game.S.meta.flags.tutorial) return;
    giftBusy = true;
    try {
      const r = await fetch('gifts.json', { cache: 'no-cache' }); if (!r.ok) return;
      const list = await r.json(); if (!Array.isArray(list)) return;
      const f = Game.S.meta.flags, me = Game.S.meta.id;
      for (const g of list) {
        if (!g || !g.id || f['gift_' + g.id] || !$('museum').classList.contains('on')) continue;
        if (!(g.to === 'all' || [g.to, g.ids].some(l => Array.isArray(l) && l.includes(me)))) continue;
        const it = g.items || {}, n = k => Math.max(0, Math.min(100000, Number(it[k]) || 0));
        f['gift_' + g.id] = Date.now();
        const got = give({ gems: n('gems'), gold: n('gold'), ufrag: n('ufrag'), charm: Math.min(5, n('charm')), stone: n('stone') });
        Game.save(); Sfx.play('win');
        await Game.talk(['🎁 プレゼントが とどいたよ！', String(g.msg || '').slice(0, 80), `${got} を うけとった！`].filter(Boolean));
      }
    } catch (e) {} finally { giftBusy = false; }
  }
  async function gemFix() {
    const f = Game.S.meta.flags;
    if (f.gemFix1 || !Game.S.intro || !f.tutorial || !$('museum').classList.contains('on')) return;
    const { rows, total } = gemFixCalc();
    f.gemFix1 = Date.now();
    Game.S.gems = (Game.S.gems || 0) + total; Game.save();
    const gm = $('gems'); if (gm) gm.textContent = Game.S.gems;
    if (!total) return;
    Sfx.play('win');
    await Game.talk(['💎 ダイヤを もらえる量が ふえたよ！', `今までの 記録から 計算して、ふえた ぶんの 💎${total}こ を とどけたよ。`, ...rows.reduce((L, r, i) => { const t = `${r[0]} ${r[1]}回→💎${r[2]}`; if (i % 2) L[L.length - 1] += '・' + t; else L.push(t); return L; }, [])]);
  }

  async function init() {
    X(); await loadEvents();
    // アプリに もどってきたときも プレゼントを 見る
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && $('museum').classList.contains('on')) setTimeout(gifts, 800); });
    $('goMission').onclick = () => { Sfx.play('tap'); missions(); };
    $('goTower').onclick = () => { if (!towerOpen()) { Game.toast('ささやきの森の ボスを たおすと 行けるようになる'); return; } Sfx.play('tap'); tower(); };
    $('compBtn').onclick = () => { Sfx.play('tap'); comp(); };
  }

  window.Ext = { addFrag, exchange, exchangeable, FRAG_EX, spOf, give, omikuji, toshidama, settle, _floor: f => floorTeam(f), gemFixCalc, eventRewards: rewardsOf, missingParts, init, active, next, events: () => EVENTS, table, goldMul, rollShiny, onClean, onBattle, tower, towerOpen, lbInfo, limitBreak, comp, missions, eventPanel, friendBattle, museum, X };
})();
