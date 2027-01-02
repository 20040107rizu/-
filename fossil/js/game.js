// セーブデータ・キャラの強さの計算・画面の切りかえ・効果音
(function () {
  const KEY = 'fossil-save-v1';
  const fresh = () => ({ gold: 200, up: { drill: 1, hammer: 1, time: 0, radar: 1 }, cleared: {}, dex: {}, team: [], intro: false, digs: 0, gems: 300, items: [] });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // ---------- キャラの強さ ----------
  const expNext = lv => 30 + lv * lv * 12;
  const MAX_LV = 99; // レベルの 上限
  function ownedParts(id) { const d = S.dex[id]; return d ? DATA.PART_ORDER.filter(p => d.parts[p] != null) : []; }
  function isRevived(id) { const d = S.dex[id]; return !!(d && d.parts.head != null); }
  // quality: クリーニングの点数の平均で 0.8〜1.2 倍。部位が1つ増えるごとに +6%
  // star: 限界突破の段階（0〜5）。1段で +7%。じぶんのなかまは セーブから、相手は 引数で
  // 色ちがいは ほんの すこし 強い（HP・こうげき・ぼうぎょ +3%）。じぶんの なかまは もっていれば、ふつうの色に もどしていても つく。友だちの なかまは shiny で わたす
  const SHINY_UP = 1.03;
  function stats(id, lv, scores, star, shiny) {
    const sp = DATA.species(id);
    if (star == null) star = scores ? 0 : ((S.dex[id] || {}).star || 0);
    const evo = star >= 6 ? DATA.EVO[id].k : 1; // 進化（star 6）
    const B = (1 + 0.07 * Math.min(5, star)) * evo * ((scores ? shiny : (S.dex[id] || {}).shiny) ? SHINY_UP : 1);
    const list = scores || Object.values((S.dex[id] || { parts: {} }).parts).filter(v => v != null);
    const avg = list.length ? list.reduce((a, b) => a + b, 0) / list.length : 70;
    const q = (0.8 + 0.4 * avg / 100) * (1 + 0.06 * (Math.max(1, list.length) - 1));
    const L = 1 + 0.09 * (lv - 1);
    const [hp, atk, def, spd] = sp.base;
    return { hp: Math.round(hp * L * q * B), atk: Math.round(atk * L * q * B), def: Math.round(def * L * q * B), spd: Math.round(spd * (1 + 0.03 * (lv - 1)) * (1 + 0.02 * Math.min(5, star)) * (evo > 1 ? 1.1 : 1)) };
  }
  // 技: 頭で2つ、ほかの部位が1つふえるごとに +1（最大4つ）。敵はレベルで増える
  function movesOf(id, nParts) { return DATA.species(id).moves.slice(0, Math.min(4, Math.max(1, nParts) + 1)); }
  // 進化した 恐竜は いちばん 強い こうげき技が 進化の技に かわる
  function evoMoves(id, list) { const e = DATA.EVO[id]; if (!e) return list; const P = m => DATA.MOVES[m].kind === 'atk' ? DATA.MOVES[m].pow : -1, top = list.slice().sort((a, b) => P(b) - P(a))[0]; return list.map(m => m === top ? e.move : m); }
  // 技伝授本で おぼえた 技（5つめ）も 入れた 技
  function allMoves(id, nParts, plain) { const m = !plain && S.dex[id] && S.dex[id].star >= 6 ? evoMoves(id, movesOf(id, nParts)) : movesOf(id, nParts), b = S.dex[id] && S.dex[id].book; return b && DATA.MOVES[b] && !m.includes(b) ? m.concat(b) : m; }

  // 化石を1つ手に入れた（点数つき）。結果のメッセージを返す
  function addPart(id, part, score) {
    const d = S.dex[id] || (S.dex[id] = { parts: {}, lv: 1, exp: 0 });
    const old = d.parts[part];
    const msgs = [];
    const sp = DATA.species(id);
    if (old == null) {
      d.parts[part] = score;
      if (part === 'head') {
        msgs.push(`★${sp.grade || sp.rare} ${sp.name} が ふっかつした！`);
        if (S.team.length < 3 && !S.team.includes(id)) { S.team.push(id); msgs.push('なかまのチームに 入った。'); }
      } else if (d.parts.head == null) msgs.push(`★${sp.grade || sp.rare} ${sp.name} の${DATA.PARTS[part].name}の化石を 手に入れた。頭の化石を見つけると ふっかつする！`);
      else {
        const before = movesOf(id, ownedParts(id).length - 1), after = movesOf(id, ownedParts(id).length);
        msgs.push(`${sp.name} の${DATA.PARTS[part].name}がそろった！ 少し強くなった。` + (after.length > before.length ? `新しい技「${DATA.MOVES[after[after.length - 1]].name}」を おぼえた！` : ''));
      }
    } else if (score > old) {
      d.parts[part] = score;
      msgs.push(`前より きれいに取り出せた！（${old}点 → ${score}点）${sp.name} が少し強くなった。`);
    } else {
      // 同じ化石は「かけら」になる（限界突破に使う）。少しだけ お金にもなる
      const g = 10 + Math.round(score * sp.rare * 0.3), fr = score >= 90 ? 2 : 1;
      S.gold += g; const fm = Ext.addFrag(id, fr);
      if (S.meta) { S.meta.st.sold = (S.meta.st.sold || 0) + 1; S.meta.st.earned = (S.meta.st.earned || 0) + g; }
      msgs.push(`同じ化石をもう持っていたので、${fm}。博物館から ${g}G もらった。かけらは なかま画面の「限界突破」で 使えるよ。`);
    }
    if (window.Ext) Ext.rollShiny(id, score, msgs); // 色ちがいが 生まれるかも
    // クリーニングでも 経験値：チームのなかまが 見守って 成長する。同じ化石は その恐竜に 多めの経験値
    if (old != null && score <= old) { const nl = giveExp(id, 25 * (sp.grade || sp.rare)); if (nl) msgs.push(`${sp.name} は かけらの力で Lv${nl} に 上がった！`); }
    const ex = Math.round(8 + score * 0.25);
    const ups = []; for (const t of S.team) { if (t === id && old == null) continue; const nl = giveExp(t, ex); if (nl) ups.push(`${DATA.species(t).name} Lv${nl}`); }
    msgs.push(`チームのなかまに 経験値 +${ex}` + (ups.length ? `（レベルアップ！ ${ups.join('・')}）` : ''));
    S.digs++;
    save();
    return msgs;
  }

  // 限界突破の 表示（凸1〜凸MAX）。凸MAX は 凸5
  const totsu = n => n === 'god' ? '<small class="totsu max god">👹神話</small>' : n > 0 ? `<small class="totsu${n >= 5 ? ' max' : ''}">${n >= 6 ? '🌟進化' : n >= 5 ? '凸MAX' : '凸' + n}</small>` : '';
  // ★の絵（icon/gstar_1〜5）が あれば 絵で、なければ 文字で
  const stars = g => { const im = window.Art && Art.img('icon/gstar_' + g); return im ? `<span class="gstar gimg g${g}" aria-label="★${g}">${`<img src="${im.src}" alt="">`.repeat(g)}</span>` : `<span class="gstar g${g}">${'★'.repeat(g)}</span>`; };
  // Gで とっくん：いまの レベルの 半分くらいの 経験値
  const trainCost = lv => 40 + lv * 30;
  function train(id) {
    const d = S.dex[id]; if (!d || d.lv >= MAX_LV) return null;
    const c = trainCost(d.lv); if (S.gold < c) return false;
    S.gold -= c; return giveExp(id, Math.ceil(expNext(d.lv) * 0.5)) || true;
  }
  function giveExp(id, n) {
    const d = S.dex[id]; if (!d) return null;
    d.exp += n; let up = false;
    while (d.exp >= expNext(d.lv) && d.lv < MAX_LV) { d.exp -= expNext(d.lv); d.lv++; up = true; }
    save();
    return up ? d.lv : null;
  }

  // ---------- 画面 ----------
  // 「読みこみ中」の 幕：絵が そろう まで 画面を かくす（まえの 背景や かりの 絵が 見えないように）。
  // 絵が もう そろって いれば 1回も 出ない。長くても 8秒で あける
  let cov = null, covN = 0;
  function curtain(on) {
    if (!cov) { cov = el('div', '', ''); cov.id = 'cover'; document.body.append(cov); }
    if (on && !cov.classList.contains('on')) { const h = Art.img('icon/hammer'); cov.innerHTML = `<div>${h ? `<img src="${h.src}" alt="">` : '<b>🔨</b>'}<span>よみこみ中…</span></div>`; }
    cov.classList.toggle('on', on);
  }
  // box の 中の 見えている 絵で、まだ 読めて いない ものが あるか
  function imgsLeft(box) {
    const H = window.innerHeight;
    for (const im of box.getElementsByTagName('img')) {
      if (im.complete) continue;
      const r = im.getBoundingClientRect(); if (r.top > H * 1.5) break;
      if (r.width && r.bottom > 0 && r.top < H) return true;
    }
    return false;
  }
  function coverBox(box) {
    if (document.documentElement.classList.contains('booting')) return;
    const left = () => box.classList.contains('on') && (Art.pending(box.id) || imgsLeft(box));
    if (!left()) return; // もう そろっている
    covN++; curtain(true); const t0 = performance.now(); let ok = 0;
    const tick = () => { ok = left() ? 0 : ok + 1; if (ok >= 2 || performance.now() - t0 > 8000) { if (!--covN) curtain(false); } else setTimeout(tick, 40); };
    setTimeout(tick, 40);
  }
  // p が おわる まで 幕を 出す
  function cover(p) { let shown = false, done = false; setTimeout(() => { if (!done) { shown = true; covN++; curtain(true); } }, 30); const end = () => { done = true; if (shown && !--covN) setTimeout(() => covN || curtain(false), 0); }; return p.then(v => { end(); return v; }, e => { end(); throw e; }); }
  // 画面や まどが ひらいた しゅんかん（まだ 画面に うつる 前）に たしかめる
  const watch = new MutationObserver(ms => { for (const m of ms) { const e = m.target; if ((e.classList.contains('screen') || e.classList.contains('panel')) && e.classList.contains('on') && !/(^| )on( |$)/.test(m.oldValue || '')) coverBox(e); } });
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'], attributeOldValue: true, subtree: true });

  const LISTS = { team: 'teamList', dex: 'dexList', shop: 'shopList', gacha: 'gachaBody', areas: 'areaList', room: 'roomBody', tower: 'towerBody', weekly: 'weeklyBody', profile: 'profBody', ranking: 'rankList' };
  // どこで 落ちたか（じぶんで とじて いないのに 開きなおされた）を この スマホの 中に おぼえておく。設定の 下に 出る
  const CR = 'kaseki_crumb', CL = 'kaseki_crash';
  let trail = [];
  function crumb(id) { trail = trail.concat(id).slice(-4); try { sessionStorage.setItem(CR, JSON.stringify({ t: Date.now(), w: trail })); } catch (e) {} }
  try {
    const c = JSON.parse(sessionStorage.getItem(CR) || 'null'); sessionStorage.removeItem(CR);
    if (c) localStorage.setItem(CL, JSON.stringify(c));
  } catch (e) {}
  window.addEventListener('pagehide', () => { try { sessionStorage.removeItem(CR); } catch (e) {} });
  window.addEventListener('pageshow', e => { if (e.persisted && trail.length) crumb(trail.pop()); });
  document.addEventListener('visibilitychange', () => { if (!trail.length) return; if (document.hidden) { try { sessionStorage.removeItem(CR); } catch (e) {} } else crumb(trail.pop()); }); // うらに いる ときに 閉じられるのは ふつうの こと
  const lastCrash = () => { try { return JSON.parse(localStorage.getItem(CL) || 'null'); } catch (e) { return null; } };
  function show(id) {
    for (const s of document.querySelectorAll('.screen')) {
      const was = s.classList.contains('on'); s.classList.toggle('on', s.id === id);
      // はなれた 画面の 一覧は かたづける（ひらくたびに 作り直す ので なくて いい。ためると 重くなる）
      if (was && s.id !== id && LISTS[s.id]) document.getElementById(LISTS[s.id]).innerHTML = '';
    }
    if (id === 'museum' && !document.documentElement.classList.contains('booting')) { Art.trim(); if (window.Explore) Explore.free(); const mc = document.getElementById('myCard'); if (mc) mc.width = mc.height = 0; }
    crumb(id);
    window.scrollTo(0, 0);
  }
  function toast(text, ms = 1800) {
    const t = document.getElementById('toast');
    t.textContent = text; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), ms);
  }
  // 会話ウィンドウ（タップで次へ）
  function talk(lines, who) {
    return new Promise(res => {
      const box = document.getElementById('talk');
      const face = document.getElementById('talkFace');
      face.src = who ? Art.charaURL(who.key, who.color || '#4a7') : '';
      face.style.display = who ? '' : 'none';
      let i = 0;
      const next = () => {
        if (i >= lines.length) { box.classList.remove('on'); box.onclick = null; res(); return; }
        document.getElementById('talkText').textContent = lines[i++];
        Sfx.play('tap');
      };
      box.classList.add('on'); box.onclick = next; next();
    });
  }
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------- 効果音（WebAudio で作る。音ファイルなし） ----------
  let ac = null, stale = false;
  // 他のアプリから もどると 音が 止まったままに なることがある（とくに iPhone）。
  // 画面が かくれたら しるしを つけ、もどって 最初に さわった時に 音の しくみを 作り直す
  function getAC() {
    if (ac && (stale || ac.state === 'closed')) { try { ac.close(); } catch (e) {} ac = null; }
    stale = false;
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      try { const b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0); } catch (e) {} // 音を出せる状態に する
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
    return ac;
  }
  const wake = () => { if (!ac && !stale) return; try { if (stale || ac.state !== 'running') getAC(); } catch (e) {} };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (ac) stale = true; } else if (ac && ac.state !== 'running') ac.resume().catch(() => {}); });
  window.addEventListener('pagehide', () => { if (ac) stale = true; });
  for (const ev of ['pointerdown', 'touchend', 'keydown']) window.addEventListener(ev, wake, true);
  const Sfx = {
    play(kind) {
      try {
        const ac = getAC();
        const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
        o.connect(g); g.connect(ac.destination);
        const P = {
          tap: ['square', 660, 660, 0.04, 0.05], hammer: ['triangle', 160, 60, 0.12, 0.25], drill: ['sawtooth', 220, 200, 0.03, 0.03],
          crack: ['square', 120, 80, 0.08, 0.12], hit: ['square', 200, 90, 0.12, 0.15], heal: ['sine', 500, 900, 0.2, 0.12],
          radar: ['sine', 1200, 1200, 0.06, 0.06], found: ['triangle', 600, 1200, 0.25, 0.15], win: ['triangle', 520, 1040, 0.5, 0.15],
          step: ['sine', 300, 260, 0.03, 0.03], bad: ['sawtooth', 200, 100, 0.25, 0.1],
        }[kind] || ['sine', 440, 440, 0.05, 0.05];
        o.type = P[0]; o.frequency.setValueAtTime(P[1], t); o.frequency.exponentialRampToValueAtTime(P[2], t + P[3]);
        g.gain.setValueAtTime(P[4], t); g.gain.exponentialRampToValueAtTime(0.001, t + P[3]);
        o.start(t); o.stop(t + P[3] + 0.02);
      } catch (e) {}
    },
    // 時計の チク・タク（短い 金属っぽい カチッ）。urgent は のこり10秒の 強い音
    clock(tock, urgent) {
      try {
        const ac = getAC(), t = ac.currentTime;
        if (!Sfx._nz) { const n = ac.sampleRate * 0.03, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6); Sfx._nz = b; }
        const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
        src.buffer = Sfx._nz; bp.type = 'bandpass'; bp.frequency.value = tock ? 2300 : 3400; bp.Q.value = 6;
        g.gain.value = urgent ? 0.9 : 0.55; src.connect(bp); bp.connect(g); g.connect(ac.destination); src.start(t);
        // カチッの 芯（木と 金属の 中間の 短い音）
        const o = ac.createOscillator(), g2 = ac.createGain(); o.type = 'sine'; o.frequency.value = tock ? 1250 : 1900;
        g2.gain.setValueAtTime(urgent ? 0.12 : 0.06, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
        o.connect(g2); g2.connect(ac.destination); o.start(t); o.stop(t + 0.04);
      } catch (e) {}
    },
    // 音を1つ（ガチャの 演出などで 重ねて使う）
    tone(f, dur = 0.15, type = 'triangle', vol = 0.12, delay = 0, f2) {
      try {
        const ac = getAC();
        const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
        o.connect(g); g.connect(ac.destination); o.type = type;
        o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.start(t); o.stop(t + dur + 0.02);
      } catch (e) {}
    },
  };

  window.Game = { lastCrash, cover, evoMoves, get S() { return S; }, save, reset() { S = fresh(); save(); }, load(d) { S = Object.assign(fresh(), d); save(); }, hasSave: () => !!localStorage.getItem(KEY), stats, allMoves, movesOf, ownedParts, isRevived, addPart, giveExp, expNext, MAX_LV, totsu, stars, train, trainCost, show, toast, talk, el, sleep };
  window.Sfx = Sfx;
})();
