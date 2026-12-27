// クリーニング: 岩は六角形のマスが何層も重なってできている。
// ハンマー＝円の中のマスを1層わる（出ている化石に当たると傷）、ドリル＝おさえている所を少しずつけずる（粉が飛ぶ）、
// X線＝少しのあいだ岩がすけて化石の形が見える。時間は90秒。化石が全部出るか時間が0で終わり。
(function () {
  const TW = 480, TH = 340;                 // 台（下の画面）
  const IW = 480, IH = 230;                 // 情報（上の画面）
  const HR = 8, HW = Math.sqrt(3) * HR, HH = 1.5 * HR; // 六角形の大きさ
  const TIME = 90;
  // レア度（★の数）ごとの むずかしさ: 成功に必要な点数・化石のもろさ（傷のつきやすさ）・岩の層の多さ
  const PASS = { 1: 40, 2: 50, 3: 65, 4: 75 };
  const FRAGILE = { 1: 1, 2: 1.2, 3: 1.45, 4: 1.8 };
  const THICK = { 1: 0, 2: 0, 3: 0.5, 4: 1 };
  const SC = Math.min(2, window.devicePixelRatio || 1);
  let st = null;

  const PALETTE = {
    forest: ['#f1cf8e', '#d4903f', '#8a4e1c'],
    coast: ['#f0dfb8', '#c9a46a', '#7c5e36'],
    volcano: ['#e9a77c', '#b05a36', '#5c2416'],
    glacier: ['#e7eff5', '#a9bccb', '#5d7183'],
    desert: ['#f4dca6', '#d4a15a', '#8a5a26'],
    cave: ['#b8b0d0', '#7a6e9a', '#3a3256'],
    sky: ['#f4f0e6', '#c9c0aa', '#7a7058'],
    swamp: ['#c8d4a8', '#7a8a5a', '#3a4a2a'],
    crater: ['#d8c4b0', '#8a6a5a', '#3a2622'],
  };

  // ---------- 小さな道具 ----------
  const pool = [];
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w * SC; c.height = h * SC; pool.push(c); const g = c.getContext('2d'); g.scale(SC, SC); return [c, g]; };
  // 作った 紙は 終わったら すぐ 返す（iPhone は 大きさを 0に しないと なかなか メモリが もどらない）
  function free() { for (const c of pool) c.width = c.height = 0; pool.length = 0; Art.trim(0, /^fossil\//); }
  const mix = (a, b, t) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
  // 絵（ChatGPT）をわくの中にぴったり入れる（はみ出さない／はみ出してうめる）
  function drawFit(g, im, x, y, w, h, cover) { const k = (cover ? Math.max : Math.min)(w / im.width, h / im.height); const W = im.width * k, H = im.height * k; g.drawImage(im, x + (w - W) / 2, y + (h - H) / 2, W, H); }
  const artImg = k => Art.img(k);
  function hexPath(p, x, y, r) { for (let k = 0; k < 6; k++) { const a = Math.PI / 180 * (60 * k - 90); const X = x + r * Math.cos(a), Y = y + r * Math.sin(a); k ? p.lineTo(X, Y) : p.moveTo(X, Y); } p.closePath(); }
  function noise(r) {
    const w = Array.from({ length: 6 }, () => [0.01 + r() * 0.04, 0.01 + r() * 0.04, r() * 6.28, r() * 6.28]);
    return (x, y) => { let s = 0; for (const [a, b, p, q] of w) s += Math.sin(x * a + p) * Math.cos(y * b + q); return s / w.length * 1.7; };
  }

  // ---------- 絵の材料（始めるたびに作る） ----------
  function surfaceTex(r, pal, area) {
    const [c, g] = cv(TW, TH);
    g.fillStyle = pal[1]; g.fillRect(0, 0, TW, TH);
    // 大きな面（光の当たる面と影の面）
    for (let i = 0; i < 90; i++) {
      const x = r() * TW, y = r() * TH, s = 25 + r() * 70, n = 3 + Math.floor(r() * 3), a0 = r() * 6.28;
      g.beginPath();
      for (let k = 0; k < n; k++) { const a = a0 + k / n * 6.28 + r() * 0.5; g.lineTo(x + Math.cos(a) * s * (0.6 + r() * 0.5), y + Math.sin(a) * s * (0.6 + r() * 0.5)); }
      g.closePath();
      const gr = g.createLinearGradient(x - s, y - s, x + s, y + s);
      gr.addColorStop(0, pal[0]); gr.addColorStop(1, r() < 0.5 ? pal[1] : mix(pal[1], pal[2], 0.5));
      g.globalAlpha = 0.45 + r() * 0.35; g.fillStyle = gr; g.fill();
    }
    g.globalAlpha = 0.25; g.strokeStyle = '#fff8e0'; g.lineWidth = 2;
    for (let i = 0; i < 25; i++) { g.beginPath(); const x = r() * TW, y = r() * TH; g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 40); g.stroke(); }
    g.globalAlpha = 1;
    return c;
  }
  // 中の層：つぶつぶのハチの巣。深いほど暗い
  function innerTex(r, pal, k, maxK, area) {
    const [c, g] = cv(TW, TH);
    const t = 0.15 + 0.6 * (1 - (k - 1) / Math.max(1, maxK - 1)); // k=1(いちばん下)ほど暗い
    // 中の層：浅い層(inner1)と深い層(inner2)で模様がちがう。深いほど暗くする
    const tex = artImg(`rock/${area}_inner${k <= 2 ? 2 : 1}`) || artImg(`rock/${area}_inner${k <= 2 ? 1 : 2}`);
    if (tex) { // ChatGPT の中の層の模様。深いほど暗くする
      for (let y = 0; y < TH; y += 170) for (let x = 0; x < TW; x += 170) g.drawImage(tex, x, y, 170, 170);
      g.fillStyle = `rgba(20,8,0,${(1 - t) * 0.7})`; g.fillRect(0, 0, TW, TH);
      return c;
    }
    g.fillStyle = mix(pal[1], pal[2], 1 - t); g.fillRect(0, 0, TW, TH);
    for (let i = 0; i < 1400; i++) {
      const x = r() * TW, y = r() * TH, s = 1.4 + r() * 2.6;
      const gr = g.createRadialGradient(x - s * 0.3, y - s * 0.3, 0, x, y, s);
      gr.addColorStop(0, mix(pal[0], pal[1], 1 - t)); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    }
    g.fillStyle = 'rgba(40,15,0,0.25)';
    for (let i = 0; i < 500; i++) g.fillRect(r() * TW, r() * TH, 1, 1);
    return c;
  }
  // 1マスのふくらみ（上が明るく下が暗い）
  function bumpSprite() {
    const [c, g] = cv(HW + 2, HR * 2 + 2);
    const p = new Path2D(); hexPath(p, HW / 2 + 1, HR + 1, HR);
    const gr = g.createLinearGradient(0, 0, 0, HR * 2);
    gr.addColorStop(0, 'rgba(255,240,200,0.35)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(40,15,0,0.4)');
    g.fillStyle = gr; g.fill(p);
    g.strokeStyle = 'rgba(60,25,5,0.55)'; g.lineWidth = 0.9; g.stroke(p);
    return c;
  }
  function trayBg() {
    const [c, g] = cv(TW, TH);
    const board = artImg('ui/clean_board');
    if (board) { drawFit(g, board, 0, 0, TW, TH, true); return c; }
    const gr = g.createLinearGradient(0, 0, 0, TH); gr.addColorStop(0, '#6f86a6'); gr.addColorStop(1, '#4d6282');
    g.fillStyle = gr; g.fillRect(0, 0, TW, TH);
    g.strokeStyle = 'rgba(220,235,255,0.35)'; g.lineWidth = 1;
    for (let x = 12; x < TW; x += 24) { g.beginPath(); g.moveTo(x, 8); g.lineTo(x, TH - 8); g.stroke(); }
    for (let y = 12; y < TH; y += 24) { g.beginPath(); g.moveTo(8, y); g.lineTo(TW - 8, y); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.strokeRect(4, 4, TW - 8, TH - 8);
    return c;
  }

  // ---------- はじめる ----------
  // 化石の絵と岩の絵を読んでから始める
  function start(spId, part, area, onDone) {
    const rk = [1, 2, 3].map(i => `rock/${area}_${i}`).concat([`rock/${area}_inner1`, `rock/${area}_inner2`, 'rock/legend_1', 'rock/legend_2', 'rock/legend_inner1', 'rock/legend_inner2']);
    return Game.cover(Art.need([Art.fossilKey(spId), ...rk])).then(() => start0(spId, part, area, onDone));
  }
  function start0(spId, part, area, onDone) {
    if (part === 'head') Art.ready(Art.myURL(spId)); // ふっかつの 絵を 先に 読んでおく
    const up = Game.S.up;
    const r = Art.rng(Art.hash(spId + part + Date.now()));
    const pal = PALETTE[area] || PALETTE.forest;
    const rare = DATA.species(spId).rare || 1;
    // 化石を台のまん中に
    const alphaAt = (x, y) => { const X = Math.round(x * SC), Y = Math.round(y * SC); if (X < 0 || Y < 0 || X >= TW * SC || Y >= TH * SC) return 0; return fa[(Y * TW * SC + X) * 4 + 3]; };
    // 岩のかたち（でこぼこの楕円）
    const bumps = Array.from({ length: 6 }, () => [1 + Math.floor(r() * 5), r() * 0.08, r() * 6.28]);
    const rad = a => { let k = 1; for (const [f, amp, ph] of bumps) k += Math.sin(a * f + ph) * amp; return k; };
    const blob = new Path2D(), blobPts = [];
    for (let i = 0; i < 64; i++) { const a = i / 64 * 6.28, k = rad(a); const p = [TW / 2 + Math.cos(a) * TW * 0.47 * k, TH / 2 + Math.sin(a) * TH * 0.45 * k]; blobPts.push(p); i ? blob.lineTo(...p) : blob.moveTo(...p); }
    blob.closePath();
    // ChatGPT の岩のかたまり（rock/<エリア>_1〜3）があれば、その形と表面をそのまま使う
    // レジェンドの化石は特別な岩に入っている（絵があれば）
    const rockSet = DATA.species(spId).rare >= 4 && (artImg('rock/legend_1') || artImg('rock/legend_2')) ? 'legend' : area;
    const lumps = [1, 2, 3].map(i => artImg(`rock/${rockSet}_${i}`)).filter(Boolean);
    let lump = null, la = null;
    if (lumps.length) {
      lump = cv(TW, TH); drawFit(lump[1], lumps[Math.floor(r() * lumps.length)], TW * 0.01, TH * 0.01, TW * 0.98, TH * 0.98);
      la = lump[1].getImageData(0, 0, TW * SC, TH * SC).data;
    }
    const lumpAt = (x, y) => { const X = Math.round(x * SC), Y = Math.round(y * SC); if (X < 0 || Y < 0 || X >= TW * SC || Y >= TH * SC) return 0; return la[(Y * TW * SC + X) * 4 + 3]; };
    // 化石を 台の まん中に。岩の絵から はみ出さない 大きさに ちぢめる（はみ出た 所は 削れない 見えない岩に なっていた）
    const fossil = Art.fossilCanvas(spId, part, Math.round(TH * 0.92) * SC);
    const [fc, fg] = cv(TW, TH);
    let FS = Math.round(TH * 0.92), fa;
    for (let tries = 0; tries < 8; tries++) {
      fg.clearRect(0, 0, TW, TH); fg.drawImage(fossil, (TW - FS) / 2, (TH - FS) / 2, FS, FS);
      fa = fg.getImageData(0, 0, TW * SC, TH * SC).data;
      if (!la) break;
      let tot = 0, out = 0;
      for (let Y = 0; Y < TH * SC; Y += 4) for (let X = 0; X < TW * SC; X += 4) { const i = (Y * TW * SC + X) * 4 + 3; if (fa[i] > 60) { tot++; if (la[i] <= 100) out++; } }
      if (!tot || out / tot < 0.015) break;
      FS = Math.round(FS * 0.93);
    }
    const inBlob = lump ? (x, y) => lumpAt(x, y) > 100 : (x, y) => { const dx = (x - TW / 2) / (TW * 0.47), dy = (y - TH / 2) / (TH * 0.45); return Math.hypot(dx, dy) < rad(Math.atan2(dy * TH * 0.45, dx * TW * 0.47)) + 0.04; };
    // マス
    const nz = noise(r), cells = [];
    for (let row = 0; row * HH < TH + HR; row++) for (let col = 0; col * HW < TW + HW; col++) {
      const x = col * HW + (row & 1 ? HW / 2 : 0), y = row * HH;
      let cov = 0; for (let k = 0; k < 7; k++) { const a = k / 6 * 6.28; const d = k === 6 ? 0 : HR * 0.65; if (alphaAt(x + Math.cos(a) * d, y + Math.sin(a) * d) > 60) cov++; }
      cov /= 7;
      if (!inBlob(x, y) && !cov) continue;
      // 岩の絵の 外に はみ出た 化石は さいしょから 出ている（見えない 岩が のこって 99%で 止まるのを ふせぐ）
      const depth = !inBlob(x, y) ? 0 : Math.max(2, Math.min(5, Math.round(3 + nz(x, y) * 1.4 + (cov ? 0.6 : 0) + THICK[rare])));
      cells.push({ x, y, init: depth, depth, cov, hp: 1, acc: 0, flash: 0 });
    }
    const maxK = 5;
    const [rc, rg] = cv(TW, TH);
    const surf = lump ? lump[0] : surfaceTex(r, pal, area);
    const pat = c => { const p = rg.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix([1 / SC, 0, 0, 1 / SC, 0, 0])); return p; };
    const inner = [null]; for (let k = 1; k <= maxK; k++) inner.push(pat(innerTex(r, pal, k, maxK, rockSet)));
    const [dc, dg] = cv(TW, TH); // 傷のついた化石
    const time = TIME + up.time * 10;
    st = {
      spId, part, area, onDone, rare, pass: PASS[rare], fragile: FRAGILE[rare], cells, blob, blobPts, fossil: fc, dmgC: dc, dmgG: dg, rockC: rc, rockG: rg, surfPat: pat(surf), inner,
      bump: bumpSprite(), bg: trayBg(), tool: 'hammer', time, left: time, phase: 'count', count: 3.2, fade: 0,
      down: null, rings: [], dust: [], xray: 0, xrayCool: 0, dirty: true, dmgDirty: true, last: performance.now(),
      talkT: 0, talkMin: 0, seen: false, doneT: 0, hits: { hammer: 0, drill: 0 }, lastDamage: -9,
    };
    if (lump) { // 岩の形のマスク：岩の絵＋化石の上のマス
      const [mc, mg] = cv(TW, TH); mg.drawImage(lump[0], 0, 0, TW, TH);
      st.mask = mc; st.lump = lump[0];
    }
    // ズーム：岩の まわりだけを 台いっぱいに 大きく うつす（指で ほりやすく）
    {
      const on = cells.filter(c => c.init > 0 || c.cov > 0), M = HR * 1.6;
      if (on.length) {
        let x0 = Math.min(...on.map(c => c.x)) - M, x1 = Math.max(...on.map(c => c.x)) + M, y0 = Math.min(...on.map(c => c.y)) - M, y1 = Math.max(...on.map(c => c.y)) + M;
        const z = Math.max(1, Math.min(1.7, TW / (x1 - x0), TH / (y1 - y0)));
        const vw = TW / z, vh = TH / z, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        st.view = { z, ox: Math.max(0, Math.min(TW - vw, cx - vw / 2)), oy: Math.max(0, Math.min(TH - vh, cy - vh / 2)) };
      }
    }
    if (!st.view) st.view = { z: 1, ox: 0, oy: 0 };
    st.fossilW = cells.reduce((a, c) => a + c.cov, 0) || 1;
    st.fossilLayers = cells.reduce((a, c) => a + (c.cov ? c.init : 0), 0) || 1;
    setTool('hammer');
    document.getElementById('helperFace').src = Art.charaURL('chara/helper', '#7cc4e8');
    say(pick('start'), true);
    document.getElementById('xrayBtn').disabled = false;
    Game.show('clean');
    Sfx.play('tap');
    requestAnimationFrame(loop);
  }

  // ---------- 相棒のひとこと ----------
  const LINES = {
    start: ['きんちょうするッピ…', 'さあ、クリーニング開始ッピ！'],
    early: ['まずは ハンマーで 大きく わるッピ！', '岩は 何層にも なってるッピ。'],
    hammer: ['ハンマーは 化石に当てないように 気をつけるッピ！', 'いい音ッピ！ その調子ッピ。'],
    drill: ['ドリルの音って くすぐったいッピ〜', 'ていねいに けずっていくッピ〜'],
    xray: ['X線で 中が まる見えッピ♪', '化石の形を おぼえておくッピ！'],
    seen: ['化石が 見えてきたッピ！', 'おおっ、ホネっぽいのが 出てきたッピ！'],
    damage: ['あっ！ 化石が 欠けちゃったッピ…', 'そこは化石ッピ！ やさしく、やさしく…'],
    mid: ['まだ 時間は あるッピ。', 'あせらず いくッピ♪', 'がんばるッピ〜！ もっと点数を ねらうッピ♪'],
    good: ['はやくて ていねい！ すごいッピ♪', 'いい調子ッピ！'],
    late: ['あと少しッピ！', '時間が なくなってきたッピ！'],
    done: ['全部 出たッピ！', 'このくらいで いいかもッピ。けずりすぎ注意ッピ！'],
  };
  const pick = k => LINES[k][Math.floor(Math.random() * LINES[k].length)];
  function say(text, force) {
    if (!st) return;
    if (!force && st.talkMin > 0) return;
    document.getElementById('helperText').textContent = text;
    st.talkT = 4.5; st.talkMin = 2.2;
  }
  function autoTalk(m) {
    if (st.talkT > 0) return;
    if (st.left < 15) say(pick('late'));
    else if (!st.seen) say(pick(st.hits.hammer < 3 ? 'early' : 'mid'));
    else if (m.health > 0.95 && m.exposed > 0.5) say(pick('good'));
    else say(pick('mid'));
  }

  // ---------- 道具 ----------
  function setTool(t) {
    if (!st) return;
    st.tool = t;
    document.querySelectorAll('#clean .tool').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
  }
  const drillR = () => HR * [2, 2, 2.5, 2.8, 3.1, 3.4][Math.min(5, Game.S.up.drill || 1)]; // ショップの Lv で 太く

  function damage(c, n) {
    c.hp = Math.max(0, c.hp - n * st.fragile); c.flash = 0.35; st.dmgDirty = true;
    if (performance.now() / 1000 - st.lastDamage > 1.5) { st.lastDamage = performance.now() / 1000; say(pick('damage'), true); Sfx.play('crack'); }
  }

  function hammer(x, y) {
    const R = HR * 5;
    const soft = [1, 1, 0.6, 0.45, 0.33, 0.25][Math.min(5, Game.S.up.hammer || 1)]; // Lv が 上がるほど 化石が 傷つきにくい
    let broke = 0;
    for (const c of st.cells) {
      const d = Math.hypot(c.x - x, c.y - y); if (d > R) continue;
      if (c.depth > 0) { c.depth--; c.acc = 0; broke++; }
      else if (c.cov > 0) damage(c, (0.2 + 0.45 * (1 - d / R)) * soft); // 出ている化石をハンマーで叩くと 大きく傷つく
    }
    st.rings.push({ x, y, t: 0 });
    for (let i = 0; i < 6 + broke / 3; i++) { const a = Math.random() * 6.28, s = 40 + Math.random() * 120; st.dust.push({ x: x + Math.cos(a) * R * 0.5, y: y + Math.sin(a) * R * 0.5, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, life: 0.5 + Math.random() * 0.3, max: 0.8, big: true }); }
    st.dirty = true; st.hits.hammer++;
    Sfx.play('hammer');
    if (st.hits.hammer === 1 || Math.random() < 0.15) say(pick('hammer'));
  }

  function drill(x, y, dt) {
    const R = drillR();
    const soft = [1, 1, 0.8, 0.65, 0.5, 0.4][Math.min(5, Game.S.up.drill || 1)]; // Lv が 上がるほど 化石が 傷つきにくい
    for (const c of st.cells) {
      const d = Math.hypot(c.x - x, c.y - y); if (d > R) continue;
      const w = d < HR * 1.1 ? 1 : 0.5;
      if (c.depth > 0) {
        c.acc += dt * w * 9;
        while (c.acc >= 1 && c.depth > 0) {
          c.acc -= 1; c.depth--; st.dirty = true;
          for (let i = 0; i < 6; i++) st.dust.push({ x: c.x, y: c.y, vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.7) * 100, life: 0.6 + Math.random() * 0.6, max: 1.2 });
        }
      } else if (c.cov > 0 && d < HR * 1.1) damage(c, dt * 0.35 * soft); // 化石を 傷つけるのは ドリルの 先っぽだけ（太くしても まわりは 傷つけない）
    }
    for (let i = 0; i < 3; i++) st.dust.push({ x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 6, vx: (Math.random() - 0.5) * 140, vy: (Math.random() - 0.8) * 110, life: 0.5 + Math.random() * 0.7, max: 1.2 });
    st.hits.drill += dt;
  }

  function xray() {
    if (!st || st.phase !== 'play') return;
    st.xray = 1.8; st.xrayCool = 0; st.xrayUsed = (st.xrayUsed || 0) + 1; Sfx.play('heal');
    say(pick('xray'), true);
  }

  function measure() {
    let ex = 0, hp = 0, layers = 0;
    for (const c of st.cells) if (c.cov) { if (c.depth === 0) ex += c.cov; hp += c.cov * c.hp; layers += c.init - c.depth; }
    let exposed = ex / st.fossilW; if (exposed > 0.985) exposed = 1; // のこり ほんの 少しは 終わりに する
    const health = hp / st.fossilW, progress = layers / st.fossilLayers;
    const score = Math.max(0, Math.min(100, Math.round(100 * Math.pow(exposed, 1.1) * Math.pow(health, 1.6))));
    return { exposed, health, progress, score };
  }

  // ---------- 描く ----------
  function drawRock() {
    const g = st.rockG; g.clearRect(0, 0, TW, TH);
    g.save(); if (!st.mask) g.clip(st.blob);
    const paths = {}, innerCells = [];
    for (const c of st.cells) {
      if (c.depth <= 0) continue;
      const k = c.depth === c.init ? 's' : c.depth;
      (paths[k] || (paths[k] = new Path2D()));
      hexPath(paths[k], c.x, c.y, HR + 0.5);
      if (k !== 's') innerCells.push(c);
    }
    for (const k in paths) { g.fillStyle = k === 's' ? st.surfPat : st.inner[k]; g.fill(paths[k]); }
    for (const c of innerCells) g.drawImage(st.bump, c.x - HW / 2 - 1, c.y - HR - 1, HW + 2, HR * 2 + 2);
    if (st.mask) { // 岩の絵の形に切る（かげやふちは絵にまかせる）
      g.globalCompositeOperation = 'destination-in'; g.drawImage(st.mask, 0, 0, TW, TH);
      g.globalCompositeOperation = 'source-over'; g.restore(); st.dirty = false; return;
    }
    // 丸みのある岩に見せる：左上が明るく、ふちが暗い
    g.globalCompositeOperation = 'source-atop';
    const sh = g.createRadialGradient(TW * 0.38, TH * 0.32, 20, TW / 2, TH / 2, TW * 0.55);
    sh.addColorStop(0, 'rgba(255,250,225,0.28)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(70,30,5,0.45)');
    g.fillStyle = sh; g.fillRect(0, 0, TW, TH);
    g.strokeStyle = 'rgba(80,35,8,0.6)'; g.lineWidth = 5; g.stroke(st.blob);
    g.globalCompositeOperation = 'source-over';
    g.restore();
    st.dirty = false;
  }
  function drawDamage() {
    const g = st.dmgG; g.clearRect(0, 0, TW, TH);
    g.drawImage(st.fossil, 0, 0, TW, TH);
    g.globalCompositeOperation = 'source-atop';
    for (const c of st.cells) if (c.cov && c.hp < 0.98) {
      const p = new Path2D(); hexPath(p, c.x, c.y, HR + 0.5);
      // 岩の色（茶色）と まちがえないよう、傷は 赤むらさきに くすませる
      g.fillStyle = `rgba(120,20,45,${Math.min(0.8, (1 - c.hp) * 0.85)})`; g.fill(p);
      if (c.hp < 0.75) { g.strokeStyle = `rgba(255,50,70,${Math.min(0.9, (0.75 - c.hp) * 2)})`; g.lineWidth = 1.2; g.stroke(p); }
      const ck = artImg('fx/crack');
      if (c.hp < 0.5 && ck) { g.globalCompositeOperation = 'source-over'; g.drawImage(ck, c.x - HR * 1.2, c.y - HR * 1.2, HR * 2.4, HR * 2.4); g.globalCompositeOperation = 'source-atop'; }
      else if (c.hp < 0.5) { g.strokeStyle = 'rgba(70,0,20,0.9)'; g.lineWidth = 1; g.beginPath(); g.moveTo(c.x - 4, c.y - 3); g.lineTo(c.x + 1, c.y + 1); g.lineTo(c.x - 1, c.y + 5); g.stroke(); }
    }
    g.globalCompositeOperation = 'source-over';
    st.dmgDirty = false;
  }

  const worldT = ctx => { const V = st.view, k = SC * V.z; ctx.setTransform(k, 0, 0, k, -V.ox * k, -V.oy * k); };
  function drawTray(ctx, dt) {
    ctx.setTransform(SC, 0, 0, SC, 0, 0);
    ctx.clearRect(0, 0, TW, TH);
    worldT(ctx);
    ctx.drawImage(st.bg, 0, 0, TW, TH);
    if (st.phase === 'count') ctx.globalAlpha = st.fade;
    else ctx.drawImage(st.dmgC, 0, 0, TW, TH); // カウント中は化石を見せない
    if (st.dirty) drawRock();
    // X線：最初に白く光って、そのあと岩がすける
    const xa = st.xray > 0 ? (st.xray > 1.5 ? 1 : 0.22) : 1;
    ctx.globalAlpha *= xa;
    ctx.drawImage(st.rockC, 0, 0, TW, TH);
    ctx.globalAlpha = 1;
    if (st.xray > 1.5) { ctx.fillStyle = `rgba(255,255,255,${(st.xray - 1.5) / 0.3 * 0.9})`; ctx.fillRect(0, 0, TW, TH); }
    else if (st.xray > 0) { ctx.fillStyle = 'rgba(200,230,255,0.18)'; ctx.fillRect(0, 0, TW, TH); }
    // 傷がついた所が赤く光る
    for (const c of st.cells) if (c.flash > 0) { c.flash -= dt; const p = new Path2D(); hexPath(p, c.x, c.y, HR); ctx.fillStyle = `rgba(255,40,30,${Math.max(0, c.flash) * 1.6})`; ctx.fill(p); }
    // ハンマーの白い輪
    st.rings = st.rings.filter(r => (r.t += dt) < 0.35);
    const hit = artImg('fx/hammer_hit');
    for (const r of st.rings) {
      const k = r.t / 0.35, R = HR * 5 * (0.7 + k * 0.5);
      if (hit) { ctx.globalAlpha = 1 - k; ctx.drawImage(hit, r.x - R * 1.2, r.y - R * 1.2, R * 2.4, R * 2.4); ctx.globalAlpha = 1; continue; }
      ctx.fillStyle = `rgba(255,255,255,${(1 - k) * 0.35})`; ctx.beginPath(); ctx.arc(r.x, r.y, R, 0, 7); ctx.fill();
      ctx.strokeStyle = `rgba(255,255,255,${1 - k})`; ctx.lineWidth = 4 * (1 - k) + 1; ctx.stroke();
    }
    // 粉
    st.dust = st.dust.filter(p => (p.life -= dt) > 0);
    const dustIm = artImg('fx/dust');
    for (const p of st.dust) {
      p.vx *= 0.96; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.globalAlpha = Math.min(1, p.life / p.max * 1.5);
      if (dustIm) { const s = p.big ? 9 : 5; ctx.drawImage(dustIm, p.x - s / 2, p.y - s / 2, s, s); continue; }
      ctx.fillStyle = p.big ? '#c98a45' : (Math.random() < 0.5 ? '#f3cf7a' : '#d79a4a');
      const s = p.big ? 3 : 1.6; ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    // のこり10秒：まわりが 赤く ドクドク光って、大きな 数字が 出る（ここから 画面の 座標）
    ctx.setTransform(SC, 0, 0, SC, 0, 0);
    if (st.phase === 'play' && st.left <= 10 && st.left > 0) {
      const beat = 0.5 + 0.5 * Math.sin(performance.now() / 1000 * Math.PI * 4);
      const vg = ctx.createRadialGradient(TW / 2, TH / 2, TH * 0.22, TW / 2, TH / 2, TW * 0.58);
      vg.addColorStop(0, 'rgba(255,0,0,0)'); vg.addColorStop(1, `rgba(255,20,10,${0.42 + beat * 0.38})`);
      ctx.fillStyle = vg; ctx.fillRect(0, 0, TW, TH);
      const n = Math.ceil(st.left), k = Math.min(1.4, st.pop || 0), fs = 92 * (1 + k * 0.3);
      ctx.save(); ctx.globalAlpha = 0.8 + Math.min(0.2, k * 0.2); ctx.font = `900 ${fs}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.strokeText(n, TW / 2, 105); ctx.fillStyle = n <= 3 ? '#e0101a' : '#ff5a1f'; ctx.fillText(n, TW / 2, 105); ctx.restore();
    }
    // ドリルの赤い十字線（岩の 座標）
    worldT(ctx);
    const cur = artImg('fx/drill_cursor');
    if (st.down && st.tool === 'drill' && st.phase === 'play' && cur) {
      const R = drillR() * 2.2; ctx.drawImage(cur, st.down[0] - R, st.down[1] - R, R * 2, R * 2);
      drawLoupe(ctx, st.down[0], st.down[1]);
    } else if (st.down && st.tool === 'drill' && st.phase === 'play') {
      ctx.strokeStyle = 'rgba(255,40,40,0.75)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, st.down[1]); ctx.lineTo(TW, st.down[1]); ctx.moveTo(st.down[0], 0); ctx.lineTo(st.down[0], TH); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(st.down[0], st.down[1], drillR(), 0, 7); ctx.stroke();
      drawLoupe(ctx, st.down[0], st.down[1]);
    } else hideLoupe();
    ctx.setTransform(SC, 0, 0, SC, 0, 0);
    // カウントダウン
    if (st.phase === 'count') {
      const n = Math.ceil(st.count - 0.2);
      if (n >= 1 && n <= 3) {
        const f = st.count - 0.2 - (n - 1); // 1→0
        ctx.save(); ctx.translate(TW / 2, TH / 2); ctx.scale(1 + f * 0.5, 1 + f * 0.5);
        const ci = artImg('ui/count_' + n);
        if (ci) { drawFit(ctx, ci, -110, -110, 220, 220); ctx.restore(); }
        else {
        ctx.font = '900 130px "M PLUS Rounded 1c", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 12; ctx.strokeStyle = '#fff'; ctx.strokeText(n, 0, 0);
        ctx.fillStyle = ['#e8452c', '#f0b020', '#5cc84a'][n - 1]; ctx.fillText(n, 0, 0);
        ctx.lineWidth = 3; ctx.strokeStyle = '#3a2410'; ctx.strokeText(n, 0, 0);
        ctx.restore();
        }
      }
    }
    if (st.phase === 'result') drawBanner(ctx);
  }

  // ルーペ：指でかくれて見えないので、削っている所を 台の外（道具ボタンの上）に うかべて見せる
  const LOUPE_CSS = 124, LOUPE_ZOOM = 1.15; // 画面で見たときの 大きさの倍率（1 = 同じ大きさ）
  // ルーペの絵の「レンズの穴」（外から届かない透明なところ）の中心と半径を調べる（絵が変わっても合うように）
  let lensInfo;
  function lensOf(fr) {
    if (lensInfo !== undefined) return lensInfo;
    lensInfo = null;
    try {
      const N = 128, [c, g] = cv(N, N); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fr, 0, 0, N, N);
      const d = g.getImageData(0, 0, N, N).data, out = new Uint8Array(N * N), stack = [];
      const clear = i => d[i * 4 + 3] < 60;
      for (let i = 0; i < N; i++) for (const j of [i, (N - 1) * N + i, i * N, i * N + N - 1]) if (clear(j) && !out[j]) { out[j] = 1; stack.push(j); }
      while (stack.length) { const j = stack.pop(), x = j % N, y = (j - x) / N; for (const [X, Y] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) { if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const q = Y * N + X; if (!out[q] && clear(q)) { out[q] = 1; stack.push(q); } } }
      let n = 0, sx = 0, sy = 0;
      for (let j = 0; j < N * N; j++) if (!out[j] && clear(j)) { n++; sx += j % N; sy += Math.floor(j / N); }
      if (n > N * N * 0.03) lensInfo = { x: (sx / n + 0.5) / N, y: (sy / n + 0.5) / N, r: Math.sqrt(n / Math.PI) / N };
    } catch (e) {}
    return lensInfo;
  }
  function hideLoupe() { const lc = document.getElementById('loupeCv'); if (lc && lc.style.display !== 'none') lc.style.display = 'none'; }
  function drawLoupe(ctx, x, y) {
    const lc = document.getElementById('loupeCv'), main = ctx.canvas;
    if (!lc) return;
    let N = +lc.dataset.n || LOUPE_CSS;
    if (lc.style.display !== 'block') {
      // 台の下が あいていれば そこに大きく。せまい画面では 道具ボタンの列の上に うかべる（指は 台の上なので じゃまにならない）
      const scr = document.getElementById('clean'), sb = scr.getBoundingClientRect(), mb = main.getBoundingClientRect();
      const below = window.innerHeight - mb.bottom - 14;
      if (below >= 130) { N = Math.min(210, below); lc.style.top = (mb.bottom - sb.top + scr.scrollTop + 10) + 'px'; }
      else { N = LOUPE_CSS; const tb = document.querySelector('#clean .cleanTools').getBoundingClientRect(); lc.style.top = Math.max(0, tb.top - sb.top + scr.scrollTop + tb.height / 2 - N / 2 - 10) + 'px'; }
      lc.dataset.n = N; lc.style.width = lc.style.height = N + 'px';
      lc.style.display = 'block';
    }
    if (lc.width !== N * SC) { lc.width = N * SC; lc.height = N * SC; }
    const g = lc.getContext('2d'); g.setTransform(SC, 0, 0, SC, 0, 0); g.clearRect(0, 0, N, N);
    const fr = artImg('ui/loupe'), L = fr && lensOf(fr);
    const R = L ? L.r * N : N / 2 - 5, cx = L ? L.x * N : N / 2, cy = L ? L.y * N : N / 2;
    const cssPerUnit = main.getBoundingClientRect().width / TW || 1;
    const sr = R / (LOUPE_ZOOM * cssPerUnit); // 台の上の 何ドット分を うつすか（画面の 座標で）
    const V = st.view; x = (x - V.ox) * V.z; y = (y - V.oy) * V.z;
    g.save();
    g.beginPath(); g.arc(cx, cy, R + (L ? 1.5 : 0), 0, 7); g.clip();
    g.fillStyle = '#4d6282'; g.fillRect(0, 0, N, N);
    g.imageSmoothingEnabled = true;
    g.drawImage(main, (x - sr) * SC, (y - sr) * SC, sr * 2 * SC, sr * 2 * SC, cx - R, cy - R, R * 2, R * 2);
    // まん中の しるし
    g.strokeStyle = 'rgba(255,60,60,0.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx - 6, cy); g.lineTo(cx + 6, cy); g.moveTo(cx, cy - 6); g.lineTo(cx, cy + 6); g.stroke();
    const gl = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    gl.addColorStop(0, 'rgba(255,255,255,0.22)'); gl.addColorStop(0.4, 'rgba(255,255,255,0)');
    g.fillStyle = gl; g.fillRect(cx - R, cy - R, R * 2, R * 2);
    g.restore();
    if (fr) { g.drawImage(fr, 0, 0, N, N); return; }
    g.beginPath(); g.arc(cx, cy, R, 0, 7); g.lineWidth = 6; g.strokeStyle = '#f4f6f9'; g.stroke();
    g.lineWidth = 1.5; g.strokeStyle = '#1c2433'; g.beginPath(); g.arc(cx, cy, R + 3, 0, 7); g.stroke();
  }

  // 結果の星形バナー
  function drawBanner(ctx) {
    const R = st.result, t = Math.min(1, R.t / 0.35);
    ctx.save(); ctx.translate(TW / 2, TH / 2 - 20); const s = 0.3 + 0.7 * t + Math.sin(Math.min(1, R.t / 0.5) * Math.PI) * 0.12; ctx.scale(s, s);
    const im = Art.img('ui/burst');
    if (im) ctx.drawImage(im, -200, -150, 400, 300);
    else {
      ctx.beginPath();
      for (let i = 0; i < 28; i++) { const a = i / 28 * 6.28, rr = i % 2 ? 105 : 140; ctx.lineTo(Math.cos(a) * rr * 1.55, Math.sin(a) * rr * 0.95); }
      ctx.closePath();
      const gr = ctx.createRadialGradient(0, 0, 10, 0, 0, 200); gr.addColorStop(0, '#fff6cf'); gr.addColorStop(1, '#e8b84a');
      ctx.fillStyle = gr; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#7a4a10'; ctx.stroke();
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const ri = artImg('ui/result_' + R.key);
    if (ri) drawFit(ctx, ri, -195, -215, 390, 390); // 文字の絵は正方形（まん中に横長の文字）
    else {
    ctx.font = '800 16px "M PLUS Rounded 1c", sans-serif'; ctx.fillStyle = '#7a4a10'; ctx.fillText(R.ruby, 0, -52);
    ctx.font = '900 62px "M PLUS Rounded 1c", sans-serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.strokeText(R.label, 0, -8);
    const tg = ctx.createLinearGradient(0, -40, 0, 30); tg.addColorStop(0, '#ffd23a'); tg.addColorStop(1, '#f06a1a');
    ctx.fillStyle = tg; ctx.fillText(R.label, 0, -8); ctx.lineWidth = 2.5; ctx.strokeStyle = '#6a3008'; ctx.strokeText(R.label, 0, -8);
    }
    ctx.restore();
    // 点数が下から出てくる
    const u = Math.max(0, Math.min(1, (R.t - 0.5) / 0.3));
    if (u > 0) {
      ctx.save(); ctx.translate(TW / 2, TH - 60 + (1 - u) * 60); ctx.globalAlpha = u;
      ctx.font = '900 76px "M PLUS Rounded 1c", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const txt = R.shown + '点';
      ctx.lineWidth = 10; ctx.strokeStyle = '#3a2a5a'; ctx.strokeText(txt, 0, 0);
      const g2 = ctx.createLinearGradient(0, -30, 0, 30); g2.addColorStop(0, '#ffffff'); g2.addColorStop(1, '#c8d4ff');
      ctx.fillStyle = g2; ctx.fillText(txt, 0, 0);
      ctx.restore();
    }
    if (R.t > 1.6) { ctx.font = '700 15px "M PLUS Rounded 1c", sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(R.t * 5); ctx.fillText('タップで つぎへ', TW / 2, TH - 12); ctx.globalAlpha = 1; }
  }

  // 上の画面：3つの行に名前をつけて出す（のこり時間・出てきた量・化石の元気）
  function drawInfo(ctx, m) {
    ctx.setTransform(SC, 0, 0, SC, 0, 0);
    ctx.clearRect(0, 0, IW, IH);
    const board = artImg('ui/clean_info');
    if (board) drawFit(ctx, board, 0, 0, IW, IH, true);
    else { const gr = ctx.createLinearGradient(0, 0, 0, IH); gr.addColorStop(0, '#f4ead6'); gr.addColorStop(1, '#e6d6b8');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(0, 0, IW, IH, 18); ctx.fill(); }
    const X0 = 40, X1 = IW - 40, LBW = 128, ink = '#4a2a10';
    const F = (w, px) => `${w} ${px}px "M PLUS Rounded 1c", sans-serif`;
    const label = (t, y) => { ctx.font = F(800, 21); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink; ctx.fillText(t, X0, y); };
    const value = (t, y, col) => { ctx.font = F(900, 27); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.lineWidth = 5; ctx.strokeStyle = '#fff8ea'; ctx.strokeText(t, X1, y); ctx.fillStyle = col || ink; ctx.fillText(t, X1, y); };
    const bar = (x, y, w, h, f, col) => {
      ctx.fillStyle = 'rgba(74,42,16,0.18)'; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
      if (f > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - h / 2, Math.max(h, w * Math.min(1, f)), h, h / 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.roundRect(x + 4, y - h / 2 + 3, Math.max(0, w * Math.min(1, f) - 8), h * 0.28, h * 0.14); ctx.fill(); }
      ctx.lineWidth = 2.5; ctx.strokeStyle = ink; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.stroke();
    };
    const BX = X0 + LBW, BW = X1 - 86 - BX;
    // 1) のこり時間
    const left = st.phase === 'count' ? st.time : Math.max(0, st.left), frac = left / st.time;
    const tcol = frac > 0.5 ? '#4cbf3a' : frac > 0.2 ? '#f2b02a' : '#e8402a';
    const y1 = 60;
    label('のこり時間', y1);
    const blink = st.left < 10 && st.phase === 'play' && Math.floor(performance.now() / 250) % 2;
    bar(BX, y1, BW, 24, frac, blink ? '#ffb0a0' : tcol);
    value(Math.ceil(left) + '秒', y1, frac > 0.2 ? ink : '#d0281a');
    // 2) 出てきた（化石が見えた量）
    const y2 = 116;
    label('出てきた', y2);
    bar(BX, y2, BW, 24, m.exposed, '#3a9ae8');
    value(Math.round(m.exposed * 100) + '%', y2);
    // 3) 化石の元気（傷つくとホネが欠ける）
    const bOn = artImg('icon/bone_on'), bOff = artImg('icon/bone_off');
    const y3 = 172, segs = bOn && bOff ? 5 : 8, gap = BW / segs; // ホネの絵は横長なので、本数を減らして大きく出す
    label('化石の元気', y3);
    for (let i = 0; i < segs; i++) {
      const on = m.health > i / segs + 0.001, cx = BX + gap * (i + 0.5);
      if (bOn && bOff) { const z = gap * 1.12; ctx.drawImage(on ? bOn : bOff, cx - z / 2, y3 - z / 2, z, z); }
      else { ctx.fillStyle = on ? '#fff8ea' : 'rgba(74,42,16,0.15)'; ctx.strokeStyle = on ? ink : 'rgba(74,42,16,0.3)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(cx - gap * 0.4, y3 - 6, gap * 0.8, 12, 6); ctx.fill(); ctx.stroke(); }
    }
    value(Math.round(m.health * 100) + '%', y3, m.health > 0.6 ? ink : '#d0281a');
  }

  // ---------- 毎フレーム ----------
  function loop(now) {
    if (!st) return;
    const dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
    const m = measure();
    if (st.phase === 'count') {
      const before = Math.ceil(st.count - 0.2);
      st.count -= dt; st.fade = Math.min(1, st.fade + dt / 2.5);
      const after = Math.ceil(st.count - 0.2);
      if (after !== before && after >= 1) Sfx.play('tap');
      if (st.count <= 0) { st.phase = 'play'; st.fade = 1; Sfx.play('found'); say(`${'★'.repeat(st.rare)}の化石ッピ。${st.rare >= 3 ? 'もろくて むずかしいッピ！ ' : ''}${st.pass}点いじょうで 成功ッピ！`, true); }
    } else if (st.phase === 'play') {
      const lb = st.left;
      if (!(window.Tut && Tut.hold)) st.left -= dt; // チュートリアルの説明中は 時間をとめる
      // 時計の 音：ふだんは 1秒ごとに チク・タク。のこり10秒からは 0.5秒ごとに 強く＋1秒ごとに ピッ
      const urg = st.left <= 10;
      const step = urg ? 0.5 : 1;
      if (st.left > 0 && Math.ceil(lb / step) !== Math.ceil(st.left / step)) {
        st.tk = !st.tk; Sfx.clock(st.tk, urg);
        if (urg && Math.ceil(lb) !== Math.ceil(st.left)) { const n = Math.ceil(st.left); Sfx.tone(n <= 3 ? 1320 : 990, n <= 3 ? 0.16 : 0.1, 'square', n <= 3 ? 0.09 : 0.06); st.pop = 1; }
      }
      if (lb > 10 && st.left <= 10) { say('のこり10秒ッピ！ いそぐッピ！', true); Sfx.tone(880, 0.12, 'square', 0.1); Sfx.tone(1320, 0.18, 'square', 0.1, 0.13); st.pop = 1.4; }
      st.pop = Math.max(0, (st.pop || 0) - dt * 2.2);
      if (st.down && st.tool === 'drill') { drill(st.down[0], st.down[1], dt); if (Math.random() < 0.35) Sfx.play('drill'); }
      st.xray = Math.max(0, st.xray - dt);
      if (st.xrayCool > 0) { st.xrayCool -= dt; if (st.xrayCool <= 0) document.getElementById('xrayBtn').disabled = false; }
      if (!st.seen && m.exposed > 0.05) { st.seen = true; say(pick('seen'), true); }
      if (m.exposed >= 0.999) { if (!st.doneT) say(pick('done'), true); st.doneT += dt; if (st.doneT > 1.6) finish(); }
      if (st.left <= 0) { st.left = 0; finish(); }
      st.talkT -= dt; st.talkMin -= dt;
      if (st.down && st.tool === 'drill' && st.hits.drill > 0.6 && st.hits.drill < 0.7) say(pick('drill'));
      autoTalk(m);
    } else if (st.phase === 'result') {
      st.result.t += dt;
      const target = st.result.score;
      if (st.result.t > 0.5) st.result.shown = Math.min(target, Math.round(target * Math.min(1, (st.result.t - 0.5) / 0.5)));
    }
    const dmg = st.dmgDirty; if (dmg) drawDamage();
    // 動きが ある ときだけ 描く（じっと している ときに 毎回 描きなおすと 重くて 熱くなる）
    const busy = st.phase !== 'play' || st.down || st.dirty || dmg || st.xray > 0 || st.left <= 10 || st.rings.length || st.dust.length || st.cells.some(c => c.flash > 0);
    if (busy || st.wasBusy || now - (st.drawn || 0) > 400) { st.drawn = now; drawTray(document.getElementById('cleanCanvas').getContext('2d'), dt); }
    st.wasBusy = busy;
    const ik = [st.phase, Math.round(Math.max(0, st.left) * 5), Math.round(m.exposed * 300), Math.round(m.health * 100), st.left < 10 ? Math.floor(performance.now() / 250) % 2 : 0, !!artImg('ui/clean_info')].join();
    if (st && (ik !== st.ik || st.phase === 'count')) { st.ik = ik; drawInfo(document.getElementById('cleanInfo').getContext('2d'), m); }
    if (st && st.phase !== 'gone') requestAnimationFrame(loop);
  }

  // ---------- 終わり ----------
  function finish() {
    if (!st || st.phase !== 'play') return;
    st.down = null; st.xray = 0;
    const m = measure();
    // 成功ラインに届かなければ失敗：化石はこわれて、何も手に入らない（ふっかつもしない）
    const fail = m.score < st.pass;
    const [label, ruby, key] = fail ? ['しっぱい…', '', 'bad'] : m.score >= 90 ? ['大成功!!', 'だいせいこう', 'great'] : m.score >= 70 ? ['成功!', 'せいこう', 'good'] : ['まあまあ', '', 'ok'];
    st.phase = 'result';
    st.result = { t: 0, score: m.score, shown: 0, label, ruby, key, m, fail };
    if (fail) {
      Game.S.digs++; Game.save();
      st.msgs = [`化石が こわれてしまった… 何も手に入らなかった。（この化石は ${st.pass}点いじょうで 成功）`];
    }
    const had = Game.S.dex[st.spId] && Game.S.dex[st.spId].parts[st.part] != null, spc = DATA.species(st.spId);
    if (!fail) { st.msgs = Game.addPart(st.spId, st.part, m.score); Explore.gotFossil(st.spId, st.part); const gm = m.score >= 90 ? 10 : 5; Game.S.gems = (Game.S.gems || 0) + gm; st.msgs.push(`💎ダイヤ ${gm}こ もらった${gm > 5 ? '（大成功ボーナス）' : ''}`); }
    if (window.Meta) Meta.onClean({ score: m.score, fail, rare: st.rare, el: spc.el, area: st.area, newPart: !fail && !had, newRevive: !fail && !had && st.part === 'head', eventSp: spc.home === 'event', left: st.left, hammer: st.hits.hammer, drill: st.hits.drill, xray: st.xrayUsed || 0, health: m.health });
    Sfx.play(fail ? 'bad' : m.score >= 70 ? 'win' : 'found');
    say(fail ? 'こわれちゃったッピ… つぎは もっと ていねいに いくッピ…' : m.score >= 90 ? 'すごいッピ！ 大成功ッピ〜♪' : m.score >= 70 ? 'やったッピ！' : 'ギリギリ 成功ッピ！', true);
  }

  async function afterResult() {
    if (!st || st.phase !== 'result' || st.result.t < 1.2) return;
    st.phase = 'gone';
    const s = st; Sfx.play('tap');
    if (s.part === 'head' && s.msgs[0].includes('ふっかつ')) await revive(s.spId);
    showMessages(s);
  }

  // ふっかつの演出：ピカッ → 色つきで登場＋「ふっかつ！」
  function revive(id) {
    return new Promise(async res => {
      const box = document.getElementById('revive');
      const src = Art.myURL(id);
      await Art.ready(src); // 絵が 読みこめてから 出す
      const ban = Art.img('ui/revive_banner');
      box.innerHTML = `<div class="rvFlash"></div><div class="rvBanner">${ban ? `<img src="${ban.src}" alt="ふっかつ！">` : 'ふっかつ！'}</div><img class="rvBody" src="${src}" alt=""><div class="rvName">${Game.stars(DATA.species(id).grade || DATA.species(id).rare)}<br>${DATA.species(id).name}</div>`;
      // 黒い画面で ためずに、すぐ ピカッと光って 色つきで登場＋「ふっかつ！」
      const el = Art.readyEl(src); if (el) { el.className = 'rvBody'; el.alt = ''; box.querySelector('.rvBody').replaceWith(el); } // 読みこみずみの 絵を そのまま使う
      box.className = 'on s3 s4';
      Sfx.play('win');
      setTimeout(() => { box.onclick = () => { box.className = ''; box.innerHTML = ''; box.onclick = null; res(); }; }, 900);
    });
  }

  function showMessages(s) {
    const box = document.getElementById('cleanResult');
    box.innerHTML = '';
    const sp = DATA.species(s.spId), m = s.result.m;
    const c = Art.fossilCanvas(s.spId, s.part, 200); c.className = 'resFossil' + (s.result.fail ? ' broken' : '');
    box.append(c, Game.el('div', 'resName', `${Game.stars(sp.grade || sp.rare)} <small class="resGrade">${['', 'ふつう', 'ちょっとレア', 'レア', '伝説', '神話級'][sp.grade || sp.rare]}</small><br>${sp.name}の${DATA.PARTS[s.part].name}`),
      Game.el('div', 'resScore', `${s.result.label} ${m.score}点 <small>／ 成功は ${s.pass}点から</small>`),
      // 点数は「出てきた」と「化石の元気」（上の メーターと 同じ ことば）で きまる
      Game.el('div', 'resSub', `出てきた ${Math.round(m.exposed * 100)}%・化石の元気 ${Math.round(m.health * 100)}%　→　${m.score}点`), Game.el('div', 'resSub resHint', '100点まんてん。傷が あると 点が 大きく へるよ'));
    for (const t of s.msgs) box.append(Game.el('p', 'resMsg', t));
    const ok = Game.el('button', 'big', 'OK'); box.append(ok);
    box.classList.add('on');
    ok.onclick = () => { box.classList.remove('on'); if (st === s) { st = null; free(); } s.onDone && s.onDone(!!(s.result && s.result.fail)); };
  }

  // ---------- 入力 ----------
  function pos(e) { const c = document.getElementById('cleanCanvas'), b = c.getBoundingClientRect(), V = st.view; return [V.ox + (e.clientX - b.left) / b.width * TW / V.z, V.oy + (e.clientY - b.top) / b.height * TH / V.z]; }
  function onDown(e) {
    if (!st) return;
    e.preventDefault();
    if (st.phase === 'result') return afterResult();
    if (st.phase !== 'play') return;
    const [x, y] = pos(e);
    if (st.tool === 'hammer') hammer(x, y);
    else { st.down = [x, y]; try { e.target.setPointerCapture(e.pointerId); } catch (_) {} }
  }
  function onMove(e) { if (st && st.down) { e.preventDefault(); st.down = pos(e); } }
  function onUp() { if (st) st.down = null; }

  function init() {
    const c = document.getElementById('cleanCanvas'), i = document.getElementById('cleanInfo');
    c.width = TW * SC; c.height = TH * SC; i.width = IW * SC; i.height = IH * SC;
    c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.querySelectorAll('#clean .tool').forEach(b => b.onclick = () => { setTool(b.dataset.tool); Sfx.play('tap'); });
    document.getElementById('xrayBtn').onclick = xray;
  }

  window.Clean = {
    start, init,
    // テスト用
    _st: () => st, _revive: id => revive(id), _measure: () => measure(), _finish: () => finish(), _skipCount: () => { if (st) { st.count = 0.01; } },
    _hit: (x, y, kind, dt) => kind === 'hammer' ? hammer(x, y) : drill(x, y, dt || 1 / 60),
  };
})();
