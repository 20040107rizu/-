// 発掘エリア: 歩いてレーダーで化石を探し、掘る。ホネドロ団とバトル
(function () {
  const W = 9, H = 13;
  let st = null;

  function pickWeighted(table, r) {
    const sum = table.reduce((a, t) => a + t[1], 0); let x = r() * sum;
    for (const t of table) if ((x -= t[1]) < 0) return t[0];
    return table[0][0];
  }

  // ---------- まぼろしの地層（発掘中 たまに 見つかる かくし階段の 下。時間せいげん・★3いじょうだけ・古代の石） ----------
  const UNDER_SEC = 90, UNDER_W = { 3: 55, 4: 33, 5: 12 };
  const underTable = () => { const all = DATA.SPECIES.filter(s => s.home !== 'event' && !s.gacha && UNDER_W[s.grade]), n = {}; for (const s of all) n[s.grade] = (n[s.grade] || 0) + 1; return all.map(s => [s.id, UNDER_W[s.grade] / n[s.grade]]); };
  // 階段が 出る わりあい：10%から はじまって、見つからない たんけんごとに +4%
  function stairsHere() { const x = Ext.X(); x.under = x.under || { n: 0 }; if ((Game.S.meta.st.explores || 0) < 4) return false; const p = 0.1 + 0.04 * x.under.n; x.under.n++; return Math.random() < p; }

  function gen(area, hard, under) {
    const r = Art.rng(Date.now() & 0xffffffff);
    const block = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const edge = x === 0 || y === 0 || x === W - 1 || y === H - 1;
      block[y * W + x] = edge || r() < 0.2 ? 1 : 0;
    }
    // 下のまん中(スタート)から上のまん中(ボス)まで道をほる
    let x = 4, y = H - 2;
    block[y * W + x] = 0;
    while (y > 1) {
      const m = r();
      if (m < 0.5) y--; else if (m < 0.75) x = Math.max(1, x - 1); else x = Math.min(W - 2, x + 1);
      block[y * W + x] = 0;
    }
    while (x !== 4) { x += x < 4 ? 1 : -1; block[y * W + x] = 0; }
    // 行ける所
    const reach = new Uint8Array(W * H), q = [[4, H - 2]]; reach[(H - 2) * W + 4] = 1;
    while (q.length) { const [a, b] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = a + dx, ny = b + dy, i = ny * W + nx; if (!block[i] && !reach[i]) { reach[i] = 1; q.push([nx, ny]); } } }
    for (let i = 0; i < W * H; i++) if (!reach[i]) block[i] = 1; // 行けない所はふさぐ
    const free = []; for (let i = 0; i < W * H; i++) if (reach[i]) free.push(i);
    const used = new Set([(H - 2) * W + 4, (H - 3) * W + 4, 1 * W + 4]);
    const take = () => { for (let k = 0; k < 200; k++) { const i = free[Math.floor(r() * free.length)]; if (!used.has(i)) { used.add(i); return i; } } return null; };
    const spots = [];
    if (under) { const T = underTable(); for (let k = 0; k < 5; k++) { const i = take(); if (i != null) spots.push({ i, sp: pickWeighted(T, r), part: pickWeighted([['head', 4], ['body', 2], ['tail', 2], ['legs', 2]], r) }); } return { block, spots, npcs: [], stone: take() }; }
    const T0 = spotTable(area, hard), seen = {};
    for (let k = 0; k < rocksOf(radarLv()); k++) { const i = take(); if (i != null) {
      // おなじ 恐竜ばかりに ならない：1回の たんけんで ★3いじょうは 1こ、★1・2は 2こまで
      const sp = pickWeighted(T0.filter(([id]) => (seen[id] || 0) < (DATA.species(id).grade >= 3 ? 1 : 2)), r); seen[sp] = (seen[sp] || 0) + 1; let part = pickWeighted([['head', 4], ['body', 2], ['tail', 2], ['legs', 2]], r); if (DATA.species(sp).gacha) { const m = Ext.missingParts(sp); part = m.length ? m[Math.floor(r() * m.length)] : 'body'; } spots.push({ i, sp, part }); } }
    // ★5 かくてい：★5の 頭が 20回 出ていなければ、1つは かならず ★5の 頭（まだ ふっかつ していない子を 先に）
    const sure = pityLeft(area.id) === 0 && spots.length > 0;
    if (sure) { const s5 = star5(area), nw = s5.filter(id => !Game.isRevived(id)), from = nw.length ? nw : s5; Object.assign(spots[0], { sp: from[Math.floor(r() * from.length)], part: 'head' }); }
    const npcs = area.rivals.map((rv, k) => ({ i: take(), rival: hard ? hardRival(rv, false, hard, area) : rv, key: k % 2 && Art.img('chara/rival2') ? 'chara/rival2' : 'chara/rival', k }));
    if (hard || !Game.S.cleared[area.id]) npcs.push({ i: 1 * W + 4, rival: hard ? hardRival(area.boss, true, hard, area) : area.boss, key: 'chara/boss_' + area.id, boss: true });
    return { block, spots, sure, npcs: npcs.filter(n => n.i != null), stairs: stairsHere() ? take() : null };
  }

  // ハードモード：クリアした エリアを もう一度。あいては ずっと 強く、めずらしい化石が 出やすい
  // hard: 0=ふつう 1=ハード 2=ウルトラハード（ハードを クリアした エリアだけ）
  // ウルトラ：最初の 森でも Lv75。うしろの エリアほど 強い（Lv99 を こえた 分は つよさの 倍率で）
  const ultraIdx = area => DATA.AREAS.indexOf(area);
  const hardLv = (lv, h, area) => h === 2 ? Math.min(99, 72 + ultraIdx(area) * 3) : Math.min(99, Math.round(lv * 1.15) + 14);
  // ウルトラに いけるか：森は ハードを ぜんぶ クリア、ほかは 1つ前の エリアを ウルトラで クリア
  const ultraOpen = id => { const S = Game.S, i = DATA.AREAS.findIndex(a => a.id === id); return i === 0 ? DATA.AREAS.every(a => (S.hardCleared || {})[a.id]) : !!(S.ultraCleared || {})[DATA.AREAS[i - 1].id]; };
  // ウルトラは かならず 3体。たりない分は その エリアの 強い 恐竜で うめる
  const fill3 = (team, area, h, boss) => { if (h !== 2) return team; const ok = x => boss ? x.grade >= 3 : x.grade === 3; const keep = team.filter(t => ok(DATA.species(t[0]))); const pool = DATA.SPECIES.filter(x => x.home === area.id && ok(x) && !keep.some(t => t[0] === x.id)).sort((x, y) => y.grade - x.grade); const out = keep.slice(); for (const x of pool) { if (out.length >= 3) break; out.push([x.id, team[0][1]]); } return out.length ? out : team; };
  // ウルトラの 最後の 3エリア：1つの 属性で そろえた チームが「属性のかべ」を はる。弱点の 属性で こうげきしないと ほとんど 効かない
  const WALL = { sky: 'leaf', swamp: 'water', crater: 'fire' };
  const weakOf = el => Object.keys(DATA.ELEMENTS).find(k => DATA.ELEMENTS[k].beats === el);
  const wallTeam = (area, boss) => {
    const el = WALL[area.id], pool = DATA.SPECIES.filter(x => x.el === el && !x.gacha && x.home !== 'event' && x.grade >= (boss ? 4 : 3));
    // メンバーは 固定（日替わりだと 日によって むずかしさが 大きく 変わる）。どの スマホでも 同じ 並びに なる
    const key = x => Art.hash(area.id + (boss ? 'B' : 'R') + x.id);
    const sortd = pool.sort((a, b) => (b.home === area.id) - (a.home === area.id) || key(a) - key(b) || (a.id < b.id ? -1 : 1)), pick = [];
    for (const x of sortd) { if (pick.length >= 3) break; if (x.role === 'タンク' && pick.some(y => y.role === 'タンク')) continue; pick.push(x); } // タンクは 1体まで
    for (const x of sortd) { if (pick.length >= 3) break; if (!pick.includes(x)) pick.push(x); }
    return pick.map(x => [x.id, 99, boss ? 5 : 4]);
  };
  // 神話ハード：そのエリアの ウルトラを クリア ＋ 1つ前の 神話を クリア
  const mythOpen = id => { const S = Game.S, i = DATA.AREAS.findIndex(a => a.id === id); return !!DATA.MYTH[id] && !!(S.ultraCleared || {})[id] && (i === 0 || !!(S.mythCleared || {})[DATA.AREAS[i - 1].id]); };
  const mythRival = (rv, boss, area) => { const m = DATA.MYTH[area.id], god = boss && Art.has('creature/' + m.god), t = god ? [m.god, ...m.boss.slice(1)] : boss ? m.boss : m.rivals[Math.max(0, area.rivals.indexOf(rv)) % m.rivals.length]; return { ...rv, name: (boss ? '神・' : '') + rv.name, team: t.map(id => [id, 99, boss && id !== m.god ? 6 : 5]), myth: { area: area.id, rule: m.rule, p: m.p, k: m.k[god ? 'god' : boss ? 'boss' : 'rival'], name: m.name, text: m.text, rtext: m.rtext, bar: m.bar } }; };
  const hardRival = (rv, boss, h, area) => h === 3 ? mythRival(rv, boss, area) : h === 2 && WALL[area.id] ? { ...rv, name: (boss ? '極・' : '') + rv.name, team: wallTeam(area, boss), wall: WALL[area.id], weak: weakOf(WALL[area.id]) } : ({ ...rv, name: (boss ? (h === 2 ? '極・' : '真・') : '') + rv.name, team: fill3(rv.team, area, h, boss).map(([id, lv, star, shiny]) => [id, Math.min(99, hardLv(lv, h, area) + (boss ? 2 : 0)), Math.max(star || 0, h === 2 ? (boss ? 3 : 2) : boss ? 2 : 1), shiny]) });
  const hardTable = (t, hard) => hard ? t.map(([id, w]) => { const rr = (DATA.species(id) || {}).rare || 1; return [id, w * (hard >= 2 ? (rr >= 4 ? 6 : rr === 3 ? 4 : rr === 2 ? 1 : 0.3) : (rr >= 4 ? 3 : rr === 3 ? 2.5 : rr === 2 ? 1.3 : 0.7))]; }) : t;

  // 出る 化石の 表。レーダーが 強いと ★3いじょうが 出やすい。
  // イベントの 恐竜は むずかしさで ふえない 決まった わりあい（イベントの エリアは 多め。骨が ぜんぶ そろった 子は 半分）
  const radarLv = () => Math.max(1, Math.min(5, Game.S.up.radar || 1)), rocksOf = lv => lv >= 3 ? 7 : 6, rareOf = lv => lv >= 5 ? 1.2 : 1;
  function spotTable(area, hard) {
    const all = hardTable(window.Ext ? Ext.table(area) : area.table, hard), isEv = id => DATA.species(id).home === 'event', m = rareOf(radarLv());
    const G = id => DATA.species(id).grade, t = all.filter(x => !isEv(x[0])).map(([id, w]) => [id, G(id) >= 3 ? w * m : w]);
    // 遠くから 来た ★4。ふえた ぶんは ★1〜3から へらす（★5の 出やすさは かわらない）
    const gs = hardTable(DATA.GUESTS[area.id] || [], hard).map(([id, w]) => [id, w * m]), low = t.filter(x => G(x[0]) <= 3).reduce((a, x) => a + x[1], 0), cut = low ? 1 - gs.reduce((a, x) => a + x[1], 0) / low : 1;
    for (const x of t) if (G(x[0]) <= 3) x[1] *= cut;
    t.push(...gs);
    const sum = t.reduce((a, x) => a + x[1], 0), ev = window.Ext && Ext.active();
    for (const [id] of all.filter(x => isEv(x[0]))) {
      const here = ev && ev.area === area.id, d = Game.S.dex[id], full = d && DATA.PART_ORDER.every(p => d.parts[p] != null);
      t.push([id, sum * (DATA.species(id).grade >= 5 ? (here ? 0.035 : 0.015) : (here ? 0.08 : 0.04)) * (full ? 0.5 : 1)]);
    }
    return t;
  }

  // ★5 かくてい（エリアごと・かくし要素なので 画面には 出さない）。化石を 3つ いじょう 掘った たんけんを 1回と 数える。★5の 頭を 手に入れたら 0に もどる
  const PITY = 20;
  const star5 = area => area.table.map(t => t[0]).filter(id => DATA.species(id).grade === 5 && DATA.species(id).home === area.id);
  const pityOf = () => { const x = Ext.X(); return (x.pity = x.pity || {}); };
  const pityLeft = areaId => star5(DATA.AREAS.find(a => a.id === areaId)).length ? Math.max(0, PITY - (pityOf()[areaId] || 0)) : null; // ★5が いない エリアは null
  function gotFossil(id, part) { const s = DATA.species(id); if (s.grade === 5 && part === 'head' && pityLeft2(s.home) != null) pityOf()[s.home] = 0; }
  const pityLeft2 = home => DATA.AREAS.some(a => a.id === home) ? pityLeft(home) : null;

  function start(areaId, hard) {
    const area = DATA.AREAS.find(a => a.id === areaId);
    hard = hard === 3 && mythOpen(areaId) ? 3 : hard === 2 && ultraOpen(areaId) ? 2 : hard && Game.S.cleared[areaId] ? 1 : 0;
    if (window.Meta) Meta.bump('explores');
    const m = gen(area, hard);
    st = { area, hard, ...m, px: 4, py: H - 2, dx: 4, dy: H - 2, path: [], dug: [], busy: false, ping: 0, sig: 0, last: performance.now() };
    label();
    if (st.stairs != null) setTimeout(() => st && st.stairs != null && !st.under && Game.toast('…どこからか つめたい風が ふいてくる', 2600), 900);
    document.getElementById('explore').style.backgroundImage = '';
    Art.when('bg/' + area.id, bg => document.getElementById('explore').style.backgroundImage = `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${bg.src})`);
    Game.show('explore');
    resize(); requestAnimationFrame(() => st && resize()); setTimeout(() => st && resize(), 400);
    updateSignal();
    requestAnimationFrame(loop);
  }

  // 画面の 見出し。モードは 2行目（長い 名前でも はみださない）
  function label() {
    document.getElementById('exploreName').innerHTML = st.under ? `まぼろしの地層<small class="mode">のこり ${Math.max(0, Math.ceil(st.left))}秒</small>` : st.area.name + (st.hard ? `<small class="mode">${st.hard === 3 ? '👹神話' : st.hard === 2 ? '💀ウルトラ' : '🔥ハード'}</small>` : '');
    document.getElementById('explore').classList.toggle('under', !!st.under);
  }
  function setBack(key, dark) { const e = document.getElementById('explore'); Art.when(key, bg => e.style.backgroundImage = `linear-gradient(rgba(0,0,0,${dark}), rgba(0,0,0,${dark})), url(${bg.src})`); }
  async function goUnder() {
    st.busy = true; st.path = [];
    const up = st; Sfx.play('found');
    await Game.talk(['かくし階段を 見つけた！ この下は まぼろしの地層…', `★3いじょうの 化石だけが ねむっている！ ただし ${UNDER_SEC}秒で くずれてしまう。（クリーニングの あいだは 時間が 止まる）`, 'どこかに ある 古代の石も わすれずに！'], { key: 'chara/professor', color: '#6a8fb0' });
    if (st !== up) return;
    Ext.X().under = { n: 0 }; Meta.bump('under');
    const m = gen(up.area, 0, true);
    st = { area: up.area, hard: 0, ...m, under: true, up, left: UNDER_SEC, tick: 0, px: 4, py: H - 2, dx: 4, dy: H - 2, path: [], dug: [], busy: false, ping: 0, sig: 0, last: performance.now() };
    up.stairs = null; Game.save(); label(); setBack(Art.img('bg/under') ? 'bg/under' : 'bg/cave', 0.5); Art.when('bg/under', () => st && st.under && setBack('bg/under', 0.45)); resize(); updateSignal();
  }
  function goUp(msg) { if (!st || !st.under) return; st = st.up; st.busy = false; st.path = []; st.last = performance.now(); label(); setBack('bg/' + st.area.id, 0.55); resize(); updateSignal(); if (msg) Game.toast(msg, 2600); Meta.check(); }
  // 地下の 時間（歩いている あいだだけ へる）
  function underTime(now) {
    const d = st.tick ? Math.min(0.5, (now - st.tick) / 1000) : 0; st.tick = now; if (st.busy) return true;
    const a = Math.ceil(st.left); st.left -= d; const b = Math.ceil(st.left);
    if (b !== a) { label(); if (b === 20 || b === 10) Game.toast(`くずれるまで あと ${b}秒！`); if (b <= 5 && b > 0) Sfx.play('step'); }
    if (st.left <= 0) { Sfx.play('bad'); goUp('ゴゴゴ…！ まぼろしの地層は くずれて きえてしまった'); return false; }
    return true;
  }
  const underDone = () => { if (st && st.under && !st.spots.length && st.stone == null) goUp('まぼろしの地層を ほりつくした！ 地上に もどってきた'); };

  let ts = 40;
  function resize() {
    const c = document.getElementById('exploreCanvas');
    const fr = Art.img('ui/map_frame') ? 44 : 0; // 枠の絵があれば、その分小さく
    // 地図いがい（上の見出し・レーダー・ボタン）の高さを はかって、のこりに 地図を おさめる
    const scr = document.getElementById('explore'), cs = getComputedStyle(scr);
    let other = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + 12;
    for (const e of scr.children) if (e !== c) { const m = getComputedStyle(e); other += e.getBoundingClientRect().height + parseFloat(m.marginTop) + parseFloat(m.marginBottom); }
    // 画面の 本当の 高さ（スマホの ブラウザは バーの ぶん innerHeight より 小さいことがある）
    const vh = Math.min(window.innerHeight, scr.clientHeight || 1e9, (window.visualViewport && visualViewport.height) || 1e9);
    const wmax = Math.min(window.innerWidth - 16, 460) - fr, hmax = vh - other - fr;
    ts = Math.max(12, Math.floor(Math.min(wmax / W, hmax / H)));
    const dpr = dprOf();
    const set = () => { c.width = W * ts * dpr; c.height = H * ts * dpr; c.style.width = W * ts + 'px'; c.style.height = H * ts + 'px'; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); };
    set();
    // それでも 下の ボタンが はみ出すなら、はみ出さなくなるまで 地図を 小さく
    if (scr.classList.contains('on')) { let n = 0; while (scr.scrollHeight > scr.clientHeight + 1 && ts > 12 && n++ < 40) { ts--; set(); } }
  }

  const npcAt = i => st.npcs.find(n => n.i === i);
  function walkable(x, y) { const i = y * W + x; return x >= 0 && y >= 0 && x < W && y < H && !st.block[i]; }

  function nearest() {
    let best = null;
    for (const s of st.spots) { const d = Math.abs((s.i % W) - st.px) + Math.abs(Math.floor(s.i / W) - st.py); if (!best || d < best.d) best = { s, d }; }
    return best;
  }
  function updateSignal() {
    const n = nearest(), R = [3, 3, 5, 6, 7, 8][Math.min(5, Game.S.up.radar || 1)];
    const lab = document.getElementById('radarText'), dig = document.getElementById('digBtn');
    let sig = 0, text = 'はんのうなし…';
    if (n) {
      if (n.d === 0) { sig = 4; text = 'ここだ！ 掘ってみよう！'; }
      else if (n.d <= 1) { sig = 3; text = 'はんのう：つよい！'; }
      else if (n.d <= 2) { sig = 2; text = 'はんのう：ふつう'; }
      else if (n.d <= R) { sig = 1; text = 'はんのう：よわい'; }
    } else text = 'このエリアの化石は 全部掘った！';
    // Lv4〜：すぐ となりまで 来たら ★の 数が わかる。Lv5：だいたい どっちに あるか（4方向だけ）
    const lv = radarLv();
    if (sig > 0 && sig < 4 && lv >= 5) { const dx = (n.s.i % W) - st.px, dy = Math.floor(n.s.i / W) - st.py; text += ' ' + (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? '→' : '←') : dy > 0 ? '↓' : '↑'); }
    if (sig >= 3 && lv >= 4) text += ` ★${DATA.species(n.s.sp).grade}`;
    st.sig = sig;
    lab.textContent = text;
    document.getElementById('radarBars').className = 'bars s' + sig;
    dig.classList.toggle('ready', sig === 4);
    if (sig > 0) Sfx.play('radar');
  }

  async function step(dx, dy) {
    if (!st || st.busy) return;
    const nx = st.px + dx, ny = st.py + dy, i = ny * W + nx;
    const npc = npcAt(i);
    if (npc) { await meet(npc); return; }
    if (!walkable(nx, ny)) return;
    st.px = nx; st.py = ny; Sfx.play('step');
    if (st.stairs != null && !st.seen && Math.abs(st.stairs % W - nx) + Math.abs(Math.floor(st.stairs / W) - ny) <= 2) { st.seen = true; st.path = []; Sfx.play('found'); Game.toast('✨ かくし階段が あらわれた！'); }
    updateSignal();
    if (i === st.stairs) { await goUnder(); return; }
    if (i === st.stone) { st.stone = null; st.path = []; Sfx.play('win'); Game.toast(`${Ext.give({ stone: 1 })} を 手に入れた！（恐竜の 進化に つかう）`, 2600); underDone(); }
  }

  async function meet(npc) {
    if (Game.S.team.length === 0) { Game.toast('まだ なかまがいない！化石を掘ってふっかつさせよう'); return; }
    st.busy = true; st.path = [];
    const who = { key: npc.key, color: npc.boss ? '#7a2a8a' : '#5a5a7a' };
    await Game.talk(npc.boss ? [`${npc.rival.name}「ここの化石は ホネドロ団がいただく！」`, 'バトルだ！'] : [`${npc.rival.name}「化石をよこせ！ 勝負だ！」`], who);
    // バトルの 前に チームを 見直せる（ボスからは にげられない）
    const wl = npc.rival.wall, note = wl ? `🛡 属性のかべ！ ${DATA.ELEMENTS[wl].name}タイプで そろえた チーム。${DATA.ELEMENTS[npc.rival.weak].name}タイプの こうげき しか よく 効かない！${npc.boss ? '　HPが 半分を きると いかって 強くなる。まひ・やけど・ぼうぎょを つかおう' : ''}` : npc.rival.myth ? `👹 特別ルール「${npc.rival.myth.name}」：${npc.rival.myth.text}！ ${DATA.MYTH[st.area.id].tip}。${npc.boss ? '　敵の 体力が 半分を きると ルールが もっと きつくなる！' : ''}` : '';
    if (!(await Col.prep(npc.rival, { must: npc.boss, note }))) { st.busy = false; return; }
    Battle.start({ enemy: npc.rival, area: st.area.id, boss: npc.boss, wall: npc.rival.wall, myth: npc.rival.myth, hard: st.hard === 1, ultra: st.hard === 2 ? 1 + DATA.AREAS.indexOf(st.area) : 0 }, async (win) => {
      Game.show('explore');
      if (win) {
        st.npcs = st.npcs.filter(n => n !== npc);
        if (npc.boss && st.hard === 3) {
          const S = Game.S, x = Ext.X(), day = new Date().toDateString(); S.mythCleared = S.mythCleared || {};
          const first = !S.mythCleared[st.area.id]; let line = '神話ハードの ボスに また 勝った！';
          if (first) { S.mythCleared[st.area.id] = Date.now(); const it = Gacha.roll(5); S.items.push(it); line = `神話ハードの ${st.area.name}を はじめて クリア！ ごほうび：${Ext.give({ gems: 1000, stone: 2 })}・★5の 化石の石 1こ（もちもので けずれるよ）！`; }
          else if (x.mythDay !== day) { x.mythDay = day; line += ` きょうの ごほうび：${Ext.give({ stone: 1 })}！`; } // 古代の石は 1日 1こ（ぜんぶの エリアで あわせて）
          Game.save(); Meta.check();
          const nx = DATA.AREAS[DATA.AREAS.indexOf(st.area) + 1];
          await Game.talk([`${npc.rival.name}「神話の 力でも… とどかない のか…！」`, line, ...(first && nx && DATA.MYTH[nx.id] ? [`「${nx.name}」の 神話ハードに ちょうせん できるように なった！${mythOpen(nx.id) ? '' : '（ウルトラの クリアも ひつよう）'}`] : [])], who);
        } else if (npc.boss && st.hard === 2) {
          const S = Game.S; S.ultraCleared = S.ultraCleared || {};
          const first = !S.ultraCleared[st.area.id]; S.ultraCleared[st.area.id] = true;
          if (first) { S.gems = (S.gems || 0) + 1000; S.gold += 30000; }
          Game.save();
          await Game.talk([`${npc.rival.name}「まさか…この 力の わたしを こえるとは…！」`, first ? `ウルトラハードの ${st.area.name}を はじめて クリア！ ごほうび：💎ダイヤ 1000こ と 30000G！` : 'ウルトラハードの ボスに また 勝った！'], who);
        } else if (npc.boss && st.hard) {
          const S = Game.S; S.hardCleared = S.hardCleared || {};
          const first = !S.hardCleared[st.area.id]; S.hardCleared[st.area.id] = true;
          if (first) { S.gems = (S.gems || 0) + 300; S.gold += 5000; }
          Game.save();
          await Game.talk([`${npc.rival.name}「ば、ばかな…本気の わたしが…！」`, first ? `ハードの ${st.area.name}を はじめて クリア！ ごほうび：💎ダイヤ 300こ と 5000G！` : 'ハードの ボスに また 勝った！'], who);
        } else if (npc.boss) {
          Game.S.cleared[st.area.id] = true; Game.S.gems = (Game.S.gems || 0) + 100; Game.save();
          const idx = DATA.AREAS.indexOf(st.area), nx = DATA.AREAS[idx + 1];
          await Game.talk([`${npc.rival.name}「く、くやしい…おぼえてろ！」`, ...(nx && nx.intro ? [nx.intro] : []), nx ? `新しいエリア「${nx.name}」に 行けるようになった！` : 'ホネドロ団の 黒幕を たおした！ すべてのエリアをクリア！ おめでとう！ ハードモードにも ちょうせんしてみよう！', 'はじめて ボスに 勝った ごほうび：💎ダイヤ 100こ！'], who);
        }
      } else if (win === false) { leave(); return; }
      st.busy = false;
    });
  }

  function dig() {
    if (!st || st.busy) return;
    const n = nearest();
    if (!n || n.d !== 0) { Game.toast('ここには なにもないみたい…'); Sfx.play('bad'); return; }
    st.busy = true;
    st.spots = st.spots.filter(s => s !== n.s); st.dug.push(n.s.i);
    if (!st.under && st.dug.length === 3 && pityLeft(st.area.id) != null) { const p = pityOf(); p[st.area.id] = Math.min(PITY, (p[st.area.id] || 0) + 1); Game.save(); }
    Sfx.play('found');
    Game.toast('化石の入った岩を 見つけた！');
    setTimeout(() => Clean.start(n.s.sp, n.s.part, st.area.id, () => { Game.show('explore'); st.busy = false; updateSignal(); underDone(); }), 700);
  }

  function leave() { st = null; Main.museum(); }

  // タップした所まで歩く
  function tapMap(e) {
    if (!st || st.busy) return;
    const b = e.target.getBoundingClientRect();
    const tx = Math.floor((e.clientX - b.left) / ts), ty = Math.floor((e.clientY - b.top) / ts);
    const target = ty * W + tx;
    const prev = new Int32Array(W * H).fill(-1), q = [st.py * W + st.px]; prev[q[0]] = q[0];
    while (q.length) {
      const c = q.shift(); if (c === target) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = c % W + dx, y = Math.floor(c / W) + dy, i = y * W + x;
        if (x < 0 || y < 0 || x >= W || y >= H || prev[i] >= 0) continue;
        if (st.block[i] && i !== target) continue;
        if (npcAt(i) && i !== target) continue;
        prev[i] = c; q.push(i);
      }
    }
    if (prev[target] < 0) return;
    const path = []; for (let c = target; c !== st.py * W + st.px; c = prev[c]) path.unshift(c);
    st.path = path;
  }

  function loop(now) {
    if (!st) return;
    // ほかの 画面の あいだは 毎フレーム 描かない（かるく する）。もどったら また 動く
    if (!document.getElementById('explore').classList.contains('on')) { st.hidden = true; setTimeout(() => requestAnimationFrame(loop), 250); return; }
    if (st.hidden) { st.hidden = false; st.tick = 0; resize(); } // もどってきたら 大きさを はかりなおす
    if (st.under && !underTime(now)) { requestAnimationFrame(loop); return; }
    const dtm = now - st.last;
    if (st.path.length && dtm > 150 && !st.busy) {
      st.last = now;
      const i = st.path.shift();
      step(i % W - st.px, Math.floor(i / W) - st.py);
    }
    st.dx += (st.px - st.dx) * 0.35; st.dy += (st.py - st.dy) * 0.35;
    // 歩いている ときは なめらかに、動く ものが 何も ない ときは たまに だけ 描く（電池と 熱の ため）
    const mv = st.path.length || Math.abs(st.px - st.dx) + Math.abs(st.py - st.dy) > 0.001 || st.sig > 0 || st.under || (st.stairs != null && st.seen);
    if (mv || !st.drawn || now - st.drawn > 200) { st.drawn = now; draw(now); }
    requestAnimationFrame(loop);
  }

  const imgCache = {};
  function charaImg(key, color) { if (!imgCache[key]) { const im = new Image(); im.src = Art.charaURL(key, color); imgCache[key] = im; } return imgCache[key]; }

  // 地面と 岩は 1まいの 絵に まとめておく（毎回 ぜんぶの マスを 描かない）
  const dprOf = () => window.devicePixelRatio || 1, ground = { cv: document.createElement('canvas'), key: '', block: null };
  function paintGround(gk, dpr, gImg, bImg, dugImg) {
    const a = st.area; ground.key = gk; ground.block = st.block; ground.cv.width = W * ts * dpr; ground.cv.height = H * ts * dpr;
    const ctx = ground.cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, X = x * ts, Y = y * ts;
      if (gImg) ctx.drawImage(gImg, X, Y, ts, ts);
      else { ctx.fillStyle = a.ground; ctx.fillRect(X, Y, ts, ts); ctx.fillStyle = 'rgba(0,0,0,0.06)'; if ((x + y) % 2) ctx.fillRect(X, Y, ts, ts); }
      if (st.block[i]) {
        if (bImg) ctx.drawImage(bImg, X, Y, ts, ts);
        else { ctx.fillStyle = a.block; ctx.beginPath(); ctx.roundRect(X + 2, Y + 2, ts - 4, ts - 4, ts * 0.25); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(X + ts * 0.35, Y + ts * 0.35, ts * 0.15, 0, 7); ctx.fill(); }
      }
    }
    // 掘ったあと
    for (const i of st.dug) { const X = (i % W) * ts, Y = Math.floor(i / W) * ts; if (dugImg) ctx.drawImage(dugImg, X, Y, ts, ts); else { ctx.fillStyle = 'rgba(60,30,10,0.45)'; ctx.beginPath(); ctx.ellipse(X + ts / 2, Y + ts * 0.6, ts * 0.35, ts * 0.22, 0, 0, 7); ctx.fill(); } }
  }

  function draw(now) {
    const c = document.getElementById('exploreCanvas'), ctx = c.getContext('2d');
    const a = st.area;
    const tid = !st.under ? a.id : Art.img('tile/under_ground') ? 'under' : 'cave';
    const gImg = Art.img(`tile/${tid}_ground`), bImg = Art.img(`tile/${tid}_block`);
    const dugImg = Art.img(`tile/${tid}_dug`), dpr = dprOf(), gk = [tid, ts, dpr, st.dug.length, !!gImg, !!bImg, !!dugImg].join();
    if (ground.key !== gk || ground.block !== st.block) paintGround(gk, dpr, gImg, bImg, dugImg);
    ctx.drawImage(ground.cv, 0, 0, W * ts, H * ts);
    if (st.stairs != null && st.seen) { // かくし階段
      const X = (st.stairs % W) * ts, Y = Math.floor(st.stairs / W) * ts, im = Art.img('tile/stairs');
      if (im) ctx.drawImage(im, X, Y, ts, ts); else { ctx.fillStyle = '#14101e'; ctx.fillRect(X + 2, Y + 2, ts - 4, ts - 4); for (let k = 0; k < 4; k++) { ctx.fillStyle = `rgba(190,170,255,${0.75 - k * 0.18})`; ctx.fillRect(X + 4 + k * ts * 0.07, Y + 4 + k * ts * 0.22, ts - 8 - k * ts * 0.14, ts * 0.13); } }
      ctx.strokeStyle = `rgba(200,170,255,${0.5 + 0.5 * Math.sin(now / 250)})`; ctx.lineWidth = 3; ctx.strokeRect(X + 1.5, Y + 1.5, ts - 3, ts - 3);
    }
    // スタートの出口
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(4 * ts + 4, (H - 1) * ts, ts - 8, ts * 0.3);
    // 掘った所のヒント（強いはんのうの時、足もとがきらきら）
    if (st.sig === 4) {
      const t = now / 200;
      const sp = Art.img('fx/sparkle');
      if (sp) for (let k = 0; k < 4; k++) { const s2 = ts * (0.25 + 0.12 * Math.sin(t + k)); ctx.drawImage(sp, st.dx * ts + ts / 2 + Math.cos(t + k * 1.6) * ts * 0.35 - s2 / 2, st.dy * ts + ts / 2 + Math.sin(t + k * 1.6) * ts * 0.35 - s2 / 2, s2, s2); }
      else for (let k = 0; k < 4; k++) { ctx.fillStyle = `rgba(255,240,150,${0.5 + 0.5 * Math.sin(t + k)})`; ctx.beginPath(); ctx.arc(st.dx * ts + ts / 2 + Math.cos(t + k * 1.6) * ts * 0.35, st.dy * ts + ts / 2 + Math.sin(t + k * 1.6) * ts * 0.35, 3, 0, 7); ctx.fill(); }
    }
    for (const n of st.npcs) {
      const im = charaImg(n.key, n.boss ? '#7a2a8a' : '#5a5a7a');
      const X = (n.i % W) * ts, Y = Math.floor(n.i / W) * ts, s = n.boss ? ts * 1.7 : ts * 1.4;
      ctx.drawImage(im, X + (ts - s) / 2, Y + ts * 0.95 - s * 0.92, s, s); // 絵の足もと(下から8%)をマスの下にそろえる
      if (n.boss) { ctx.fillStyle = '#fff'; ctx.font = `bold ${ts * 0.3}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('BOSS', X + ts / 2, Y + ts * 0.95 - s * 0.92); }
    }
    // レーダーの波
    if (st.sig > 0 && st.sig < 4) {
      const t = (now % 1200) / 1200;
      ctx.strokeStyle = ['', 'rgba(120,200,255,', 'rgba(255,220,90,', 'rgba(255,110,80,'][st.sig] + (1 - t) + ')';
      const wv = Art.img('fx/radar_wave'), R = ts * (0.4 + t * st.sig * 0.8);
      if (wv) { ctx.globalAlpha = 1 - t; ctx.drawImage(wv, st.dx * ts + ts / 2 - R, st.dy * ts + ts / 2 - R, R * 2, R * 2); ctx.globalAlpha = 1; }
      else { ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(st.dx * ts + ts / 2, st.dy * ts + ts / 2, R, 0, 7); ctx.stroke(); }
    }
    if (st.under) { // 地下は まわりが くらい。古代の石は 光って 見える
      const cx = st.dx * ts + ts / 2, cy = st.dy * ts + ts / 2, gr = ctx.createRadialGradient(cx, cy, ts * 1.6, cx, cy, ts * 5.5); gr.addColorStop(0, 'rgba(10,0,40,0)'); gr.addColorStop(1, 'rgba(10,0,40,.52)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W * ts, H * ts);
      if (st.stone != null) { const X = (st.stone % W) * ts + ts / 2, Y = Math.floor(st.stone / W) * ts + ts / 2, p = 0.5 + 0.5 * Math.sin(now / 300), g2 = ctx.createRadialGradient(X, Y, 1, X, Y, ts * (0.8 + 0.2 * p)); g2.addColorStop(0, 'rgba(210,150,255,.9)'); g2.addColorStop(1, 'rgba(150,60,255,0)'); ctx.fillStyle = g2; ctx.fillRect(X - ts, Y - ts, ts * 2, ts * 2); const im = Art.img('icon/evo_stone'); if (im) ctx.drawImage(im, X - ts * 0.4, Y - ts * 0.4 - p * 3, ts * 0.8, ts * 0.8); else { ctx.font = `${ts * 0.6}px sans-serif`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('🔮', X, Y + ts * 0.2 - p * 3); } }
    }
    const pim = charaImg('chara/player', '#e8892a');
    const ps = ts * 1.4;
    ctx.drawImage(pim, st.dx * ts + (ts - ps) / 2, st.dy * ts + ts * 0.95 - ps * 0.92, ps, ps);
  }

  function init() {
    const c = document.getElementById('exploreCanvas');
    c.addEventListener('pointerdown', tapMap);
    document.getElementById('digBtn').onclick = dig;
    document.getElementById('exploreBack').onclick = () => { if (!st || st.busy) return; if (st.under) { if (confirm('まぼろしの地層から 出る？（もう もどれないよ）')) goUp(); } else leave(); };
    const dirs = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    document.querySelectorAll('#dpad button').forEach(b => {
      let t = null;
      const go = () => { if (st) st.path = []; step(...dirs[b.dataset.d]); };
      b.addEventListener('pointerdown', e => { e.preventDefault(); go(); t = setInterval(go, 170); });
      const stop = () => clearInterval(t);
      b.addEventListener('pointerup', stop); b.addEventListener('pointerleave', stop); b.addEventListener('pointercancel', stop);
    });
    window.addEventListener('keydown', e => {
      if (!document.getElementById('explore').classList.contains('on')) return;
      const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key];
      if (k) { e.preventDefault(); step(...dirs[k]); } else if (e.key === ' ' || e.key === 'Enter') dig();
    });
    window.addEventListener('resize', () => st && resize());
    if (window.visualViewport) visualViewport.addEventListener('resize', () => st && resize());
  }

  // 博物館に もどったら 地図の 大きい 紙を 返す（つぎに 始める ときに 作り直す）
  function free() { if (st) return; const c = document.getElementById('exploreCanvas'); ground.cv.width = ground.cv.height = 0; ground.key = ''; ground.block = null; c.width = c.height = 0; }
  window.Explore = { free, spotTable, pityLeft, gotFossil, els: (areaId, h) => { // よく 出る 化石の 属性（多い じゅん。10%より 少ない ものは 出さない）
    const n = {}; let sum = 0; for (const [id, w] of hardTable(DATA.AREAS.find(x => x.id === areaId).table, h)) { const e = DATA.species(id).el; n[e] = (n[e] || 0) + w; sum += w; }
    return Object.keys(n).filter(e => n[e] >= sum * 0.1).sort((x, y) => n[y] - n[x]); }, start, init, ultraOpen, mythOpen, _rival: (areaId, boss, h) => { const a = DATA.AREAS.find(x => x.id === areaId); return hardRival(boss ? a.boss : a.rivals[1], boss, h, a); }, _st: () => st, _meet: meet };
})();
