// なかま・図鑑：★（強さ）ごとに 分けて ならべる。並び替え・骨の集まり具合・長押しで くわしく
(function () {
  const $ = id => document.getElementById(id);
  const sp = id => DATA.species(id);
  const PN = { head: '頭', body: '胴', tail: '尾', legs: '足' };

  // ---------- 長押し（タップとは 別にする） ----------
  function longPress(el, onLong, ms = 450) {
    let t = null, sx = 0, sy = 0, fired = false; el.dataset.lp = 1;
    const cancel = () => { clearTimeout(t); t = null; el.classList.remove('pressing'); };
    el.addEventListener('pointerdown', e => {
      fired = false; sx = e.clientX; sy = e.clientY; el.classList.add('pressing');
      t = setTimeout(() => { fired = true; el.classList.remove('pressing'); if (navigator.vibrate) navigator.vibrate(15); onLong(); }, ms);
    });
    el.addEventListener('pointermove', e => { if (t && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => el.addEventListener(k, cancel));
    // 長押しした あとの タップは なかったことに
    el.addEventListener('click', e => { if (fired) { e.stopImmediatePropagation(); e.preventDefault(); fired = false; } }, true);
    el.addEventListener('contextmenu', e => e.preventDefault());
  }

  // ---------- どこでも 長押しで くわしく見る ----------
  // 恐竜の 絵（creature…/id）が 出ている ところなら、どの 画面でも 長押しで 詳細（見るだけ）を 出す。
  // data-dino="Lv,凸,色ちがい,だれの" が ついて いれば その 強さで、なければ 自分の 恐竜（いなければ Lv99の めやす）を 出す。
  const DINO = /\/?creature(_shiny|_evo|_evo_shiny)?\/([a-z0-9_]+)\.(webp|png)/;
  const dinoOf = im => { const m = DINO.exec(im.getAttribute('src') || ''); return m && sp(m[2]) ? m[2] : null; };
  function dinoAt(e) {
    const t = e.target; if (!t || !t.closest || t.closest('[data-lp], #detView, .roomStage.edit')) return null;
    const btn = t.closest('button'), imgs = el => [...el.querySelectorAll('img')].filter(dinoOf);
    if (btn && !imgs(btn).length) return null;
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.tagName === 'IMG' && dinoOf(x) && (x === t || t.contains(x) || (x.parentNode && x.parentNode.contains(t))));
    if (hit) return hit;
    for (let el = t, n = 0; el && n < 5 && !el.matches('.panel, .screen, body'); el = el.parentElement, n++) { const l = imgs(el); if (l.length) return l.length === 1 && el.offsetHeight <= 260 ? l[0] : null; }
    return null;
  }
  function look(im) {
    const id = dinoOf(im), un = im.closest('.unk'), u = im.closest('#battle') && window.Battle && Battle.unitOf && Battle.unitOf(im.closest('.unit')), tg = im.closest('[data-dino]');
    if (un) { Game.toast('ふっかつすると くわしく見られる'); return; }
    if (u) detail(u.id, { view: 1, friend: { lv: u.lv, star: u.star, shiny: u.shiny, st: { hp: u.max, atk: u.atk, def: u.def, spd: u.spd }, moves: u.moves, label: u.side === 'me' ? 'きみの なかま（いまの バトルの 強さ）' : 'あいての 恐竜（いまの バトルの 強さ）' } });
    else if (tg) { const [lv, star, sh, ...nm] = tg.dataset.dino.split(','); detail(id, { view: 1, friend: { lv: +lv || 1, star: +star || 0, shiny: +sh ? 1 : 0, label: nm.join(',') || 'あいての 恐竜' } }); }
    else if (Game.isRevived(id)) detail(id, { view: 1 });
    else detail(id, { view: 1, friend: { lv: 99, star: 0, shiny: 0, label: 'まだ なかまに いない 恐竜（Lv99・凸0の ときの 強さ）' } });
  }
  (() => {
    let t = null, sx = 0, sy = 0, fired = false;
    const cancel = () => { clearTimeout(t); t = null; }, W = (k, f) => window.addEventListener(k, f, true);
    W('pointerdown', e => {
      cancel(); fired = false; if (e.isPrimary === false) return;
      const im = dinoAt(e); if (!im) return; sx = e.clientX; sy = e.clientY;
      t = setTimeout(() => { t = null; if (!im.isConnected && !dinoOf(im)) return; fired = true; if (navigator.vibrate) navigator.vibrate(15); look(im); }, 450);
    });
    W('pointermove', e => { if (t && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
    ['pointerup', 'pointercancel'].forEach(k => W(k, cancel));
    W('click', e => { if (fired) { fired = false; e.stopImmediatePropagation(); e.preventDefault(); } }); // 長押しの あとの タップは なかったことに
    W('contextmenu', e => { if (fired || dinoAt(e)) e.preventDefault(); });
  })();

  // ---------- 骨の集まり具合（4つの部位） ----------
  function bones(d) {
    const parts = (d && d.parts) || {};
    const n = DATA.PART_ORDER.filter(p => parts[p] != null).length;
    const chips = DATA.PART_ORDER.map(p => `<i class="bn${parts[p] != null ? ' got' : ''}${p === 'head' ? ' hd' : ''}">${PN[p]}</i>`).join('');
    return { n, html: `<span class="bones">${chips}</span>` };
  }
  const stageName = (d, rev) => !d ? 'まだ 見つけていない' : rev ? (bones(d).n >= 4 ? '完全体！' : `ふっかつ ずみ（骨 ${bones(d).n}/4）`) : `骨 ${bones(d).n}/4・頭が まだ`;

  // ---------- 並び替え ----------
  const SORTS = { grade: '★の数', el: '属性', lv: 'レベル', bones: '骨の数', no: '図鑑の順', name: '名前' };
  const state = { team: { sort: 'grade' }, dex: { sort: 'grade', filter: 'all' } };
  const order = id => DATA.SPECIES.findIndex(s => s.id === id);
  function sorted(ids, key) {
    const S = Game.S, v = id => {
      const d = S.dex[id];
      if (key === 'lv') return -((d && d.lv) || 0);
      if (key === 'bones') return -bones(d).n;
      return 0;
    };
    const E = Object.keys(DATA.ELEMENTS), lv = id => (S.dex[id] && S.dex[id].lv) || 0;
    if (key === 'el') return ids.slice().sort((a, b) => E.indexOf(sp(a).el) - E.indexOf(sp(b).el) || sp(b).grade - sp(a).grade || lv(b) - lv(a) || order(a) - order(b)); // 属性 → ★ → レベル
    return ids.slice().sort((a, b) => key === 'name' ? sp(a).name.localeCompare(sp(b).name, 'ja') : key === 'no' ? order(a) - order(b) : (v(a) - v(b)) || (sp(b).grade - sp(a).grade) || order(a) - order(b));
  }
  function sortBar(where, redraw) {
    const bar = Game.el('div', 'sortBar');
    bar.append(Game.el('small', '', 'ならびかえ'));
    for (const [k, name] of Object.entries(SORTS)) {
      const b = Game.el('button', 'chip' + (state[where].sort === k ? ' on' : ''), name);
      b.onclick = () => { Sfx.play('tap'); state[where].sort = k; redraw(); };
      bar.append(b);
    }
    return bar;
  }
  // ★の数・属性ごとに 見出しを つけて 入れる
  function grouped(box, ids, key, make) {
    if (key === 'el') {
      for (const [k, e] of Object.entries(DATA.ELEMENTS)) {
        const list = ids.filter(id => sp(id).el === k); if (!list.length) continue;
        const h = Game.el('h3', 'gradeHead', `${Art.icon('el_' + k, '')} ${e.name}タイプ <small>${list.length}体</small>`); h.style.borderLeft = `6px solid ${e.color}`;
        const g = Game.el('div', 'cgrid'); list.forEach(id => g.append(make(id))); box.append(h, g);
      }
      return;
    }
    if (key !== 'grade') { const g = Game.el('div', 'cgrid'); ids.forEach(id => g.append(make(id))); box.append(g); return; }
    for (let gr = 5; gr >= 1; gr--) {
      const list = ids.filter(id => sp(id).grade === gr); if (!list.length) continue;
      box.append(Game.el('h3', 'gradeHead g' + gr, `${Game.stars(gr)} <small>${{ 5: '神話級', 4: '伝説', 3: 'レア', 2: 'ちょっとレア', 1: 'ふつう' }[gr]}・${list.length}体</small>`));
      const g = Game.el('div', 'cgrid'); list.forEach(id => g.append(make(id))); box.append(g);
    }
  }

  // ---------- なかま：へんせい（チームを 組む）と きょうか（とっくん・限界突破） ----------
  const SLOT_ORDER = [1, 0, 2]; // 画面では 左・まん中・右（S.team の 0 が まん中）
  const SLOT_NAME = ['まん中', '左', '右'];
  const power = id => { const st = Game.stats(id, Game.S.dex[id].lv); return Math.round(st.hp * 0.5 + st.atk * 3 + st.def * 2 + st.spd); };
  // ---------- パーティ（5つ・名前つき） ----------
  // S.pts = [{ n: 名前, t: [恐竜3体] }…]、S.pi = いま つかっている 番号。いまの パーティの 中身は S.team（pts は 入れかえる ときに 書きこむ）
  // チャレンジ中は S.team が かりの チーム（本物は ext.wk.bak）なので、パーティは 読むだけ
  const PT_N = 5;
  function pts() { const S = Game.S; if (!Array.isArray(S.pts)) S.pts = []; while (S.pts.length < PT_N) S.pts.push({ n: '', t: [] }); if (!(S.pi >= 0 && S.pi < PT_N)) S.pi = 0; return S.pts; }
  const ptName = i => pts()[i].n || 'パーティ' + (i + 1);
  const ptTeam = i => { const P = pts(), S = Game.S, bak = S.ext && S.ext.wk && S.ext.wk.bak; return ((i === S.pi ? bak || S.team : P[i].t) || []).filter(id => sp(id) && Game.isRevived(id)); };
  function usePt(i, o = {}) {
    const S = Game.S, P = pts(); let t = ptTeam(i); state.slot = null;
    if (o.temp) { t = t.filter(id => !o.ok || o.ok(id)); if (!t.length) { Sfx.play('bad'); Game.toast('この パーティに つかえる 恐竜が いない'); return; } S.team = t; Sfx.play('tap'); Game.save(); return; }
    if (i === S.pi) return;
    P[S.pi].t = S.team.slice(); Sfx.play('tap');
    if (!t.length) { t = S.team.slice(); Game.toast('いまの チームを コピーしたよ', 1800); }
    S.pi = i; S.team = t; P[i].t = t.slice(); Game.save();
  }
  function partyBar(box, redraw, o) {
    const S = Game.S; pts();
    const bar = Game.el('div', 'ptBar');
    for (let i = 0; i < PT_N; i++) {
      const t = ptTeam(i), b = Game.el('button', 'ptBtn' + (i === S.pi && !o.temp ? ' on' : '')), ims = Game.el('span', 'ptIms');
      for (const k of t.length ? SLOT_ORDER : []) if (t[k]) { const im = Game.el('img', k === 0 ? 'c' : ''); im.src = Art.thumb(Art.myURL(t[k])); im.alt = ''; im.draggable = false; ims.append(im); }
      if (!t.length) ims.append(Game.el('i', '', '＋'));
      b.append(ims, Game.el('b', '', esc(ptName(i)))); b.onclick = () => { usePt(i, o); redraw(); }; bar.append(b);
    }
    box.append(bar);
    if (o.temp) { box.append(Game.el('small', 'hint', 'パーティを タップで よび出せる（つかえる 恐竜だけ）')); return; }
    const nm = Game.el('button', 'small ptRename', `<b>${esc(ptName(S.pi))}</b>　✏️ 名前をかえる`);
    nm.onclick = () => { Sfx.play('tap'); const v = prompt('パーティの 名前（8文字まで）', ptName(S.pi)); if (v == null) return; const n = [...v.trim()].slice(0, 8).join(''); pts()[S.pi].n = n === 'パーティ' + (S.pi + 1) ? '' : n; Game.save(); redraw(); };
    box.append(nm);
  }
  // へんせいの 部品（なかま画面・バトル前の じゅんび で つかう）
  function formation(box, redraw, o = {}) {
    const S = Game.S, ids = DATA.SPECIES.filter(s => Game.isRevived(s.id) && (!o.ok || o.ok(s.id))).map(s => s.id);
    if (state.slot != null && state.slot > S.team.length) state.slot = null;
    partyBar(box, redraw, { temp: !!o.eq, ok: o.ok });
    const row = Game.el('div', 'formRow');
    for (const i of SLOT_ORDER) {
      const id = S.team[i], d = id && S.dex[id];
      const c = Game.el('div', 'formSlot' + (i === 0 ? ' center' : '') + (state.slot === i ? ' sel' : '') + (id ? ' g' + sp(id).grade : ' empty'));
      c.append(Game.el('small', 'fsPos', SLOT_NAME[i]));
      if (id) {
        const im = Game.el('img'); im.src = Art.thumb(Art.myURL(id)); im.draggable = false; c.append(im);
        c.append(Game.el('b', '', sp(id).name), Game.el('span', 'fsLv', `Lv${o.eq || d.lv} ${Art.icon('el_' + sp(id).el, '')}`));
      } else c.append(Game.el('b', 'fsAdd', '＋'), Game.el('span', 'fsLv', 'あき'));
      c.onclick = () => {
        Sfx.play('tap');
        if (state.slot === i && id) { if (S.team.length > 1) { S.team.splice(i, 1); state.slot = null; Game.save(); } else Game.toast('1体は チームに 入れておこう'); }
        else state.slot = i;
        redraw();
      };
      if (id && !o.noDetail) longPress(c, () => detail(id));
      if (id && !o.eq) { const pw = Game.el('button', 'fsPow', '💪 強化'); pw.onclick = e => { e.stopPropagation(); Sfx.play('tap'); detail(id); }; pw.addEventListener('pointerdown', e => e.stopPropagation()); c.append(pw); }
      row.append(c);
    }
    box.append(row);
    const tools = Game.el('div', 'formTools');
    const best = Game.el('button', 'small', '✨ おすすめへんせい');
    best.onclick = () => { Sfx.play('tap'); if (o.best) { S.team = []; S.team = o.best(); state.slot = null; Game.save(); redraw(); return; } const top = ids.slice().sort((a, b) => power(b) - power(a)).slice(0, 3); const hp = id => Game.stats(id, S.dex[id].lv).hp; top.sort((a, b) => hp(b) - hp(a)); S.team = top; state.slot = null; Game.save(); redraw(); }; // いちばん タフな 子を まん中に
    tools.append(best);
    tools.append(Game.el('small', 'hint', state.slot != null ? `「${SLOT_NAME[state.slot]}」に 入れる 恐竜を 下から えらんでね（もう一度 わくを タップで 外す）` : 'わくを タップ → 下の 恐竜を タップで 入れかえ。長押しで くわしく'));
    box.append(tools);
    const th = window.Power && Power.teamHint(S.team); if (th) box.append(Game.el('div', 'comboHint', th));
    box.append(sortBar('team', redraw));
    grouped(box, sorted(ids, state.team.sort), state.team.sort, id => {
      const d = S.dex[id], c = card(id, d, true), k = S.team.indexOf(id);
      if (k >= 0) { c.classList.add('in'); c.append(Game.el('span', 'tmark', SLOT_NAME[k])); }
      c.onclick = () => {
        Sfx.play('tap');
        const k2 = S.team.indexOf(id);
        if (state.slot != null) {
          const i = Math.min(state.slot, S.team.length);
          if (k2 >= 0) { if (i < S.team.length) { [S.team[k2], S.team[i]] = [S.team[i], S.team[k2]]; } }
          else if (i < S.team.length) S.team[i] = id; else S.team.push(id);
          state.slot = null;
        } else if (k2 >= 0) { if (S.team.length > 1) S.team.splice(k2, 1); else Game.toast('1体は チームに 入れておこう'); }
        else if (S.team.length < 3) S.team.push(id); else { Game.toast('先に 上の わくを タップして、どこに 入れるか えらんでね'); }
        Game.save(); redraw();
      };
      if (!o.noDetail) longPress(c, () => detail(id)); // noDetail の ときは「どこでも 長押し」（見るだけ）が はたらく
      return c;
    });
  }
  function team(tab) {
    const S = Game.S, box = $('teamList'); box.innerHTML = '';
    if (tab) state.team.tab = tab;
    const t = state.team.tab || 'form';
    const tabs = Game.el('div', 'teamTabs');
    for (const [k, name] of [['form', '🛡 へんせい'], ['power', '💪 きょうか']]) { const b = Game.el('button', 'tabBtn' + (t === k ? ' on' : ''), name); b.onclick = () => { Sfx.play('tap'); state.team.tab = k; team(); }; tabs.append(b); }
    box.append(tabs);
    const keepY = () => { const y = window.scrollY; team(); window.scrollTo(0, y); };
    if (t === 'form') {
      $('teamOrder').innerHTML = '<small>バトルに 出る 3体を えらぼう。まん中は よく ねらわれる。左右は ダメージを うけにくい。<b>長押しで くわしく</b></small>';
      formation(box, keepY);
    } else {
      const fr = Ext.X().frag || {};
      $('teamOrder').innerHTML = `<span class="powMoney">💰 ${S.gold}G　🧩 万能かけら ${Ext.X().ufrag || 0}</span><br><small>タップで <b>とっくん（G で レベルアップ）・限界突破（かけら）</b></small>`;
      const ids = DATA.SPECIES.filter(s => Game.isRevived(s.id)).map(s => s.id);
      const exN = Ext.exchangeable();
      if (exN) { const b = Game.el('button', 'big', `🧩 万能かけら ${exN}こに かえる<br><small>凸MAXの子の かけら ${Ext.FRAG_EX}こで 1こ</small>`); b.onclick = () => { Ext.exchange(); keepY(); }; box.append(b); }
      box.append(sortBar('team', keepY));
      const make = id => {
        const d = S.dex[id], c = card(id, d, true), lb = Ext.lbInfo(id);
        const canTrain = d.lv < Game.MAX_LV && S.gold >= Game.trainCost(d.lv), canLb = !lb.max && lb.frag + lb.uf >= lb.cost;
        if (S.team.includes(id)) c.classList.add('in');
        c.append(Game.el('span', 'powBadges', (canTrain ? '<i class="pb tr">💪</i>' : '') + (canLb ? '<i class="pb lb">凸</i>' : '')));
        c.onclick = () => { Sfx.play('tap'); detail(id); };
        return c;
      };
      const mine = S.team.filter(id => ids.includes(id));
      if (mine.length) { box.append(Game.el('h3', 'gradeHead', 'チームの なかま')); const g = Game.el('div', 'cgrid'); mine.forEach(id => g.append(make(id))); box.append(g); }
      box.append(Game.el('h3', 'gradeHead', 'ぜんぶの なかま <small>💪=とっくん できる・凸=限界突破 できる</small>'));
      grouped(box, sorted(ids, state.team.sort), state.team.sort, make);
    }
    Game.show('team');
  }
  // バトルの 前の じゅんび：あいてを 見て、へんせいを かえられる。たたかうなら true
  let over = null, prepEnd = null; // over：バトル前の 画面の 上で 強化している とき（かわったら 下の 画面も 書きなおす）
  function prepClose() { if (prepEnd) prepEnd(false); } // 外から とじる（オンラインで 始まった とき）
  function prep(enemy, o = {}) {
    return new Promise(res0 => {
      const res = v => { over = prepEnd = null; const d = $('detBox'); if (d) d.classList.remove('over'); res0(v); };
      prepEnd = v => { const b = $('prepBox'); if (b) b.classList.remove('on'); if (over) $('detBox').classList.remove('on'); state.slot = null; res(v); };
      let box = $('prepBox'); if (!box) { box = Game.el('div', 'panel'); box.id = 'prepBox'; document.body.append(box); }
      const draw = () => {
        const y = box.scrollTop; box.innerHTML = '';
        box.append(Game.el('h3', 'prepTitle', `⚔️ ${esc(enemy.name)}`));
        const er = Game.el('div', 'prepFoes');
        for (const [id, lv, star] of enemy.team) { const c = Game.el('div', 'prepFoe g' + sp(id).grade); c.dataset.dino = `${lv},${star || 0},0`; const im = Game.el('img'); im.src = Art.thumb(Art.monURL(id, 0, star)); c.append(im, Game.el('b', '', sp(id).name), Game.el('small', '', `Lv${lv} ${Art.icon('el_' + sp(id).el, DATA.ELEMENTS[sp(id).el].name)}${star ? Game.totsu(sp(id).myth ? 'god' : star) : ''}`)); er.append(c); }
        box.append(er);
        if (o.note) box.append(Game.el('p', 'hint', o.note));
        box.append(Game.el('h3', 'prepMine', 'きみの チーム'));
        formation(box, draw, { noDetail: true, ok: o.ok, best: o.best, eq: o.eq });
        const bar = Game.el('div', 'prepBar');
        const go = Game.el('button', 'big', o.okText || '⚔️ この チームで たたかう'); go.onclick = () => { if (o.teamOK && !o.teamOK(Game.S.team)) { Sfx.play('bad'); Game.toast(o.teamMsg || 'この チームでは いどめない'); return; } Sfx.play('tap'); box.classList.remove('on'); state.slot = null; res(true); };
        bar.append(go);
        if (!o.must) { const no = Game.el('button', '', 'やめる'); no.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); state.slot = null; res(false); }; bar.append(no); }
        box.append(bar);
        box.scrollTop = y;
      };
      over = draw; state.slot = null; draw(); box.classList.add('on'); box.scrollTop = 0;
    });
  }

  // 小さな カード（なかま・図鑑 共通）
  function card(id, d, rev) {
    const s = sp(id), b = bones(d);
    const c = Game.el('div', 'ccard g' + s.grade + (rev ? '' : ' unk') + (d && d.shiny && rev ? ' shiny' : ''));
    const im = Game.el('img'); im.src = Art.thumb(rev ? Art.myURL(id) : Art.creatureURL(id)); im.loading = 'lazy'; im.draggable = false; im.alt = '';
    c.append(im);
    if (rev) c.append(Game.el('span', 'clv', `Lv<b>${d.lv}</b>`));
    if (rev && d.star) c.insertAdjacentHTML('beforeend', `<span class="ctotsu">${Game.totsu(d.star)}</span>`);
    c.append(Game.el('div', 'cname', `${rev || d ? s.name : '？？？'}${d && d.shiny && rev ? '✨' : ''}`));
    c.append(Game.el('div', 'cfoot', `${Game.stars(s.grade)}${b.html}`));
    return c;
  }

  // ---------- 図鑑 ----------
  const FILTERS = { all: 'ぜんぶ', rev: 'ふっかつ', bone: '骨あり・頭まだ', none: 'まだ' };
  function dex() {
    const S = Game.S, box = $('dexList'); box.innerHTML = '';
    const all = DATA.SPECIES.map(s => s.id);
    const nRev = all.filter(Game.isRevived).length, nBone = all.filter(id => S.dex[id] && !Game.isRevived(id)).length;
    const full = all.filter(id => bones(S.dex[id]).n >= 4).length;
    box.append(Game.el('div', 'dexSum', `<b>ふっかつ ${nRev}/${all.length}</b>　骨だけ ${nBone}体　完全体 ${full}体<br><small>長押しで くわしく見る（ふっかつした恐竜だけ）</small>`));
    const fb = Game.el('div', 'sortBar'); fb.append(Game.el('small', '', 'しぼる'));
    for (const [k, name] of Object.entries(FILTERS)) { const b = Game.el('button', 'chip' + (state.dex.filter === k ? ' on' : ''), name); b.onclick = () => { Sfx.play('tap'); state.dex.filter = k; dex(); }; fb.append(b); }
    box.append(fb, sortBar('dex', dex));
    const f = state.dex.filter;
    const ids = all.filter(id => f === 'all' || (f === 'rev' ? Game.isRevived(id) : f === 'bone' ? (S.dex[id] && !Game.isRevived(id)) : !S.dex[id]));
    if (!ids.length) box.append(Game.el('p', 'hint', 'ここには まだ いない'));
    grouped(box, sorted(ids, state.dex.sort), state.dex.sort, id => {
      const d = S.dex[id], rev = Game.isRevived(id), c = card(id, d, rev);
      c.title = stageName(d, rev);
      const s = sp(id);
      if (!rev && s.home === 'event' && !d) c.querySelector('.cname').textContent = '🎉イベント';
      if (!rev && s.gacha && !d) c.querySelector('.cname').textContent = '💎ガチャ限定';
      if (s.gacha) c.classList.add('gx');
      c.onclick = () => { Sfx.play('tap'); Game.toast(rev ? `${s.name}：${stageName(d, rev)}（長押しで くわしく）` : d ? `${s.name}：${stageName(d, rev)}。頭の化石で ふっかつ！` : s.home === 'event' ? `「${(DATA.EVENT_THEMES.find(t => t.theme === s.ev) || {}).name || 'イベント'}」で 出てくる` : 'まだ 見つけていない'); };
      longPress(c, () => rev ? detail(id) : Game.toast('ふっかつすると くわしく見られる'));
      return c;
    });
    Game.show('dex');
  }

  // ---------- くわしく（長押し） ----------
  // id の恐竜。o.friend = { lv, star, shiny, name }（友だちの恐竜のとき。数字だけ見せる）
  function detail(id, o = {}) {
    const S = Game.S, s = sp(id); let box = $(o.view ? 'detView' : 'detBox'); // detView：ほかの 画面の 上に かさねる「見るだけ」の 詳細
    if (!box) { box = Game.el('div', 'panel'); box.id = 'detView'; document.body.append(box); }
    const fr = o.friend, d = fr ? null : S.dex[id]; if (!o.view) box.classList.toggle('over', !!over);
    const lv = fr ? fr.lv : d.lv, star = fr ? fr.star : (d.star || 0);
    const shiny0 = fr ? fr.shiny : d.shiny; // 色ちがいを もっているか
    const st = fr ? fr.st || Game.stats(id, lv, [85, 85, 85, 85], star, shiny0) : Game.stats(id, lv);
    const nParts = fr ? 4 : Game.ownedParts(id).length;
    const shiny = fr ? fr.shiny : (d.shiny && d.useShiny !== false);
    box.innerHTML = '';
    const top = Game.el('button', 'small topClose', '← もどる'); top.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(top);
    if (fr) box.append(Game.el('p', 'hint', fr.label ? esc(fr.label) : `${esc(fr.name)} の なかま`));
    const im = Game.el('img', 'detImg'); im.src = fr ? Art.monURL(id, shiny, star) : Art.myURL(id); box.append(im);
    box.append(Game.el('h3', 'detName', `<i class="el el-${s.el}">${Art.icon('el_' + s.el, DATA.ELEMENTS[s.el].name)}</i>${star >= 6 && DATA.EVO[id] ? DATA.EVO[id].name : s.name}${shiny ? ' ✨' : ''}`));
    { const h = box.lastChild; requestAnimationFrame(() => { let z = 1; while (h.offsetHeight > parseFloat(getComputedStyle(h).fontSize) * 2.2 && z > .62) h.style.fontSize = (z -= .05) + 'em'; if (z < 1) h.style.whiteSpace = 'nowrap'; }); } // 長い 名前も 1行に
    box.append(Game.el('div', 'detTags', `${Game.stars(s.grade)}<span class="lvTag">Lv ${lv}</span>${Game.totsu(s.myth ? 'god' : star) || '<small class="totsu none">凸0</small>'}<span class="tag">${DATA.ELEMENTS[s.el].name}タイプ</span><span class="tag">${s.role}</span>`));
    const ROLE_TXT = { 'アタッカー': 'こうげきが 高い。大技で 大ダメージ', 'タンク': 'HPと ぼうぎょが 高い。まん中で みんなを まもる', 'スピード': '速いほど きゅうしょに 当てやすく、こうげきを よけやすい。とても 速いと 2回 うごける ことも', 'サポート': 'まひ・やけどの 相手は うける ダメージ 1.3倍。先に かけて チームを たすける', 'ヒーラー': 'HPを わりあいで 回復。まひと やけども なおす' };
    if (ROLE_TXT[s.role]) box.append(Game.el('p', 'hint', `<b>${s.role}</b>：${ROLE_TXT[s.role]}`));
    const max = { hp: 600, atk: 160, def: 140, spd: 60 };
    const row = (k, name, v) => `<div class="srow"><span>${name}</span><b>${v}</b><i class="sbar"><i style="width:${Math.min(100, v / max[k] * 100)}%"></i></i></div>`;
    box.append(Game.el('div', 'detStats', row('hp', 'たいりょく（HP）', st.hp) + row('atk', 'こうげき', st.atk) + row('def', 'ぼうぎょ', st.def) + row('spd', 'すばやさ', st.spd)));
    if (shiny0) box.append(Game.el('p', 'hint', '✨ 色ちがいボーナス：HP・こうげき・ぼうぎょ +3%'));
    if (!fr) {
      box.append(Game.el('div', 'detExp', `つぎの レベルまで ${Game.expNext(d.lv) - d.exp}<i class="sbar"><i style="width:${d.exp / Game.expNext(d.lv) * 100}%"></i></i>`));
      const parts = DATA.PART_ORDER.map(p => `<span class="${d.parts[p] != null ? 'got' : ''}">${DATA.PARTS[p].name}<b>${d.parts[p] != null ? d.parts[p] + '点' : 'まだ'}</b></span>`).join('');
      box.append(Game.el('div', 'detParts', `<small>集めた骨（${nParts}/4）。部位が そろうほど 強くなって 技が ふえる</small><div>${parts}</div>`));
    }
    const mv = (fr ? fr.moves && fr.moves.every(m => DATA.MOVES[m]) ? fr.moves : (star >= 6 ? Game.evoMoves(id, Game.movesOf(id, nParts)) : Game.movesOf(id, nParts)) : Game.allMoves(id, nParts)).map(m => DATA.MOVES[m]), bookM = !fr && d && d.book && DATA.MOVES[d.book];
    box.append(Game.el('div', 'detMoves', '<small>わざ</small>' + mv.map(m => `<span${m === bookM ? ' class="book"' : ''}>${m === bookM ? '📕' : ''}${m.name}<small>${m.kind === 'atk' ? '威力' + m.pow + (m.all ? '・全体' : '') : m.pow && /burn|stun/.test(m.kind) ? `威力${m.pow}・全体＋${m.kind === 'burn' ? 'やけど' : 'まひ'}` : { heal: '回復' + (m.all ? '・全体' : ''), guard: 'ぼうぎょ', burn: 'やけど', stun: 'まひ' }[m.kind]}</small></span>`).join('')));
    box.append(Game.el('p', 'detText', s.text));
    if (s.myth) box.append(Game.el('p', 'hint', '👹 神話ハードの ボス。化石も ガチャも なく、なかまには できない'));
    if (!fr && !o.view) {
      box.append(Game.el('p', 'powMoney', `💰 ${S.gold}G　🧩 万能かけら ${Ext.X().ufrag || 0}`));
      const acts = Game.el('div', 'detActs');
      // とっくん（G）
      if (d.lv < Game.MAX_LV) {
        const c = Game.trainCost(d.lv), b = Game.el('button', S.gold >= c ? 'big' : '', `💪 とっくん（${c}G）<small>経験値 +${Math.ceil(Game.expNext(d.lv) * 0.5)}</small>`);
        b.onclick = () => { const r = Game.train(id); if (r === false) { Sfx.play('bad'); Game.toast('Gが たりない（Gの ため方は 博物館の Gを タップ）'); return; } Sfx.play('win'); if (typeof r === 'number') Game.toast(`${s.name} は Lv${r} に 上がった！`); else Game.toast('経験値が ふえた！'); Meta.check(); refresh(id); };
        acts.append(b);
        // 限界まで とっくん：G が つづく かぎり（または Lv上限まで）まとめて
        const sim = trainMax(id, true);
        if (sim.n > 1) {
          const bm = Game.el('button', 'big trainMax', `⚡ 限界まで とっくん（${sim.cost}G）<small>${sim.n}回 → Lv${sim.lv}${sim.lv >= Game.MAX_LV ? '（MAX）' : ''}</small>`);
          bm.onclick = () => { const r = trainMax(id); Sfx.play('win'); Game.toast(r.lv > r.from ? `${s.name} は Lv${r.from} → Lv${r.lv} に 上がった！（${r.cost}G）` : `経験値が ふえた！（${r.cost}G）`, 2400); Meta.check(); refresh(id); };
          acts.append(bm);
        }
      }
      const lb = Ext.lbInfo(id);
      if (!lb.max) { const b = Game.el('button', lb.frag + lb.uf >= lb.cost ? 'big' : '', `限界突破 → ${lb.star + 1 >= 5 ? '凸MAX' : '凸' + (lb.star + 1)}<small>🧩 ${lb.frag}＋万能${lb.uf} / ${lb.cost}</small>`); b.onclick = () => { if (Ext.limitBreak(id)) refresh(id); }; acts.append(b); }
      else if (Ext.exchangeable(id)) { const b = Game.el('button', 'big', `🧩 かけら → 万能かけら ${Ext.exchangeable(id)}こ<small>${s.name}のかけら ${lb.frag}こ（${Ext.FRAG_EX}こで 1こ）</small>`); b.onclick = () => { Ext.exchange(id); refresh(id); }; acts.append(b); }
      if (DATA.EVO[id] && star < 6 && !over) { // バトル前の 画面からは 試練に 行けない
        const w = Power.why(id), b = Game.el('button', w ? '' : 'big evoBtn', `🌟 ${w ? '進化' : '進化の試練に いどむ！'}<small>${w || `${Power.stoneIcon()}${Power.NEED.stone}こ・${Power.NEED.gold}G`}</small>`); b.onclick = () => Power.evolve(id); acts.append(b); }
      if (star >= 6) { const b = Game.el('button', '', d.look === 'old' ? 'もとの すがた 中' : '🌟 進化の すがた 中'); b.onclick = () => { d.look = d.look === 'old' ? '' : 'old'; Game.save(); refresh(id); }; acts.append(b); }
      if (d.shiny) { const b = Game.el('button', '', d.useShiny !== false ? '✨ 色ちがいで 使う中' : 'ふつうの色で 使う中'); b.onclick = () => { d.useShiny = d.useShiny === false; Game.save(); Meta.sync(); refresh(id); }; acts.append(b); }
      box.append(acts);
    }
    const close = Game.el('button', '', 'とじる'); close.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(close);
    box.classList.add('on'); box.scrollTop = 0;
  }
  // とっくんを G が たりる かぎり くりかえす。dry=true なら ためしに 計算だけ
  function trainMax(id, dry) {
    const S = Game.S, d = S.dex[id];
    const from = d.lv;
    let n = 0, cost = 0;
    if (dry) { // 本物を かえないで 計算
      let lv = d.lv, exp = d.exp, g = S.gold;
      while (lv < Game.MAX_LV && g >= Game.trainCost(lv)) { const c = Game.trainCost(lv); g -= c; cost += c; n++; exp += Math.ceil(Game.expNext(lv) * 0.5); while (lv < Game.MAX_LV && exp >= Game.expNext(lv)) { exp -= Game.expNext(lv); lv++; } }
      return { n, cost, lv, from };
    }
    while (d.lv < Game.MAX_LV && S.gold >= Game.trainCost(d.lv)) { const c = Game.trainCost(d.lv); if (Game.train(id) === false) break; cost += c; n++; }
    return { n, cost, lv: d.lv, from };
  }
  function refresh(id) { const box = $('detBox'), y = box.scrollTop; detail(id); box.scrollTop = y; // とっくんしても 画面が 上に もどらない（れんだ できる）
 if (over) over(); const g = $('gold'); if (g) g.textContent = Game.S.gold; if ($('team').classList.contains('on')) { const y = window.scrollY; team(); window.scrollTo(0, y); } }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- 友だちの チーム（ランキングで 長押し） ----------
  function friendTeam(r) {
    let team = [];
    try { team = typeof r.team === 'string' ? JSON.parse(r.team || '[]') : (r.team || []); } catch (e) {}
    if (!Array.isArray(team)) team = [];
    const team0 = team;
    team = team.filter(x => Array.isArray(x) && sp(x[0]));
    const box = $('detBox'); box.innerHTML = '';
    const top = Game.el('button', 'small topClose', '← もどる'); top.onclick = () => box.classList.remove('on'); box.append(top);
    box.append(Game.el('h3', '', `${esc(String(r.name || 'ともだち').slice(0, 8))} の チーム`));
    if (!team.length) box.append(Game.el('p', 'hint', 'まだ チームの記録が ない'));
    const g = Game.el('div', 'cgrid');
    for (const [id, lv, star, sh] of team) {
      const c = Game.el('div', 'ccard g' + sp(id).grade);
      const im = Game.el('img'); im.src = Art.thumb(Art.monURL(id, sh, star)); c.append(im, Game.el('span', 'clv', `Lv<b>${lv}</b>`));
      if (star) c.insertAdjacentHTML('beforeend', `<span class="ctotsu">${Game.totsu(star)}</span>`);
      c.append(Game.el('div', 'cname', sp(id).name + (sh ? '✨' : '')), Game.el('div', 'cfoot', Game.stars(sp(id).grade)));
      const open = () => detail(id, { friend: { lv: Number(lv) || 1, star: Number(star) || 0, shiny: !!sh, name: r.name } });
      c.onclick = open; longPress(c, open);
      g.append(c);
    }
    box.append(g, Game.el('p', 'hint', 'タップ・長押しで くわしく見る'));
    const own = window.Meta && Meta.ownedUnpack(team0);
    if (Array.isArray(own)) {
      const set = new Set(own), shiny = new Set(own.shiny || []), all = DATA.SPECIES.filter(s => !s.hidden);
      box.append(Game.el('h3', '', `もっている 恐竜 ${own.length}/${all.length}体`));
      for (let gr = 5; gr >= 1; gr--) {
        const list = all.filter(s => (s.grade || s.rare) === gr && set.has(s.id)); if (!list.length) continue;
        box.append(Game.el('div', 'dexHead', `${Game.stars(gr)} <small>${list.length}体</small>`));
        const og = Game.el('div', 'cgrid small');
        for (const s of list) {
          const c = Game.el('div', 'ccard g' + gr + (Game.isRevived(s.id) ? '' : ' notMine'));
          const sh = shiny.has(s.id);
          c.dataset.dino = `99,0,${sh ? 1 : 0},${esc(String(r.name || 'ともだち').slice(0, 8))}も もっている 恐竜（Lv99・凸0の ときの 強さ）`; const im = Game.el('img'); im.src = Art.thumb(sh ? Art.shinyURL(s.id) : Art.creatureURL(s.id)); im.loading = 'lazy'; c.append(im, Game.el('div', 'cname', s.name + (sh ? '✨' : '')));
          c.onclick = () => { Sfx.play('tap'); Game.toast(`${s.name}${sh ? '（色ちがい✨）' : ''}${Game.isRevived(s.id) ? '・きみも もっている' : '・きみは まだ もっていない'}`); };
          og.append(c);
        }
        box.append(og);
      }
    } else if (own === 'old') box.append(Game.el('p', 'hint', 'もっている恐竜は、あいてが ゲームを ひらきなおすと 見られるよ'));
    else box.append(Game.el('p', 'hint', 'もっている恐竜は、あいてが 次に ゲームを ひらくと 見られるよ'));
    const close = Game.el('button', '', 'とじる'); close.onclick = () => box.classList.remove('on'); box.append(close);
    box.classList.add('on');
  }

  window.Col = { team, dex, detail, friendTeam, longPress, bones, prep, prepClose, pts, ptName, ptTeam, usePt };
})();
