// なかま・図鑑：★（強さ）ごとに 分けて ならべる。並び替え・骨の集まり具合・長押しで くわしく
(function () {
  const $ = id => document.getElementById(id);
  const sp = id => DATA.species(id);
  const PN = { head: '頭', body: '胴', tail: '尾', legs: '足' };

  // ---------- 長押し（タップとは 別にする） ----------
  function longPress(el, onLong, ms = 450) {
    let t = null, sx = 0, sy = 0, fired = false;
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

  // ---------- 骨の集まり具合（4つの部位） ----------
  function bones(d) {
    const parts = (d && d.parts) || {};
    const n = DATA.PART_ORDER.filter(p => parts[p] != null).length;
    const chips = DATA.PART_ORDER.map(p => `<i class="bn${parts[p] != null ? ' got' : ''}${p === 'head' ? ' hd' : ''}">${PN[p]}</i>`).join('');
    return { n, html: `<span class="bones">${chips}</span>` };
  }
  const stageName = (d, rev) => !d ? 'まだ 見つけていない' : rev ? (bones(d).n >= 4 ? '完全体！' : `ふっかつ ずみ（骨 ${bones(d).n}/4）`) : `骨 ${bones(d).n}/4・頭が まだ`;

  // ---------- 並び替え ----------
  const SORTS = { grade: '★の数', lv: 'レベル', bones: '骨の数', no: '図鑑の順', name: '名前' };
  const state = { team: { sort: 'grade' }, dex: { sort: 'grade', filter: 'all' } };
  const order = id => DATA.SPECIES.findIndex(s => s.id === id);
  function sorted(ids, key) {
    const S = Game.S, v = id => {
      const d = S.dex[id];
      if (key === 'lv') return -((d && d.lv) || 0);
      if (key === 'bones') return -bones(d).n;
      return 0;
    };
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
  // ★の数ごとに 見出しを つけて 入れる（★の順のときだけ）
  function grouped(box, ids, key, make) {
    if (key !== 'grade') { const g = Game.el('div', 'cgrid'); ids.forEach(id => g.append(make(id))); box.append(g); return; }
    for (let gr = 5; gr >= 1; gr--) {
      const list = ids.filter(id => sp(id).grade === gr); if (!list.length) continue;
      box.append(Game.el('h3', 'gradeHead g' + gr, `${Game.stars(gr)} <small>${{ 5: '神話級', 4: '伝説', 3: 'レア', 2: 'ちょっとレア', 1: 'ふつう' }[gr]}・${list.length}体</small>`));
      const g = Game.el('div', 'cgrid'); list.forEach(id => g.append(make(id))); box.append(g);
    }
  }

  // ---------- なかま ----------
  function team() {
    const S = Game.S, box = $('teamList'); box.innerHTML = '';
    const ids = DATA.SPECIES.filter(s => Game.isRevived(s.id)).map(s => s.id);
    box.append(sortBar('team', team));
    if (!ids.length) box.append(Game.el('p', 'hint', 'まだ なかまがいない'));
    grouped(box, sorted(ids, state.team.sort), state.team.sort, id => {
      const d = S.dex[id], c = card(id, d, true), i = S.team.indexOf(id);
      if (i >= 0) { c.classList.add('in'); c.append(Game.el('span', 'tmark', i === 0 ? 'まん中' : 'チーム')); }
      c.onclick = () => {
        Sfx.play('tap');
        const k = S.team.indexOf(id);
        if (k >= 0) { if (S.team.length > 1) S.team.splice(k, 1); else Game.toast('1体は チームに入れておこう'); }
        else if (S.team.length < 3) S.team.push(id); else Game.toast('チームは3体まで。先にだれかを外そう');
        // えらび直しても 見ていた 場所の まま（いちばん上に もどらない）
        const y = window.scrollY; Game.save(); team(); window.scrollTo(0, y);
      };
      longPress(c, () => detail(id));
      return c;
    });
    $('teamOrder').innerHTML = 'チーム：' + (S.team.map((id, i) => `${i === 0 ? '<b>' : ''}${sp(id).name}${i === 0 ? '（まん中）</b>' : ''}`).join(' / ') || 'なし') + '<br><small>タップで チームに 入れる・外す／<b>長押しで くわしく見る</b>（とっくん・限界突破も ここ）</small>';
    Game.show('team');
  }

  // 小さな カード（なかま・図鑑 共通）
  function card(id, d, rev) {
    const s = sp(id), b = bones(d);
    const c = Game.el('div', 'ccard g' + s.grade + (rev ? '' : ' unk') + (d && d.shiny && rev ? ' shiny' : ''));
    const im = Game.el('img'); im.src = rev ? Art.myURL(id) : Art.creatureURL(id); im.draggable = false; im.alt = '';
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
    const S = Game.S, s = sp(id), box = $('detBox');
    const fr = o.friend, d = fr ? null : S.dex[id];
    const lv = fr ? fr.lv : d.lv, star = fr ? fr.star : (d.star || 0);
    const st = fr ? Game.stats(id, lv, [85, 85, 85, 85], star) : Game.stats(id, lv);
    const nParts = fr ? 4 : Game.ownedParts(id).length;
    const shiny = fr ? fr.shiny : (d.shiny && d.useShiny !== false);
    box.innerHTML = '';
    const top = Game.el('button', 'small topClose', '← もどる'); top.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(top);
    if (fr) box.append(Game.el('p', 'hint', `${esc(fr.name)} の なかま`));
    const im = Game.el('img', 'detImg'); im.src = shiny ? Art.shinyURL(id) : Art.creatureURL(id); box.append(im);
    box.append(Game.el('h3', 'detName', `<i class="el el-${s.el}">${Art.icon('el_' + s.el, DATA.ELEMENTS[s.el].name)}</i>${s.name}${shiny ? ' ✨' : ''}`));
    box.append(Game.el('div', 'detTags', `${Game.stars(s.grade)}<span class="lvTag">Lv ${lv}</span>${Game.totsu(star) || '<small class="totsu none">凸0</small>'}<span class="tag">${DATA.ELEMENTS[s.el].name}タイプ</span><span class="tag">${s.role}</span>`));
    const max = { hp: 600, atk: 160, def: 140, spd: 60 };
    const row = (k, name, v) => `<div class="srow"><span>${name}</span><b>${v}</b><i class="sbar"><i style="width:${Math.min(100, v / max[k] * 100)}%"></i></i></div>`;
    box.append(Game.el('div', 'detStats', row('hp', 'たいりょく（HP）', st.hp) + row('atk', 'こうげき', st.atk) + row('def', 'ぼうぎょ', st.def) + row('spd', 'すばやさ', st.spd)));
    if (!fr) {
      box.append(Game.el('div', 'detExp', `つぎの レベルまで ${Game.expNext(d.lv) - d.exp}<i class="sbar"><i style="width:${d.exp / Game.expNext(d.lv) * 100}%"></i></i>`));
      const parts = DATA.PART_ORDER.map(p => `<span class="${d.parts[p] != null ? 'got' : ''}">${DATA.PARTS[p].name}<b>${d.parts[p] != null ? d.parts[p] + '点' : 'まだ'}</b></span>`).join('');
      box.append(Game.el('div', 'detParts', `<small>集めた骨（${nParts}/4）。部位が そろうほど 強くなって 技が ふえる</small><div>${parts}</div>`));
    }
    const mv = (fr ? Game.movesOf(id, nParts) : Game.allMoves(id, nParts)).map(m => DATA.MOVES[m]), bookM = !fr && d && d.book && DATA.MOVES[d.book];
    box.append(Game.el('div', 'detMoves', '<small>わざ</small>' + mv.map(m => `<span${m === bookM ? ' class="book"' : ''}>${m === bookM ? '📕' : ''}${m.name}<small>${m.kind === 'atk' ? '威力' + m.pow + (m.all ? '・全体' : '') : { heal: '回復' + (m.all ? '・全体' : ''), guard: 'ぼうぎょ', burn: 'やけど', stun: 'まひ' }[m.kind]}</small></span>`).join('')));
    box.append(Game.el('p', 'detText', s.text));
    if (!fr) {
      const acts = Game.el('div', 'detActs');
      // とっくん（G）
      if (d.lv < Game.MAX_LV) {
        const c = Game.trainCost(d.lv), b = Game.el('button', S.gold >= c ? 'big' : '', `💪 とっくん（${c}G）<small>経験値 +${Math.ceil(Game.expNext(d.lv) * 0.5)}</small>`);
        b.onclick = () => { const r = Game.train(id); if (r === false) { Sfx.play('bad'); Game.toast('Gが たりない（Gの ため方は 博物館の Gを タップ）'); return; } Sfx.play('win'); if (typeof r === 'number') Game.toast(`${s.name} は Lv${r} に 上がった！`); else Game.toast('経験値が ふえた！'); Meta.check(); refresh(id); };
        acts.append(b);
      }
      const lb = Ext.lbInfo(id);
      if (!lb.max) { const b = Game.el('button', lb.frag + lb.uf >= lb.cost ? 'big' : '', `限界突破 → ${lb.star + 1 >= 5 ? '凸MAX' : '凸' + (lb.star + 1)}<small>🧩 ${lb.frag}＋万能${lb.uf} / ${lb.cost}</small>`); b.onclick = () => { if (Ext.limitBreak(id)) refresh(id); }; acts.append(b); }
      if (d.shiny) { const b = Game.el('button', '', d.useShiny !== false ? '✨ 色ちがいで 使う中' : 'ふつうの色で 使う中'); b.onclick = () => { d.useShiny = d.useShiny === false; Game.save(); Meta.sync(); refresh(id); }; acts.append(b); }
      box.append(acts);
    }
    const close = Game.el('button', '', 'とじる'); close.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(close);
    box.classList.add('on'); box.scrollTop = 0;
  }
  function refresh(id) { detail(id); const g = $('gold'); if (g) g.textContent = Game.S.gold; if ($('team').classList.contains('on')) { const y = window.scrollY; team(); window.scrollTo(0, y); } }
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
      const im = Game.el('img'); im.src = sh ? Art.shinyURL(id) : Art.creatureURL(id); c.append(im, Game.el('span', 'clv', `Lv<b>${lv}</b>`));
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
          const im = Game.el('img'); im.src = sh ? Art.shinyURL(s.id) : Art.creatureURL(s.id); c.append(im, Game.el('div', 'cname', s.name + (sh ? '✨' : '')));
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

  window.Col = { team, dex, detail, friendTeam, longPress, bones };
})();
