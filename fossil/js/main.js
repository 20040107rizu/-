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
    await Art.need(['rock/volcano_1', 'rock/forest_1', 'rock/coast_1']);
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

  function museum() {
    // 今までの プレイヤーにも、ふえた ボタンの 説明を 1回だけ
    const fl = Game.S.meta && Game.S.meta.flags;
    if (window.Tut && fl && fl.tutorial && !fl.tutMenu2 && !Tut.active) { fl.tutMenu2 = Date.now(); Game.save(); Tut.pending = true; setTimeout(() => { Tut.pending = false; if (document.getElementById('museum').classList.contains('on')) Tut.museum(); }, 700); }
    renderMuseum(); Game.show('museum'); if (window.Meta) { Meta.check(); Meta.sync(); } if (window.Ext) Ext.museum(); }
  function renderMuseum() {
    const S = Game.S;
    $('gold').textContent = S.gold; $('gems').textContent = S.gems || 0; if (window.Gacha) Gacha.updateHead();
    const bg = Art.img('bg/museum'); if (bg) $('museum').style.backgroundImage = `url(${bg.src})`;
    $('profImg').src = Art.charaURL('chara/professor', '#6a8fb0');
    const team = $('teamMini'); team.innerHTML = '';
    for (const id of S.team) { const im = Game.el('img'); im.src = Art.myURL(id); team.append(im); }
    const revived = DATA.SPECIES.filter(s => Game.isRevived(s.id)).length;
    $('progress').textContent = `ふっかつ ${revived}/${DATA.SPECIES.length}　クリアしたエリア ${Object.keys(S.cleared).length}/${DATA.AREAS.length}`;
    const tips = ['同じキャラの 胴・しっぽ・足の化石を見つけると、新しい技をおぼえるぞ。', '火は草に、草は水に、水は火に強いのじゃ。無タイプは 無タイプどうしで よく効くぞ。', 'まん中のなかまは たくさんこうげきされる。左右は守られておる。', 'スタミナ(ST)はチームでいっしょ。大技は ためてから使うのじゃ。', 'クリーニングの点数が高いほど、ふっかつしたなかまは強くなる。', '同じ化石をもっと高い点数で取り出すと、なかまが強くなるぞ。', 'まひや やけどの 相手は、うける ダメージが 1.3倍じゃ。先に かけておくと よいぞ。', 'すばやい 恐竜は きゅうしょに 当てやすく、こうげきも よけやすいのじゃ。', '回復の技は、まひと やけども なおせるぞ。'];
    $('profTip').textContent = tips[Math.floor(Math.random() * tips.length)];
  }

  let hardMode = 0;
  function areas() {
    const box = $('areaList'); box.innerHTML = '';
    const S = Game.S, anyClear = DATA.AREAS.some(a => S.cleared[a.id]);
    const anyHard = Explore.ultraOpen(DATA.AREAS[0].id); // ウルトラは ハードを ぜんぶ クリアしてから
    if (!anyClear) hardMode = 0; if (hardMode === 2 && !anyHard) hardMode = 0;
    const anyMyth = Explore.mythOpen(DATA.AREAS[0].id); if (hardMode === 3 && !anyMyth) hardMode = 0; // 神話は 森の ウルトラを クリアしてから
    // ハードモード：クリアした エリアを、強い あいて・めずらしい化石で もう一度
    let hb = $('hardToggle');
    if (!hb) { hb = Game.el('button', 'hardToggle'); hb.id = 'hardToggle'; box.parentNode.insertBefore(hb, box); }
    hb.style.display = anyClear ? '' : 'none';
    hb.classList.toggle('on', hardMode === 1); hb.classList.toggle('ultra', hardMode === 2); hb.classList.toggle('myth', hardMode === 3);
    hb.innerHTML = hardMode === 3 ? '<span class="mythLogo">👹 神話ハード</span><small>エリアごとに 特別ルール！ ボスは 進化した ★5が 3体。進化ずみの ★5で 作戦を 立てて いどもう。ダイヤ5ばい（タップで もどす）</small>'
      : hardMode === 2 ? '💀 ウルトラハード<small>Lv70いじょうの チームで ちょうせん！ あいては Lv75〜99・とても かしこい。★4〜5の化石が よく出る。ダイヤ4ばい' + (anyMyth ? '（タップで 神話へ）' : '（タップで もどす）') + '</small>'
      : hardMode ? `🔥 ハードモード ON<small>あいてが とても強い・★3〜5の化石が 出やすい・ダイヤ・イベントpt 2ばい${anyHard ? '（タップで ウルトラへ）' : ''}</small>` : '🔥 ハードモード OFF<small>クリアした エリアを もっと むずかしく あそべる</small>';
    hb.onclick = () => { hardMode = hardMode === 0 ? 1 : hardMode === 1 && anyHard ? 2 : hardMode === 2 && anyMyth ? 3 : 0; Sfx.play('tap'); areas(); };
    $('areas').classList.toggle('hard', hardMode === 1); $('areas').classList.toggle('ultra', hardMode === 2); $('areas').classList.toggle('myth', hardMode === 3);
    $('areas').style.backgroundImage = ''; if (hardMode === 3) Art.when('bg/myth', im => { if (hardMode === 3) $('areas').style.backgroundImage = `url(${im.src})`; });
    if (hardMode === 3) Art.when('ui/myth_logo', im => { const e = hb.querySelector('.mythLogo'); if (e) e.innerHTML = `<img src="${im.src}" alt="神話ハード">`; });
    DATA.AREAS.forEach((a, i) => {
      const my = DATA.MYTH[a.id], open = hardMode === 3 ? Explore.mythOpen(a.id) : hardMode === 2 ? Explore.ultraOpen(a.id) : hardMode ? !!S.cleared[a.id] : i === 0 || S.cleared[DATA.AREAS[i - 1].id];
      const info = hardMode === 3 ? (!my ? '🔜 じゅんびちゅう…' : open ? `👹 ${(S.mythCleared || {})[a.id] ? '<b class="mythOk">クリア！</b> ' : ''}${my.text}` : !(S.ultraCleared || {})[a.id] ? '🔒 このエリアの ウルトラを クリアしよう' : '🔒 前のエリアを 神話で クリアしよう') : hardMode === 2 ? (open ? ((S.ultraCleared || {})[a.id] ? '💀 ウルトラクリア' : '💀 ボス: 極・' + a.boss.name) : i === 0 ? '🔒 ハードを ぜんぶ クリアしよう' : '🔒 前のエリアを ウルトラで クリアしよう') : hardMode ? (open ? ((S.hardCleared || {})[a.id] ? '🔥 ハードクリア' : '🔥 ボス: 真・' + a.boss.name) : '🔒 ふつうで クリアしよう') : open ? (S.cleared[a.id] ? '✔ クリア' : 'ボス: ' + a.boss.name) : '🔒 前のエリアのボスをたおそう';
      const b = Game.el('button', 'area' + (open ? '' : ' locked'), `<span class="areaEls">化石 ${Explore.els(a.id, hardMode).map(e => `<i class="el el-${e}">${Art.icon('el_' + e, DATA.ELEMENTS[e].name)}</i>${DATA.ELEMENTS[e].name}`).join(' ')}</span><b>${a.name}</b><small>${info}</small>`);
      b.style.background = `linear-gradient(135deg, ${a.color}, ${a.ground})`;
      Art.when('bg/' + a.id, ic => b.style.backgroundImage = `linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.1)), url(${ic.src})`);
      b.onclick = () => { if (!open) { Game.toast('まだ行けない！'); return; } if (!Game.S.team.length) { Game.toast('なかまがいないよ'); return; } Sfx.play('tap'); Explore.start(a.id, hardMode); if (!Game.S.meta.flags.tutExplore) Tut.explore(); };
      box.append(b);
    });
    // ホネドロ団のアジト（塔）
    const tw = Game.el('button', 'area tower' + (Ext.towerOpen() ? '' : ' locked'), `<b>🏯 ホネドロ団のアジト</b><small>${Ext.towerOpen() ? `1階ずつ 強くなる塔。さいこう ${Ext.X().tower.best}階` : '🔒 ささやきの森の ボスを たおそう'}</small>`);
    tw.style.background = 'linear-gradient(135deg, #4a2a5a, #1a1020)';
    Art.when('bg/tower', twb => tw.style.backgroundImage = `linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.1)), url(${twb.src})`);
    tw.onclick = () => { if (!Ext.towerOpen()) { Game.toast('まだ行けない！'); return; } Sfx.play('tap'); Ext.tower(); };
    if (!hardMode) box.append(tw);
    Game.show('areas');
  }

  // なかま・図鑑は collection.js（Col.team / Col.dex）

  function shop() {
    if (window.Shop) return Shop.open();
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

  // iPhone の ピンチで 拡大・横に ずれるのを ふせぐ（縦画面の ゲーム）
  for (const ev of ['gesturestart', 'gesturechange']) document.addEventListener(ev, e => e.preventDefault(), { passive: false });
  window.addEventListener('scroll', () => { if (window.scrollX) window.scrollTo(0, window.scrollY); }, { passive: true });
  async function boot() {
    await Art.load();
    Meta.init();
    await Ext.init();
    Gacha.init();
    Clean.init(); Explore.init(); Battle.init();
    $('startBtn').onclick = begin;
    $('goDig').onclick = areas; $('goWeekly').onclick = () => { Sfx.play('tap'); Weekly.show(); }; $('goRoom').onclick = () => { Sfx.play('tap'); Room.open(); };
    $('noteBtn').onclick = () => { Sfx.play('tap'); Power.note(); };
    $('roomBack').onclick = () => { Sfx.play('tap'); Meta.sync(); museum(); };
    $('goTeam').onclick = () => Col.team();
    $('goDex').onclick = () => Col.dex();
    $('goShop').onclick = shop;
    document.querySelectorAll('.back').forEach(b => b.onclick = () => { Sfx.play('tap'); museum(); });
    const ob = document.getElementById('goOnline'); if (ob) ob.onclick = () => window.Online ? Online.hub() : window.Raid && Raid.open();
    $('resetBtn').onclick = () => { Sfx.play('tap'); Meta.transferIn(); };
    Art.applyUI();
    title();
    // 文字（フォント）がそろうまで少し待ってから画面を出す
    await Promise.race([document.fonts ? document.fonts.ready : null, new Promise(r => setTimeout(r, 1500))]);
    requestAnimationFrame(() => document.documentElement.classList.remove('booting'));
  }

  window.Main = { museum, areas };
  boot();
})();
