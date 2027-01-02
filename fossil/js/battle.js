// バトル: 3体ずつ。与えるダメージは どの場所でも 同じ。まん中(前)は ねらわれやすく、左右(後ろ)は ダメージを受けにくい
// スタミナ(ST)はチームで共通。毎ターン +7（最大21）。1体1回ずつ行動できる
(function () {
  let B = null;
  const ATK_K = 0.75, POS_DEF = [1, 0.7, 0.7]; // 与える ダメージは 場所で かわらない（前の まん中1・左右0.6 と ならした 強さ）
  const ST_GAIN = 7, ST_MAX = 21;
  const stGain = (t, side) => { const g = Math.min(12, ST_GAIN + Math.floor(((t || 1) - 1) / 3)), y = side !== 'foe' && B && B.opts.myth; return y && y.rule === 'st' ? Math.max(1, Math.round(g * y.p[B.rage2 ? 1 : 0])) : g; }; // ターンが すすむほど たまりやすい（3ターンごとに +1、さいだい 12）

  function makeUnit(id, lv, side, nParts, scores, star, shiny, up) { // up: 色ちがいの +3%（友だちの なかまだけ）
    const s = Game.stats(id, lv, scores, star, up);
    const sp = DATA.species(id);
    return { id, sp, lv, star: star || 0, shiny: !!shiny, side, max: s.hp, hp: s.hp, atk: s.atk, def: s.def, spd: s.spd, el: sp.el, moves: side === 'me' ? Game.allMoves(id, nParts, !(star >= 6)) : star >= 6 ? Game.evoMoves(id, Game.movesOf(id, nParts)) : Game.movesOf(id, nParts), guard: false, burn: 0, stun: false, acted: false };
  }

  // オート×2 の ときは 待ち時間を 半分に（2倍速）
  const wait = ms => Game.sleep(B && B.auto === 2 ? ms / 2 : ms);
  const HEAL_MAX = 5; // 回復の技は 1回の バトルで チーム ぜんぶで 5回まで（ずっと 終わらないのを ふせぐ）
  // 属性のかべの エリア（天空・湿原・クレーター）の 強さ：Lv99・凸MAXの 弱点チームで ぎりぎり 勝てるくらい
  const WALL_K = { rival: [1.82, 1.53, 1.84], boss: [1.53, 1.245, 1.43] }; // かべエリア（空・沼・火口）の 強さ（★5弱点3体で ギリ勝てるくらい）
  function start(opts, onEnd) {
    const S = Game.S;
    const mine = S.team.slice(0, 3).map(id => opts.eq ? makeUnit(id, opts.eq, 'me', Game.ownedParts(id).length, [85, 85, 85, 85], 0, S.dex[id].shiny && S.dex[id].useShiny !== false) : makeUnit(id, S.dex[id].lv, 'me', Game.ownedParts(id).length, undefined, S.dex[id].star || 0, S.dex[id].shiny && S.dex[id].useShiny !== false));
    const foe = opts.enemy.team.map(([id, lv, star, shiny, , own]) => makeUnit(id, lv, 'foe', Math.min(4, 1 + Math.floor(lv / 5)), [opts.friend ? 85 : 55 + Math.min(40, lv * 3)], star || 0, shiny, !!opts.friend && !!(own == null ? shiny : own)));
    // オンライン対戦（ホスト）：あいての 技は あいてから もらった ものを つかう
    if (opts.pvp) opts.enemy.team.forEach((t, i) => { const mv = Array.isArray(t[4]) && t[4].filter(k => DATA.MOVES[k] && !String(k).startsWith('__')).slice(0, 5); if (mv && mv.length && foe[i]) foe[i].moves = mv; });
    // 協力バトル：まん中に 巨大ボス 1体。HP は みんなで 共通（opts.raid が 管理）
    if (opts.towerK > 1 || (opts.weekly && opts.towerK)) for (const f of foe) { f.max = f.hp = Math.round(f.max * opts.towerK); f.atk = Math.round(f.atk * opts.towerK); f.def = Math.round(f.def * opts.towerK); } // アジトの 上の 階
    if (opts.ultra) { const k = opts.wall ? (WALL_K[opts.boss ? 'boss' : 'rival'][opts.ultra - 7] || 1.5) : 1 + 0.05 * (opts.ultra - 1); for (const f of foe) { f.max = f.hp = Math.round(f.max * 1.2 * k); f.atk = Math.round(f.atk * 1.15 * k); f.def = Math.round(f.def * 1.1 * k); } } // ウルトラハード（うしろの エリアほど 強い）
    if (opts.myth) for (const f of foe) { const k = opts.myth.k; f.max = f.hp = Math.round(f.max * k); f.atk = Math.round(f.atk * k); f.def = Math.round(f.def * k); } // 神話ハード
    if (opts.raid) { const g = foe[0]; g.max = opts.raid.max; g.hp = opts.raid.hp; g.atk = Math.round(g.atk * 1.1); g.giant = true; foe.length = 1; }
    // まん中(0)・左(1)・右(2)
    B = { me: mine, foe, heals: opts.noHeal ? { me: 0, foe: 0 } : { me: HEAL_MAX, foe: HEAL_MAX }, st: { me: 7, foe: 7 }, turn: 1, sel: null, move: null, swapped: false, busy: false, onEnd, opts };
    document.getElementById('battle').style.backgroundImage = '';
    Art.need(BATTLE_ART, true);
    Art.when('bg/' + opts.area, bg => document.getElementById('battle').style.backgroundImage = `url(${bg.src})`);
    document.getElementById('battle').dataset.area = opts.area;
    document.getElementById('battle').classList.toggle('raid', !!opts.raid);
    document.getElementById('foeName').textContent = opts.enemy.name;
    if (opts.myth) { const y = opts.myth; if (y.rule === 'dry') B.heals.me = y.p[0]; if (y.rule === 'shift') { B.shiftEl = 'fire'; for (const f of foe) f.el = 'fire'; } }
    mythBar();
    B.sel = mine.find(alive) || null;
    Game.show('battle');
    render();
    log(opts.raid ? `巨大な ${foe[0].sp.name} が あらわれた！ みんなで たおそう！` : `${opts.enemy.name} が しょうぶをしかけてきた！`);
    if (opts.myth && opts.myth.rule === 'first') firstStrike();
    B.auto = (Game.S.autoBattle === true ? 1 : Game.S.autoBattle || 0) * !(window.Tut && Game.S.meta && !Game.S.meta.flags.tutBattle); autoUI(); if (B.auto) autoRun();
    if (window.Tut && Game.S.meta && !Game.S.meta.flags.tutBattle) Tut.battle(); // はじめてのバトルだけ 説明
  }

  const alive = u => u && u.hp > 0;
  const posOf = u => B[u.side].indexOf(u);

  function log(t) { document.getElementById('battleLog').textContent = t; if (B) { B.lastLog = t; if (B.opts.pvp) B.opts.pvp.sync(snap(), t); } }
  // ---------- オンライン対戦 ----------
  // ホストが バトルを 動かして、ようすを あいて（ゲスト）に 送る。ゲストは 左右を 入れかえて 見る
  const pack = u => ({ id: u.id, lv: u.lv, star: u.star, shiny: u.shiny ? 1 : 0, hp: u.hp, max: u.max, guard: u.guard, burn: u.burn, stun: u.stun, imm: stunImm(u) ? 1 : 0, acted: u.acted, moves: u.moves, atk: u.atk, def: u.def, spd: u.spd });
  function snap() { return { me: B.me.map(pack), foe: B.foe.map(pack), st: B.st, heals: B.heals, turn: B.turn, log: B.lastLog || '' }; }
  const unpack = (x, side) => ({ ...x, sp: DATA.species(x.id), el: DATA.species(x.id).el, side, shiny: !!x.shiny });
  function guestApply(sn) {
    // ゲストの 画面：me ＝ ホストから 見た foe
    const keepSel = B && B.sel ? posOf(B.sel) : -1;
    B.me = sn.foe.map(x => unpack(x, 'me')); B.foe = sn.me.map(x => unpack(x, 'foe'));
    B.st = { me: sn.st.foe, foe: sn.st.me }; B.heals = { me: sn.heals.foe, foe: sn.heals.me }; B.turn = sn.turn;
    if (keepSel >= 0 && B.me[keepSel]) B.sel = B.me[keepSel];
  }
  function startGuest(sn, opts, onEnd) {
    B = { me: [], foe: [], heals: {}, st: {}, turn: 1, sel: null, move: null, swapped: false, busy: true, onEnd, opts, plan: [] };
    guestApply(sn);
    const bt = document.getElementById('battle');
    bt.style.backgroundImage = ''; Art.when('bg/' + opts.area, bg => bt.style.backgroundImage = `url(${bg.src})`);
    bt.dataset.area = opts.area; bt.classList.remove('raid');
    document.getElementById('foeName').textContent = opts.enemy.name;
    Game.show('battle'); render(); log(`${opts.enemy.name} と しょうぶ！ あいての ターンを まってね`);
    B.auto = Game.S.autoBattle === true ? 1 : Game.S.autoBattle || 0; autoUI();
  }
  function guestSync(sn, text) {
    if (!B || !B.opts.guest) return;
    const before = B.me.reduce((a, u) => a + u.hp, 0) + B.foe.reduce((a, u) => a + u.hp, 0);
    if (!B.myTurn) guestApply(sn);
    const after = B.me.reduce((a, u) => a + u.hp, 0) + B.foe.reduce((a, u) => a + u.hp, 0);
    if (after < before) Sfx.play('hit'); else if (after > before) Sfx.play('heal');
    render(); if (text) document.getElementById('battleLog').textContent = text;
  }
  function guestTurn(sn) {
    if (!B || !B.opts.guest) return;
    guestApply(sn); B.myTurn = true; B.plan = []; B.busy = false; B.swapped = false;
    for (const u of B.me) u.acted = false;
    B.sel = B.me.find(u => alive(u) && !u.stun) || null;
    render(); document.getElementById('battleLog').textContent = 'きみの ターン！ 技を えらんで「ターン終了」';
    Sfx.play('found'); if (B.auto) autoRun();
  }
  function pvpEnd() { const was = !!B; B = null; document.getElementById('battle').classList.remove('fast'); return was; }

  // オートの さくせん（恐竜ごと。カードの 右上を タップで 切りかえ）
  const TACS = [['auto', '🤖', 'おまかせ'], ['atk', '⚔️', 'ガンガン こうげき'], ['safe', '💚', 'いのち だいじに'], ['tech', '🌀', 'わざで しかける']];
  const tacOf = u => { const d = u.side === 'me' && Game.S.dex[u.id]; return (d && d.tac) || 'auto'; };
  function card(u, idx) {
    const c = Game.el('div', `unit p${idx} ${u.side}${u.giant ? ' giant' : ''}${u.sp.myth ? ' god' : ''}${alive(u) ? '' : ' ko'}${B.sel === u ? ' sel' : ''}${u.acted && u.side === 'me' ? ' acted' : ''}`);
    const im = Game.el('img'); im.src = u.side === 'me' && u.star >= 6 ? Art.myURL(u.id) : Art.monURL(u.id, u.shiny, u.star); im.draggable = false;
    const hpPct = Math.max(0, u.hp / u.max * 100);
    const aura = u.giant && Art.img('fx/raid_aura'); if (aura) c.append(Object.assign(Game.el('img', 'raidAura'), { src: aura.src, alt: '' }));
    // 名前は 1行に おさめる（長い 名前は 文字を 小さく）。その ぶん 絵が 大きく 見える
    const unameEl = (h, n) => { const e = Game.el('div', 'uname', h); e.style.setProperty('--fit', Math.min(1, (u.sp && c.classList.contains('p0') ? 7.6 : 5.7) / (n + 1.4))); return e; };
    c.append(Game.el('span', 'lvb', `Lv<b>${u.lv}</b>`), im, Game.el('div', 'ustars', Game.stars(u.sp.grade || u.sp.rare)), unameEl(`<b class="el el-${u.el}">${Art.icon('el_' + u.el, DATA.ELEMENTS[u.el].name)}</b>${u.sp.name}${u.shiny ? '✨' : ''}${Game.totsu(u.sp.myth ? 'god' : u.star)}`, u.sp.name.length),
      Game.el('div', 'hpbar', `<i style="width:${hpPct}%" class="${hpPct < 30 ? 'low' : ''}"></i>`),
      Game.el('div', 'hptext', `${Math.max(0, u.hp)}/${u.max}${u.guard ? ' 🛡' : ''}${u.burn ? ' 🔥' : ''}${u.stun ? ' 💫' : stunImm(u) ? ' <i class="stunImm">💫</i>' : ''}`));
    c.dataset.side = u.side; c.dataset.idx = idx;
    if (u.side === 'me' && Game.S.dex[u.id] && alive(u)) {
      const t = TACS.find(x => x[0] === tacOf(u)) || TACS[0];
      const tb = Game.el('button', 'tacBtn' + (t[0] === 'auto' ? '' : ' set'), `${t[1]}<small>${t[2]}</small>`);
      tb.onclick = e => {
        e.stopPropagation();
        const n = TACS[(TACS.indexOf(t) + 1) % TACS.length]; Game.S.dex[u.id].tac = n[0]; Game.save();
        Sfx.play('tap'); Game.toast(`${u.sp.name}の さくせん：${n[1]} ${n[2]}`); render();
      };
      c.append(tb);
    }
    c.onclick = () => tapUnit(u);
    return c;
  }

  function render() {
    if (!B) return;
    for (const side of ['foe', 'me']) {
      const row = document.getElementById(side + 'Row'); row.innerHTML = '';
      [1, 0, 2].forEach(i => { if (B[side][i]) row.append(card(B[side][i], i)); });
    }
    const st = B.st.me;
    document.getElementById('stGauge').innerHTML = Array.from({ length: ST_MAX }, (_, i) => `<i class="${i < st ? 'on' : ''}"></i>`).join('') + `<span>ST ${st}</span>`;
    const box = document.getElementById('moveBox'); box.innerHTML = '';
    const cb = !B.busy && comboReady();
    if (cb) { // 合体技の ボタン（2体とも まだ 行動していない ときだけ）
      const ci = Art.img('icon/combo'), known = window.Power && Power.found()[cb.id];
      const b = Game.el('button', 'comboBtn' + (B.move === cb.mid ? ' on' : ''), `${ci ? `<img src="${ci.src}" alt="">` : '🤝'} 合体技！ ${known ? cb.name : '？？？'}<small>ST${DATA.COMBOS && DATA.MOVES[cb.mid].st}${st < DATA.MOVES[cb.mid].st ? '（ためよう）' : ''}</small>`);
      b.disabled = st < DATA.MOVES[cb.mid].st;
      b.onclick = () => { B.sel = B.me.find(x => x.id === cb.pair[0]); chooseMove(B.sel, cb.mid); };
      box.append(b);
    }
    const u = B.sel;
    if (u && !B.busy) {
      if (u.acted) box.append(Game.el('div', 'hint', B.me.every(x => !alive(x) || x.acted || x.stun) ? 'みんな行動した！「ターン終了」をおそう' : 'このなかまは もう行動した'));
      else u.moves.forEach(mid => {
        const m = DATA.MOVES[mid];
        const el = m.el || u.el;
        const status = m.kind === 'burn' || m.kind === 'stun';
        const b = Game.el('button', `move el-${el}${B.move === mid ? ' on' : ''}`, `<b>${Art.icon('el_' + el)}${m.name}</b><small>${m.kind === 'atk' ? '威力' + m.pow + (m.all ? '・全体' : '') : status && m.pow ? `威力${m.pow}・全体＋${m.kind === 'burn' ? 'やけど' : 'まひ'}` : { heal: `回復${m.all ? '・全体' : ''} のこり${B.heals.me}回`, guard: 'ぼうぎょ', burn: 'やけど', stun: 'まひ' }[m.kind]}${m.st >= 6 && status && !m.pow ? '・全体' : ''}　ST${m.st}</small>`);
        b.disabled = m.st > B.st.me || (m.kind === 'heal' && B.heals.me <= 0);
        b.onclick = () => chooseMove(u, mid);
        box.append(b);
      });
    } else if (!B.busy) box.append(Game.el('div', 'hint', 'なかまをタップして技をえらぼう'));
    if (B.opts.pvp) B.opts.pvp.sync(snap());
    document.getElementById('swapBtn').disabled = B.busy || B.swapped;
    document.getElementById('endBtn').disabled = B.busy;
  }

  // 合体技：決まった 2体が 元気で、まだ 行動していない とき（1バトルに 1回。オンライン対戦では なし）
  // チームに 2組 いるときは、いまの 相手に いちばん 効く ほう
  function comboPairs() {
    if (!B || B.comboUsed || B.opts.pvp || B.opts.guest) return [];
    const v = c => { const m = DATA.MOVES[c.mid], L = B.foe.filter(alive).map(f => mult(comboEl(m, f.el), f.el)); return m.pow * (m.all ? L.reduce((a, x) => a + x, 0) : Math.max(0, ...L)); };
    return DATA.COMBOS.filter(c => c.pair.every(id => B.me.some(x => x.id === id && alive(x)))).sort((a, b) => v(b) - v(a));
  }
  const comboPair = () => comboPairs()[0] || null;
  const comboReady = () => comboPairs().find(c => c.pair.every(id => { const u = B.me.find(x => x.id === id); return !u.acted && !u.stun; })) || null;
  const comboEl = (m, foeEl) => m.els.slice().sort((a, b) => mult(b, foeEl) - mult(a, foeEl))[0]; // 2体の 属性の うち よく 効く ほう
  function tapUnit(u) {
    if (B.busy) return;
    Sfx.play('tap');
    if (B.move) {
      const m = DATA.MOVES[B.move];
      const wantFoe = m.kind === 'atk' || m.kind === 'burn' || m.kind === 'stun';
      if (wantFoe && u.side === 'foe' && alive(u)) return act(B.sel, B.move, u);
      if (m.kind === 'heal' && u.side === 'me' && alive(u)) return act(B.sel, B.move, u);
    }
    if (B.swapMode && u.side === 'me') { doSwap(u); return; }
    if (u.side === 'me' && alive(u)) { B.sel = u; B.move = null; render(); log(`${u.sp.name}（${DATA.ELEMENTS[u.el].name}）${u.stun ? ' まひして動けない…' : ''}`); }
  }

  function chooseMove(u, mid) {
    if (u.stun) { log(`${u.sp.name} は まひしていて 動けない！`); return; }
    const m = DATA.MOVES[mid];
    if (m.st > B.st.me) return;
    if (m.kind === 'heal' && B.heals.me <= 0) { log('回復の技は もう つかえない！（1回の バトルで 5回まで）'); return; }
    if (m.kind === 'guard' || m.all) return act(u, mid, null);
    B.move = mid; render();
    log(m.kind === 'heal' ? '回復するなかまを えらんでね' : 'こうげきする相手を えらんでね');
  }

  // 相性＋属性のかべ（かべエリアでは 弱点いがいは 0.3倍）。オートの 計算用
  const mistK = t => { const y = t.side === 'foe' && B.opts.myth; return y && y.rule === 'mist' && !isWeak(t) ? y.p[B.rage2 ? 1 : 0] : 1; }; // 神話（大湿原）：まひ・やけどで ない 敵には 効きにくい
  const effM = (el, t) => { const e = mult(el, t.el); return e * mistK(t) * (t.side === 'foe' && B.opts.wall && e <= 1 ? 0.3 : 1); };
  function mult(atkEl, defEl) {
    if (DATA.ELEMENTS[atkEl].beats === defEl) return 1.5;
    if (DATA.ELEMENTS[defEl].beats === atkEl) return 0.7;
    return 1;
  }

  // 役割の しくみ
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const critP = (u, t) => 0.06 + clamp((u.spd / Math.max(1, t.spd) - 1.3) * 0.35, 0, 0.4);   // 相手より 1.3倍いじょう 速いほど きゅうしょ（さいだい +40%）
  const dodgeP = (u, t) => clamp((t.spd / Math.max(1, u.spd) - 1.3) * 0.2, 0, 0.25);        // 相手より 1.3倍いじょう 速いほど よける（さいだい 25%）
  // まひは つづけて かからない：かかった つぎの ターンは まひしない（敵も みかたも 同じ）。imm＝オンライン対戦で 相手から きた しるし
  const stunImm = t => !!t.imm || (t.stunT != null && B.turn === t.stunT + 1);
  const isWeak = t => t.stun === 2 || t.burn > 0; // まひ・やけどの 技（こうげきの おまけの まひは ふくまない）に かかっている：うける ダメージ 1.3倍
  const weakK = t => isWeak(t) ? 1.3 : 1;
  // とても 速い子（相手の 平均の 1.3倍いじょう）は ときどき 2回 うごける（1ターンに 1回まで。オンライン対戦では なし）
  function extraTurn(u) {
    if (!B || B.opts.pvp || B.opts.guest || !alive(u) || u.stun || u.extraT === B.turn) return false;
    const o = B[u.side === 'me' ? 'foe' : 'me'].filter(alive); if (!o.length) return false;
    if (u.spd < 1.3 * o.reduce((a, x) => a + x.spd, 0) / o.length || Math.random() >= 0.5) return false;
    u.extraT = B.turn; B.st[u.side] = Math.min(ST_MAX, B.st[u.side] + 3); return true; // 2回目の 分の ST +3
  }
  // 回復の 量：さいだいHPの わりあい（Lvや 凸が 上がっても 役に立つ）。敵は 長びかないよう 前の 計算の まま
  function healAmount(u, t, m) {
    const old = m.pow * (0.6 + u.lv * 0.05) * (m.all ? 0.8 : 1) + t.max * 0.08;
    return Math.round(u.side === 'foe' && !B.opts.pvp ? old : Math.max(old, t.max * (0.1 + m.pow * 0.0036) * (m.all ? 0.7 : 1)));
  }

  // カードの 位置（バトル画面の 中での 座標）。数字や 爆発は バトル画面に 直接 のせる（カードが 書きなおされても 消えない）
  function posIn(c, fy) { const b = document.getElementById('battle').getBoundingClientRect(), r = c.getBoundingClientRect(); return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height * fy }; }
  async function hitFx(u, text, cls, fxKey) {
    const side = document.getElementById(u.side + 'Row');
    const c = side.querySelector(`.unit[data-idx="${posOf(u)}"]`);
    if (!c) return;
    const fxi = fxKey && (Art.img(fxKey) || Art.img('fx/hit'));
    if (fxi) { const e = Game.el('img', 'fxImg'); e.src = fxi.src; c.append(e); }
    // 数字は カードの 外（列の 上）に 出す：たおれて 暗くなった カードでも 見えるように
    const f = Game.el('div', 'pop ' + (cls || '') + ' on' + u.side, text); const pp = posIn(c, 0.2); f.style.left = pp.x + 'px'; f.style.top = pp.y + 'px'; document.getElementById('battle').append(f); setTimeout(() => f.remove(), 1400);
    c.classList.add(cls === 'heal' ? 'glow' : 'shake');
    await wait(450);
  }

  // HPは レベルで ふえるので、ダメージも こうげきする 側の レベルで ふやす（高レベルの バトルが 長くならないように）
  const lvK = u => Math.pow(1 + 0.09 * (u.lv - 1), 0.85);
  // 大技（ST6いじょう）の カットイン。絵（fx/cutin_<属性>・fx/ult_<属性>）が あれば それを 使う。ガチャ限定の 必殺技は 金色
  window.BATTLE_ART = ['fire', 'leaf', 'water', 'none', 'gold'].flatMap(e => ['fx/cutin_' + e, 'fx/ult_' + e]);
  const isGold = mid => /^(sig_|evo_|combo_)/.test(mid);
  async function cutIn(user, m, mid, mate) {
    const bt = document.getElementById('battle'); if (!bt) return;
    const gold = isGold(mid), el = gold ? 'gold' : (m.el || user.el || 'none');
    const ov = Game.el('div', `cutin ci-${el} ${user.side === 'foe' ? 'ci-foe' : ''}`);
    const band = Game.el('div', 'ciBand'), bandArt = Art.img('fx/cutin_' + el);
    if (bandArt) band.style.backgroundImage = `url(${bandArt.src})`; else band.classList.add('noArt');
    const im = Game.el('img', 'ciMon'); im.src = user.side === 'me' ? Art.myURL(user.id) : Art.monURL(user.id, user.shiny, user.star); im.alt = '';
    if (mate) { const i2 = Game.el('img', 'ciMon ciMate'); i2.src = mate.side === 'me' ? Art.myURL(mate.id) : Art.monURL(mate.id, mate.shiny, mate.star); i2.alt = ''; band.append(i2); ov.classList.add('ci-combo'); }
    band.append(im, Game.el('div', 'ciText' + (m.name.length > 9 ? ' long' : m.name.length > 6 ? ' mid' : ''), `<small>${mate ? `${user.sp.name} ＆ ${mate.sp.name}` : `${user.sp.name} の`}</small><b>${m.name}</b>`));
    ov.append(band); bt.append(ov);
    { const t = band.lastChild, r = mate ? 0.52 : 0.56, w = Math.max(...[...t.children].map(x => x.scrollWidth)), lim = bt.clientWidth * r; if (w > lim) t.style.fontSize = Math.max(0.5, lim / w) + 'em'; } // 長い 技名も 画面の 中に
    if (window.Sfx && Sfx.tone) { Sfx.tone(180, 0.35, 'sawtooth', 0.07, 0, 900); Sfx.tone(520, 0.5, 'triangle', 0.06, 0.25, 1040); }
    if (navigator.vibrate && user.side === 'me') navigator.vibrate(40);
    await wait(mate ? 1900 : gold ? 1500 : user.side === 'foe' ? 900 : 1150);
    ov.classList.add('out'); await wait(220); ov.remove();
  }
  async function ultFx(targets, m, mid, user) {
    const gold = isGold(mid), el = gold ? 'gold' : (m.el || user.el || 'none');
    const bt = document.getElementById('battle'); bt.classList.remove('quake'); void bt.offsetWidth; bt.classList.add('quake');
    const art = Art.img('fx/ult_' + el);
    for (const t of targets) {
      const row = document.getElementById(t.side + 'Row'), c = row && row.querySelector(`.unit[data-idx="${posOf(t)}"]`); if (!c) continue;
      const e = Game.el(art ? 'img' : 'div', `ultFx uf-${el}`); if (art) e.src = art.src;
      const p = posIn(c, 0.5); e.style.left = p.x + 'px'; e.style.top = p.y + 'px';
      bt.append(e); setTimeout(() => e.remove(), 900);
    }
    const fl = Game.el('div', 'ultFlash uf-' + el); bt.append(fl); setTimeout(() => fl.remove(), 500);
  }

  async function doMove(user, mid, target) {
    const m = DATA.MOVES[mid];
    const side = user.side, other = side === 'me' ? 'foe' : 'me';
    B.st[side] -= m.st; user.acted = true; user.guard = false;
    if (m.kind === 'heal') { B.heals[side] = Math.max(0, B.heals[side] - 1); mythBar(); }
    if (side === 'me' && m.st >= 6 && window.Meta) Meta.bump('bigmove');
    const mate = mid === 'combo_myth' ? B.foe.find(x => x !== user && alive(x)) : m.combo ? B[side].find(x => x !== user && m.combo.includes(x.id)) : null; // 合体技の あいて
    const power = mate ? Math.max(user.atk, mate.atk) : user.atk; // 合体技は こうげきが 高い ほうの 力で うつ
    if (mate) { mate.acted = true; mate.guard = false; if (side === 'me') B.comboUsed = true; if (side === 'me' && window.Power && Power.discover(DATA.COMBOS.find(c => c.mid === mid))) Game.toast(`🤝 新しい 合体技「${m.name}」を 発見！`, 2600); }
    log(`${user.sp.name}${mate ? ' と ' + mate.sp.name : ''} の ${m.name}！${m.kind === 'heal' ? `（回復 のこり${B.heals[side]}回）` : ''}`);
    render();
    const status = m.kind === 'burn' || m.kind === 'stun', hits = m.kind === 'atk' || (status && m.pow > 0); // ★5サポートの 必殺技は ダメージ＋やけど／まひ
    const big = hits && m.st >= 6;
    if (big) user.lastBig = B.turn;
    if (big) { await cutIn(user, m, mid, mate); if (!B) return; }
    const uc = document.querySelector(`#${side}Row .unit[data-idx="${posOf(user)}"]`); if (uc) uc.classList.add('lunge');
    await wait(350);
    if (!B) return;
    if (hits) {
      const targets = m.all ? B[other].filter(alive) : [target];
      Sfx.play('hit');
      if (big) ultFx(targets, m, mid, user);
      const fx = [];
      const notes = [];
      for (const t of targets) {
        const el = mate ? comboEl(m, t.el) : m.el || user.el;
        const em = mult(el, t.el);
        if (!mate && Math.random() < dodgeP(user, t)) { notes.push(`${t.sp.name} は すばやく よけた！`); fx.push(hitFx(t, 'ミス', 'dmg weak')); continue; }
        { const y = t.side === 'foe' && B.opts.myth; if (!mate && y && y.rule === 'dodge' && Math.random() < y.p[B.rage2 ? 1 : 0]) { notes.push(`${t.sp.name} は 風に のって よけた！`); fx.push(hitFx(t, 'ミス', 'dmg weak')); continue; } } // 神話（空）
        const crit = Math.random() < critP(user, t), weakened = isWeak(t), mist = mistK(t);
        const wallCut = t.side === 'foe' && B.opts.wall && em <= 1; // 属性のかべ：弱点いがいは あまり 効かない
        let d = m.pow * (power / t.def) * 0.55 * em * ATK_K * POS_DEF[posOf(t)] * 1.35 * lvK(user) * (0.9 + Math.random() * 0.2) * (crit ? 1.5 : 1) * (t.guard ? 0.5 : 1) * (wallCut ? 0.3 : 1) * weakK(t) * mist;
        d = Math.max(1, Math.round(d));
        t.hp = Math.max(0, t.hp - d);
        if (t.giant && B.opts.raid) B.opts.raid.hit(d, m.name); // 協力：ボスへの ダメージを みんなに
        if (m.stun && Math.random() < m.stun && !t.giant && !t.stun && !stunImm(t)) { t.stun = true; t.stunT = B.turn; }
        if (wallCut) notes.push('属性のかべで ふせがれた…'); else if (em > 1) notes.push('こうかばつぐん！'); else if (em < 1) notes.push('いまひとつ…');
        if (mist < 1) notes.push('霧に まもられている…');
        if (crit) notes.push('きゅうしょに当たった！');
        if (weakened) notes.push('よわった ところを ねらった！');
        render();
        fx.push(hitFx(t, d + (crit ? '!' : ''), 'dmg' + (em > 1 ? ' big' : em < 1 ? ' weak' : '') + (crit ? ' crit' : ''), el === 'none' ? 'fx/hit' : 'fx/hit_' + el));
      }
      await Promise.all(fx);
      if (notes.length) { log([...new Set(notes)].join(' ')); await wait(500); }
    } else if (m.kind === 'heal') {
      const targets = m.all ? B[side].filter(alive) : [target];
      Sfx.play('heal');
      const fx = [];
      for (const t of targets) { const h = healAmount(user, t, m); t.stun = false; t.burn = 0; t.hp = Math.min(t.max, t.hp + h); render(); fx.push(hitFx(t, '+' + h, 'heal', 'fx/heal')); }
      await Promise.all(fx);
    } else if (m.kind === 'guard') {
      user.guard = true; Sfx.play('heal'); render(); await hitFx(user, 'ぼうぎょ', 'heal', 'fx/guard');
    }
    if (!B) return;
    if (status && B[other].some(alive)) {
      // まひ・やけど。サポートの 大技（ST6いじょう）は 相手 ぜんぶに かかる
      if (m.kind === 'stun') user.lastStun = B.turn;
      const burn = m.kind === 'burn', all = m.st >= 6, fx = []; let hit = 0, im = 0;
      Sfx.play('hit');
      for (const t of all ? B[other].filter(alive) : [target]) {
        // やけど中は かけなおせない。やけどの 強さは かけた恐竜の Lv で きまる
        if (!burn && !t.stun && stunImm(t)) { im++; continue; }
        if (burn ? t.burn > 0 : t.giant || t.stun === 2 || Math.random() >= (all ? 0.85 : 0.7)) continue;
        hit++; if (burn) { t.burn = 3; t.burnLv = user.lv; } else { t.stun = 2; t.stunT = B.turn; }
        render(); fx.push(hitFx(t, burn ? 'やけど' : 'まひ', ''));
      }
      await Promise.all(fx);
      log(hit ? 'チャンス！ うける ダメージが 1.3倍！' : burn ? `${target ? target.sp.name : 'みんな'} は もう やけどしている！` : im ? 'まひが 治ったばかりの あいては まひしない！' : 'しかし 効かなかった！'); await wait(500);
    }
    if (!B) return; // 協力バトルが 外から おわった
    for (const s of ['me', 'foe']) for (const u of (B ? B[s] : [])) if (B && u.hp <= 0 && !u.koShown) { u.koShown = true; log(`${u.sp.name} は たおれた！`); await wait(500); }
    if (!B) return;
    autoFront('me'); autoFront('foe');
    render();
  }

  // 前がたおれたら、元気な後ろのなかまが前に出る
  function autoFront(side) {
    const t = B[side];
    if (alive(t[0])) return;
    const j = [1, 2].find(k => alive(t[k]));
    if (j != null) [t[0], t[j]] = [t[j], t[0]];
  }

  async function act(user, mid, target) {
    if (B.busy) return;
    if (B.opts.guest) {
      const m = DATA.MOVES[mid];
      B.plan.push({ u: posOf(user), mid, ts: target ? (target.side === 'me' ? 'foe' : 'me') : null, ti: target ? posOf(target) : -1 });
      user.acted = true; B.st.me -= m.st; if (m.kind === 'heal') B.heals.me--; B.move = null;
      document.getElementById('battleLog').textContent = `${user.sp.name} は ${m.name} を つかう よてい`;
      B.sel = B.me.find(u => alive(u) && !u.acted && !u.stun) || null; render(); return;
    }
    B.busy = true; B.move = null;
    await doMove(user, mid, target);
    if (!B) return;
    if (!DATA.MOVES[mid].combo && B.foe.some(alive) && extraTurn(user)) { user.acted = false; log(`${user.sp.name} は すばやい！ もう1回 うごける！ スタミナ +3`); await wait(600); if (!B) return; }
    B.busy = false;
    if (await checkEnd()) return;
    // 次の行動できるなかまを自動でえらぶ
    B.sel = B.me.find(u => alive(u) && !u.acted && !u.stun) || null;
    render();
  }

  function swapStart() {
    if (B.busy || B.swapped) return;
    B.swapMode = true; B.move = null; render();
    log('前に出すなかま（左か右）をタップ');
  }
  function doSwap(u) {
    B.swapMode = false;
    const i = posOf(u);
    if (i === 0 || !alive(u)) { log('入れかえをやめた'); render(); return; }
    [B.me[0], B.me[i]] = [B.me[i], B.me[0]];
    if (B.opts.guest) B.plan.push({ swap: i });
    B.swapped = true; Sfx.play('step');
    log(`${u.sp.name} が 前に出た！`);
    render();
  }

  async function endTurn() {
    if (!B || B.busy) return;
    if (B.opts.guest) { B.busy = true; B.myTurn = false; B.sel = null; render(); document.getElementById('battleLog').textContent = 'あいての ばん…'; B.opts.guest.sendPlan(B.plan); return; }
    B.busy = true; B.sel = null; B.move = null; B.swapMode = false;
    for (const u of B.me) u.stun = false; // まひは1ターンだけ
    render();
    await tickStatus('me');
    if (!B) return;
    if (await checkEnd()) return;
    // 敵のターン
    B.st.foe = Math.min(ST_MAX, B.st.foe + (B.turn === 1 ? 0 : stGain(B.turn, 'foe') + (B.opts.ultra || B.opts.myth ? 1 : 0)) + (B.opts.myth && B.opts.myth.rule === 'first' ? B.opts.myth.p[B.rage2 ? 1 : 0] : 0));
    log(`${B.opts.enemy.name} のターン`);
    await wait(600);
    if (!B) return;
    if (B.opts.pvp) { if (await pvpFoeTurn()) return; }
    if (await foeActs()) return;
    await tickStatus('foe');
    if (!B) return;
    if (await checkEnd()) return;
    // ターンせいげん（週がわりチャレンジ）
    if (B.opts.limit && B.turn >= B.opts.limit) { log(`${B.opts.limit}ターンが おわった… 時間ぎれ！`); await wait(900); if (!B) return; B.timeup = true; await checkEnd(); return; }
    // こちらのターン
    B.turn++; mythBar();
    B.st.me = Math.min(ST_MAX, B.st.me + stGain(B.turn));
    for (const u of B.foe) u.acted = false;
    for (const u of B.me) u.acted = false;
    B.swapped = false; B.busy = false;
    B.sel = B.me.find(u => alive(u) && !u.stun) || null;
    log(`ターン ${B.turn}${B.opts.limit ? '/' + B.opts.limit : ''}　スタミナ +${stGain(B.turn)}`);
    render();
  }

  // 敵 ぜんいんが 1回ずつ うごく。バトルが おわったら true
  async function foeActs() {
    let duo = []; // 神話（クレーター）：きまった ターンは 2体で 合体技（その 2体は ほかの ことは しない）
    if (comboIn() === 0) {
      const u = B.foe.find(x => alive(x) && !x.stun), v = u && B.foe.find(x => x !== u && alive(x));
      if (v) { duo = [u, v]; B.st.foe += DATA.MOVES.combo_myth.st; await doMove(u, 'combo_myth', null); if (await checkEnd()) return true; }
    }
    const order = B.opts.pvp ? [] : B.foe.filter(u => alive(u) && !duo.includes(u)).sort((a, b) => b.spd - a.spd);
    if (B.opts.raid && order[0]) order.push(order[0]); // 巨大ボスは 2回 うごく
    for (const u of order) {
      if (!B) return true;
      if (!alive(u)) continue;
      if (u.stun) { u.stun = false; log(`${u.sp.name} は まひして動けない！`); render(); await wait(600); continue; }
      const plan = aiPick(u);
      if (!plan) continue;
      await doMove(u, plan.mid, plan.target);
      if (await checkEnd()) return true;
      if (extraTurn(u)) {
        log(`${u.sp.name} は すばやい！ もう1回 うごく！ スタミナ +3`); await wait(600); if (!B) return true;
        const p2 = aiPick(u); if (p2) { await doMove(u, p2.mid, p2.target); if (await checkEnd()) return true; }
      }
    }
    return !B;
  }
  // 神話（氷河）：バトルの はじめに 敵が 先に うごく
  async function firstStrike() {
    B.busy = true; render(); await wait(900); if (!B) return;
    log(`時が こおりついた！ ${B.opts.enemy.name} が 先に うごく！`); await wait(800); if (!B) return;
    if (await foeActs()) return;
    for (const u of B.foe) u.acted = false;
    B.busy = false; B.sel = B.me.find(u => alive(u) && !u.stun) || null; log('きみの ばん！'); render();
  }
  // 神話（クレーター）：敵の 合体技まで あと 何ターンか（0＝この ターンの 敵の ばんに うつ）
  function comboIn() { const y = B && B.opts.myth; if (!y || y.rule !== 'combo') return -1; const n = y.p[B.rage2 ? 1 : 0]; return (n - B.turn % n) % n; }

  // ホスト：あいて（ゲスト）の きめた 技を じゅんばんに うごかす。おわったら true
  async function pvpFoeTurn() {
    for (const u of B.foe) u.acted = false;
    let plan = await B.opts.pvp.foeTurn(snap());
    if (!B) return true;
    if (!Array.isArray(plan)) plan = null;
    if (!plan) { // 時間ぎれ：かわりに コンピューターが うごかす
      plan = []; for (const u of B.foe.filter(x => alive(x) && !x.stun)) { const p = aiPick(u); if (p) plan.push({ u: B.foe.indexOf(u), mid: p.mid, ts: p.target ? p.target.side : null, ti: p.target ? posOf(p.target) : -1 }); }
    }
    let swapped = false;
    for (const a of plan.slice(0, 6)) {
      if (!B) return true;
      if (a && a.swap) { const i = a.swap | 0; if (!swapped && (i === 1 || i === 2) && alive(B.foe[i])) { swapped = true; [B.foe[0], B.foe[i]] = [B.foe[i], B.foe[0]]; log(`${B.foe[0].sp.name} が 前に出た！`); render(); await wait(400); } continue; }
      const u = B.foe[a.u | 0], m = DATA.MOVES[a.mid];
      if (!u || !m || !alive(u) || u.acted || u.stun || !u.moves.includes(a.mid) || m.st > B.st.foe || (m.kind === 'heal' && B.heals.foe <= 0)) continue;
      let t = null;
      if (m.kind === 'atk' || m.kind === 'burn' || m.kind === 'stun') { t = B.me[a.ti | 0]; if (!alive(t)) t = B.me.find(alive); }
      else if (m.kind === 'heal' && !m.all) { t = B.foe[a.ti | 0]; if (!alive(t)) t = u; }
      await doMove(u, a.mid, t);
      if (await checkEnd()) return true;
    }
    if (B) for (const u of B.foe) u.stun = false;
    return false;
  }

  async function tickStatus(side) {
    if (!B) return;
    // 属性のかべの ボス：HPが 半分を きると いかって こうげき アップ（1回だけ）
    if (side === 'foe' && B.opts.wall && B.opts.boss) for (const u of B.foe) if (alive(u) && !u.rage && u.hp < u.max * 0.5) { u.rage = true; u.atk = Math.round(u.atk * 1.3); u.spd = Math.round(u.spd * 1.2); log(`${u.sp.name} は いかって パワーアップした！`); render(); await hitFx(u, 'いかり!', 'dmg crit'); if (!B) return; }
    for (const u of B[side]) if (alive(u) && u.burn > 0) {
      // 1ターン 最大HPの 5%（ボスは 半分）。相手の Lv が 高いほど 効きにくい
      u.burn--; const lvK = Math.max(0.35, Math.min(1, (u.burnLv || u.lv) / u.lv)), bossK = B.opts.boss && u.side === 'foe' ? 0.5 : 1;
      const d = u.giant ? Math.max(1, Math.round(u.atk * 1.2)) : Math.max(1, Math.round(u.max * 0.05 * lvK * bossK)); u.hp = Math.max(0, u.hp - d);
      if (u.giant && B.opts.raid) B.opts.raid.hit(d, 'やけど');
      log(`${u.sp.name} は やけどのダメージ！`); render(); await hitFx(u, d, 'dmg burnD');
      if (!B) return;
      if (u.hp <= 0) { u.koShown = true; log(`${u.sp.name} は たおれた！`); await wait(400); }
    }
    if (!B) return;
    if (B.opts.myth) { await mythTick(side); if (!B) return; }
    autoFront(side); render();
  }
  // 神話ハードの 特別ルール（ターンの おわり）。ボスは 体力の 合計が 半分を きると B.rage2 で もっと きつく なる
  async function mythTick(side) {
    const y = B.opts.myth, foes = B.foe;
    if (B.opts.boss && !B.rage2 && foes.some(alive) && foes.reduce((a, f) => a + Math.max(0, f.hp), 0) < foes.reduce((a, f) => a + f.max, 0) / 2) {
      B.rage2 = true; if (y.rule === 'dry') B.heals.me = 0; mythBar(); Sfx.play('bad'); log(`神話の 力が あふれだす！「${y.name}」が もっと きつく なった！`); await wait(1100); if (!B) return;
    }
    const p = y.p[B.rage2 ? 1 : 0], fx = [];
    if (y.rule === 'shift' && side === 'foe') { // 敵の 属性が かわる。半分を きったら ランダム
      const C = ['fire', 'water', 'leaf'], now = C.indexOf(B.shiftEl), n = B.rage2 ? C.filter(e => e !== B.shiftEl)[Math.floor(Math.random() * 2)] : C[(now + 1) % 3];
      B.shiftEl = n; for (const u of foes) u.el = n; render(); mythBar(); log(`闇が うつろう… 敵が ${DATA.ELEMENTS[n].name}タイプに なった！`); await wait(700); return;
    }
    if (y.rule === 'regen' && side === 'foe') {
      const L = foes.filter(u => alive(u) && u.hp < u.max); if (!L.length) return;
      log('森の 命が 敵を いやす！'); for (const u of L) { const h = Math.round(u.max * p); u.hp = Math.min(u.max, u.hp + h); fx.push(hitFx(u, '+' + h, 'heal', 'fx/heal')); }
    } else if (y.rule === 'heat' && side === 'me') {
      const L = B.me.filter(u => alive(u) && u.el !== 'fire'); if (!L.length) return;
      log('灼熱の 大地が からだを こがす！'); for (const u of L) { const d = Math.round(u.max * p); u.hp = Math.max(0, u.hp - d); fx.push(hitFx(u, d, 'dmg burnD')); }
    } else return;
    render(); await Promise.all(fx); if (!B) return;
    for (const u of B[side]) if (u.hp <= 0 && !u.koShown) { u.koShown = true; log(`${u.sp.name} は たおれた！`); await wait(400); if (!B) return; }
  }
  function mythBar() { const y = B && B.opts.myth, e = document.getElementById('foeName'); if (y) e.innerHTML = `${B.opts.enemy.name}<small class="mythRule${B.rage2 ? ' rage' : ''}">👹 ${y.name}：${B.rage2 && y.rtext || (y.rule === 'dry' ? `回復の 技は あと ${B.heals.me}回` : y.bar || y.text)}${B.rage2 && !y.rtext ? '（強）' : ''}${y.rule === 'combo' ? `<b>${comboIn() ? `あと ${comboIn()}ターン` : '⚠ このターンに くる！'}</b>` : y.rule === 'shift' && !B.rage2 ? `<b>いま ${DATA.ELEMENTS[B.shiftEl].name} → つぎ ${DATA.ELEMENTS[{ fire: 'water', water: 'leaf', leaf: 'fire' }[B.shiftEl]].name}</b>` : ''}</small>`; }

  function aiPick(u, mine = 'foe') {
    const them = mine === 'foe' ? 'me' : 'foe';
    const foes = B[them].filter(alive);
    if (!foes.length) return null;
    const allies = B[mine].filter(alive);
    const smart = mine === 'me' || B.opts.ultra || B.opts.myth || B.opts.boss; // かしこく たたかう（オート・ボス・ウルトラ）
    const stNow = B.st[mine];
    const usable = m => m.kind !== 'heal' || B.heals[mine] > 0;
    const all = u.moves.map(mid => ({ m: DATA.MOVES[mid], mid })).filter(o => o.m && usable(o.m));
    const opts = all.filter(o => o.m.st <= stNow);
    const tac = mine === 'me' ? tacOf(u) : 'auto';
    // --- 回復：あぶない なかまを 先に。2体いじょう へっていたら 全体回復 ---
    const line = tac === 'safe' ? 0.7 : tac === 'atk' ? 0 : 0.5;
    const hurtList = allies.filter(a => a.hp < a.max * (a.stun && line ? 0.8 : line)).sort((a, b) => a.hp / a.max - b.hp / b.max);
    const heals = opts.filter(o => o.m.kind === 'heal');
    if (hurtList.length && heals.length) {
      if (smart || Math.random() < 0.7) {
        const many = allies.filter(a => a.hp < a.max * 0.65).length >= 2;
        const h = (many && heals.find(o => o.m.all)) || heals.find(o => !o.m.all) || heals[0];
        return { mid: h.mid, target: hurtList[0] };
      }
    }
    const guard = opts.find(o => o.m.kind === 'guard');
    if (tac === 'safe' && guard && !u.guard && u.hp < u.max * 0.4 && !heals.length) return { mid: guard.mid, target: null };
    const target = mine === 'me' || smart
      ? foes.slice().sort((a, b) => mult(u.el, b.el) * weakK(b) - mult(u.el, a.el) * weakK(a) || a.hp - b.hp)[0] // 相性が よくて よわっていて HPの 少ない 相手
      : alive(B.me[0]) && Math.random() < 0.65 ? B.me[0] : foes[Math.floor(Math.random() * foes.length)];
    const val = (o, t) => o.m.pow * (o.m.all && foes.length > 1 ? 1.5 * Math.min(3, foes.length) / 2 : 1) * effM(o.m.el || u.el, t) * (smart ? 1 : 0.8 + Math.random() * 0.4);
    const atkAll = all.filter(o => o.m.kind === 'atk' || o.m.pow > 0 && o.m.kind !== 'heal').map(o => ({ ...o, v: val(o, target) })).sort((a, b) => b.v - a.v);
    // --- ST の やりくり：いちばん 強い 一撃を うてる なかまに ST を のこす ---
    let budget = stNow, mark = target; // mark＝まひ・やけどを かける 相手（エースが ねらう 相手）
    if (smart) {
      // 大技で あたえられそうな ダメージ（威力・こうげき力・相性・レベル）
      const est = (a, m) => m.pow * a.atk * effM(m.el || a.el, target) * lvK(a);
      const bestOf = a => a.moves.map(mid => DATA.MOVES[mid]).filter(m => m && m.kind === 'atk').sort((x, y) => est(a, y) - est(a, x))[0];
      // エース＝いま いちばん ダメージを 出せそうな 大技を もつ なかま（もう うごいた 子も ふくめる：次の ターンの 分も のこすため）
      const ace = allies.filter(a => !a.stun || a === u).map(a => ({ a, m: bestOf(a) })).filter(x => x.m && x.m.st >= 6).map(x => ({ ...x, v: est(x.a, x.m) })).sort((x, y) => y.v - x.v).filter((x, i, l) => x.v >= l[0].v * 0.85) // ほぼ 同じくらい 強い 子が いたら…
        .sort((x, y) => (x.a.lastBig || 0) - (y.a.lastBig || 0) || y.v - x.v)[0]; // …さいきん 大技を うっていない 子に ゆずる（いつも 同じ 子に ならない）
      if (ace) mark = foes.slice().sort((a, b) => mult(ace.a.el, b.el) - mult(ace.a.el, a.el) || a.hp - b.hp)[0];
      const next = ace ? Math.max(0, ace.m.st - stGain(B.turn + 1, mine)) : 0; // 次の ターンに 大技を うつのに のこしておく ST
      if (ace && ace.a !== u) budget = !ace.a.acted && ace.m.st <= stNow ? stNow - ace.m.st : Math.max(0, stNow - next); // エースの 分を のこす
      else if (ace && ace.a === u && ace.m.st > stNow && ace.m.st <= stNow + stGain(B.turn + 1, mine)) { // 次の ターンに 大技が うてるなら いまは ためる
        const now = atkAll.find(o => o.m.st <= stNow);
        if (!now || now.m.pow < ace.m.pow * 0.6) budget = Math.min(stNow, Math.max(0, stNow + stGain(B.turn + 1, mine) - ace.m.st));
      }
    }
    // 合体技が つぎの ターンに うてるなら STを ためておく
    const cbp = mine === 'me' && comboPair();
    if (cbp) { const need = DATA.MOVES[cbp.mid].st, g = stGain(B.turn + 1, mine); if (stNow + g >= need && foes.reduce((a, f) => a + f.hp / f.max, 0) > 0.6) budget = Math.min(budget, Math.max(0, stNow + g - need)); }
    const atk = atkAll.filter(o => o.m.st <= budget);
    const cheap = atkAll.filter(o => o.m.st <= stNow).sort((a, b) => a.m.st - b.m.st || b.v - a.v)[0];
    if (tac === 'atk') { const g = atk[0] || cheap; return g ? { mid: g.mid, target } : null; } // ガンガン：かならず こうげき（STは チームで いちばん 効く 子に まわす）
    if (tac === 'tech') { // わざ：やけど・まひを まだ かかっていない 相手に
      const sp = techPick(u, mine, target); // プレイヤーが えらんだ さくせんなので、ほかの 子の 大技の ために STを 残さない
      if (sp) return sp;
    }
    // かしこい オート：まひ・やけどを 先に かけて チームの ダメージを 1.3倍に
    if (smart && mine === 'me') {
      const alone = allies.length === 1 && u.lastStun === B.turn - 1; // さいごの 1体は まひばかり くりかえさない（つぎの ターンは こうげき）
      const free = o => (o.m.kind === 'stun' ? !alone : o.m.kind === 'burn') && !isWeak(mark) && !mark.stun && !(o.m.kind === 'stun' && (mark.giant || stunImm(mark)));
      const sp = opts.slice().sort((a, b) => b.m.st - a.m.st).find(o => free(o) && o.m.st <= budget); // エースの 大技の STは のこす
      if (sp && mark.hp > mark.max * 0.25) return { mid: sp.mid, target: mark };
    }
    const other = opts.filter(o => o.m.st <= budget && ((o.m.kind === 'burn' && !target.burn) || (o.m.kind === 'stun' && !target.stun && !target.giant && !stunImm(target))));
    if (other.length && Math.random() < (smart ? 0.15 : 0.2)) return { mid: other[0].mid, target };
    const pick = atk[0] || cheap;
    return pick ? { mid: pick.mid, target } : null;
  }

  // さくせん「わざで しかける」：いま うてる やけど・まひの 技。まだ かかっていない 敵が 2体 いじょうなら 全体の 必殺技、1体なら STの 少ない 技（ボス 1体だけの ときは ダメージも ある 必殺技）
  function techPick(u, side, prefer) {
    const foes = B[side === 'me' ? 'foe' : 'me'].filter(alive);
    const free = (m, f) => m.kind === 'burn' ? !(f.burn > 0) : !f.stun && !f.giant && !stunImm(f);
    const L = u.moves.map(mid => ({ mid, m: DATA.MOVES[mid] })).filter(o => o.m && (o.m.kind === 'burn' || o.m.kind === 'stun') && o.m.st <= B.st[side])
      .map(o => ({ ...o, big: o.m.st >= 6, ts: foes.filter(f => free(o.m, f)) })).filter(o => o.ts.length);
    const o = L.filter(x => x.big && (x.ts.length > 1 || x.m.pow > 0 && foes.length === 1)).sort((a, b) => b.ts.length - a.ts.length)[0] || L.sort((a, b) => a.m.st - b.m.st)[0];
    return o ? { mid: o.mid, target: o.ts.includes(prefer) ? prefer : o.ts.find(f => !isWeak(f)) || o.ts[0] } : null;
  }
  // オート：行動できる なかまが 順番に 技を つかって、終わったら ターン終了
  function autoUI() {
    const b = document.getElementById('autoBtn'), a = B ? B.auto : 0; if (!b) return;
    b.classList.toggle('on', !!a); b.classList.toggle('x2', a === 2);
    b.innerHTML = a === 2 ? '▶▶ ×2' : a ? '▶ オート中' : '▶ オート';
    document.getElementById('battle').classList.toggle('fast', a === 2);
  }
  async function autoRun() {
    if (!B || !B.auto || B.autoing) return;
    const me = B; me.autoing = true;
    try {
      while (B === me && B.auto) {
        await wait(400);
        if (B !== me || !B.auto) break;
        if (B.busy) continue;
        B.swapMode = false; B.move = null;
        const cb = comboReady(), cm = cb && DATA.MOVES[cb.mid], left = B.foe.filter(alive);
        // 「わざで しかける」の 子は いつも さいしょに うごく（合体技に 出る 子は 合体技が 先）
        const tech = B.me.find(x => alive(x) && !x.acted && !x.stun && tacOf(x) === 'tech' && !(cb && B.st.me >= cm.st && cb.pair.includes(x.id)) && techPick(x, 'me'));
        if (!tech && cb && B.st.me >= cm.st && left.reduce((a, f) => a + f.hp / f.max, 0) > 0.4) { // オートでも 合体技
          const u = B.me.find(x => x.id === cb.pair[0]), ef = t => effM(comboEl(cm, t.el), t);
          B.sel = u; await act(u, cb.mid, cm.all ? null : left.slice().sort((a, b) => ef(b) - ef(a) || b.hp - a.hp)[0]); continue;
        }
        const ready = B.me.filter(x => alive(x) && !x.acted && !x.stun);
        // あぶない なかまが いたら 回復できる なかまから 先に うごく
        const danger = B.me.some(x => alive(x) && x.hp < x.max * 0.4) && B.heals.me > 0;
        const u = (!danger && tech) || (danger && ready.find(x => x.moves.some(mid => DATA.MOVES[mid] && DATA.MOVES[mid].kind === 'heal' && DATA.MOVES[mid].st <= B.st.me)))
          || ready.find(x => tacOf(x) !== 'atk' && x.moves.some(mid => DATA.MOVES[mid] && ['stun', 'burn'].includes(DATA.MOVES[mid].kind))) || ready[0]; // まひ・やけどの 子は 先に うごく
        if (!u) { await endTurn(); continue; }
        const plan = aiPick(u, 'me');
        if (!plan) { u.acted = true; continue; }
        B.sel = u; await act(u, plan.mid, plan.target);
      }
    } finally { me.autoing = false; }
  }

  async function checkEnd() {
    if (!B) return true;
    const win = !B.foe.some(alive), lose = !B.me.some(alive) || !!B.timeup;
    if (!win && !lose) return false;
    if (B.opts.pvp) { B.busy = true; render(); await wait(500); const p = B.opts.pvp; B = null; p.end(win); return true; }
    if (B.opts.raid) { // 協力：おわりは ホストが きめる。たおれたら 少し まって 復活
      if (win) { B.busy = true; render(); log('ボスを たおした！'); return true; }
      if (B.reviving) return true;
      B.busy = true; B.reviving = true; render();
      const me = B;
      for (let n = 5; n > 0; n--) { if (B !== me) return true; log(`なかまが たおれた… ${n}秒後に 復活！`); await Game.sleep(1000); }
      if (B !== me) return true;
      for (const u of B.me) { u.hp = Math.round(u.max * 0.6); u.koShown = false; u.burn = 0; u.stun = false; u.acted = false; }
      B.st.me = Math.max(B.st.me, 6); B.reviving = false; B.busy = false; B.swapped = false;
      B.sel = B.me.find(alive); log('復活！ もう一回 いくぞ！'); render();
      if (B.auto) autoRun();
      return true;
    }
    if (B.over) return true; B.over = true; // 終わりの しょりは 1回だけ
    const me0 = B; B.busy = true; render();
    await wait(400); if (B !== me0) return true;
    const end = B.onEnd;
    if (win) {
      Sfx.play('win');
      const pay = B.opts.weekly ? 0 : 1; // 週がわりチャレンジは はじめて 勝った ごほうびだけ（くりかえしで かせげないように）
      const gold = pay * Math.round(B.foe.reduce((a, u) => a + u.lv * 15, 0) * (B.opts.boss ? 3 : 1) * (B.opts.myth ? 4 : B.opts.ultra ? 3 : B.opts.hard ? 1.5 : 1) * (window.Ext ? Ext.goldMul() : 1));
      const exp = pay * Math.round(B.foe.reduce((a, u) => a + 10 + u.lv * 8, 0) * (B.opts.boss ? 2 : 1) * (B.opts.myth ? 4 : B.opts.ultra ? 3 : B.opts.hard ? 1.5 : 1));
      const gm = pay * (B.opts.boss ? 20 : 3) * (B.opts.myth ? 5 : B.opts.ultra ? 4 : B.opts.hard ? 2 : 1); Game.S.gold += gold; Game.S.gems = (Game.S.gems || 0) + gm; Game.save();
      if (window.Meta) Meta.onBattle({ win: true, boss: !!B.opts.boss, myth: !!B.opts.myth, hard: !!B.opts.hard, ultra: !!(B.opts.ultra || B.opts.myth), gold, ko: B.foe.length, lost: B.me.some(u => !alive(u)), alive: B.me.filter(alive).length, turns: B.turn });
      const lines = pay ? [`しょうぶに 勝った！ ${gold}G と 💎${gm} 手に入れた。`, `なかまは それぞれ ${exp} けいけんちを もらった。`] : ['しょうぶに 勝った！'];
      if (pay) for (const u of B.me) { const nl = Game.giveExp(u.id, exp); if (nl) lines.push(`${u.sp.name} は Lv${nl} に 上がった！`); }
      B = null;
      await Game.talk(lines);
      end(true);
    } else {
      Sfx.play('bad');
      const late = B.timeup;
      B = null;
      if (window.Meta) Meta.onBattle({ win: false });
      await Game.talk(late ? ['時間ぎれで 負けてしまった…', 'もっと いきおいよく せめてみよう！'] : ['なかまが みんな たおれてしまった…', '博物館に もどって ひとやすみしよう。']);
      end(false);
    }
    return true;
  }

  function init() {
    document.getElementById('swapBtn').onclick = swapStart;
    document.getElementById('endBtn').onclick = endTurn;
    document.getElementById('autoBtn').onclick = () => {
      if (!B) return;
      // おすたびに オート → オート×2（2倍速）→ とめる
      B.auto = (B.auto + 1) % 3; Game.S.autoBattle = B.auto; Game.save(); Sfx.play('tap'); autoUI();
      if (B.auto === 1) { log('オートで たたかうよ！（もう一度 おすと 2倍速）'); autoRun(); }
      else if (B.auto === 2) log('2倍速！（もう一度 おすと 止まる）');
      else log('オートを とめた');
    };
    document.getElementById('runBtn').onclick = async () => {
      if (!B) return;
      if (B.opts.pvp || B.opts.guest) { if (confirm('こうさんする？（まけに なる）')) { const o = B.opts.pvp || B.opts.guest; B = null; o.quit(); } return; }
      if (B.opts.raid) { if (confirm('協力バトルから ぬける？（ごほうびは もらえない）')) { const r = B.opts.raid; B = null; r.leave(); } return; }
      if (B.busy) return;
      if (B.opts.boss) { Game.toast('ボスからは にげられない！'); return; }
      const end = B.onEnd; B = null; Game.toast('うまく にげきれた'); if (window.Meta) Meta.onBattle({ win: null }); end(null);
    };
  }

  // 協力：みんなの ダメージで へった ボスの HP を 合わせる
  function raidHp(hp, text) {
    if (!B || !B.opts.raid) return; const g = B.foe[0]; if (!g) return;
    g.hp = Math.max(0, Math.min(g.max, hp)); if (text && !B.busy) log(text);
    if (!B.busy) render(); else { const bar = document.querySelector('#foeRow .unit.giant .hpbar i'), tx = document.querySelector('#foeRow .unit.giant .hptext'); if (bar) bar.style.width = (g.hp / g.max * 100) + '%'; if (tx) tx.textContent = `${g.hp}/${g.max}`; }
  }
  function raidEnd() { const r = B && B.opts.raid; B = null; document.getElementById('battle').classList.remove('raid', 'fast'); return !!r; }
  const isRaid = () => !!(B && B.opts.raid);
  window.Battle = { start, init, raidHp, raidEnd, isRaid, unitOf: el => { if (!B || !el) return null; const m = /\bp(\d)\b/.exec(el.className); return m && (el.classList.contains('me') ? B.me : B.foe)[+m[1]] || null; }, startGuest, guestSync, guestTurn, pvpEnd, _B: () => B, _do: (u, mid, t) => doMove(u, mid, t), _win: () => { if (B) { B.foe.forEach(u => u.hp = 0); checkEnd(); } } };
})();
