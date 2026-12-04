// タイトル・博物館（拠点）・エリア選び・なかま・図鑑・ショップ
(function () {
  const $ = id => document.getElementById(id);
  const PROF = { key: 'chara/professor', color: '#6a8fb0' };
  const STARTERS = ['emberstego', 'leafraptor', 'aquaptera'];

  function title() {
    const logo = Art.img('ui/logo'), bg = Art.img('bg/title');
    if (logo) { const h = $('logo').querySelector('h1'); if (h) { const im = Game.el('img'); im.src = logo.src; im.alt = '化石発掘隊'; h.replaceWith(im); } } // 下の「掘って・けずって…」は残す
    if (bg) $('title').style.backgroundImage = `url(${bg.src})`;
    // データがある人は「つづきから」。はじめての人は「はじめる」（オープニングから）
    const cont = Game.S.intro;
    $('startBtn').textContent = cont ? 'つづきから' : 'はじめる';
    $('resetBtn').textContent = cont ? `${Game.S.meta.name || 'たいいん'} の データで遊ぶ` : '引き継ぎコードで 続きから';
    $('resetBtn').style.visibility = cont ? 'hidden' : '';
    Game.show('title');
  }

  async function begin() {
    Sfx.play('tap');
    if (!Game.S.intro) {
      // はじめての時だけ：オープニング → 名前と見た目 → 館長の話 → 最初のなかま
      if (!Game.S.meta.flags.opening) { await Tut.opening(); Meta.flag('opening'); }
      if (!Game.S.meta.name) await Tut.nameEntry();
      return intro();
    }
    if (!Game.S.meta.name) await Tut.nameEntry(); // 前から遊んでいる人も、ランキング用に名前をつけてもらう
    museum();
  }

  async function intro() {
    Game.show('museum'); renderMuseum();
    await Game.talk([
      `ようこそ、${Game.S.meta.name}くん！ わしは館長のドクター・ルーペじゃ。`,
      'この島の地面には、大昔の生き物の化石が たくさんねむっておる。',
      '化石を掘り出して、岩をきれいにけずると…わしの機械で ふっかつさせられるのじゃ！',
      'ところが さいきん「ホネドロ団」という悪いやつらが、化石をぬすんでおってな…',
      'まずは きみの最初のなかまを えらぼう。この3つの岩のどれかを クリーニングしてみなさい。',
    ], PROF);
    const box = $('starter'); box.innerHTML = '';
    box.append(Game.el('h3', '', 'どの岩をクリーニングする？'));
    for (const id of STARTERS) {
      const sp = DATA.species(id);
      const area = { fire: 'volcano', leaf: 'forest', water: 'coast' }[sp.el] || 'forest'; // 気配に合う場所の岩
      const rk = Art.img(`rock/${area}_1`);
      const b = Game.el('button', 'starterRock el-' + sp.el, `<span class="rockIcon${rk ? ' art' : ''}"${rk ? ` style="background-image:url(${rk.src})"` : ''}></span><b>${DATA.ELEMENTS[sp.el].name}の気配がする岩</b>`);
      b.onclick = async () => {
        box.classList.remove('on');
        await Game.talk(['岩の中の化石を、道具で ていねいに 取り出すのじゃ。', 'やり方は 相棒のホネッピが 教えてくれる。ゆっくりで いいぞ！'], PROF);
        Clean.start(id, 'head', area, async () => {
          if (!Game.isRevived(id)) { // こわしてしまったら、もう一度
            await Game.talk(['おっと、こわれてしまったか…。だいじょうぶ、岩は まだあるぞ。もう一度 やってみよう！'], PROF);
            return intro();
          }
          Game.S.intro = true; Game.save();
          museum();
          await Game.talk([`みごとじゃ！ ${sp.name} が きみのなかまになったぞ。`, 'ここが きみの基地になる 博物館じゃ。何ができるか 教えよう。'], PROF);
          await Tut.museum();
          await Game.talk(['さあ「発掘に行く」から ささやきの森へ行ってみよう！', 'ホネドロ団に会ったら バトルで追いはらってくれ。'], PROF);
          Meta.check();
        }).then(() => Tut.clean());
      };
      box.append(b);
    }
    box.classList.add('on');
  }

  function museum() { renderMuseum(); Game.show('museum'); if (window.Meta) { Meta.check(); Meta.sync(); } if (window.Ext) Ext.museum(); }
  function renderMuseum() {
    const S = Game.S;
    $('gold').textContent = S.gold;
    const bg = Art.img('bg/museum'); if (bg) $('museum').style.backgroundImage = `url(${bg.src})`;
    $('profImg').src = Art.charaURL('chara/professor', '#6a8fb0');
    const team = $('teamMini'); team.innerHTML = '';
    for (const id of S.team) { const im = Game.el('img'); im.src = Art.myURL(id); team.append(im); }
    const revived = DATA.SPECIES.filter(s => Game.isRevived(s.id)).length;
    $('progress').textContent = `ふっかつ ${revived}/${DATA.SPECIES.length}　クリアしたエリア ${Object.keys(S.cleared).length}/${DATA.AREAS.length}`;
    const tips = ['同じキャラの 胴・しっぽ・足の化石を見つけると、新しい技をおぼえるぞ。', '火は草に、草は水に、水は火に強いのじゃ。', 'まん中のなかまは 強いが、たくさんこうげきされる。左右は守られておる。', 'スタミナ(ST)はチームでいっしょ。大技は ためてから使うのじゃ。', 'クリーニングの点数が高いほど、ふっかつしたなかまは強くなる。', '同じ化石をもっと高い点数で取り出すと、なかまが強くなるぞ。'];
    $('profTip').textContent = tips[Math.floor(Math.random() * tips.length)];
  }

  function areas() {
    const box = $('areaList'); box.innerHTML = '';
    DATA.AREAS.forEach((a, i) => {
      const open = i === 0 || Game.S.cleared[DATA.AREAS[i - 1].id];
      const b = Game.el('button', 'area' + (open ? '' : ' locked'), `<b>${a.name}</b><small>${open ? (Game.S.cleared[a.id] ? '✔ クリア' : 'ボス: ' + a.boss.name) : '🔒 前のエリアのボスをたおそう'}</small>`);
      b.style.background = `linear-gradient(135deg, ${a.color}, ${a.ground})`;
      const ic = Art.img('bg/' + a.id); if (ic) b.style.backgroundImage = `linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.1)), url(${ic.src})`;
      b.onclick = () => { if (!open) { Game.toast('まだ行けない！'); return; } if (!Game.S.team.length) { Game.toast('なかまがいないよ'); return; } Sfx.play('tap'); Explore.start(a.id); if (!Game.S.meta.flags.tutExplore) Tut.explore(); };
      box.append(b);
    });
    // ホネドロ団のアジト（塔）
    const tw = Game.el('button', 'area tower' + (Ext.towerOpen() ? '' : ' locked'), `<b>🏯 ホネドロ団のアジト</b><small>${Ext.towerOpen() ? `1階ずつ 強くなる塔。さいこう ${Ext.X().tower.best}階` : '🔒 ささやきの森の ボスを たおそう'}</small>`);
    tw.style.background = 'linear-gradient(135deg, #4a2a5a, #1a1020)';
    const twb = Art.img('bg/tower'); if (twb) tw.style.backgroundImage = `linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.1)), url(${twb.src})`;
    tw.onclick = () => { if (!Ext.towerOpen()) { Game.toast('まだ行けない！'); return; } Sfx.play('tap'); Ext.tower(); };
    box.append(tw);
    Game.show('areas');
  }

  // なかま: 3体までチームにえらぶ
  function team() {
    const S = Game.S, box = $('teamList'); box.innerHTML = '';
    const ids = DATA.SPECIES.filter(s => Game.isRevived(s.id)).map(s => s.id);
    if (!ids.length) box.append(Game.el('p', 'hint', 'まだ なかまがいない'));
    for (const id of ids) {
      const sp = DATA.species(id), d = S.dex[id], s = Game.stats(id, d.lv);
      const inTeam = S.team.indexOf(id);
      const c = Game.el('div', 'tcard' + (inTeam >= 0 ? ' in' : ''));
      const im = Game.el('img'); im.src = Art.myURL(id);
      const lb = Ext.lbInfo(id);
      const parts = DATA.PART_ORDER.map(p => `<span class="${d.parts[p] != null ? 'got' : ''}">${DATA.PARTS[p].name}${d.parts[p] != null ? d.parts[p] : ''}</span>`).join('');
      c.append(im, Game.el('div', 'tinfo', `<b><i class="el el-${sp.el}">${Art.icon('el_' + sp.el, DATA.ELEMENTS[sp.el].name)}</i>${sp.name}</b> Lv${d.lv} <small>${sp.role}</small>
        <div class="stats">HP${s.hp} こうげき${s.atk} ぼうぎょ${s.def} すばやさ${s.spd}</div>
        <div class="parts">${parts}</div>
        <div class="moves">${Game.movesOf(id, Game.ownedParts(id).length).map(m => DATA.MOVES[m].name).join('・')}</div>
        <div class="expbar"><i style="width:${d.exp / Game.expNext(d.lv) * 100}%"></i></div>
        <div class="lbRow"><span class="stars">${'★'.repeat(lb.star)}<i>${'★'.repeat(5 - lb.star)}</i></span><small>🧩${lb.frag}${lb.max ? '' : '/' + lb.cost}</small></div>`),
      Game.el('div', 'badge', inTeam === 0 ? 'まん中' : inTeam > 0 ? 'チーム' : ''));
      // 限界突破・色ちがいの きりかえ
      const acts = Game.el('div', 'tActs');
      if (!lb.max) { const b = Game.el('button', 'small' + (lb.frag + lb.uf >= lb.cost ? ' ready' : ''), `限界突破 ★${lb.star + 1}`); b.onclick = e => { e.stopPropagation(); if (Ext.limitBreak(id)) team(); }; acts.append(b); }
      if (d.shiny) { const b = Game.el('button', 'small shinyT', d.useShiny !== false ? '✨色ちがい' : 'ふつうの色'); b.onclick = e => { e.stopPropagation(); d.useShiny = d.useShiny === false; Game.save(); Meta.sync(); team(); }; acts.append(b); }
      c.querySelector('.tinfo').append(acts);
      c.onclick = () => {
        Sfx.play('tap');
        const i = S.team.indexOf(id);
        if (i >= 0) { if (S.team.length > 1) S.team.splice(i, 1); else Game.toast('1体は チームに入れておこう'); }
        else if (S.team.length < 3) S.team.push(id); else Game.toast('チームは3体まで。先にだれかを外そう');
        Game.save(); team();
      };
      box.append(c);
    }
    $('teamOrder').innerHTML = 'チーム：' + (S.team.map((id, i) => `${i === 0 ? '<b>' : ''}${DATA.species(id).name}${i === 0 ? '（まん中）</b>' : ''}`).join(' / ') || 'なし') + '<br><small>タップでチームに入れる・外す。最初に入れたなかまが まん中でスタート</small>';
    Game.show('team');
  }

  function dex() {
    const box = $('dexList'); box.innerHTML = '';
    for (const sp of DATA.SPECIES) {
      const d = Game.S.dex[sp.id], rev = Game.isRevived(sp.id), seen = !!d;
      const evName = sp.home === 'event' ? ((DATA.EVENT_THEMES.find(t => t.theme === sp.ev) || {}).name || 'イベント') : '';
      const c = Game.el('div', 'dcard' + (rev ? '' : ' unk'));
      const im = Game.el('img'); im.src = rev ? Art.myURL(sp.id) : Art.creatureURL(sp.id);
      c.append(im, Game.el('div', '', rev ? `<b>${sp.name}${d.shiny ? ' ✨' : ''}</b><small>${'★'.repeat(sp.rare)}${evName ? ' 🎉イベント限定' : ''}</small><p>${sp.text}</p>` : `<b>${seen ? sp.name : '？？？'}</b><p>${seen ? '頭の化石がまだない' : evName ? `🎉「${evName}」で 出てくる` : 'まだ 見つけていない'}</p>`));
      box.append(c);
    }
    Game.show('dex');
  }

  function shop() {
    const S = Game.S, box = $('shopList'); box.innerHTML = '';
    const keeper = Art.img('chara/shopkeeper');
    if (keeper) { const k = Game.el('div', 'shopKeeper', `<img src="${keeper.src}" alt=""><p>いらっしゃい！ 発掘の道具なら おまかせだよ。</p>`); box.append(k); }
    $('shopGold').textContent = S.gold;
    if (META.AVATARS.some(a => a.gem && Art.img(a.key))) { const g = Game.el('button', 'shopItem gemShop', '<b>💎 キラキラ衣装コーナー</b><small>宝石の衣装を 買って カードを 自慢しよう</small><span>見る ▶</span>'); g.onclick = () => { Sfx.play('tap'); Meta.profile('looks'); }; box.append(g); }
    const owned = { drill2: S.up.drill >= 2, hammer2: S.up.hammer >= 2, time: S.up.time >= 2, radar2: S.up.radar >= 2 };
    for (const it of DATA.SHOP) {
      const b = Game.el('button', 'shopItem', `<b>${it.name}</b><small>${it.text}</small><span>${owned[it.id] ? '買った' : it.price + 'G'}</span>`);
      b.disabled = !!owned[it.id];
      b.onclick = () => {
        if (S.gold < it.price) { Game.toast('お金が たりない'); Sfx.play('bad'); return; }
        S.gold -= it.price;
        if (it.id === 'drill2') S.up.drill = 2; else if (it.id === 'hammer2') S.up.hammer = 2; else if (it.id === 'time') S.up.time++; else if (it.id === 'radar2') S.up.radar = 2;
        else Game.toast('なかまが 元気になった！（バトルが終わると いつも全回復するよ）');
        Game.save(); Sfx.play('found'); shop();
      };
      box.append(b);
    }
    Game.show('shop');
  }

  async function boot() {
    await Art.load();
    Meta.init();
    await Ext.init();
    Clean.init(); Explore.init(); Battle.init();
    $('startBtn').onclick = begin;
    $('goDig').onclick = areas;
    $('goTeam').onclick = team;
    $('goDex').onclick = dex;
    $('goShop').onclick = shop;
    document.querySelectorAll('.back').forEach(b => b.onclick = () => { Sfx.play('tap'); museum(); });
    $('resetBtn').onclick = () => { Sfx.play('tap'); Meta.transferIn(); };
    Art.applyUI();
    title();
    // 文字（フォント）がそろうまで少し待ってから画面を出す
    await Promise.race([document.fonts ? document.fonts.ready : null, new Promise(r => setTimeout(r, 1500))]);
    requestAnimationFrame(() => document.documentElement.classList.remove('booting'));
  }

  window.Main = { museum };
  boot();
})();
