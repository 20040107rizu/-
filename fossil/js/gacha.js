// ダイヤ・化石ガチャ・もちもの（化石の入った石）
// 石は アイテム欄（もちもの）に 入り、そこから 削ると 骨が 手に入る。色ちがいは 削るまで わからない
(function () {
  const $ = id => document.getElementById(id);
  const S = () => Game.S;
  window.GACHA_ART = ['gacha/bg', 'gacha/logo', 'gacha/machine', 'gacha/stone_1', 'gacha/stone_2', 'gacha/stone_3', 'gacha/stone_4', 'gacha/stone_5', 'gacha/rays', 'icon/diamond', 'icon/menu_gacha', 'icon/menu_bag'];

  const COST1 = 50, COST10 = 450;
  const RATE = [[1, 50], [2, 32], [3, 13], [4, 3.5], [5, 1.5]]; // ★ と %
  const SHINY = 0.003;
  const PART_RATE = [['head', 70], ['body', 10], ['tail', 10], ['legs', 10]];
  const GNAME = { 1: 'ふつう', 2: 'ちょっとレア', 3: 'レア', 4: '伝説', 5: '神話級' };
  const GCOL = { 1: '#dfe6ee', 2: '#47a8ff', 3: '#ffc933', 4: '#ff4fd8', 5: 'rainbow' };

  function pool(g) {
    const ev = window.Ext && Ext.active(), evs = new Set((ev && ev.species) || []);
    return DATA.SPECIES.filter(s => (s.grade || s.rare) === g && (s.home !== 'event' || evs.has(s.id)));
  }
  const pickW = list => { let r = Math.random() * list.reduce((a, x) => a + x[1], 0); for (const x of list) { r -= x[1]; if (r < 0) return x[0]; } return list[0][0]; };
  function roll(minG = 1) {
    let g = pickW(RATE.filter(r => r[0] >= minG));
    let list = pool(g); while (!list.length && g > 1) list = pool(--g);
    // ガチャ限定は 同じ★の中で 出やすい（3倍）
    const sp = pickW(list.map(s => [s, s.gacha ? 3 : 1]));
    // ガチャ限定で もう 頭が ある 恐竜は、まだ ない 部位が 出る
    let part = pickW(PART_RATE);
    if (sp.gacha) { const d = S().dex[sp.id]; if (d && d.parts[part] != null) { const m = DATA.PART_ORDER.filter(p => d.parts[p] == null); if (m.length) part = m[Math.floor(Math.random() * m.length)]; } }
    return { uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), sp: sp.id, part, grade: g, shiny: Math.random() < SHINY ? 1 : 0, t: Date.now() };
  }
  function pull(n) {
    const cost = n === 10 ? COST10 : COST1 * n;
    if ((S().gems || 0) < cost) return null;
    S().gems -= cost;
    const out = []; for (let i = 0; i < n; i++) out.push(roll());
    if (n === 10 && !out.some(x => x.grade >= 3)) out[9] = roll(3); // 10回は ★3以上 1つ かくてい
    S().items = (S().items || []).concat(out);
    const st = S().meta && S().meta.st; if (st) st.gacha = (st.gacha || 0) + n;
    Game.save();
    return out;
  }

  // ---------- 石の絵（ChatGPTの絵がなければ プログラムで描く） ----------
  const stoneCache = {};
  function stoneURL(g) {
    const im = Art.img('gacha/stone_' + g); if (im) return im.src;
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
  function play(res) {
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
      const stoneIm = new Image(); stoneIm.src = stoneURL(1);
      const raysIm = Art.img('gacha/rays'), bgIm = Art.img('gacha/bg');
      let t0 = performance.now(), phase = 'drop', tPh = 0, lvl = 0, cracked = false, parts = [], shake = 0, flash = 0, banner = 0, ended = false;
      const colOf = (g, k = 0) => GCOL[g] === 'rainbow' ? `hsl(${(k * 120 + performance.now() / 4) % 360},100%,62%)` : GCOL[g];
      const burst = (g, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (2 + Math.random() * 8) * U * 0.25; parts.push({ x: W / 2, y: H * 0.46, vx: Math.cos(a) * v, vy: Math.sin(a) * v - U * 0.4, life: 1, g, k: i, s: (0.6 + Math.random() * 1.4) * U }); } };
      const notes = g => { const base = [523, 587, 659, 784, 880, 1047, 1175, 1319]; const n = 2 + g * 2; for (let i = 0; i < n; i++) Sfx.tone(base[i % 8] * (i >= 8 ? 2 : 1), 0.22, g >= 4 ? 'square' : 'triangle', 0.07, i * 0.07); if (g >= 4) Sfx.tone(130, 1.2, 'sawtooth', 0.08, 0, 65); };
      Sfx.tone(300, 0.5, 'sine', 0.1, 0, 90);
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
        if (top === 5) { banner = 1; setTimeout(() => { flash = 1; burst(5, 120); Sfx.tone(1568, 0.6, 'square', 0.06); }, 700); }
      }
      box.onclick = e => { if (e.target === skip) return; if (phase === 'wait') tapCrack(); else if (phase === 'crack' && performance.now() - tPh > 600) finish(); };
      skip.onclick = () => finish();
      function finish() { if (ended) return; ended = true; box.className = ''; box.innerHTML = ''; Art.ready(res.map(r => Art.creatureURL(r.sp)), 3000).then(() => reveal(res)).then(done); }
      function frame(now) {
        if (ended) return;
        const t = (now - t0) / 1000, sh = shake * U * 2.2;
        x.setTransform(1, 0, 0, 1, (Math.random() - .5) * sh, (Math.random() - .5) * sh); shake *= 0.9;
        // 背景
        x.fillStyle = '#05030c'; x.fillRect(-20, -20, W + 40, H + 40);
        if (bgIm) { x.globalAlpha = 0.55; const s = Math.max(W / bgIm.width, H / bgIm.height); x.drawImage(bgIm, (W - bgIm.width * s) / 2, (H - bgIm.height * s) / 2, bgIm.width * s, bgIm.height * s); x.globalAlpha = 1; }
        const g = steps[lvl], cx = W / 2; let cy = H * 0.46;
        // 1: 落ちる
        if (phase === 'drop') { const p = Math.min(1, t / 0.7); cy = -H * 0.2 + (H * 0.66) * (1 - Math.pow(1 - p, 3)); if (p >= 1) { phase = 'glow'; tPh = now; shake = 0.6; Sfx.play('hammer'); } }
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
          const sz = U * 46; x.save(); x.translate(cx, cy); x.rotate(Math.sin(t * 40) * 0.04 * (phase === 'drop' ? 0 : 1 + lvl));
          if (im.complete && im.naturalWidth) x.drawImage(im, -sz / 2, -sz / 2, sz, sz);
          x.restore();
        }
        // 粒
        for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += U * 0.03; p.life -= 0.012; if (p.life <= 0) continue; x.globalAlpha = p.life; x.fillStyle = colOf(p.g, p.k); x.save(); x.translate(p.x, p.y); x.rotate(p.k + t * 4); x.fillRect(-p.s, -p.s * 0.4, p.s * 2, p.s * 0.8); x.restore(); }
        parts = parts.filter(p => p.life > 0); x.globalAlpha = 1;
        if (cracked && Math.random() < 0.15 * top) burst(top, 3);
        if (flash > 0.01) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = flash; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.globalAlpha = 1; flash *= 0.88; }
        if (phase === 'crack' && now - tPh > (top === 5 ? 2600 : top >= 4 ? 1800 : 1100)) { finish(); return; }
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
    if (GACHA_ART.some(k => !Art.img(k))) Art.need(GACHA_ART).then(() => { if ($('gacha').classList.contains('on')) render(); });
    const sc = $('gacha'); Art.when('gacha/bg', bg => sc.style.backgroundImage = `url(${bg.src})`);
    render(); Game.show('gacha');
  }
  function render() {
    $('gachaGems').textContent = S().gems || 0;
    const body = $('gachaBody'); body.innerHTML = '';
    const logo = Art.img('gacha/logo');
    body.append(logo ? Object.assign(Game.el('img', 'gLogo'), { src: logo.src }) : Game.el('div', 'gLogoTxt', '化石ガチャ'));
    const mach = Art.img('gacha/machine');
    const m = Game.el('div', 'gMachine'); m.innerHTML = mach ? `<img src="${mach.src}">` : `<img src="${stoneURL(5)}" class="gm5"><img src="${stoneURL(3)}" class="gm3"><img src="${stoneURL(4)}" class="gm4">`;
    body.append(m);
    body.append(Game.el('p', 'gInfo', `レアな化石が 入った <b>石</b> が 出る！<br>ほとんど <b>頭の化石</b>（ふっかつできる！）<br>💎<b>ガチャ限定</b>の ★4・★5 の 恐竜が いる！<br><small>ガチャ限定の 恐竜は 頭で ふっかつさせると、のこりの 骨が 発掘でも 見つかるように なる</small>`));
    const row = Game.el('div', 'gBtns');
    const b1 = Game.el('button', 'big g1btn', `1回<br><small>💎${COST1}</small>`), b10 = Game.el('button', 'big g10btn', `10回<br><small>💎${COST10}・★3以上 1つ かくてい</small>`);
    b1.onclick = () => go(1); b10.onclick = () => go(10);
    row.append(b1, b10); body.append(row);
    const row2 = Game.el('div', 'gBtns sub');
    const rb = Game.el('button', 'small', '提供割合'), bb = Game.el('button', 'small', `🎒 もちもの（${(S().items || []).length}）`), hb = Game.el('button', 'small', '💎 ダイヤの 集め方');
    rb.onclick = rates; bb.onclick = bag; hb.onclick = help;
    row2.append(rb, bb, hb); body.append(row2);
  }
  async function go(n) {
    const cost = n === 10 ? COST10 : COST1;
    if ((S().gems || 0) < cost) { Sfx.play('bad'); Game.toast('ダイヤが たりない！ 「ダイヤの 集め方」を 見てね'); return; }
    const res = pull(n); if (!res) return;
    updateHead(); render();
    await Art.need(GACHA_ART); await play(res);
    render(); updateHead();
    if (window.Meta) Meta.check();
  }
  function updateHead() { const g = $('gems'); if (g) g.textContent = S().gems || 0; const g2 = $('gachaGems'); if (g2) g2.textContent = S().gems || 0; const b = $('goBag'); if (b) b.classList.toggle('dot', (S().items || []).length > 0); }

  function rates() {
    const box = $('extBox'); box.innerHTML = ''; topClose(box);
    box.append(Game.el('h3', '', '提供割合'));
    const ev = window.Ext && Ext.active();
    box.append(Game.el('p', 'hint', `1回 💎${COST1}　10回 💎${COST10}（★3以上が 1つ かならず 出る）${ev ? '<br>🎉 いまは イベントの 限定キャラも 出る！' : ''}`));
    for (const [g, p] of RATE.slice().reverse()) {
      const list = pool(g);
      const W = list.reduce((a, s) => a + (s.gacha ? 3 : 1), 0) || 1, gl = list.filter(s => s.gacha), nl = list.filter(s => !s.gacha);
      box.append(Game.el('div', 'mRow', `<div><b>${stars(g)} ${GNAME[g]}　${p}%</b><small>${gl.length ? `<b class="gxTag">💎ガチャ限定</b> 1種類 ${(p * 3 / W).toFixed(2)}%：${gl.map(s => s.name).join('・')}<br>` : ''}${nl.length ? `ほかの ${nl.length}種類 1種類 ${(p / W).toFixed(2)}%：${nl.map(s => s.name).join('・')}` : ''}</small></div>`));
    }
    box.append(Game.el('p', 'hint', '部位：頭 70%・胴 10%・しっぽ 10%・足 10%'));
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

  window.Gacha = { init, open, pull, roll, bag, help, rates, play, updateHead, RATE, SHINY };
})();
