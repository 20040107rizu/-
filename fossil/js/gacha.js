// ダイヤ・化石ガチャ・もちもの（化石の入った石）
// 石は アイテム欄（もちもの）に 入り、そこから 削ると 骨が 手に入る。色ちがいは 削るまで わからない
(function () {
  const $ = id => document.getElementById(id);
  const S = () => Game.S;
  window.GACHA_ART = ['gacha/bg', 'gacha/logo', 'gacha/machine', 'gacha/stone_1', 'gacha/stone_2', 'gacha/stone_3', 'gacha/stone_4', 'gacha/stone_5', 'gacha/rays', 'icon/diamond', 'icon/menu_gacha', 'icon/menu_bag',
    ...['fire', 'water', 'leaf', 'none'].flatMap(e => ['gacha/logo_' + e, 'gacha/bg_' + e, 'gacha/enter_' + e]), 'gacha/bg_all', 'gacha/logo_all', 'gacha/machine_all', 'gacha/bg_new', 'gacha/logo_new', 'gacha/bg_ny', 'gacha/logo_ny'];

  const COST1 = 50, COST10 = 450;
  const RATE = [[1, 50], [2, 32], [3, 13], [4, 3.5], [5, 1.5]]; // ★ と %
  const SHINY = 0.003;
  // イベント中は クリーニングと 同じ だけ 色ちがいが 出やすい
  const shinyMul = () => { const ev = window.Ext && Ext.active(); return (ev && ev.bonus && ev.bonus.shiny) || 1; };
  const PART_RATE = [['head', 70], ['body', 10], ['tail', 10], ['legs', 10]];
  const GNAME = { 1: 'ふつう', 2: 'ちょっとレア', 3: 'レア', 4: '伝説', 5: '神話級' };
  const GCOL = { 1: '#dfe6ee', 2: '#47a8ff', 3: '#ffc933', 4: '#ff4fd8', 5: 'rainbow' };

  function pool(g) {
    const ev = window.Ext && Ext.active(), evs = new Set(window.Ext ? Ext.spOf(ev) : []);
    return DATA.SPECIES.filter(s => (s.grade || s.rare) === g && (s.home !== 'event' || evs.has(s.id)));
  }
  // ---------- お正月 引き直しガチャ ----------
  // 1月1日だけ・1人1回。完全 無料（ユーザーと 決めた）。気に入るまで 何回でも 引き直せて、決めた 10こ だけ もらえる。毎回 ガチャ限定★5の 頭が 1つ かくてい。
  // S.ny = { y: 年, st: 'go' か 'done', cur: いまの 10こ, keep: キープの 10こ, n: 引いた 回数 }。決める 前に 日が かわっても つづきから できる
  const nyDay = (d = new Date()) => d.getMonth() === 0 && d.getDate() === 1;
  const nyYear = (d = new Date()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0);
  const nyGoing = () => !!(S().ny && S().ny.st === 'go');
  const nyDone = () => !!(S().ny && S().ny.st === 'done' && S().ny.y === nyYear());
  const nyShow = () => { if (nyGoing()) return true; const d = new Date(), ev = window.Ext && Ext.active(); return nyDay(d) || (d.getMonth() === 11 && !!ev && ev.theme === 'newyear'); };
  const nyStars = () => DATA.SPECIES.filter(s => s.gacha && s.grade === 5);
  function nyDraw() {
    const out = []; for (let i = 0; i < 9; i++) out.push(roll(1, 'ny'));
    const L = nyStars(), sp = L[Math.floor(Math.random() * L.length)], it = roll(5, 'ny'), d = S().dex[sp.id];
    it.sp = sp.id; it.grade = 5; it.part = 'head'; // かならず ふっかつ できる 頭。もう いる 子なら まだ ない 部位
    if (d && d.parts.head != null) { const m = DATA.PART_ORDER.filter(p => d.parts[p] == null); if (m.length) it.part = m[Math.floor(Math.random() * m.length)]; }
    out.push(it); const x = S().ny; x.cur = out; x.n = (x.n || 0) + 1; Game.save(); return out;
  }
  function nyStart() {
    if (!nyDay() || nyGoing() || nyDone()) return null;
    S().ny = { y: nyYear(), st: 'go', n: 0, cur: null, keep: null }; return nyDraw();
  }
  function nyTake(which) {
    const x = S().ny, got = x && x.st === 'go' && x[which]; if (!got) return null;
    S().items = (S().items || []).concat(got.map(r => ({ ...r, uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7) })));
    S().ny = { y: x.y, st: 'done', n: x.n }; const st = S().meta && S().meta.st; if (st) st.gacha = (st.gacha || 0) + 10;
    Game.save(); return got;
  }
  // けっかの 画面：引き直す・キープ・これに 決める
  function nyView(first) {
    return new Promise(done => {
      const box = $('gachaFx'), x = S().ny; if (!nyGoing() || !x.cur) return done();
      const nbg = Art.img('gacha/bg_ny'); if (nbg) box.style.background = `linear-gradient(#1a0306b0, #1a0306d8), url(${nbg.src}) center / cover`;
      const end = () => { box.className = ''; box.innerHTML = ''; box.style.background = ''; done(); };
      const fives = l => l.filter(r => r.grade === 5).map(r => DATA.species(r.sp).name).join('・');
      const draw = anim => {
        const cur = x.cur; box.innerHTML = ''; box.className = 'on res nyv' + (anim ? ' anim' : ''); box.onclick = null; box.scrollTop = 0;
        box.append(Game.el('h3', 'gresHead', `🎍 引き直しガチャ　${x.n}回目`));
        const grid = Game.el('div', 'gresGrid'); box.append(grid);
        cur.slice().sort((a, b) => b.grade - a.grade).forEach((r, i) => {
          const sp = DATA.species(r.sp), d = S().dex[r.sp], c = Game.el('div', 'gcard g' + r.grade); c.style.animationDelay = i * 35 + 'ms';
          c.innerHTML = `<img class="gstone" src="${stoneURL(r.grade)}"><img class="gsp" src="${Art.thumb(Art.creatureURL(r.sp))}">${!d || d.parts[r.part] == null ? '<i class="gnew">NEW</i>' : ''}<div>${stars(r.grade)}</div><b>${sp.name}</b><small>${DATA.PARTS[r.part].name}の化石</small>`; grid.append(c);
        });
        const same = x.keep === cur || (x.keep && x.keep[9] && cur[9] && x.keep[9].uid === cur[9].uid);
        box.append(Game.el('p', 'hint', '何回でも 引き直せるよ！ 長押しで くわしく見られる'));
        if (x.keep && !same) { const k = Game.el('div', 'nyKeep', `<b>📌 キープ中</b><small>★5：${fives(x.keep)}</small>`), kb = Game.el('button', 'small', 'キープの方に 決める'); kb.onclick = () => take('keep'); k.append(kb); box.append(k); }
        const row = Game.el('div', 'nyBtns'), re = Game.el('button', 'big', '🔄 引き直す'), kp = Game.el('button', 'small', same ? '📌 キープした！' : '📌 これを キープ'), ok = Game.el('button', 'big nyOk', '✅ これに 決める'), la = Game.el('button', 'small', 'あとで 決める');
        re.disabled = true; setTimeout(() => { re.disabled = false; }, 550); // れんだで 見のがさない ように
        re.onclick = async () => { if (re.disabled) return; re.disabled = true; const l = nyDraw(); await Art.ready(l.map(r => Art.thumb(Art.creatureURL(r.sp))), 2500); if (box.classList.contains('nyv')) draw(true); };
        kp.disabled = same; kp.onclick = () => { if (x.keep && !confirm('まえの キープと 入れかえる？')) return; Sfx.play('tap'); x.keep = cur; Game.save(); draw(); };
        ok.onclick = () => take('cur');
        la.onclick = () => { Sfx.play('tap'); Game.toast('けっかは とってあるよ。また ガチャ画面から つづきが できる'); end(); };
        row.append(re, ok, kp, la); box.append(row);
        if (anim) { const n = cur.filter(r => r.grade === 5).length; Sfx.tone(880, 0.2, 'square', 0.06); Sfx.tone(1320, 0.3, 'triangle', 0.06, 0.08); if (n > 1) { Sfx.tone(1568, 0.6, 'square', 0.06, 0.2); Game.toast(`★5が ${n}体！！`); } }
      };
      const take = which => {
        if (!confirm(`${which === 'keep' ? 'キープ中の' : 'いまの'} けっかに 決める？\n★5：${fives(x[which])}\n（決めると もう 引き直せないよ）`)) return;
        nyTake(which); Sfx.play('win'); Game.toast('石は もちものに 入ったよ。削ると 化石が 手に入る！', 2600); end();
      };
      draw(first);
    });
  }
  async function nyGo() {
    if (nyGoing()) { if (!S().ny.cur) nyDraw(); await Art.ready(S().ny.cur.map(r => Art.thumb(Art.creatureURL(r.sp))), 2500); await nyView(); }
    else {
      if (!nyDay()) { Game.toast('1月1日だけ 引けるよ！'); render(); return; }
      const res = nyStart(); if (!res) return;
      updateHead(); render(); await Art.need([...GACHA_ART, 'fx/ult_gold']); await play(res, () => nyView(true));
    }
    render(); updateHead(); if (window.Meta) Meta.check();
  }
  const pickW = list => { let r = Math.random() * list.reduce((a, x) => a + x[1], 0); for (const x of list) { r -= x[1]; if (r < 0) return x[0]; } return list[0][0]; };
  // ---------- ピックアップ（属性ごと） ----------
  // その属性が PICK の わりあいで 出る。★5は、その属性の 半分（STAR）が「今週の 目玉」（ガチャ限定★5。週がわり）
  const PICK = 0.75, STAR = 0.5;
  const BANNERS = [
    { id: 'all', tab: '全属性', name: '化石ガチャ' },
    { id: 'new', tab: '新キャラ', name: '新キャラガチャ', isNew: 1, col: ['#4a1078', '#0a0418', '#ff9af2'] }, // ★5は 新しい ガチャ限定40体だけ
    { id: 'ny', tab: '引き直し', name: 'お正月 引き直しガチャ', isNy: 1, col: ['#8a1018', '#2a0408', '#ffd24a'] }, // 1月1日だけ（ユーザーと 決めた）
    { id: 'fire', tab: '火', name: '炎の 化石ガチャ', col: ['#5a0f08', '#1a0504', '#ff7a2a'] },
    { id: 'water', tab: '水', name: '海の 化石ガチャ', col: ['#0a3a78', '#040c22', '#4fc3ff'] },
    { id: 'leaf', tab: '草', name: '森の 化石ガチャ', col: ['#14501e', '#04140a', '#7dff6a'] },
    { id: 'none', tab: '無', name: '大地の 化石ガチャ', col: ['#5a4218', '#140d04', '#ffd98a'] },
  ];
  const isEl = b => !!DATA.ELEMENTS[b], NEWS = () => DATA.SPECIES.filter(s => s.wave === 2);
  let banner = 'all';
  const limited = el => DATA.SPECIES.filter(s => s.gacha && s.el === el && s.grade === 5);
  function starOf(el, w = Weekly.weekNo()) { const l = limited(el); return l.length ? l[((w % l.length) + l.length) % l.length].id : null; }
  // ★g の 中で だれが どれだけ 出やすいか [[恐竜, 重み]…]（合計 1）
  function weights(g, bn = 'all') {
    const list = pool(g), base = l => { const W = l.reduce((a, s) => a + (s.gacha ? 3 : 1), 0) || 1; return l.map(s => [s, (s.gacha ? 3 : 1) / W]); };
    if (bn === 'new') return base(g === 5 ? list.filter(s => s.wave === 2) : list);
    const mine = list.filter(s => s.el === bn), rest = list.filter(s => s.el !== bn);
    if (bn === 'all' || !mine.length || !rest.length) return base(list);
    const star = g === 5 && mine.find(s => s.id === starOf(bn));
    const m = star && mine.length > 1 ? [[star, STAR], ...base(mine.filter(s => s !== star)).map(([s, w]) => [s, w * (1 - STAR)])] : base(mine);
    return [...m.map(([s, w]) => [s, w * PICK]), ...base(rest).map(([s, w]) => [s, w * (1 - PICK)])];
  }
  function roll(minG = 1, bn = 'all', noLim) { // noLim：ガチャ限定の ★5を 出さない（協力バトルの ごほうび）
    let g = pickW(RATE.filter(r => r[0] >= minG));
    let list = pool(g); while (!list.length && g > 1) list = pool(--g);
    // ガチャ限定は 同じ★の中で 出やすい（3倍）。ピックアップは その属性が 出やすい
    const sp = pickW(noLim && g === 5 ? weights(g, bn).filter(([s]) => !s.gacha) : weights(g, bn));
    // ガチャ限定で もう 頭が ある 恐竜は、まだ ない 部位が 出る
    let part = pickW(PART_RATE);
    if (sp.gacha) { const d = S().dex[sp.id]; if (d && d.parts[part] != null) { const m = DATA.PART_ORDER.filter(p => d.parts[p] == null); if (m.length) part = m[Math.floor(Math.random() * m.length)]; } }
    return { uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), sp: sp.id, part, grade: g, shiny: Math.random() < SHINY * shinyMul() ? 1 : 0, t: Date.now() };
  }
  function pull(n, bn = 'all') {
    const cost = n === 10 ? COST10 : COST1 * n;
    if ((S().gems || 0) < cost) return null;
    S().gems -= cost;
    const out = []; for (let i = 0; i < n; i++) out.push(roll(1, bn));
    if (n === 10 && !out.some(x => x.grade >= 3)) out[9] = roll(3, bn); // 10回は ★3以上 1つ かくてい
    S().items = (S().items || []).concat(out);
    const st = S().meta && S().meta.st; if (st) st.gacha = (st.gacha || 0) + n;
    Game.save();
    return out;
  }

  // ---------- 石の絵（ChatGPTの絵がなければ プログラムで描く） ----------
  const stoneCache = {};
  function stoneURL(g) {
    const f = Art.url('gacha/stone_' + g); if (f) return f; // もちものからも 使うので、まだ 読んで いなくても 本物の 絵を 出す
    if (stoneCache[g]) return stoneCache[g];
    const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d');
    const r = Art.rng(77 + g), pts = [];
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, d = 56 + r() * 12; pts.push([80 + Math.cos(a) * d, 86 + Math.sin(a) * d * 0.86]); }
    const col = GCOL[g] === 'rainbow' ? '#fff' : GCOL[g];
    x.shadowColor = col; x.shadowBlur = g >= 3 ? 26 : 12;
    const gr = x.createLinearGradient(0, 20, 0, 150); gr.addColorStop(0, '#9a8b7a'); gr.addColorStop(1, '#4b4036');
    x.fillStyle = gr; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.closePath(); x.fill();
    x.shadowBlur = 0; x.lineWidth = 4; x.strokeStyle = '#2a2018'; x.stroke();
    // ひびから 光が もれる
    const crack = (c2) => { x.strokeStyle = c2; x.lineWidth = 4; x.beginPath(); x.moveTo(52, 50); x.lineTo(70, 78); x.lineTo(62, 98); x.lineTo(84, 120); x.moveTo(70, 78); x.lineTo(100, 70); x.lineTo(112, 96); x.stroke(); };
    if (g === 5) { const rg = x.createLinearGradient(40, 40, 120, 130); ['#ff4f4f', '#ffd23f', '#4fff7a', '#4fc3ff', '#c44fff'].forEach((cc, i) => rg.addColorStop(i / 4, cc)); x.shadowColor = '#fff'; x.shadowBlur = 16; crack(rg); }
    else { x.shadowColor = col; x.shadowBlur = 14; crack(col); }
    return (stoneCache[g] = c.toDataURL());
  }
  const stars = g => Game.stars(g);

  // ---------- 演出 ----------
  // 1: 石が 落ちてくる → 2: ふるえて 光る（★が高いと 色が 変わる「昇格」） → タップで わる → 3: 光の柱・はじける → 4: 中身
  function play(res, after = reveal) {
    Art.ready(res.map(r => Art.creatureURL(r.sp)), 60000); // 中身の 絵を 先に 読んでおく
    return new Promise(done => {
      const top = Math.max(...res.map(r => r.grade));
      // どんでん返し：★5の ときに ときどき、★4の まま わらせて、そのあと ★5に 昇格する
      // twist: 何色の 石で 止めるか（★3の 黄色 12%・★4の 紫 40%）
      const tr = Math.random(), twist = top === 5 ? (tr < 0.12 ? 3 : tr < 0.52 ? 4 : 0) : 0;
      const box = $('gachaFx'); box.innerHTML = ''; box.className = 'on g' + (twist || top);
      const cv = Game.el('canvas'); box.append(cv);
      const tip = Game.el('div', 'gfxTip', ''); box.append(tip);
      const skip = Game.el('button', 'small gfxSkip', 'スキップ ≫'); box.append(skip);
      const W = cv.width = Math.round(innerWidth * Math.min(2, devicePixelRatio || 1)), H = cv.height = Math.round(innerHeight * Math.min(2, devicePixelRatio || 1));
      const x = cv.getContext('2d'), U = Math.min(W, H) / 100;
      // 昇格：さいしょは 低い色で 光って、とちゅうで 上がる（★4以上は かならず、★3は ときどき）
      const steps = [Math.min(top, top >= 4 ? 1 : top === 3 && Math.random() < 0.5 ? 2 : top)];
      if (top >= 4) { steps.push(3); if (top === 5 && twist !== 3) steps.push(4); }
      if (steps[steps.length - 1] !== top && !twist) steps.push(top);
      let twisted = false;
      // 属性ごとの 演出：EL（火＝いんせき・水＝水柱・草＝葉っぱの うず・無＝じわれ）
      const EL = isEl(banner) ? banner : '', enterIm = EL && Art.img('gacha/enter_' + EL), ultIm = Art.img('fx/ult_' + (EL || 'gold')), IN = { fire: 0.75, water: 1.15, leaf: 1.25, none: 1.0 }[EL] || 0.7;
      const PAL = { fire: ['#ff5a1a', '#ffb02a', '#ffe27a'], water: ['#bff0ff', '#6fd0ff', '#ffffff'], leaf: ['#5fd04a', '#a6e85a', '#2f9a3a'], none: ['#c9a15a', '#8a6a3a', '#e8d09a'] }[EL];
      // ★5は、わったあと 恐竜の かげが 出てから 正体が 見える
      const five = top === 5 && res.find(r => r.grade === 5), fiveIm = five && new Image(); if (five) fiveIm.src = Art.creatureURL(five.sp);
      // かげと 光る 絵は 1回だけ 作っておく（canvas の filter は iPhone で 使えない ことが あるので 使わない）
      const pre = {}; function fiveCv(dark) {
        if (pre[dark]) return pre[dark];
        const mk = () => { const c = document.createElement('canvas'); c.width = c.height = 640; return c; }, a = mk(), ag = a.getContext('2d'), c = mk(), cg = c.getContext('2d');
        ag.drawImage(fiveIm, 40, 40, 560, 560); if (dark) { ag.globalCompositeOperation = 'source-in'; ag.fillStyle = '#0a0612'; ag.fillRect(0, 0, 640, 640); }
        cg.shadowColor = dark ? '#c98aff' : '#fff'; cg.shadowBlur = 34; cg.drawImage(a, 0, 0); return (pre[dark] = c);
      }
      const elBg = !!Art.img('gacha/bg_' + banner), tint = BANNERS.find(b => b.id === banner).col, ballIm = EL === 'fire' && !enterIm && Art.img('fx/ult_fire');
      let amb = [], shown = false, boomT = 0;
      const ambAdd = (px, py, vx, vy, s) => { if (amb.length < 90) amb.push({ x: px, y: py, vx, vy, s, life: 1, k: Math.random() * 6.28, c: PAL[Math.floor(Math.random() * 3)] }); };
      function drawAmb(t) { // 火のこ・あわ・葉っぱ・砂
        if (!EL) return;
        const R = Math.random;
        if (R() < 0.5) { if (EL === 'fire') ambAdd(R() * W, H + 10, (R() - .5) * U * .3, -U * (.5 + R() * .7), U * (.4 + R() * .6)); else if (EL === 'water') ambAdd(R() * W, H + 10, 0, -U * (.4 + R() * .6), U * (.7 + R() * 1.6)); else if (EL === 'leaf') ambAdd(R() * W, -10, U * .25, U * (.35 + R() * .4), U * (1.2 + R() * 1.2)); else ambAdd(-10, H * (.2 + R() * .8), U * (1 + R() * 1.4), (R() - .5) * U * .2, U * (.3 + R() * .5)); }
        for (const p of amb) {
          p.x += p.vx + (EL === 'water' || EL === 'leaf' ? Math.sin(t * 2 + p.k) * U * .25 : 0); p.y += p.vy; p.life -= .006; if (p.life <= 0) continue;
          x.globalAlpha = Math.min(1, p.life * 1.6) * .85; x.fillStyle = x.strokeStyle = p.c;
          if (EL === 'water') { x.lineWidth = U * .25; x.beginPath(); x.arc(p.x, p.y, p.s, 0, 6.283); x.stroke(); }
          else if (EL === 'leaf') { x.save(); x.translate(p.x, p.y); x.rotate(p.k + t * 2); x.beginPath(); x.ellipse(0, 0, p.s, p.s * .42, 0, 0, 6.283); x.fill(); x.restore(); }
          else { x.beginPath(); x.arc(p.x, p.y, p.s, 0, 6.283); x.fill(); }
        }
        amb = amb.filter(p => p.life > 0 && p.y > -40 && p.y < H + 40 && p.x < W + 40); x.globalAlpha = 1;
      }
      // 石が 出てくる ところ。p：0〜1。石の 場所と 大きさを 返す
      function enter(p, cx, t) {
        const ty = H * 0.46, ease = 1 - Math.pow(1 - p, 3), R = Math.random, im = (sx, sy, sz, rot, a) => { if (!enterIm) return; x.save(); x.globalAlpha = a; x.translate(sx, sy); x.rotate(rot); x.drawImage(enterIm, -sz / 2, -sz / 2, sz, sz); x.restore(); };
        if (EL === 'fire') { const q = p * p, X = cx + W * .75 * (1 - q), Y = ty - H * .62 * (1 - q); im(X + U * 12, Y - U * 14, U * 90, 0, 1); if (!enterIm) { x.globalCompositeOperation = 'lighter'; for (let i = 7; i >= 0; i--) { const r = U * (30 - i * 2.6), fx = X + U * 9 * i, fy = Y - U * 7.4 * i, fg = x.createRadialGradient(fx, fy, 0, fx, fy, r); fg.addColorStop(0, i < 3 ? '#ffd98a' : '#ff8a2a'); fg.addColorStop(.5, '#ff5a1a88'); fg.addColorStop(1, 'transparent'); x.globalAlpha = .75 - i * .08; x.fillStyle = fg; x.fillRect(fx - r, fy - r, r * 2, r * 2); } x.globalCompositeOperation = 'source-over'; if (ballIm) { x.globalAlpha = .8; x.drawImage(ballIm, X - U * 36, Y - U * 36, U * 72, U * 72); } x.globalAlpha = 1; } for (let i = 0; i < 4; i++) ambAdd(X + (R() - .5) * U * 14, Y + (R() - .5) * U * 14, U * R() * 1.2, -U * R() * 1.2, U * (1 + R() * 2)); shake = Math.max(shake, p * .4); return [X, Y, 1]; }
        if (EL === 'water') { im(cx, ty + U * 22, U * 130, 0, Math.min(1, Math.sin(p * 3.14) * 1.6)); if (!enterIm) { const g2 = x.createLinearGradient(cx - U * 26, 0, cx + U * 26, 0); g2.addColorStop(0, 'transparent'); g2.addColorStop(.5, '#aeeaffcc'); g2.addColorStop(1, 'transparent'); x.globalAlpha = Math.sin(p * 3.14); x.fillStyle = g2; x.fillRect(cx - U * 26, H * (1 - ease * .85), U * 52, H); x.globalAlpha = 1; } for (let i = 0; i < 3; i++) ambAdd(cx + (R() - .5) * U * 40, ty + U * 30 + R() * H * .4, 0, -U * (1 + R() * 1.4), U * (.7 + R() * 2)); return [cx, H * 1.15 + (ty - H * 1.15) * ease, 1]; }
        if (EL === 'leaf') { im(cx, ty, U * (150 - 50 * p), -t * 5, Math.min(1, Math.sin(p * 3.14) * 1.6)); for (let i = 0; i < 46; i++) { const a = i * .9 + t * 7, d = U * (62 - 50 * ease) * (.5 + (i % 9) / 9); x.save(); x.translate(cx + Math.cos(a) * d, ty + Math.sin(a) * d * .8); x.rotate(a * 2); x.globalAlpha = 1 - p * .5; x.fillStyle = PAL[i % 3]; x.beginPath(); x.ellipse(0, 0, U * 2.6, U * 1.1, 0, 0, 6.283); x.fill(); x.restore(); } x.globalAlpha = 1; return [cx, ty, Math.max(.01, Math.min(1, (p - .35) * 1.7))]; }
        if (EL === 'none') { const q = Math.max(0, (p - .45) / .55), jump = Math.sin(q * 3.14) * H * .1; shake = Math.max(shake, .3 + p * .5); im(cx, H * .74, U * 120, 0, Math.min(1, p * 2) * (1 - q * .3)); if (!enterIm) { x.save(); x.strokeStyle = '#ffd98a'; x.shadowColor = '#ff9a2a'; x.shadowBlur = U * 4; x.lineWidth = U * 1.1; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + .3, L = U * 46 * Math.min(1, p * 2); x.beginPath(); x.moveTo(cx, H * .74); x.lineTo(cx + Math.cos(a) * L * .5 + U * 3 * (i % 2 ? 1 : -1), H * .74 + Math.sin(a) * L * .2); x.lineTo(cx + Math.cos(a) * L, H * .74 + Math.sin(a) * L * .4); x.stroke(); } x.restore(); } if (q > 0 && q < .3) for (let i = 0; i < 5; i++) ambAdd(cx + (R() - .5) * U * 30, H * .74, (R() - .5) * U * 3, -U * (1.5 + R() * 3), U * (.8 + R() * 2)); return [cx, H * .8 + (ty - H * .8) * (1 - Math.pow(1 - q, 3)) - jump, q ? 1 : .01]; }
        return [cx, -H * 0.2 + (H * 0.66) * ease, 1];
      }
      const stoneIm = new Image(); stoneIm.src = stoneURL(1);
      const raysIm = Art.img('gacha/rays'), bgIm = Art.img('gacha/bg_' + banner) || Art.img('gacha/bg');
      let t0 = performance.now(), phase = 'drop', tPh = 0, lvl = 0, cracked = false, parts = [], shake = 0, flash = 0, ended = false;
      const colOf = (g, k = 0) => GCOL[g] === 'rainbow' ? `hsl(${(k * 120 + performance.now() / 4) % 360},100%,62%)` : GCOL[g];
      const burst = (g, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (2 + Math.random() * 8) * U * 0.25; parts.push({ x: W / 2, y: H * 0.46, vx: Math.cos(a) * v, vy: Math.sin(a) * v - U * 0.4, life: 1, g, k: i, s: (0.6 + Math.random() * 1.4) * U }); } };
      const notes = g => { const base = [523, 587, 659, 784, 880, 1047, 1175, 1319]; const n = 2 + g * 2; for (let i = 0; i < n; i++) Sfx.tone(base[i % 8] * (i >= 8 ? 2 : 1), 0.22, g >= 4 ? 'square' : 'triangle', 0.07, i * 0.07); if (g >= 4) Sfx.tone(130, 1.2, 'sawtooth', 0.08, 0, 65); };
      ({ fire: () => Sfx.tone(700, IN, 'sawtooth', 0.06, 0, 120), water: () => [0, .2, .4, .6, .8].forEach((d, i) => Sfx.tone(260 + i * 90, 0.25, 'sine', 0.09, d, 420 + i * 120)), leaf: () => [0, .15, .3, .45, .6, .75, .9].forEach((d, i) => Sfx.tone([523, 659, 784, 880, 1047, 1175, 1319][i], 0.3, 'triangle', 0.05, d)), none: () => Sfx.tone(55, IN, 'sawtooth', 0.12, 0, 95) }[EL] || (() => Sfx.tone(300, 0.5, 'sine', 0.1, 0, 90)))();
      tip.textContent = '';
      function tapCrack() {
        if (phase !== 'wait') return;
        if (twist && !twisted) { // ★4で わったと 思ったら…
          twisted = true; phase = 'twist'; tPh = performance.now(); shake = 1; flash = 0.7; tip.textContent = '';
          burst(twist, 50); notes(twist); if (navigator.vibrate) navigator.vibrate(60);
          return;
        }
        phase = 'crack'; tPh = performance.now(); shake = 1; flash = 1; cracked = true; tip.textContent = '';
        burst(top, 40 + top * 30); notes(top); if (navigator.vibrate) navigator.vibrate(top >= 4 ? [60, 40, 120] : 40);
        if (top === 5) { setTimeout(() => { flash = 1; burst(5, 120); Sfx.tone(1568, 0.6, 'square', 0.06); }, 700); }
      }
      box.onclick = e => { if (e.target === skip) return; if (phase === 'wait') tapCrack(); else if (phase === 'crack' && performance.now() - tPh > 600) finish(); };
      skip.onclick = () => finish();
      function finish() { if (ended) return; ended = true; box.className = ''; box.innerHTML = ''; Art.ready(res.map(r => Art.creatureURL(r.sp)), 3000).then(() => after(res)).then(done); }
      function frame(now) {
        if (ended) return;
        const t = (now - t0) / 1000, sh = shake * U * 2.2;
        x.setTransform(1, 0, 0, 1, (Math.random() - .5) * sh, (Math.random() - .5) * sh); shake *= 0.9;
        // 背景
        x.fillStyle = '#05030c'; x.fillRect(-20, -20, W + 40, H + 40);
        if (bgIm) { x.globalAlpha = EL ? 0.7 : 0.55; const s = Math.max(W / bgIm.width, H / bgIm.height); x.drawImage(bgIm, (W - bgIm.width * s) / 2, (H - bgIm.height * s) / 2, bgIm.width * s, bgIm.height * s); x.globalAlpha = 1; if (tint && !elBg) { x.globalAlpha = .62; const lg = x.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, tint[0]); lg.addColorStop(1, tint[1]); x.fillStyle = lg; x.fillRect(-20, -20, W + 40, H + 40); x.globalAlpha = 1; } }
        drawAmb(t);
        const g = steps[lvl], cx = W / 2; let cy = H * 0.46, sx = cx, sk = 1;
        // 1: 落ちる
        if (phase === 'drop') { const p = Math.min(1, t / IN); [sx, cy, sk] = enter(p, cx, t); if (p >= 1) { phase = 'glow'; tPh = now; shake = EL === 'fire' ? 1.4 : 0.6; if (EL === 'fire') flash = 0.6; boomT = now; Sfx.play('hammer'); } }
        // 着地の 波
        if (EL && boomT && now - boomT < 700) { const q = (now - boomT) / 700; x.globalAlpha = 1 - q; x.strokeStyle = PAL[1]; x.lineWidth = U * 3 * (1 - q); for (const m of [1, .65]) { x.beginPath(); x.ellipse(cx, cy + U * 18, U * 70 * q * m, U * 22 * q * m, 0, 0, 6.283); x.stroke(); } x.globalAlpha = 1; }
        // 2: ふるえる・光る・昇格
        if (phase === 'glow') {
          const e = (now - tPh) / 1000, per = 0.75;
          if (e > per * (lvl + 1) && lvl < steps.length - 1) { lvl++; flash = 0.8; shake = 0.8; Sfx.tone(440 * Math.pow(1.26, lvl), 0.4, 'square', 0.08, 0, 880 * Math.pow(1.26, lvl)); burst(steps[lvl], 25); }
          shake = Math.max(shake, 0.15 + 0.1 * lvl);
          if (e > per * steps.length) { phase = 'wait'; tip.textContent = (twist || top) >= 4 ? 'タップで わる！！' : 'タップで わる！'; }
        }
        // どんでん返し：いったん しずまって → ゴゴゴ… → ★5に 昇格
        if (phase === 'twist') {
          const e = (now - tPh) / 1000;
          if (e > 0.9 && e < 2.2) { shake = Math.max(shake, (e - 0.9) * 1.2); if (!tip.textContent) { tip.textContent = '……！？'; Sfx.tone(90, 1.3, 'sawtooth', 0.09, 0, 180); } }
          // ★3からは ★4 → ★5 と 2だん、★4からは ★5へ 1だん
          const ups = 5 - twist, done = steps[lvl] - twist;
          if (done < ups && e > 2.2 + done * 0.9) {
            const g = steps[lvl] + 1; steps.push(g); lvl = steps.length - 1; flash = 1; shake = 1 + 0.2 * g; box.className = 'on g' + g;
            burst(g, g === 5 ? 90 : 45); Sfx.tone(392 * Math.pow(1.26, g - 3), 0.3, 'square', 0.08); Sfx.tone(588 * Math.pow(1.26, g - 3), 0.5, 'square', 0.08, 0.1, 1176 * Math.pow(1.26, g - 3));
            if (navigator.vibrate) navigator.vibrate(g === 5 ? [80, 40, 80, 40, 200] : [80, 40, 80]);
            tip.textContent = g === 5 ? (ups > 1 ? 'さらに 昇格！！ ★5だ！！' : 'ま、まさかの 昇格！？') : 'しょ、昇格！？';
          }
          if (e > 2.2 + ups * 0.9 + 0.3) { phase = 'wait'; tip.textContent = 'タップで わる！！！'; }
        }
        if (phase === 'wait') shake = Math.max(shake, 0.25 + 0.12 * steps[lvl]);
        // 光の柱
        const glowA = phase === 'drop' ? 0 : cracked ? 1 : phase === 'twist' && steps[lvl] === twist ? 0.15 : 0.35 + 0.15 * lvl;
        if (glowA) {
          x.save(); x.translate(cx, cy); x.rotate(t * (cracked ? 0.8 : 0.3));
          const nR = cracked ? 18 : 10, L = Math.max(W, H);
          if (raysIm && cracked) { x.globalAlpha = 0.9; x.globalCompositeOperation = 'lighter'; x.drawImage(raysIm, -L * 0.7, -L * 0.7, L * 1.4, L * 1.4); x.globalCompositeOperation = 'source-over'; }
          for (let i = 0; i < nR; i++) {
            x.rotate(6.283 / nR); x.globalAlpha = glowA * (0.25 + 0.2 * Math.sin(t * 5 + i));
            x.fillStyle = colOf(g, i); x.beginPath(); x.moveTo(0, 0); x.lineTo(L, -L * 0.06); x.lineTo(L, L * 0.06); x.fill();
          }
          x.restore(); x.globalAlpha = 1;
          const rg = x.createRadialGradient(cx, cy, 0, cx, cy, U * (cracked ? 60 : 30));
          rg.addColorStop(0, '#ffffffcc'); rg.addColorStop(0.3, GCOL[g] === 'rainbow' ? colOf(g) : GCOL[g]); rg.addColorStop(1, 'transparent');
          x.globalCompositeOperation = 'lighter'; x.globalAlpha = glowA * 0.8; x.fillStyle = rg; x.fillRect(0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
        }
        // 石（わる前）
        if (!cracked) {
          const im = Art.img('gacha/stone_' + g) || (stoneIm.src !== stoneURL(g) ? (stoneIm.src = stoneURL(g), stoneIm) : stoneIm);
          const sz = U * 46 * sk; x.save(); x.translate(sx, cy); x.rotate(Math.sin(t * 40) * 0.04 * (phase === 'drop' ? 0 : 1 + lvl));
          if (im.complete && im.naturalWidth) x.drawImage(im, -sz / 2, -sz / 2, sz, sz);
          x.restore();
        }
        // われた しゅんかんの 大ばくはつ（大技の 絵）
        if (cracked && ultIm && top >= 3) { const q = Math.min(1, (now - tPh) / 700); if (q < 1) { const z = U * (50 + 110 * q); x.globalAlpha = 1 - q * q; x.drawImage(ultIm, cx - z / 2, cy - z / 2, z, z); x.globalAlpha = 1; } }
        // ★5：かげ → 正体
        if (cracked && five && fiveIm.complete && fiveIm.naturalWidth) {
          const e = (now - tPh) / 1000, q = Math.min(1, Math.max(0, (e - .25) / .5)), open = e > 1.7, z = U * (66 + 12 * q + (open ? 6 * Math.max(0, 1 - (e - 1.7) * 4) : 0));
          if (open && !shown) { shown = true; flash = 1; shake = 1; burst(5, 90); notes(5); tip.textContent = DATA.species(five.sp).name + '！！'; }
          if (q > 0) { const Z = z * 640 / 560; x.globalAlpha = q; x.drawImage(fiveCv(!open), cx - Z / 2, cy - Z / 2, Z, Z); x.globalAlpha = 1; if (!open && !tip.textContent && e > .7) tip.textContent = 'この かげは……！？'; }
        }
        // 粒
        for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += U * 0.03; p.life -= 0.012; if (p.life <= 0) continue; x.globalAlpha = p.life; x.fillStyle = colOf(p.g, p.k); x.save(); x.translate(p.x, p.y); x.rotate(p.k + t * 4); x.fillRect(-p.s, -p.s * 0.4, p.s * 2, p.s * 0.8); x.restore(); }
        parts = parts.filter(p => p.life > 0); x.globalAlpha = 1;
        if (cracked && Math.random() < 0.15 * top) burst(top, 3);
        if (flash > 0.01) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = flash; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.globalAlpha = 1; flash *= 0.88; }
        if (phase === 'crack' && now - tPh > (top === 5 ? 3400 : top >= 4 ? 1800 : 1100)) { finish(); return; }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  // 4: 中身を 1つずつ 出す（タップで ぜんぶ）
  function reveal(res) {
    return new Promise(done => {
      const box = $('gachaFx'); box.innerHTML = ''; box.className = 'on res';
      box.append(Game.el('h3', 'gresHead', res.length > 1 ? '10回 ガチャの けっか' : 'ガチャの けっか'));
      const grid = Game.el('div', 'gresGrid' + (res.length === 1 ? ' one' : '')); box.append(grid);
      const ok = Game.el('button', 'big', 'もちものに 入れた！'); ok.style.visibility = 'hidden';
      const go = Game.el('button', '', '🎒 もちもので 削る'); go.style.visibility = 'hidden';
      box.append(Game.el('p', 'hint', '石は もちものに 入ったよ。削ると 化石が 手に入る！'), ok, go);
      let i = 0, timer = null, fast = false;
      const one = () => {
        if (i >= res.length) { ok.style.visibility = go.style.visibility = 'visible'; return; }
        const r = res[i++], sp = DATA.species(r.sp), d = S().dex[r.sp], isNew = !d || d.parts[r.part] == null;
        const c = Game.el('div', 'gcard g' + r.grade);
        c.innerHTML = `<img class="gstone" src="${stoneURL(r.grade)}"><img class="gsp" src="${Art.creatureURL(r.sp)}">${isNew ? '<i class="gnew">NEW</i>' : ''}<div>${stars(r.grade)}</div><b>${sp.name}</b><small>${DATA.PARTS[r.part].name}の化石</small>`;
        grid.append(c);
        if (fast) {} else if (r.grade >= 3) { Sfx.tone(660 + r.grade * 120, 0.25, 'square', 0.06); Sfx.tone(990 + r.grade * 160, 0.3, 'triangle', 0.06, 0.08); } else Sfx.play('tap');
        timer = setTimeout(one, res.length === 1 || fast ? 0 : r.grade >= 4 ? 650 : r.grade === 3 ? 380 : 200);
      };
      box.onclick = e => { if (e.target === ok || e.target === go) return; if (i < res.length) { fast = true; clearTimeout(timer); one(); } };
      ok.onclick = () => { box.className = ''; box.innerHTML = ''; done(); };
      go.onclick = () => { box.className = ''; box.innerHTML = ''; done(); bag(); };
      one();
    });
  }

  // ---------- ガチャ画面 ----------
  function open() {
    if (!nyShow() && banner === 'ny') banner = 'all'; else if (nyGoing() || (nyDay() && !nyDone())) banner = 'ny'; // 1月1日は 引き直しガチャを さいしょに 出す
    if (GACHA_ART.some(k => !Art.img(k) && Art.has(k))) Art.need(GACHA_ART).then(() => { if ($('gacha').classList.contains('on')) render(); });
    render(); Game.show('gacha');
  }
  // 背景：その属性の 絵。まだ なければ いつもの 背景に 属性の 色を かさねる
  function setBg(B) {
    const sc = $('gacha'), im = Art.img('gacha/bg_' + B.id), bg = Art.img('gacha/bg'), tint = B.col ? `linear-gradient(${B.col[0]}cc, ${B.col[1]}e6)` : '';
    sc.style.backgroundImage = im ? `url(${im.src})` : [tint, bg && `url(${bg.src})`].filter(Boolean).join(', ');
    if (!bg) Art.when('gacha/bg', () => { if (banner === B.id) setBg(B); });
  }
  function daysLeft() { const w = Weekly.weekNo(); let d = 1; while (d < 8 && Weekly.weekNo(new Date(Date.now() + d * 864e5)) === w) d++; return d; }
  function pickStage(B) {
    const st = DATA.species(starOf(B.id)), sub = DATA.SPECIES.filter(s => s.gacha && s.el === B.id && s !== st).sort((a, b) => b.grade - a.grade), e = Game.el('div', 'gPick'), W = Weekly.weekNo();
    e.style.setProperty('--gc', B.col[2]);
    const side = [0, 1].map(i => sub[(W + i) % sub.length]);
    e.innerHTML = `<div class="gpGlow"></div><img class="gpSide l" src="${Art.creatureURL(side[0].id)}" alt=""><img class="gpSide r" src="${Art.creatureURL(side[1].id)}" alt=""><img class="gpStar" src="${Art.creatureURL(st.id)}" alt=""><div class="gpName"><small>今週の 目玉（あと ${daysLeft()}日）</small><b>${st.name}</b></div>`;
    return e;
  }
  // 新キャラガチャ：まん中に 1体、まわりに 4つの 属性。3.5秒ごとに 入れかわって 40体を 見せる
  let newN = Math.floor(Math.random() * 40), newT = 0;
  function newStage(B, list = NEWS()) {
    const m = Game.el('div', 'gAll gNew'), by = ['fire', 'water', 'leaf', 'none'].map(e => list.filter(s => s.el === e)), N = list.length, nm = Game.el('div', 'gpName'), slot = [];
    m.style.setProperty('--gc', B.col[2]); m.innerHTML = '<div class="gaRays"></div>';
    by.forEach((l, i) => { const e = Game.el('div', 'gaDino d' + i, '<img alt="">'); e.style.setProperty('--gc', BANNERS.find(b => b.id === l[0].el).col[2]); m.append(e); slot.push(e.firstChild); });
    const mid = Game.el('img', 'gnMid'); mid.alt = ''; m.append(mid, nm);
    const at = n => { const l0 = by[n % 4], c = l0[Math.floor(n / 4) % l0.length]; return [c, ...by.map((l, i) => l[(Math.floor(n / 4) + 3 + i) % l.length])]; };
    const put = n => { const [c, ...o] = at(n); mid.src = Art.creatureURL(c.id); mid.classList.remove('in'); void mid.offsetWidth; mid.classList.add('in'); nm.innerHTML = `<small>${stars(5)}</small>${Art.icon('el_' + c.el, '')}<b>${c.name}</b>`; o.forEach((s, i) => { const u = Art.creatureURL(s.id); if (slot[i].getAttribute('src') !== u) slot[i].src = u; }); };
    put(newN); clearInterval(newT);
    newT = setInterval(async () => {
      if (!m.isConnected || !$('gacha').classList.contains('on')) return clearInterval(newT);
      if (document.hidden || $('gachaFx').className || $('extBox').classList.contains('on')) return;
      const n = newN = (newN + 1) % (N * 4); await Art.ready(at(n).map(s => Art.creatureURL(s.id)), 3000); if (m.isConnected && n === newN) put(n);
    }, 3500);
    return m;
  }
  function lineup() {
    const box = $('extBox'); box.innerHTML = ''; topClose(box);
    box.append(Game.el('h3', '', '新キャラガチャの ★5（40体）'), Game.el('p', 'hint', `どの 子も 同じ 出やすさ（1体 ${(RATE[4][1] / NEWS().length).toFixed(4)}%）。✅は なかまに した 子`));
    for (const e of ['fire', 'water', 'leaf', 'none']) {
      const g = Game.el('div', 'gLine'); box.append(Game.el('h4', 'gLineH', `${Art.icon('el_' + e, '')} ${DATA.ELEMENTS[e].name}タイプ`), g);
      for (const s of NEWS().filter(s => s.el === e)) { const d = S().dex[s.id]; g.append(Game.el('div', 'gLineC', `<img loading="lazy" src="${Art.thumb(Art.creatureURL(s.id))}" alt=""><b>${d && d.parts.head != null ? '✅' : ''}${s.name}</b><small>${s.role}</small>`)); }
    }
    const c = Game.el('button', '', 'とじる'); c.onclick = () => box.classList.remove('on'); box.append(c);
    box.classList.add('on');
  }
  function render() {
    $('gachaGems').textContent = S().gems || 0;
    const B = BANNERS.find(b => b.id === banner), body = $('gachaBody'); body.innerHTML = ''; setBg(B);
    const tabs = Game.el('div', 'gTabs');
    for (const b of BANNERS) { if (b.isNy && !nyShow()) continue; const t = Game.el('button', 'gTab' + (b === B ? ' on' : ''), `${b.isNy ? '<em>1/1限定</em><i class="nyI">🎍</i>' : b.isNew ? '<em>NEW</em>' + Art.icon('evo_stone', '✨') : b.col ? Art.icon('el_' + b.id, '') : Art.icon('menu_gacha', '💎')}<span>${b.tab}</span>`); if (b.col) t.style.setProperty('--gc', b.col[2]); t.onclick = () => { if (banner === b.id) return; Sfx.play('tap'); banner = b.id; render(); }; tabs.append(t); }
    body.append(tabs);
    const am = Game.el('div', 'gAmb a-' + B.id); for (let i = 0; i < 14; i++) { const p = Game.el('i'); p.style.cssText = `left:${(i * 37 + 5) % 100}%;animation-delay:-${(i * 1.7) % 9}s;animation-duration:${6 + i % 5}s;--s:${6 + (i * 5) % 9}px`; am.append(p); } body.append(am);
    if (B.isNy) {
      const l = Art.img('gacha/logo_ny'), t = Game.el('div', 'gLogoTxt pick', `<small>1月1日 かぎり！</small>${B.name}`); t.style.setProperty('--gc', B.col[2]);
      const go0 = nyGoing(), dn = nyDone(), day = nyDay(), left = Math.ceil((new Date(nyYear(), 0, 1) - Date.now()) / 864e5);
      const b = Game.el('button', 'big nyStart', go0 ? `つづきから！<br><small>${S().ny.n}回 引いた ところ（まだ 決めていない）</small>` : dn ? '今年は もう 引いたよ<br><small>また 来年！</small>' : day ? `10連を はじめる！<br><small>完全 無料！（もらえるのは 1人1回）</small>` : `1月1日に あくよ！<br><small>あと ${left}日</small>`);
      b.disabled = !go0 && (dn || !day); b.onclick = nyGo;
      body.append(l ? Object.assign(Game.el('img', 'gLogo'), { src: l.src, alt: B.name }) : t, newStage(B, nyStars()),
        Game.el('p', 'gInfo', `好きな キャラが 出るまで<b>10連 引き直し放題！</b><br>毎回 <b>ガチャ限定の ★5が 1体 かくてい</b><br><small>「これに 決める」で えらんだ 10こが もらえる</small>`), b);
      return buttons(body, true);
    }
    if (B.isNew) {
      const l = Art.img('gacha/logo_new'), t = Game.el('div', 'gLogoTxt pick', `${B.name}<small>究極の ★5 40体</small>`); t.style.setProperty('--gc', B.col[2]);
      const all = Game.el('button', 'small gNewAll', `40体を ぜんぶ 見る（なかま ${NEWS().filter(s => S().dex[s.id] && S().dex[s.id].parts.head != null).length}/${NEWS().length}）`); all.onclick = () => { Sfx.play('tap'); lineup(); };
      body.append(l ? Object.assign(Game.el('img', 'gLogo'), { src: l.src, alt: B.name }) : t, newStage(B),
        Game.el('p', 'gInfo', `<b>★5</b>は <b>新しい ガチャ限定 40体</b>しか 出ない！<br><small>★の 出やすさと ねだんは 全属性ガチャと 同じ</small>`), all);
      return buttons(body);
    }
    if (B.col) {
      const l = Art.img('gacha/logo_' + B.id), el = DATA.ELEMENTS[B.id].name, t = Game.el('div', 'gLogoTxt pick', `${B.name}<small>${el}タイプ ピックアップ</small>`); t.style.setProperty('--gc', B.col[2]);
      body.append(l ? Object.assign(Game.el('img', 'gLogo'), { src: l.src, alt: B.name }) : t, pickStage(B),
        Game.el('p', 'gInfo', `<b>${el}タイプ</b>の 恐竜が <b>${PICK * 100}%</b> で 出る！<br>★5が 出たら <b>${(PICK * STAR * 100).toFixed(1)}%</b> で 目玉の <b>${DATA.species(starOf(B.id)).name}</b>！<br><small>★の 出やすさと ねだんは 全属性ガチャと 同じ</small>`));
      return buttons(body);
    }
    // 全属性：ガチャの 機械を まん中に、4つの 属性の「今週の 目玉」を まわりに ならべる
    const logo = Art.img('gacha/logo_all') || Art.img('gacha/logo'), mach = Art.img('gacha/machine_all') || Art.img('gacha/machine');
    body.append(logo ? Object.assign(Game.el('img', 'gLogo gTitle'), { src: logo.src, alt: '化石ガチャ' }) : Game.el('div', 'gLogoTxt', '化石ガチャ'));
    const m = Game.el('div', 'gAll'); m.innerHTML = `<div class="gaRays"></div><img class="gaMach" src="${mach ? mach.src : stoneURL(5)}" alt="">`;
    BANNERS.filter(b => isEl(b.id)).forEach((b, i) => { const s = DATA.species(starOf(b.id)), e = Game.el('button', 'gaDino d' + i, `<img src="${Art.creatureURL(s.id)}" alt="">`); e.style.setProperty('--gc', b.col[2]); e.setAttribute('aria-label', `${b.name}へ`); e.onclick = () => { Sfx.play('tap'); banner = b.id; render(); }; m.append(e); });
    body.append(m, Game.el('p', 'gInfo', `💎<b>ガチャ限定</b>の ★4・★5 も 出る！<br><small>恐竜を タップすると、その 属性の ピックアップへ</small>`));
    buttons(body);
  }
  function buttons(body, only) {
    const row = Game.el('div', 'gBtns');
    const b1 = Game.el('button', 'big g1btn', `1回<br><small>💎${COST1}</small>`), b10 = Game.el('button', 'big g10btn', `10回<br><small>💎${COST10}<br>★3以上 1つ 確定</small>`);
    b1.onclick = () => go(1); b10.onclick = () => go(10);
    row.append(b1, b10); if (!only) body.append(row);
    const row2 = Game.el('div', 'gBtns sub');
    const rb = Game.el('button', 'small', '提供割合'), bb = Game.el('button', 'small', `🎒 もちもの（${(S().items || []).length}）`), hb = Game.el('button', 'small', '💎 ダイヤの 集め方');
    rb.onclick = rates; bb.onclick = bag; hb.onclick = help;
    row2.append(rb, bb, hb); body.append(row2);
  }
  async function go(n) {
    const cost = n === 10 ? COST10 : COST1;
    if ((S().gems || 0) < cost) { Sfx.play('bad'); Game.toast('ダイヤが たりない！ 「ダイヤの 集め方」を 見てね'); return; }
    const res = pull(n, banner); if (!res) return;
    updateHead(); render();
    await Art.need([...GACHA_ART, 'fx/ult_' + (isEl(banner) ? banner : 'gold')]); await play(res);
    render(); updateHead();
    if (window.Meta) Meta.check();
  }
  function updateHead() { const g = $('gems'); if (g) g.textContent = S().gems || 0; const g2 = $('gachaGems'); if (g2) g2.textContent = S().gems || 0; const b = $('goBag'); if (b) b.classList.toggle('dot', (S().items || []).length > 0); }

  function rates() {
    const box = $('extBox'); box.innerHTML = ''; topClose(box);
    box.append(Game.el('h3', '', '提供割合'));
    const ev = window.Ext && Ext.active();
    box.append(Game.el('p', 'hint', `1回 💎${COST1}　10回 💎${COST10}（★3以上が 1つ かならず 出る）${ev ? (RATE.some(([g]) => weights(g, banner).some(([x]) => x.home === 'event')) ? '<br>🎉 いまは イベントの 限定キャラも 出る！' : '') + (shinyMul() > 1 ? `<br>✨ 色ちがいも いつもの ${shinyMul()}ばい！` : '') : ''}`));
    const B0 = BANNERS.find(b => b.id === banner), B = B0.isNew || B0.isNy ? BANNERS[0] : B0, el = B.col && DATA.ELEMENTS[B.id].name;
    if (B0.isNew) box.append(Game.el('p', 'hint', '<b>新キャラガチャ</b><br>★5は 新しい ガチャ限定 40体だけ（どの 子も 同じ 出やすさ）。★1〜4は 全属性ガチャと 同じ'));
    if (B0.isNy) { const L = nyStars(); box.append(Game.el('p', 'hint', `<b>お正月 引き直しガチャ（1月1日だけ・1人1回）</b><br>10こ のうち <b>1こは ガチャ限定の ★5が かくてい</b>（${L.length}体・どの 子も 同じ 出やすさ 1体 ${(100 / L.length).toFixed(2)}%。まだ いない 子は かならず 頭）。のこりの 9こは 下の わりあい`), Game.el('div', 'mRow', `<div><b>${stars(5)} かくてい枠</b><small>${L.map(s => s.name).join('・')}</small></div>`)); }
    if (B.col) box.append(Game.el('p', 'hint', `<b>${B.name}（${el}タイプ ピックアップ）</b><br>どの ★でも ${el}タイプが ${PICK * 100}%。「今週の 目玉」は 週がわり`));
    for (const [g, p] of RATE.slice().reverse()) {
      const L = weights(g, banner), names = l => l.map(([s]) => s.name).join('・'), pc = l => (p * l[0][1]).toFixed(p * l[0][1] < 0.1 ? 4 : 2) + '%';
      const star = B.col && g === 5 ? starOf(B.id) : null, G = (el2, ga) => L.filter(([s]) => s.id !== star && !!s.gacha === ga && (!B.col || (s.el === B.id) === el2));
      const rows = [], add = (l, tag, n) => { if (l.length) rows.push(`${tag} ${n ? `${l.length}種類 ` : ''}1種類 ${pc(l)}：${names(l)}`); };
      if (star) { const l = L.filter(([s]) => s.id === star); rows.push(`<b class="gxTag">👑今週の 目玉</b> ${pc(l)}：<b>${names(l)}</b>`); }
      add(G(true, true), `<b class="gxTag">💎ガチャ限定</b>${B.col ? ` ${el}` : ''}`); add(G(true, false), B.col ? `${el}タイプ` : 'ほかの', 1);
      if (B.col) { add(G(false, true), '<b class="gxTag">💎ガチャ限定</b> ほかの 属性'); add(G(false, false), 'ほかの 属性', 1); }
      box.append(Game.el('div', 'mRow', `<div><b>${stars(g)} ${GNAME[g]}　${p}%</b><small>${rows.join('<br>')}</small></div>`));
    }
    box.append(Game.el('p', 'hint', '部位：頭 70%・胴 10%・しっぽ 10%・足 10%'));
    box.append(Game.el('p', 'hint', '💎ガチャ限定の 恐竜は、頭で ふっかつさせると のこりの 骨が 発掘でも 見つかるように なる'));
    const c = Game.el('button', '', 'とじる'); c.onclick = () => box.classList.remove('on'); box.append(c);
    box.classList.add('on');
  }
  function topClose(box) { const b = Game.el('button', 'small topClose', '← もどる'); b.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(b); box.scrollTop = 0; }

  // ---------- もちもの ----------
  function areaOf(spId) {
    const s = DATA.species(spId);
    if (s.gacha) return { fire: 'volcano', water: 'coast', leaf: 'forest', none: 'desert' }[s.el];
    if (s.home === 'event') { const t = DATA.EVENT_THEMES.find(t => t.species.includes(spId)); return (t && t.area) || 'forest'; }
    return DATA.AREAS.some(a => a.id === s.home) ? s.home : 'forest';
  }
  // 売ると G に なる（★が 高いほど 高い。ガチャ限定は 1.5ばい）
  const SELL = { 1: 60, 2: 150, 3: 400, 4: 1200, 5: 3000 };
  const priceOf = it => Math.round(SELL[it.grade] * (DATA.species(it.sp).gacha ? 1.5 : 1));
  function bag(mode) {
    const box = $('extBox'); box.innerHTML = ''; topClose(box);
    const selling = mode === 'sell', pick = bag.pick = selling ? (bag.pick || new Set()) : new Set();
    const items = (S().items || []).slice().sort((a, b) => b.grade - a.grade || a.t - b.t);
    box.append(Game.el('h3', '', selling ? '💰 化石の石を 売る' : '🎒 もちもの'), Game.el('p', 'hint', selling ? '売りたい 石を タップして えらんでね。売ると G に なる（★が 高いほど 高い）' : `化石の 入った 石：${items.length}こ。タップして 削ると 化石が 手に入る（失敗しても 石は なくならない）`));
    if (!items.length) box.append(Game.el('p', '', 'まだ 石が ないよ。化石ガチャで 手に入る！'));
    const tabs = Game.el('div', 'bagTabs');
    const t1 = Game.el('button', 'small' + (selling ? '' : ' on'), '⛏ 削る'), t2 = Game.el('button', 'small' + (selling ? ' on' : ''), '💰 売る');
    t1.onclick = () => { Sfx.play('tap'); bag(); }; t2.onclick = () => { Sfx.play('tap'); bag.pick = new Set(); bag('sell'); };
    if (items.length) { tabs.append(t1, t2); box.append(tabs); }
    let bar = null;
    if (selling && items.length) {
      const q = Game.el('div', 'bagQuick');
      const sel = f => { Sfx.play('tap'); for (const it of items) if (f(it)) pick.add(it.uid); bag('sell'); };
      const qs = [['★1を ぜんぶ', it => it.grade === 1], ['★2までを ぜんぶ', it => it.grade <= 2], ['もう持っている 化石', it => { const d = S().dex[it.sp]; return d && d.parts[it.part] != null; }], ['えらぶのを やめる', null]];
      for (const [t, f] of qs) { const b = Game.el('button', 'small', t); b.onclick = f ? () => sel(f) : () => { pick.clear(); bag('sell'); }; q.append(b); }
      box.append(q);
    }
    const grid = Game.el('div', 'bagGrid');
    for (const it of items) {
      const sp = DATA.species(it.sp), d = S().dex[it.sp], isNew = !d || d.parts[it.part] == null;
      const c = Game.el('div', 'bagItem g' + it.grade + (pick.has(it.uid) ? ' picked' : ''), `<img src="${stoneURL(it.grade)}">${isNew ? '<i class="gnew">NEW</i>' : ''}<div>${stars(it.grade)}</div><b>${sp.name}</b><small>${DATA.PARTS[it.part].name}の化石</small>${selling ? `<small class="bagPrice">💰${priceOf(it)}G</small>` : ''}`);
      c.onclick = selling ? () => { Sfx.play('tap'); pick.has(it.uid) ? pick.delete(it.uid) : pick.add(it.uid); c.classList.toggle('picked'); upd(); } : () => scrape(it);
      grid.append(c);
    }
    box.append(grid);
    function upd() {
      if (!bar) return;
      const list = items.filter(it => pick.has(it.uid)), sum = list.reduce((a, it) => a + priceOf(it), 0), rare = list.some(it => it.grade >= 4 || (S().dex[it.sp] || { parts: {} }).parts[it.part] == null);
      bar.disabled = !list.length; bar.dataset.ok = '';
      bar.innerHTML = list.length ? `えらんだ ${list.length}こを 売る（💰${sum}G）` : '売る 石を えらんでね';
      bar.onclick = () => {
        if (rare && !bar.dataset.ok) { bar.dataset.ok = '1'; bar.innerHTML = `⚠ ★4以上や NEWの 化石も 入ってるよ。本当に 売る？（💰${sum}G）`; Sfx.play('bad'); return; }
        S().items = S().items.filter(x => !pick.has(x.uid)); S().gold += sum;
        const st = S().meta && S().meta.st; if (st) st.earned = (st.earned || 0) + sum;
        Game.save(); pick.clear(); Sfx.play('win'); Game.toast(`${list.length}こ 売って 💰${sum}G に なった！`);
        const g = $('gold'); if (g) g.textContent = S().gold; updateHead();
        S().items.length ? bag('sell') : bag();
      };
    }
    if (selling && items.length) { bar = Game.el('button', 'big bagSell'); box.append(bar); upd(); }
    const c = Game.el('button', '', 'とじる'); c.onclick = () => box.classList.remove('on'); box.append(c);
    box.classList.add('on');
  }
  function scrape(it) {
    Sfx.play('tap'); $('extBox').classList.remove('on');
    const back = document.querySelector('.screen.on'), from = back ? back.id : 'museum';
    if (it.shiny) Ext.force = { id: it.sp };
    Clean.start(it.sp, it.part, areaOf(it.sp), fail => {
      if (Ext.force && Ext.force.id === it.sp) Ext.force = null; // 失敗したときは 色ちがいの石の まま
      if (!fail) S().items = S().items.filter(x => x.uid !== it.uid);
      Game.save();
      if (from === 'gacha') open(); else if (window.Main) Main.museum(); else Game.show(from);
      updateHead();
      if (window.Meta) Meta.check();
      if (S().items.length) bag();
    });
  }

  // ---------- G と ダイヤの 集め方 ----------
  function help() {
    const box = $('extBox'); box.innerHTML = ''; topClose(box);
    box.append(Game.el('h3', '', '💰 G と 💎ダイヤの 集め方'));
    box.append(Game.el('div', 'helpBox', `<b>💰 G（ゴールド）</b>
<ul><li>化石を クリーニングする（点数が 高いほど 多い・同じ化石は 博物館に 売れる）</li><li>バトルに 勝つ（ボスは 2倍）</li><li>毎日ミッション・ログインボーナス</li><li>アジト（塔）を 1階ずつ のぼる</li><li>図鑑コンプ報酬・イベントの ごほうび・友だちバトル</li></ul>
<small>使いみち：ショップ（道具を Lv5まで・技伝授本・日替わり）・なかまの「とっくん」（長押しで 出る くわしい画面から）</small><br>
<b>💎 ダイヤ</b>
<ul><li>化石を クリーニングする（1回 5・大成功なら 10）</li><li>バトルに 勝つ（3・ボスは 20）</li><li>ログインボーナス（毎日 50〜300）</li><li>毎日ミッション（1つ 15・ぜんぶで +50）</li><li>ショップの 日替わり（3000Gで 100こ）</li><li>エリアの ボスを はじめて たおす（100）</li><li>アジト 5階ごと（20）</li><li>称号を とる（10〜80）</li><li>図鑑コンプ報酬・イベントの ごほうび</li></ul>
<small>使いみち：化石ガチャ（1回 💎${COST1}・10回 💎${COST10}）</small>`));
    const c = Game.el('button', '', 'とじる'); c.onclick = () => box.classList.remove('on'); box.append(c);
    box.classList.add('on');
  }

  function init() {
    if (S().gems == null) S().gems = 300; // はじめての ダイヤ（今までの プレイヤーにも）
    if (!S().items) S().items = [];
    Game.save();
    $('goGacha').onclick = () => { Sfx.play('tap'); open(); };
    $('goBag').onclick = () => { Sfx.play('tap'); bag(); };
    document.querySelectorAll('.goldBox, .gemBox').forEach(b => { b.style.cursor = 'pointer'; b.onclick = () => { Sfx.play('tap'); help(); }; });
    updateHead();
  }

  window.Gacha = { nyShow, nyDraw, nyStart, nyTake, BANNERS, weights, starOf, setBanner: b => { banner = b; }, init, open, pull, roll, bag, help, rates, play, updateHead, RATE, SHINY };
})();
