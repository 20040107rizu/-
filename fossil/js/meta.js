// プロフィール・称号・見た目・ランキング・引き継ぎ（ほかの端末やホーム画面のアプリへ続きを持っていく）
(function () {
  const $ = id => document.getElementById(id);
  const VERSION = 1;

  // ---------- 記録 ----------
  function rid() { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; let s = ''; const a = new Uint32Array(12); (crypto.getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 1e9)); for (const v of a) s += c[v % c.length]; return s; }
  function ensure() {
    const S = Game.S;
    S.meta = Object.assign({ id: rid(), name: '', avatar: 'player', cardBg: 'basic', frame: 'wood', partner: null, title: null, titles: {}, owned: {}, st: {}, flags: {}, days: { last: '', count: 0 }, goldMax: 0 }, S.meta || {});
    S.meta.st = S.meta.st || {}; S.meta.flags = S.meta.flags || {}; S.meta.titles = S.meta.titles || {}; S.meta.owned = S.meta.owned || {};
    return S.meta;
  }
  const P = () => Game.S.meta;
  function bump(k, n = 1) { const st = P().st; st[k] = (st[k] || 0) + n; }
  function flag(k) { if (!P().flags[k]) { P().flags[k] = Date.now(); Game.save(); check(); } }

  // 遊んだ日（その日の最初に1回）
  function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
  function login() { const m = P(); if (m.days.last !== today()) { m.days.last = today(); m.days.count++; Game.save(); } }

  // 称号の条件に使う数字をまとめる
  function model() {
    const S = Game.S, m = P();
    const sp = DATA.SPECIES, rev = sp.filter(s => Game.isRevived(s.id));
    const revEl = { fire: 0, leaf: 0, water: 0, none: 0 }, allEl = { fire: 0, leaf: 0, water: 0, none: 0 };
    for (const s of sp) { if (s.home === 'event' || s.gacha) continue; allEl[s.el]++; if (Game.isRevived(s.id)) revEl[s.el]++; }
    const team = S.team.map(id => DATA.species(id));
    const teamEl = team.length === 3 && team.every(t => t.el === team[0].el) ? team[0].el : null;
    m.goldMax = Math.max(m.goldMax || 0, S.gold);
    return {
      st: m.st, flags: m.flags, cleared: S.cleared, hardCleared: S.hardCleared || {}, ultraCleared: S.ultraCleared || {}, mythCleared: S.mythCleared || {}, revived: rev.length,
      revLegend: rev.filter(s => s.rare >= 4 && s.home !== 'event' && !s.gacha).length, allLegend: sp.filter(s => s.rare >= 4 && s.home !== 'event' && !s.gacha).length,
      evTitles: DATA.EVENT_THEMES.filter(e => m.flags[e.title[0]]).length, evRev: rev.filter(s => s.home === 'event').length, revEl, allEl,
      full: Object.values(S.dex).filter(d => DATA.PART_ORDER.every(p => d.parts[p] != null)).length,
      maxLv: Math.max(1, ...Object.values(S.dex).map(d => d.lv || 1)),
      teamEl, teamLegend: team.length === 3 && team.every(t => t.rare >= 4),
      goldMax: m.goldMax, shopAll: S.up.drill >= 2 && S.up.hammer >= 2 && S.up.radar >= 2 && S.up.time >= 2,
      days: m.days.count, titleCount: Object.keys(m.titles).length,
      gems: Object.keys(m.owned).filter(k => k.startsWith('gem_')).length,
      shiny: Object.values(S.dex).filter(d => d.shiny).length, maxStar: Math.max(0, ...Object.values(S.dex).map(d => d.star || 0)),
      towerBest: (S.ext && S.ext.tower && S.ext.tower.best) || 0, comps: S.ext ? Object.keys(S.ext.dexClaim || {}).length : 0,
      gemShopAll: META.AVATARS.filter(a => a.price).every(a => m.owned[a.id]),
    };
  }

  const TGEMS = [10, 20, 40, 80, 200, 500]; // 称号の ダイヤ
  // 新しくとれた称号を調べて、とれたら「称号ゲット！」を出す
  const queue = []; let showing = false;
  function check(silent) {
    const m = P(); if (!m) return [];
    const got = [];
    for (let loop = 0; loop < 3; loop++) { // 「称号を10こ」などは、とった数で増えるので何回か見る
      const M = model(); let more = false;
      for (const t of META.TITLES) if (!m.titles[t.id]) { let ok = false; try { ok = t.cond(M); } catch (e) {} if (ok) { m.titles[t.id] = Date.now(); got.push(t); more = true; } }
      if (!more) break;
    }
    if (got.length && !silent) { const gm = got.reduce((a, t) => a + TGEMS[t.tier || 0], 0); Game.S.gems = (Game.S.gems || 0) + gm; }
    if (got.length) { if (!m.title) m.title = got[got.length - 1].id; Game.save(); if (!silent) { queue.push(...got); popNext(); } sync(); }
    return got;
  }
  function popNext() {
    if (showing || !queue.length) return;
    // 会話やチュートリアルの最中はあとで
    const scr = document.querySelector('.screen.on');
    if (document.getElementById('talk').classList.contains('on') || (window.Tut && Tut.active) || !scr || /^(title|clean|battle|explore|opening)$/.test(scr.id) || document.getElementById('revive').classList.contains('on')) { setTimeout(popNext, 800); return; }
    showing = true;
    const t = queue.shift(), box = $('titleGet');
    const head = Art.img('ui/title_get');
    box.innerHTML = `<div class="tgHead">${head ? `<img src="${head.src}" alt="称号ゲット！">` : '称号ゲット！'}</div>`;
    box.append(plateEl(t, true), Game.el('p', 'tgDesc', t.desc), Game.el('p', 'tgDesc', `💎ダイヤ +${TGEMS[t.tier || 0]}`));
    // この称号で 使えるようになった見た目
    const looks = [...META.AVATARS.map(x => ['アバター', x]), ...META.CARD_BGS.map(x => ['カードの背景', x]), ...META.FRAMES.map(x => ['カードの枠', x])].filter(([, x]) => x.need === t.id);
    if (looks.length) box.append(Game.el('p', 'tgLook', '✨ 着せかえ が ふえた！<br>' + looks.map(([k, x]) => `${k}「${x.name}」`).join('<br>') + '<br><small>プロフィールの「着せかえ」で 変えられるよ</small>'));
    box.className = 'on'; Sfx.play('win');
    const close = () => { box.className = ''; box.onclick = null; showing = false; setTimeout(popNext, 250); };
    box.onclick = close; setTimeout(() => { if (showing && box.className === 'on') close(); }, looks.length ? 5000 : 2600);
  }
  // 称号の札（DOM）
  function plateEl(t, big) {
    const tp = Art.img('ui/tplate_' + t.tier), em = Art.img('icon/tt_' + t.cat);
    const e = Game.el('div', `tplate tier${t.tier}${big ? ' big' : ''}${tp ? ' art' : ''}${t.tier >= 4 ? ' god tt-' + t.id : ''}`, `${t.tier >= 4 ? '<i class="tpGlow"></i>' : ''}${em ? `<img class="tem" src="${em.src}" alt="">` : ''}<span>${t.name}</span>`);
    if (tp) { e.style.backgroundImage = `url(${tp.src})`; if (t.tier >= 4) e.style.setProperty('--tp', `url(${tp.src})`); }
    return e;
  }

  // ---------- 遊んだ記録（ゲームから呼ぶ） ----------
  function onClean(r) {
    const h = new Date().getHours();
    bump('cleans');
    if (h < 4) bump('night'); if (h >= 5 && h < 7) bump('morning');
    if (r.fail) { bump('fails'); P().st.streak = 0; }
    else {
      if (r.score >= 90) { bump('great'); P().st.streak = (P().st.streak || 0) + 1; P().st.bestStreak = Math.max(P().st.bestStreak || 0, P().st.streak); }
      else P().st.streak = 0;
      if (r.score >= 100) bump('perfect');
      if (r.score >= 90 && r.left >= 60) bump('speed60');
      if (r.score >= 90 && r.left >= 70) bump('speed70');
      if (r.left <= 3) bump('lastsec');
      if (r.score >= 90 && !r.xray) bump('noxrayGreat');
      if (!r.drill && r.hammer) bump('hammerOnly');
      if (!r.hammer && r.drill) bump('drillOnly');
      if (r.health >= 0.999) bump('noHurt');
      if (r.rare >= 3) bump('rare3ok');
      if (r.rare >= 4) bump('rare4ok');
      if (r.rare >= 4 && r.score >= 90) bump('rare4great');
      P().st.best = Math.max(P().st.best || 0, r.score);
    }
    if (window.Ext) Ext.onClean(r);
    Game.save(); check();
  }
  function onBattle(r) {
    if (r.win === true) {
      bump('wins'); bump('ko', r.ko || 0); if (r.gold) bump('earned', r.gold);
      if (!r.lost) bump('flawless'); if (r.alive === 1) bump('comeback'); if (r.turns <= 2) bump('quick');
      if (r.myth && r.boss) { bump('mythWins'); if (!r.lost) bump('mythSafe'); if (r.turns <= 8) bump('mythFast'); } // 神話ハードの ボス
    } else if (r.win === false) bump('loses'); else bump('runs');
    if (window.Ext) Ext.onBattle(r);
    Game.save(); check();
  }

  // ---------- プロフィールカード（キャンバスに描く。ランキングの人のカードにも使う） ----------
  const CW = 600, CH = 900;
  function cardData(m) {
    m = m || P();
    const M = model();
    const partner = m.partner || Game.S.team[0] || null, pd = partner && Game.S.dex[partner];
    return { name: m.name || 'たいいん', title: m.title, avatar: m.avatar, cardBg: m.cardBg, frame: m.frame, partner, partnerShiny: !!(pd && pd.shiny && pd.useShiny !== false),
      revived: M.revived, great: m.st.great || 0, wins: m.st.wins || 0, titles: Object.keys(m.titles).length, best: m.st.best || 0, id: m.id,
      tower: M.towerBest, shiny: M.shiny };
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  let cardsAsked = 0;
  async function drawCard(canvas, d) {
    const SC = 2; canvas.width = CW * SC; canvas.height = CH * SC;
    const g = canvas.getContext('2d'); g.setTransform(SC, 0, 0, SC, 0, 0);
    const need = [`card/bg_${d.cardBg}`, `card/frame_${d.frame}`, (META.AVATARS.find(a => a.id === d.avatar) || META.AVATARS[0]).key];
    if (d.partner) need.push('creature/' + d.partner, 'creature_shiny/' + d.partner);
    const gem = (META.AVATARS.find(a => a.id === d.avatar) || {}).gem; if (gem) need.push('card/sparkle');
    const t = d.title && META.title(d.title); if (t) need.push('ui/tplate_' + t.tier, 'icon/tt_' + t.cat);
    await Art.need(need);
    const F = (w, px) => `${w} ${px}px "M PLUS Rounded 1c", sans-serif`;
    // 背景
    g.save(); roundRect(g, 0, 0, CW, CH, 36); g.clip();
    const bgA = Art.img('card/bg_' + d.cardBg), bgD = META.CARD_BGS.find(b => b.id === d.cardBg) || META.CARD_BGS[0];
    if (bgA) { const k = Math.max(CW / bgA.width, CH / bgA.height); g.drawImage(bgA, (CW - bgA.width * k) / 2, (CH - bgA.height * k) / 2, bgA.width * k, bgA.height * k); }
    else { const gr = g.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, bgD.color[0]); gr.addColorStop(1, bgD.color[1]); g.fillStyle = gr; g.fillRect(0, 0, CW, CH); }
    // キャラ（アバター）と パートナー
    const av = Art.img((META.AVATARS.find(a => a.id === d.avatar) || META.AVATARS[0]).key) || Art.img('chara/player');
    const pc = d.partner && (d.partnerShiny ? Art.shinyCanvas(d.partner) : Art.img('creature/' + d.partner));
    g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.ellipse(CW / 2, 562, 230, 30, 0, 0, 7); g.fill();
    if (pc) g.drawImage(pc, 236, 262, 300, 300);
    if (av) g.drawImage(av, 40, 250, 330, 330);
    const sp = gem && Art.img('card/sparkle'); if (sp) g.drawImage(sp, 0, 120, CW, CW); // キラキラ衣装は 光のつぶを重ねる
    // 名前
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = F(900, 46); g.lineWidth = 12; g.strokeStyle = '#3a2008'; g.lineJoin = 'round'; g.strokeText(d.name, CW / 2, 150); g.fillStyle = '#fff8ea'; g.fillText(d.name, CW / 2, 150);
    // 称号の札
    if (t) {
      const tp = Art.img('ui/tplate_' + t.tier), em = Art.img('icon/tt_' + t.cat);
      const god = tp && t.tier >= 4, PW = god ? 372 : 420, PH = 84, px = (CW - PW) / 2, py = god ? 207 : 186; // 神話は 冠・炎が 名前に かからないよう 小さく 下へ
      const GH = god ? PW * tp.height / tp.width : 0, GC = t.tier === 5 ? 0.621 : 0.578; // GC：黒い ところの まん中（上から）
      if (god) g.drawImage(tp, px, py + PH / 2 - GH * GC, PW, GH);
      else if (tp) g.drawImage(tp, px, py, PW, PH);
      else if (t.tier >= 4) { // 神話：黒い 札に 金の ふち
        const top = t.tier === 5, gr = g.createLinearGradient(px, 0, px + PW, 0); (top ? ['#3a0a5a', '#7a0a1a', '#8a4a00', '#0a4a3a', '#0a2a6a'] : ['#1a0408', '#6a1408', '#1a0408']).forEach((c, i, l) => gr.addColorStop(i / (l.length - 1), c));
        const gd = g.createLinearGradient(0, py, 0, py + PH); gd.addColorStop(0, '#fff3b0'); gd.addColorStop(0.5, '#ffb81a'); gd.addColorStop(1, '#a85a00');
        g.save(); g.shadowColor = top ? '#ffe27a' : '#ff7a1a'; g.shadowBlur = top ? 34 : 24; g.fillStyle = gr; roundRect(g, px, py + 8, PW, PH - 16, 18); g.fill(); g.restore();
        g.lineWidth = 6; g.strokeStyle = gd; g.stroke();
      }
      else { const c = ['#c98a4a', '#d8dee6', '#ffd23a', '#ff9ad5'][t.tier]; g.fillStyle = c; roundRect(g, px, py + 10, PW, PH - 20, 30); g.fill(); g.lineWidth = 5; g.strokeStyle = '#3a2008'; g.stroke(); }
      if (em) g.drawImage(em, px + (god ? 56 : 18), py + (god ? 20 : 14), PH - (god ? 40 : 28), PH - (god ? 40 : 28));
      let fs = 32; g.font = F(900, fs); const maxW = PW * (god ? 0.54 : tp ? 0.56 : 0.7); while (fs > 16 && g.measureText(t.name).width > maxW) g.font = F(900, --fs);
      const ty = py + PH / 2 + 2, tx = CW / 2 + (god && em ? 28 : em ? 14 : 0);
      if (t.tier >= 4) { g.lineWidth = 7; g.strokeStyle = '#2a0600'; g.strokeText(t.name, tx, ty); g.fillStyle = '#ffe9a0'; } else g.fillStyle = '#3a2008';
      g.fillText(t.name, tx, ty);
    }
    // 数字
    const rows = [['ふっかつ', `${d.revived}/${DATA.SPECIES.length}`], ['大成功', d.great], ['バトル勝利', d.wins], ['称号', `${d.titles}/${META.TITLES.length}`]];
    // 枠の 四すみの かざりに かからないよう、まん中に 1列で ならべる
    g.fillStyle = 'rgba(255,248,234,0.92)'; roundRect(g, 56, 592, CW - 112, 124, 24); g.fill(); g.lineWidth = 4; g.strokeStyle = '#3a2008'; g.stroke();
    rows.forEach(([k, v], i) => {
      const x = 56 + (CW - 112) / 8 * (i * 2 + 1);
      g.textAlign = 'center'; g.font = F(800, 19); g.fillStyle = '#7a5a3a'; g.fillText(k, x, 628);
      const sv = String(v); g.font = F(900, sv.length > 5 ? 26 : 34); g.fillStyle = '#3a2008'; g.fillText(sv, x, 676);
    });
    g.textAlign = 'center'; g.font = F(800, 17); g.lineWidth = 5; g.strokeStyle = 'rgba(40,20,6,0.7)'; g.strokeText('化石発掘隊　ID ' + (d.id || ''), CW / 2, 742); g.fillStyle = '#fff8ea'; g.fillText('化石発掘隊　ID ' + (d.id || ''), CW / 2, 742);
    g.restore();
    // 枠
    const fr = Art.img('card/frame_' + d.frame), frD = META.FRAMES.find(f => f.id === d.frame) || META.FRAMES[0];
    if (fr) g.drawImage(fr, 0, 0, CW, CH);
    else { g.lineWidth = 18; g.strokeStyle = frD.color; roundRect(g, 9, 9, CW - 18, CH - 18, 30); g.stroke(); g.lineWidth = 4; g.strokeStyle = '#3a2008'; roundRect(g, 1, 1, CW - 2, CH - 2, 36); g.stroke(); }
    return canvas;
  }

  // ---------- プロフィール画面 ----------
  let tab = 'titles';
  const owned = need => !need || !!P().titles[need];
  async function profile(goTab) {
    if (goTab) tab = goTab;
    check(); Game.show('profile');
    Art.when('bg/profile', bg => $('profile').style.backgroundImage = `url(${bg.src})`);
    await drawCard($('myCard'), cardData());
    renderTab();
  }
  function renderTab() {
    document.querySelectorAll('#profile .tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    const box = $('profBody'); box.innerHTML = '';
    const m = P();
    if (tab === 'titles') {
      box.append(Game.el('p', 'hint', `あつめた称号 ${Object.keys(m.titles).length}/${META.TITLES.length}。タップでカードにつける`));
      for (const t of META.TITLES) {
        const has = !!m.titles[t.id];
        const row = Game.el('button', 'titleRow' + (has ? '' : ' locked') + (m.title === t.id ? ' on' : ''));
        if (has) row.append(plateEl(t)); else row.append(Game.el('div', 'tplate tier' + t.tier + (t.tier >= 4 ? ' god' : '') + ' unk', '<span>？？？</span>'));
        row.append(Game.el('small', '', (has ? '' : '🔒 ') + t.desc));
        row.onclick = () => { if (!has) { Game.toast('まだ とれていない称号'); return; } m.title = t.id; Game.save(); Sfx.play('tap'); sync(); profile(); };
        box.append(row);
      }
    } else {
      box.append(Game.el('p', 'hint', 'タップで 着がえる・<b>長押しで 手に入れ方</b>'));
      const sect = (name, list, cur, set, img) => {
        box.append(Game.el('h3', '', name));
        const grid = Game.el('div', 'lookGrid');
        for (const it of list) {
          const ok = it.own ? !!m.owned[it.own] : owned(it.need);
          const b = Game.el('button', 'look' + (cur === it.id ? ' on' : '') + (ok ? '' : ' locked'));
          const src = img(it);
          b.innerHTML = `${src ? `<img src="${src}" alt="">` : `<i class="sw" style="background:${it.swatch}"></i>`}<small>${ok ? it.name : it.own ? '🎉 イベント' : '🔒 ' + (META.title(it.need) || {}).name}</small>`;
          b.onclick = () => { if (!ok) { Game.toast(it.own ? 'イベントの ごほうびで 手に入る' : `称号「${(META.title(it.need) || {}).name}」で 使えるようになる`); return; } set(it.id); m.flags.dressup = m.flags.dressup || Date.now(); Game.save(); Sfx.play('tap'); check(); sync(); profile(); };
          if (window.Col && !it.mate) Col.longPress(b, () => lookInfo(it, ok, src));
          grid.append(b);
        }
        box.append(grid);
      };
      const cards = [...META.CARD_BGS.map(b => 'card/bg_' + b.id), ...META.FRAMES.map(f => 'card/frame_' + f.id)]; // カードの 絵は この 画面を ひらいた ときに 読む
      if (Date.now() - cardsAsked > 5000 && cards.some(k => Art.has(k) && !Art.img(k))) { cardsAsked = Date.now(); Art.need(cards).then(() => { if (tab === 'looks' && $('profile').classList.contains('on')) profile(); }); }
      sect('アバター', META.AVATARS.filter(a => !a.gem), m.avatar, v => m.avatar = v, it => (Art.img(it.key) || Art.img('chara/player') || {}).src);
      gemSect(box, m);
      sect('カードの背景', META.CARD_BGS.map(b => ({ ...b, swatch: `linear-gradient(${b.color[0]},${b.color[1]})` })), m.cardBg, v => m.cardBg = v, it => (Art.img('card/bg_' + it.id) || {}).src);
      sect('カードの枠', META.FRAMES.map(f => ({ ...f, swatch: f.color })), m.frame, v => m.frame = v, it => (Art.img('card/frame_' + it.id) || {}).src);
      const mates = DATA.SPECIES.filter(s => Game.isRevived(s.id)).map(s => ({ id: s.id, name: s.name, need: null, mate: true }));
      if (mates.length) sect('いっしょに写る なかま', mates, m.partner || Game.S.team[0], v => m.partner = v, it => Art.thumb(Art.creatureURL(it.id)));
    }
  }
  // キラキラ衣装: お金で買うもの・称号で使えるもの。絵が入っていない衣装は まだ出さない
  function gemSect(box, m) {
    const list = META.AVATARS.filter(a => a.gem && Art.img(a.key));
    if (!list.length) return;
    box.append(Game.el('h3', 'gemHead', `💎 キラキラ衣装 <small>（${Object.keys(m.owned).filter(k => k.startsWith('gem_')).length}/${META.AVATARS.filter(a => a.price).length}着・もちきん ${Game.S.gold}G）</small>`));
    const grid = Game.el('div', 'lookGrid gems');
    for (const it of list) {
      const ok = it.price ? !!m.owned[it.id] : owned(it.need);
      const label = ok ? it.name : it.price ? `💰${it.price}G` : '🔒 ' + (META.title(it.need) || {}).name;
      const b = Game.el('button', 'look gem' + (m.avatar === it.id ? ' on' : '') + (ok ? '' : ' locked') + (!ok && it.price ? ' buy' : ''), `<img src="${Art.img(it.key).src}" alt=""><small>${label}</small>`);
      b.onclick = () => {
        if (ok) { m.avatar = it.id; m.flags.dressup = m.flags.dressup || Date.now(); Game.save(); Sfx.play('tap'); sync(); profile(); return; }
        if (!it.price) { Game.toast(`称号「${(META.title(it.need) || {}).name}」で 着られるようになる`); return; }
        if (Game.S.gold < it.price) { Game.toast(`お金が たりない（あと ${it.price - Game.S.gold}G）`); Sfx.play('bad'); return; }
        if (!confirm(`「${it.name}」を ${it.price}G で 買う？`)) return;
        Game.S.gold -= it.price; m.owned[it.id] = Date.now(); m.avatar = it.id; Game.save(); Sfx.play('found');
        Game.toast(`${it.name} を 手に入れた！`); check(); sync(); profile();
      };
      if (window.Col) Col.longPress(b, () => lookInfo(it, ok, Art.img(it.key).src));
      grid.append(b);
    }
    box.append(grid);
  }
  // 着せかえを 長押し：どうやって 手に入れたか（持っていないものは 手に入れ方）
  const day = t => { const d = new Date(t); return isFinite(d) ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日` : ''; };
  function lookHow(it, ok) {
    const m = P();
    if (it.price) return ok ? [`キラキラ衣装を ${it.price}G で 買った`, m.owned[it.id]] : [`${it.price}G で 買える`];
    if (it.own) {
      const ev = DATA.EVENT_THEMES.find(e => e.theme === it.event) || {};
      const r = ev.theme && window.Ext && Ext.eventRewards ? Ext.eventRewards(ev).find(x => x.look === it.own) : null;
      const how = `イベント「${ev.name || 'イベント'}」で${r ? ` ${r.pts}ポイント あつめて` : ''} もらった`;
      return ok ? [how, m.owned[it.own]] : [how.replace('もらった', 'もらえる')];
    }
    if (!it.need) return ok ? ['はじめから 持っている'] : [''];
    const t = META.title(it.need) || {};
    const how = `称号「${t.name || it.need}」${t.desc ? `（${t.desc}）` : ''}`;
    return ok ? [how + 'を とって 手に入れた', m.titles[it.need] || m.flags[it.need]] : [how + 'を とると 手に入る'];
  }
  function lookInfo(it, ok, src) {
    const [how, when] = lookHow(it, ok);
    const o = Game.el('div', 'lookInfo', `<div class="lookInfoBox">${src ? `<img src="${src}" alt="">` : it.swatch ? `<i class="sw" style="background:${it.swatch}"></i>` : ''}<b>${esc(it.name)}</b><p>${ok ? '✅ ' : '🔒 '}${esc(how)}</p>${ok && when ? `<small>${day(when)} に 手に入れた</small>` : ''}<button class="small">とじる</button></div>`);
    o.onclick = e => { if (e.target === o || e.target.tagName === 'BUTTON') o.remove(); };
    document.body.append(o); Sfx.play('tap');
  }
  function rename() {
    const v = prompt('名前（8文字まで）', P().name || '');
    if (v == null) return;
    const n = v.trim().slice(0, 8); if (!n) return;
    P().name = n; Game.save(); sync(); profile();
  }
  // カードを画像にして保存・送る
  async function share() {
    const c = await drawCard(document.createElement('canvas'), cardData());
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    flag('share');
    const file = new File([blob], 'kaseki-card.png', { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: '化石発掘隊', text: `化石発掘隊で ${cardData().revived}体 ふっかつさせたよ！` }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'kaseki-card.png'; a.click();
    Game.toast('カードの画像を 保存したよ');
  }

  // ---------- ランキング（Google スプレッドシートに記録。マスターリーグと同じしくみ） ----------
  const RANK_URL = () => (window.CONFIG && CONFIG.RANKING_URL) || '';
  let lastSync = 0, syncT = null;
  function sync(now) {
    const url = RANK_URL(); if (!url.startsWith('https://') || !P() || !P().name) return;
    clearTimeout(syncT);
    const go = () => {
      lastSync = Date.now();
      const d = cardData();
      if (!rankOK(d)) return; // ちゃんと遊んでいる人だけ（発掘に2回以上 行って、2体以上 ふっかつ）
      // 友だちバトル用に チーム（id・Lv・限界突破・色ちがい）も送る
      const team = teamStr();
      const body = JSON.stringify({ playerId: d.id, name: d.name, title: d.title || '', avatar: d.avatar, cardBg: d.cardBg, frame: d.frame, partner: d.partner || '', partnerShiny: d.partnerShiny ? 1 : 0, revived: d.revived, great: d.great, wins: d.wins, titles: d.titles, best: d.best, digs: digsOf(P().st), tower: d.tower, shiny: d.shiny, team, version: VERSION });
      // text/plain で送ると、ブラウザの事前確認（CORS）が要らない
      fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body }).catch(() => {});
    };
    if (now || Date.now() - lastSync > 20000) go(); else syncT = setTimeout(go, 20000 - (Date.now() - lastSync));
  }
  // ランキングに のせる 条件：発掘に 2回以上 行って、2体以上 ふっかつ させた人
  const digsOf = st => Math.max((st && st.explores) || 0, 0);
  function rankOK(d) { return d.revived >= 2 && digsOf(P().st) >= 2; }
  const BOARDS = [['revived', 'ふっかつ', '体'], ['great', '大成功', '回'], ['wins', 'バトル', '勝'], ['tower', 'アジト', '階'], ['shiny', '色ちがい', '体'], ['titles', '称号', 'こ']];
  let board = 'revived', rows = null;
  async function ranking() {
    Game.show('ranking');
    Art.when('bg/ranking', bg => $('ranking').style.backgroundImage = `url(${bg.src})`);
    const box = $('rankList');
    if (!RANK_URL().startsWith('https://')) { box.innerHTML = '<p class="hint">ランキングは じゅんび中です。もうすぐ 友だちと競争できるよ！</p>'; renderBoards(); return; }
    flag('rank');
    if (!P().name) { box.innerHTML = '<p class="hint">プロフィールで 名前をつけると ランキングにのるよ</p>'; }
    sync(true);
    box.innerHTML = '<p class="hint">よみこみ中…</p>'; renderBoards();
    try { const r = await fetch(RANK_URL()); const j = await r.json(); rows = (j.rows || []).filter(x => x && x.playerId); }
    catch (e) { box.innerHTML = '<p class="hint">ランキングを よみこめなかった。電波のいい所で もう一度ひらいてね</p>'; return; }
    // 自分の行は いまの記録でうわがき（送ったばかりで まだ反映されていなくても正しく出す）
    const me = cardData(); rows = rows.filter(x => x.playerId !== me.id); if (P().name) rows.push({ playerId: me.id, ...me, digs: digsOf(P().st), title: me.title || '', team: teamStr() });
    renderRank();
  }
  function renderBoards() {
    const t = $('rankTabs'); t.innerHTML = '';
    for (const [k, name] of BOARDS) { const b = Game.el('button', k === board ? 'on' : '', name); b.onclick = () => { board = k; Sfx.play('tap'); renderBoards(); if (rows) renderRank(); }; t.append(b); }
  }
  function renderRank() {
    const box = $('rankList'); box.innerHTML = '';
    const unit = BOARDS.find(b => b[0] === board)[2];
    const list = rows.filter(r => (Number(r.revived) || 0) >= 2 && (Number(r.digs) || 0) >= 2).sort((a, b) => (Number(b[board]) || 0) - (Number(a[board]) || 0));
    if (!list.length) { box.innerHTML = '<p class="hint">まだ だれも のっていない<br><small>（発掘に 2回以上 行って、2体以上 ふっかつさせると のるよ）</small></p>'; return; }
    let rank = 0, prev = null;
    list.forEach((r, i) => {
      const v = Number(r[board]) || 0; if (v !== prev) { rank = i + 1; prev = v; }
      const mine = r.playerId === P().id;
      const medal = rank <= 3 && Art.img('ui/rank_' + rank);
      const av = Art.img((META.AVATARS.find(a => a.id === r.avatar) || META.AVATARS[0]).key) || Art.img('chara/player');
      const t = r.title && META.title(r.title);
      const row = Game.el('button', 'rankRow' + (mine ? ' me' : '') + (rank <= 3 ? ' top' + rank : ''));
      row.innerHTML = `<span class="rk">${medal ? `<img src="${medal.src}" alt="${rank}位">` : rank}</span>${av ? `<img class="av" src="${av.src}" alt="">` : ''}<span class="who"><b>${esc(r.name)}</b></span><span class="val">${v}<small>${unit}</small></span>`;
      if (t) row.querySelector('.who').append(plateEl(t));
      row.onclick = () => showCard(r);
      Col.longPress(row, () => Col.friendTeam(r)); // 長押しで その人の 恐竜を 見る
      box.append(row);
    });
  }
  // もっている恐竜を 短い文字に（恐竜の id の 順で 1体 1ビット）。['#o', 文字, 恐竜リストの しるし]
  const spIds = () => DATA.ID_LIST;
  const listSig = ids => { let h = 0; for (const c of ids.join(',')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36).slice(-4); };
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function teamStr() { return JSON.stringify([...Game.S.team.slice(0, 3).filter(id => Game.S.dex[id]).map(id => { const x = Game.S.dex[id]; return [id, x.lv, x.star || 0, x.shiny && x.useShiny !== false ? 1 : 0]; }), ownedPack(), ...[window.Room && Room.pack()].filter(Boolean)]); }
  function ownedPack() {
    const ids = spIds();
    const bits = ok => { let out = ''; for (let i = 0; i < ids.length; i += 6) { let v = 0; for (let j = 0; j < 6; j++) if (ids[i + j] && ok(ids[i + j])) v |= 1 << j; out += B64[v]; } return out; };
    // 4つめ：色ちがいを もっている 恐竜
    return ['#o', bits(Game.isRevived), listSig(ids), bits(id => Game.isRevived(id) && !!Game.S.dex[id].shiny)];
  }
  function ownedUnpack(team) {
    const o = Array.isArray(team) && team.find(x => Array.isArray(x) && x[0] === '#o');
    if (!o) return null;
    const ids = spIds(); if (!DATA.ID_CUTS.some(n => o[2] === listSig(ids.slice(0, n)))) return 'old'; // 恐竜が ふえる 前の データも そのまま 読める
    const read = s => { s = String(s || ''); const got = []; for (let i = 0; i < ids.length; i++) { const v = B64.indexOf(s[(i / 6) | 0]); if (v >= 0 && (v >> (i % 6)) & 1) got.push(ids[i]); } return got; };
    const got = read(o[1]); got.shiny = read(o[3]);
    return got;
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  async function showCard(r) {
    Sfx.play('tap');
    const box = $('cardView'); box.innerHTML = ''; const c = Game.el('canvas', 'bigCard'); box.append(c, Game.el('p', 'hint', 'タップでとじる'));
    box.classList.add('on'); box.onclick = () => box.classList.remove('on');
    const n = k => Number(r[k]) || 0;
    // 友だちのチームと バトル（自分いがい）
    let team = null; try { team = JSON.parse(r.team || 'null'); } catch (e) {}
    if (window.Col) {
      const ob = Game.el('button', 'big', `🦖 ${esc(String(r.name || '').slice(0, 8))} の 恐竜を 見る`);
      ob.onclick = e => { e.stopPropagation(); box.classList.remove('on'); Col.friendTeam(r); };
      box.insertBefore(ob, box.lastChild);
    }
    if (Array.isArray(team) && team.length && r.playerId !== P().id && window.Ext) {
      const fb = Game.el('button', 'big', `⚔ ${esc(String(r.name || '').slice(0, 8))} の チームと たたかう`);
      fb.onclick = e => { e.stopPropagation(); box.classList.remove('on'); Ext.friendBattle(r, team); };
      box.insertBefore(fb, box.lastChild);
    }
    if (window.Room && Room.parse(r)) { const rb = Game.el('button', '', `🏛 ${esc(String(r.name || '').slice(0, 8))} の 展示室を 見る`); rb.onclick = e => { e.stopPropagation(); box.classList.remove('on'); Sfx.play('tap'); Room.view(r); }; box.insertBefore(rb, box.lastChild); }
    await drawCard(c, { name: String(r.name || '').slice(0, 8), title: r.title, avatar: r.avatar, cardBg: r.cardBg, frame: r.frame, partner: DATA.species(r.partner) ? r.partner : null, partnerShiny: Number(r.partnerShiny) === 1, revived: n('revived'), great: n('great'), wins: n('wins'), titles: n('titles'), id: r.playerId });
  }

  // ---------- 設定・引き継ぎ ----------
  const PFX = 'KASEKI1:';
  function exportCode() { const s = JSON.stringify(Game.S); return PFX + btoa(unescape(encodeURIComponent(s))); }
  function importCode(code) {
    code = String(code || '').trim().replace(/\s+/g, '');
    if (!code.startsWith(PFX)) throw new Error('code');
    const s = JSON.parse(decodeURIComponent(escape(atob(code.slice(PFX.length)))));
    if (!s || typeof s !== 'object' || !s.dex) throw new Error('data');
    return s;
  }
  function settings() {
    const box = $('settings'); box.innerHTML = '';
    box.append(Game.el('h3', '', '設定'));
    const b = (text, cls, fn) => { const e = Game.el('button', cls || '', text); e.onclick = fn; box.append(e); return e; };
    b('引き継ぎコードを出す', '', async () => {
      const code = exportCode();
      try { await navigator.clipboard.writeText(code); Game.toast('引き継ぎコードを コピーしたよ'); }
      catch (e) { prompt('このコードをコピーして、新しい方で「引き継ぎコードを入れる」に貼ってね', code); }
    });
    b('引き継ぎコードを入れる', '', () => transferIn());
    box.append(Game.el('p', 'hint', 'ホーム画面に追加するときは、Safari の共有ボタン（□に↑）→「ホーム画面に追加」。Safari で遊んでいたデータは、引き継ぎコードで ホーム画面のアプリに持っていけるよ。'));
    box.append(Game.el('p', 'hint', 'プレイヤーID：' + P().id));
    b('さいしょから やり直す', 'danger', () => { if (confirm('セーブデータを消して 最初からにする？（引き継ぎコードを出しておくと もどせるよ）')) { Game.reset(); location.reload(); } });
    b('とじる', 'big', () => box.classList.remove('on'));
    const cr = Game.lastCrash(); // 落ちた ばしょの 記録（開発者に 見せて もらう 用）
    if (cr) { const d = new Date(cr.t); box.append(Game.el('p', 'hint', `アプリが とじた記録：${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}　${cr.w.join(' → ')}`)); }
    box.classList.add('on');
  }
  function transferIn() {
    const v = prompt('引き継ぎコードを 貼りつけてね');
    if (!v) return;
    try {
      const s = importCode(v);
      if (!confirm(`「${(s.meta && s.meta.name) || 'たいいん'}」のデータ（ふっかつ ${Object.values(s.dex).filter(d => d.parts && d.parts.head != null).length}体）を この端末に入れる？\nいまのデータは 上書きされるよ。`)) return;
      Game.load(s); location.reload();
    } catch (e) { alert('コードが ちがうみたい。もう一度コピーしてね'); }
  }

  function init() {
    ensure(); login();
    // 前から遊んでいる人は 発掘に行った回数を クリーニングの回数から だいたいで入れておく
    if (P().st.explores == null) { P().st.explores = Math.ceil((P().st.cleans || 0) / 3); Game.save(); }
    $('goProfile').onclick = () => { Sfx.play('tap'); profile(); };
    $('goRank').onclick = () => { Sfx.play('tap'); ranking(); };
    $('goSettings').onclick = () => { Sfx.play('tap'); settings(); };
    $('renameBtn').onclick = rename;
    $('shareBtn').onclick = share;
    document.querySelectorAll('#profile .tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; Sfx.play('tap'); renderTab(); });
    // 前のセーブで もうとれている称号は、だまってつける（ゲットの演出は出さない）
    check(!Object.keys(P().titles).length && Game.S.intro);
    // スマホのブラウザがデータを消さないようにお願いする
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
  }

  window.Meta = { ownedUnpack, ownedPack, init, ensure, bump, flag, onClean, onBattle, check, sync, profile, ranking, settings, transferIn, plateEl, drawCard, cardData, exportCode, importCode };
})();
