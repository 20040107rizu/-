// 絵の読みこみ。art/ に PNG があればそれを使い、なければプログラムで仮の絵を描く
(function () {
  const imgs = {};
  const cache = {};

  function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let s = seed || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296; }

  function allKeys() {
    const keys = ['ui/logo', 'bg/title', 'bg/museum', 'chara/player', 'chara/rival', 'chara/rival2', 'chara/shopkeeper', 'chara/professor', 'chara/helper',
      'icon/hammer', 'icon/drill', 'icon/radar', 'icon/gold', 'icon/rock'];
    for (const s of DATA.SPECIES) keys.push('creature/' + s.id, 'fossil/' + s.id, 'creature_shiny/' + s.id); // 化石は1体1枚（768×768 に4つの部位）
    for (const s of DATA.MYTH_SP) keys.push('creature/' + s.id); // 神話の恐竜（ボス せんよう）
    for (const a of DATA.AREAS) keys.push(`tile/${a.id}_ground`, `tile/${a.id}_block`, `tile/${a.id}_dug`, `rock/${a.id}_1`, `rock/${a.id}_2`, `rock/${a.id}_3`, `rock/${a.id}_inner1`, `rock/${a.id}_inner2`, `bg/${a.id}`, `chara/boss_${a.id}`);
    for (const [k] of DATA.UI_ART) keys.push(k);
    if (window.META) keys.push(...META.META_ART.filter(k => !k.startsWith('scene/'))); // プロフィール・ランキングの絵（オープニングの絵は使うときに読む）
    if (window.GACHA_ART) keys.push(...GACHA_ART);
    if (window.ONLINE_ART) keys.push(...ONLINE_ART);
    if (window.ROOM_ART) { keys.push(...ROOM_ART, 'bg/weekly', ...Room.THEMES.map(t => 'bg/room_' + t.id), ...Room.ITEMS.map(i => 'deco/' + i.id)); }
    if (window.POWER_ART) keys.push(...POWER_ART, 'bg/under', 'bg/evolve', ...Object.keys(DATA.EVO).flatMap(k => ['creature_evo/' + k, 'creature_evo_shiny/' + k]));
    if (window.BATTLE_ART) keys.push(...BATTLE_ART); // 大技の カットイン
    for (let g = 1; g <= 5; g++) keys.push('icon/gstar_' + g); // 強さの★
    keys.push('rock/legend_1', 'rock/legend_2', 'rock/legend_inner1', 'rock/legend_inner2'); // レジェンドの化石が入った特別な岩
    return keys;
  }

  async function load() {
    // art/list.json（tools/import-art.js が作る）にある絵だけ読む。読めなければ全部ためす
    let keys = allKeys();
    // w/v.json（tools/pack-art.js が 作る 軽い 絵の 一覧と 番号）が あれば そっちを 読む
    try { if (await webpOK()) { const r = await fetch('w/v.json', { cache: 'no-cache' }); if (r.ok) { ver = await r.json(); have = new Set(Object.keys(ver)); keys = keys.filter(k => have.has(k)); } } } catch (e) { ver = null; }
    if (!ver) try { const r = await fetch('art/list.json', { cache: 'no-cache' }); if (r.ok) { have = new Set(await r.json()); keys = keys.filter(k => have.has(k)); } } catch (e) {}
    const mine = (window.Game && Game.S && Game.S.dex) || {}; if (have) DATA.hideNoArt(k => have.has(k), id => !!mine[id]);
    // かるく するため：はじめは 画面の デザインと 小さい絵だけ 読む。
    // 背景・岩・カード・ガチャ・大技・恐竜・化石は 使うときに 読む（when・need・URL を わたす）
    const UI = new Set(DATA.UI_ART.map(([k]) => k));
    const lazy = isLazy; // 展示室の 絵も 開いた ときに
    const first = k => !lazy(k) || k === 'bg/title' || k === 'bg/museum', soon = keys.filter(k => UI.has(k) && !first(k));
    // 進化した なかまの 絵は もとの 絵から 作る。先に 読んでおく（進化まえの すがたが 見えないように）
    const dex = (window.Game && Game.S && Game.S.dex) || {}, evo = Object.keys(dex).filter(id => dex[id] && dex[id].star >= 6).flatMap(id => ['creature/' + id, 'creature_shiny/' + id]).filter(k => keys.includes(k));
    for (const k of soon) if (k.startsWith('bg/')) uiBg.add(k);
    await fetchKeys(keys.filter(first).concat(evo));
    setTimeout(async () => { await fetchKeys(soon, true); for (const k of soon) if (!imgs[k]) uiBg.delete(k); applyUI(); }, 0);
  }
  let have = null, ver = null;
  const webpOK = () => new Promise(r => { const im = new Image(); im.onload = () => r(im.width === 1); im.onerror = () => r(false); im.src = 'data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA=='; });
  const path = k => ver ? `w/${k}.webp?v=${ver[k]}` : `art/${k}.png`;
  // 一覧用の 小さい 絵（384px。iPhone の 3倍の 画面でも ぼやけない 大きさ）
  const thumb = u => ver && /^w\/creature/.test(u) ? 'w/t/' + u.slice(2) : u;
  let flying = 0; // いま 読んでいる とちゅうの 絵（うしろで こっそり 読む ぶんは 数えない）
  function fetchKeys(keys, noDecode) {
    keys = keys.filter(k => !imgs[k]); if (!keys.length) return Promise.resolve();
    if (!noDecode) { flying++; return fetchKeys0(keys).finally(() => flying--); }
    return fetchKeys0(keys, true);
  }
  // 画面 id の 絵が まだ そろっていないか（Game の「読みこみ中」の 幕が 使う）
  const pending = id => flying > 0 || (uiBg.has('bg/' + id) && !applied.has('bg/' + id));
  const uiBg = new Set();
  function fetchKeys0(keys, noDecode) {
    return Promise.all(keys.map(k => imgs[k] ? null : new Promise(res => {
      const im = new Image();
      im.onload = () => { imgs[k] = im; used[k] = performance.now(); if (noDecode) return res(); (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(res); }; // 先に絵をひらいておく（出すときにちらつかない）
      im.onerror = () => res();
      im.src = path(k);
    })));
  }

  // 使う前に読んでおく（ない絵はとばす）
  const need = (keys, quiet) => fetchKeys(keys.filter(k => !have || have.has(k)), quiet);
  const used = {}; // さいごに 使った 時こく（trim が 使う）
  const img = k => { const im = imgs[k]; if (im) used[k] = performance.now(); return im || null; };
  // 絵の ファイルの 場所。まだ 読んで いなくても わかる（<img> に 入れる ときは これ。仮の 絵が 出ない）
  const url = k => imgs[k] ? imgs[k].src : fileURL(k);
  // ---------- メモリの かたづけ ----------
  // 使うときに 読む 絵は、ためたままに すると iPhone の メモリが 足りなくなって ページごと 落ちる。
  // 新しく 使った 順に KEEP MB まで のこして 手ばなす（つぎに 使うときは また need・when で 読む。ファイルは とってあるので すぐ）
  const KEEP = 48, isLazy = k => /^(creature|creature_shiny|fossil|scene|deco|creature_evo|creature_evo_shiny|rock|card|gacha)\/|^fx\/(cutin|ult)_|^bg\//.test(k);
  function trim(keep = KEEP, only) {
    let mb = 0; const list = Object.keys(imgs).filter(k => isLazy(k) && k !== 'bg/title' && k !== 'bg/museum' && (!only || only.test(k))).sort((a, b) => (used[b] || 0) - (used[a] || 0));
    for (const k of list) { mb += imgs[k].naturalWidth * imgs[k].naturalHeight * 4 / 1048576; if (mb > keep) delete imgs[k]; }
    if (!only) for (const u of Object.keys(readyIm)) { delete readyIm[u]; delete readyP[u]; }
  }

  // デザイン部品: ある絵ごとに <html> に a-ui-btn_main のようなクラスと --a-ui-btn_main の変数をつける（ui-art.css が使う）
  const cssName = k => 'a-' + k.replace('/', '-');
  const applied = new Set();
  function applyUI() {
    const root = document.documentElement;
    for (const k of Object.keys(imgs)) {
      if (applied.has(k) || !/^(ui|bg|fx|icon)\//.test(k)) continue; applied.add(k);
      root.classList.add(cssName(k));
      root.style.setProperty('--' + cssName(k), `url("${imgs[k].src}")`);
    }
    document.querySelectorAll('.ic[data-ic]').forEach(e => { const im = img('icon/' + e.dataset.ic); if (im) e.innerHTML = `<img src="${im.src}" alt="">`; });
  }
  // アイコン（絵がなければ文字）
  function icon(name, fallback) { const im = img('icon/' + name); return im ? `<i class="ic"><img src="${im.src}" alt=""></i>` : (fallback || ''); }

  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }

  // ---------- 仮の絵：キャラ ----------
  function drawCreature(ctx, sp, S) {
    const col = DATA.ELEMENTS[sp.el].color;
    const r = rng(hash(sp.id));
    ctx.save();
    ctx.lineWidth = S * 0.025; ctx.strokeStyle = '#2a1d12'; ctx.lineJoin = 'round';
    const fill = (f) => { ctx.fillStyle = f; ctx.fill(); ctx.stroke(); };
    const shade = (c, k) => { const n = parseInt(c.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
    const eye = (x, y, rr) => {
      ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); fill('#fff');
      ctx.beginPath(); ctx.arc(x + rr * 0.25, y, rr * 0.55, 0, 7); ctx.fillStyle = '#1a1a1a'; ctx.fill();
      ctx.beginPath(); ctx.arc(x + rr * 0.4, y - rr * 0.3, rr * 0.2, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
    };
    if (sp.kind === 'shell' || sp.kind === 'lily') {
      ctx.beginPath(); ctx.arc(S * 0.55, S * 0.5, S * 0.3, 0, 7); fill('#cfeff0');
      ctx.beginPath(); for (let t = 0; t < 14; t += 0.2) { const rr = S * 0.28 * (1 - t / 15); ctx.lineTo(S * 0.55 + Math.cos(t) * rr, S * 0.5 + Math.sin(t) * rr); } ctx.stroke();
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(S * 0.3, S * (0.5 + i * 0.04)); ctx.quadraticCurveTo(S * 0.15, S * (0.6 + i * 0.05), S * 0.2, S * (0.72 + i * 0.03)); ctx.stroke(); }
      eye(S * 0.33, S * 0.44, S * 0.06);
    } else if (sp.kind === 'bug') {
      ctx.beginPath(); ctx.ellipse(S * 0.5, S * 0.6, S * 0.34, S * 0.24, 0, 0, 7); fill('#c9a46a');
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(S * (0.5 + i * 0.1), S * 0.38); ctx.lineTo(S * (0.5 + i * 0.1), S * 0.82); ctx.stroke(); }
      eye(S * 0.38, S * 0.5, S * 0.07); eye(S * 0.62, S * 0.5, S * 0.07);
    } else if (sp.kind === 'flyer') {
      ctx.beginPath(); ctx.moveTo(S * 0.5, S * 0.5); ctx.lineTo(S * 0.05, S * 0.3); ctx.lineTo(S * 0.2, S * 0.62); ctx.closePath(); fill(shade(col, 0.8));
      ctx.beginPath(); ctx.moveTo(S * 0.5, S * 0.5); ctx.lineTo(S * 0.95, S * 0.3); ctx.lineTo(S * 0.8, S * 0.62); ctx.closePath(); fill(shade(col, 0.8));
      ctx.beginPath(); ctx.ellipse(S * 0.5, S * 0.56, S * 0.12, S * 0.18, 0, 0, 7); fill(col);
      ctx.beginPath(); ctx.moveTo(S * 0.42, S * 0.3); ctx.lineTo(S * 0.25, S * 0.18); ctx.lineTo(S * 0.62, S * 0.26); ctx.lineTo(S * 0.75, S * 0.34); ctx.lineTo(S * 0.5, S * 0.4); ctx.closePath(); fill(col);
      eye(S * 0.53, S * 0.31, S * 0.04);
    } else {
      const big = sp.id === 'tallbrachio' ? 1 : 0, quad = sp.kind === 'mammal' || sp.kind === 'croc' || /ceratops|ankylo|stego|mammo|brachio|smilo|diplo|titan/.test(sp.id);
      // しっぽ
      ctx.beginPath(); ctx.moveTo(S * 0.45, S * 0.55); ctx.quadraticCurveTo(S * 0.15, S * 0.55, S * 0.06, S * (0.4 + r() * 0.2)); ctx.quadraticCurveTo(S * 0.2, S * 0.68, S * 0.45, S * 0.68); ctx.closePath(); fill(col);
      // 足
      const legs = quad ? [0.32, 0.42, 0.6, 0.7] : [0.42, 0.58];
      for (const x of legs) { ctx.beginPath(); ctx.roundRect(S * x - S * 0.045, S * 0.62, S * 0.09, S * 0.24, S * 0.03); fill(shade(col, 0.8)); }
      // 胴
      ctx.beginPath(); ctx.ellipse(S * 0.5, S * 0.58, S * 0.25, S * 0.17, 0, 0, 7); fill(col);
      ctx.beginPath(); ctx.ellipse(S * 0.53, S * 0.64, S * 0.15, S * 0.08, 0, 0, 7); ctx.fillStyle = shade(col, 1.35); ctx.fill();
      if (sp.id === 'emberstego' || sp.id === 'magmaspino') { for (let i = 0; i < 5; i++) { ctx.beginPath(); const x = S * (0.32 + i * 0.08); ctx.moveTo(x - S * 0.04, S * 0.44); ctx.lineTo(x, S * (sp.id === 'magmaspino' ? 0.2 : 0.3)); ctx.lineTo(x + S * 0.04, S * 0.44); ctx.closePath(); fill('#ffb347'); } }
      if (sp.id === 'tundramammo') { ctx.beginPath(); ctx.ellipse(S * 0.5, S * 0.52, S * 0.28, S * 0.2, 0, 0, 7); fill('#8a5a35'); }
      // 首と頭
      const hx = S * (big ? 0.74 : 0.74), hy = S * (big ? 0.16 : quad ? 0.46 : 0.34);
      ctx.beginPath(); ctx.moveTo(S * 0.6, S * 0.5); ctx.lineTo(hx - S * 0.05, hy + S * 0.04); ctx.lineTo(hx + S * 0.04, hy + S * 0.08); ctx.lineTo(S * 0.7, S * 0.6); ctx.closePath(); fill(sp.id === 'tundramammo' ? '#8a5a35' : col);
      ctx.beginPath(); ctx.ellipse(hx, hy, S * 0.14, S * 0.1, 0, 0, 7); fill(sp.id === 'tundramammo' ? '#8a5a35' : col);
      if (sp.id === 'greenceratops') { ctx.beginPath(); ctx.ellipse(hx - S * 0.1, hy - S * 0.04, S * 0.09, S * 0.14, -0.3, 0, 7); fill('#7fbf5a'); ctx.beginPath(); ctx.moveTo(hx + S * 0.05, hy - S * 0.06); ctx.lineTo(hx + S * 0.18, hy - S * 0.18); ctx.lineTo(hx + S * 0.09, hy - S * 0.02); fill('#fff6dc'); }
      if (sp.id === 'tundramammo' || sp.id === 'kibasmilo') { ctx.beginPath(); ctx.moveTo(hx + S * 0.06, hy + S * 0.05); ctx.quadraticCurveTo(hx + S * 0.2, hy + S * 0.22, hx + S * 0.08, hy + S * 0.25); ctx.lineTo(hx + S * 0.08, hy + S * 0.1); fill('#fff6dc'); }
      ctx.beginPath(); ctx.moveTo(hx + S * 0.04, hy + S * 0.04); ctx.lineTo(hx + S * 0.13, hy + S * 0.03); ctx.stroke();
      eye(hx + S * 0.02, hy - S * 0.025, S * 0.04);
    }
    ctx.restore();
  }

  // ---------- 仮の絵：化石（ホネ） ----------
  function drawFossil(ctx, sp, part, S) {
    const r = rng(hash(sp.id + part));
    ctx.save();
    ctx.translate(S / 2, S / 2); ctx.rotate((r() - 0.5) * 0.6); ctx.translate(-S / 2, -S / 2);
    ctx.fillStyle = '#efe2c2'; ctx.strokeStyle = '#7a6440'; ctx.lineWidth = S * 0.012; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const bone = (x1, y1, x2, y2, w) => {
      ctx.lineWidth = w + S * 0.024; ctx.strokeStyle = '#7a6440'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      for (const [x, y] of [[x1, y1], [x2, y2]]) { ctx.beginPath(); ctx.arc(x, y, w * 0.75, 0, 7); ctx.lineWidth = S * 0.012; ctx.fill(); ctx.stroke(); }
      ctx.lineWidth = w; ctx.strokeStyle = '#efe2c2'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.lineWidth = S * 0.012; ctx.strokeStyle = '#7a6440';
    };
    if (part === 'head') {
      ctx.beginPath(); ctx.moveTo(S * 0.18, S * 0.5); ctx.quadraticCurveTo(S * 0.25, S * 0.22, S * 0.55, S * 0.25); ctx.quadraticCurveTo(S * 0.85, S * 0.3, S * 0.86, S * 0.48); ctx.lineTo(S * 0.82, S * 0.56); ctx.lineTo(S * 0.3, S * 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(S * 0.3, S * 0.64); ctx.lineTo(S * 0.8, S * 0.62); ctx.lineTo(S * 0.7, S * 0.74); ctx.lineTo(S * 0.34, S * 0.74); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let i = 0; i < 6; i++) { const x = S * (0.42 + i * 0.065); ctx.beginPath(); ctx.moveTo(x, S * 0.58); ctx.lineTo(x + S * 0.02, S * 0.65); ctx.lineTo(x + S * 0.04, S * 0.58); ctx.fill(); ctx.stroke(); }
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.ellipse(S * 0.42, S * 0.4, S * 0.07, S * 0.06, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(S * 0.66, S * 0.4, S * 0.05, S * 0.035, 0, 0, 7); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath(); ctx.ellipse(S * 0.42, S * 0.4, S * 0.07, S * 0.06, 0, 0, 7); ctx.stroke();
    } else if (part === 'body') {
      bone(S * 0.15, S * 0.4, S * 0.85, S * 0.4, S * 0.05);
      for (let i = 0; i < 6; i++) { const x = S * (0.25 + i * 0.1); ctx.lineWidth = S * 0.035 + S * 0.02; ctx.strokeStyle = '#7a6440'; ctx.beginPath(); ctx.moveTo(x, S * 0.42); ctx.quadraticCurveTo(x - S * 0.08, S * 0.6, x - S * 0.02, S * (0.72 - Math.abs(i - 2.5) * 0.02)); ctx.stroke(); ctx.lineWidth = S * 0.035; ctx.strokeStyle = '#efe2c2'; ctx.stroke(); }
      ctx.lineWidth = S * 0.012; ctx.strokeStyle = '#7a6440';
    } else if (part === 'tail') {
      for (let i = 0; i < 9; i++) { const t = i / 8; const x = S * (0.15 + t * 0.7), y = S * (0.6 - Math.sin(t * 3) * 0.15); const w = S * (0.07 - t * 0.04); ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.8, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - w * 0.8); ctx.lineTo(x - w * 0.2, y - w * 1.8); ctx.lineWidth = S * 0.02; ctx.stroke(); ctx.lineWidth = S * 0.012; }
    } else {
      bone(S * 0.3, S * 0.18, S * 0.45, S * 0.5, S * 0.07);
      bone(S * 0.45, S * 0.5, S * 0.4, S * 0.76, S * 0.055);
      for (let i = -1; i <= 1; i++) bone(S * 0.4, S * 0.78, S * (0.52 + i * 0.12), S * (0.84 + Math.abs(i) * -0.02), S * 0.03);
    }
    ctx.restore();
  }

  function creatureCanvas(id, S = 256) {
    const k = 'c:' + id + S; if (cache[k]) return cache[k];
    const c = canvas(S); const g = c.getContext('2d');
    const im = img('creature/' + id);
    if (im) g.drawImage(im, 0, 0, S, S); else { drawCreature(g, DATA.species(id), S); if (fileURL('creature/' + id)) { fetchKeys(['creature/' + id], true); return c; } }
    return (cache[k] = c);
  }
  // 化石の絵が まだ ない 恐竜は、にている 恐竜の 骨を かりる（絵を 入れると じどうで 本物に なる）
  const FOSSIL_AS = { hinodestyraco: 'thornstyraco', kadomatsukylo: 'clubankylo', mokohitsuji: 'sandproto' };
  const fossilKey = id => 'fossil/' + (FOSSIL_AS[id] && !fileURL('fossil/' + id) ? FOSSIL_AS[id] : id);
  const fileURL = key => have && have.has(key) ? path(key) : null;
  function creatureURL(id) { const k = 'u:' + id; if (cache[k]) return cache[k]; const f = fileURL('creature/' + id); if (f) return (cache[k] = f); const im = img('creature/' + id); return (cache[k] = im ? im.src : creatureCanvas(id, 256).toDataURL()); }

  function fossilCanvas(id, part, S) {
    const c = canvas(S); const g = c.getContext('2d');
    const im = img(fossilKey(id));
    if (im) { // 左上=頭・右上=胴・左下=しっぽ・右下=足 のマスを切り出す
      const q = DATA.PART_ORDER.indexOf(part), cw = im.width / 2, ch = im.height / 2, k = S * 0.86 / Math.max(cw, ch);
      g.drawImage(im, (q % 2) * cw, (q >> 1) * ch, cw, ch, (S - cw * k) / 2, (S - ch * k) / 2, cw * k, ch * k);
    }
    else drawFossil(g, DATA.species(id), part, S);
    return c;
  }

  function charaURL(key, fallbackColor) {
    const k = 'u:' + key; if (cache[k]) return cache[k];
    const im = img(key); if (im) return (cache[k] = im.src);
    const c = canvas(128); const g = c.getContext('2d');
    g.lineWidth = 4; g.strokeStyle = '#2a1d12';
    g.fillStyle = fallbackColor; g.beginPath(); g.roundRect(38, 58, 52, 56, 14); g.fill(); g.stroke();
    g.fillStyle = '#ffd9b0'; g.beginPath(); g.arc(64, 42, 24, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#c98b3a'; g.beginPath(); g.ellipse(64, 24, 30, 10, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#222'; g.beginPath(); g.arc(56, 44, 3, 0, 7); g.arc(72, 44, 3, 0, 7); g.fill();
    return (cache[k] = c.toDataURL());
  }

  // 色ちがい: creature_shiny/<id> の絵があればそれ。なければ 色を まわして 仮の色ちがいを作る
  const SHINY_HUE = { fire: 200, leaf: 300, water: 150, none: 250 };
  function shinyCanvas(id, S = 256) {
    const k = 's:' + id + S; if (cache[k]) return cache[k];
    const c = canvas(S); const g = c.getContext('2d');
    const art = img('creature_shiny/' + id);
    if (art) { g.drawImage(art, 0, 0, S, S); return (cache[k] = c); }
    if (fileURL('creature_shiny/' + id)) fetchKeys(['creature_shiny/' + id], true);
    g.drawImage(creatureCanvas(id, S), 0, 0, S, S);
    try {
      const d = g.getImageData(0, 0, c.width, c.height), p = d.data, h = (SHINY_HUE[DATA.species(id).el] || 180) / 360;
      for (let i = 0; i < p.length; i += 4) {
        if (!p[i + 3]) continue;
        let r = p[i] / 255, gg = p[i + 1] / 255, b = p[i + 2] / 255;
        const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2; let H = 0, S2 = 0;
        if (mx !== mn) { const dd = mx - mn; S2 = l > 0.5 ? dd / (2 - mx - mn) : dd / (mx + mn); H = mx === r ? (gg - b) / dd + (gg < b ? 6 : 0) : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4; H /= 6; }
        if (S2 < 0.12) continue; // 白・黒・灰色（目や ふちどり）は そのまま
        H = (H + h) % 1; S2 = Math.min(1, S2 * 1.15);
        const q = l < 0.5 ? l * (1 + S2) : l + S2 - l * S2, pp = 2 * l - q;
        const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? pp + (q - pp) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? pp + (q - pp) * (2 / 3 - t) * 6 : pp; };
        p[i] = f(H + 1 / 3) * 255; p[i + 1] = f(H) * 255; p[i + 2] = f(H - 1 / 3) * 255;
      }
      g.putImageData(d, 0, 0);
    } catch (e) {}
    return (cache[k] = c);
  }
  function shinyURL(id) { const k = 'su:' + id; if (cache[k]) return cache[k]; const f = fileURL('creature_shiny/' + id); if (f) return (cache[k] = f); const im = img('creature_shiny/' + id); return (cache[k] = im ? im.src : shinyCanvas(id).toDataURL()); }
  // じぶんの なかまの絵（色ちがいを もっていて 使う設定なら 色ちがい）
  // 進化した すがた：creature_evo/<id> の絵。まだ ないときは もとの絵に 金色の オーラを つける
  // 色ちがいなら creature_evo_shiny/<id>（tools/evo-shiny.js が 自動で 作る）
  function evoURL(id, shiny) {
    const k = (shiny ? 'eus:' : 'eu:') + id; if (cache[k]) return cache[k];
    const f = (shiny && fileURL('creature_evo_shiny/' + id)) || fileURL('creature_evo/' + id); if (f) return (cache[k] = f);
    const src = (shiny && fileURL('creature_shiny/' + id) ? 'creature_shiny/' : 'creature/') + id, im = img(src); if (!im) { if (fileURL(src)) fetchKeys([src], true); return shiny ? shinyURL(id) : creatureURL(id); }
    const S = 384, c = canvas(S), g = c.getContext('2d'), w = S * 0.88, o = (S - w) / 2;
    for (const [col, bl] of [['#ff9a1a', 26], ['#ffe27a', 12], ['#fff6c0', 5]]) { g.shadowColor = col; g.shadowBlur = bl; g.drawImage(im, o, o * 1.35, w, w); }
    g.shadowBlur = 0; g.filter = 'saturate(1.25) contrast(1.08)'; g.drawImage(im, o, o * 1.35, w, w);
    return (cache[k] = c.toDataURL());
  }
  const monURL = (id, shiny, star) => star >= 6 && DATA.EVO[id] ? evoURL(id, shiny) : shiny ? shinyURL(id) : creatureURL(id);
  function myURL(id) { const d = window.Game && Game.S.dex[id]; if (d && d.star >= 6 && d.look !== 'old' && DATA.EVO[id]) return evoURL(id, d.shiny && d.useShiny !== false); return d && d.shiny && d.useShiny !== false ? shinyURL(id) : creatureURL(id); }

  // 絵が まだなら 読んでから fn(img) をよぶ（あとから 読む 背景用）
  function when(k, fn) { const im = img(k); if (im) return fn(im); if (!have || have.has(k)) need([k]).then(() => { const i2 = img(k); if (i2) fn(i2); }); }
  const readyP = {}, readyIm = {};
  function ready(urls, ms = 4000) {
    const list = [].concat(urls).filter(Boolean).map(u => readyP[u] || (readyP[u] = new Promise(r => { const im = readyIm[u] = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(r); im.onerror = () => { delete readyP[u]; r(); }; im.src = u; })));
    return Promise.race([Promise.all(list), new Promise(r => setTimeout(r, ms))]);
  }
  const readyEl = u => { const im = readyIm[u]; return im && im.complete && im.naturalWidth ? im : null; };
  window.Art = { url, trim, fossilKey, has: k => !!fileURL(k), pending, thumb, ready, readyEl, load, need, when, img, applyUI, icon, creatureCanvas, creatureURL, shinyCanvas, shinyURL, myURL, evoURL, monURL, fossilCanvas, charaURL, allKeys, rng, hash };
})();
