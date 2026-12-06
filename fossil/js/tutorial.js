// オープニング（最初にデータを作るときだけ）・名前と見た目えらび・チュートリアル（画面の一部を光らせて説明する）
(function () {
  const $ = id => document.getElementById(id);
  const PROF = { key: 'chara/professor', color: '#6a8fb0' };
  const HELP = { key: 'chara/helper', color: '#7cc4e8' };

  // ---------- オープニング ----------
  function opening() {
    return new Promise(async res => {
      const box = $('opening'); Game.show('opening');
      const scenes = META.OPENING;
      await Art.need(scenes.map(s => s.key));
      let si = 0, li = 0, done = false;
      const img = $('opImg'), txt = $('opText');
      const finish = () => { if (done) return; done = true; box.onclick = null; $('opSkip').onclick = null; res(); };
      const show = () => {
        if (si >= scenes.length) return finish();
        const sc = scenes[si];
        const a = Art.img(sc.key) || Art.img(sc.alt);
        if (li === 0) { img.classList.remove('in'); void img.offsetWidth; img.style.backgroundImage = a ? `url(${a.src})` : ''; img.classList.add('in'); }
        txt.textContent = sc.lines[li];
        txt.classList.remove('in'); void txt.offsetWidth; txt.classList.add('in');
        Sfx.play('tap');
      };
      box.onclick = e => {
        if (e.target.id === 'opSkip') return;
        li++; if (li >= scenes[si].lines.length) { li = 0; si++; }
        show();
      };
      $('opSkip').onclick = e => { e.stopPropagation(); finish(); };
      show();
    });
  }

  // ---------- 名前（見た目は あとで エリアクリア・称号・お店で 増えていく） ----------
  function nameEntry() {
    return new Promise(res => {
      const m = Meta.ensure();
      const box = $('nameBox'); box.innerHTML = '';
      box.append(Game.el('h3', '', '隊員の 名前を 決めよう'));
      const inp = Game.el('input'); inp.maxLength = 8; inp.placeholder = 'なまえ（8文字まで）'; inp.value = m.name || '';
      box.append(inp, Game.el('p', 'hint', 'ランキングで 友だちに見える名前だよ。本名は 入れないでね'));
      const ok = Game.el('button', 'big', 'これで決定！');
      ok.onclick = () => {
        const n = inp.value.trim().slice(0, 8);
        if (!n) { Game.toast('名前を 入れてね'); inp.focus(); return; }
        m.name = n; Game.save(); Sfx.play('found');
        box.classList.remove('on'); res();
      };
      box.append(ok);
      box.classList.add('on');
    });
  }

  // ---------- 画面の一部を光らせて説明する ----------
  // steps: [{ sel: '#goDig' | () => Element, text, who, wait: () => bool }]。wait がある時は、光っている所だけさわれて、できたら次へ
  const Tut = { active: false, hold: false };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function coach(steps) {
    Tut.active = true;
    const box = $('coach');
    box.innerHTML = '<div class="cRing"></div><div class="cBlk"></div><div class="cBlk"></div><div class="cBlk"></div><div class="cBlk"></div><div class="cBub"><img alt=""><p></p><span class="next">▼</span></div>';
    const hand = Art.img('ui/tut_hand');
    if (hand) { const h = Game.el('img', 'cHand'); h.src = hand.src; box.append(h); }
    box.classList.add('on');
    const ring = box.querySelector('.cRing'), blk = [...box.querySelectorAll('.cBlk')], bub = box.querySelector('.cBub'), handEl = box.querySelector('.cHand');
    for (const s of steps) {
      if (s.before) await s.before();
      const el = typeof s.sel === 'function' ? s.sel() : s.sel ? document.querySelector(s.sel) : null;
      const who = s.who || HELP;
      bub.querySelector('img').src = Art.charaURL(who.key, who.color);
      bub.querySelector('p').textContent = s.text;
      bub.querySelector('.next').style.display = s.wait ? 'none' : '';
      ring.style.pointerEvents = s.wait ? 'none' : 'auto'; // 説明だけの時は 光っている所を おしても 次へ進むだけ
      let r = el ? el.getBoundingClientRect() : null;
      if (el && (r.bottom < 0 || r.top > innerHeight)) { el.scrollIntoView({ block: 'center' }); await sleep(250); r = el.getBoundingClientRect(); }
      const pad = 6;
      const R = r ? { x: r.left - pad, y: r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 } : { x: innerWidth / 2, y: innerHeight / 2, w: 0, h: 0 };
      Object.assign(ring.style, { left: R.x + 'px', top: R.y + 'px', width: R.w + 'px', height: R.h + 'px', display: r ? '' : 'none' });
      box.classList.toggle('dim', !r);
      // 光っている所のまわり4つを、さわれないようにふさぐ
      const set = (e, x, y, w, h) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: Math.max(0, w) + 'px', height: Math.max(0, h) + 'px' });
      set(blk[0], 0, 0, innerWidth, R.y); set(blk[1], 0, R.y + R.h, innerWidth, innerHeight - R.y - R.h); set(blk[2], 0, R.y, R.x, R.h); set(blk[3], R.x + R.w, R.y, innerWidth - R.x - R.w, R.h);
      blk.forEach(b => b.style.pointerEvents = 'auto');
      // ふきだしは光っている所と かさならない方に
      const below = !r || R.y + R.h / 2 < innerHeight * 0.5;
      bub.style.top = below ? Math.min(innerHeight - 150, (r ? R.y + R.h + 14 : innerHeight * 0.55)) + 'px' : '';
      bub.style.bottom = below ? '' : Math.min(innerHeight - 150, innerHeight - R.y + 14) + 'px';
      if (handEl) { handEl.style.display = r ? '' : 'none'; Object.assign(handEl.style, { left: (R.x + R.w / 2 - 10) + 'px', top: (R.y + R.h / 2) + 'px' }); }
      Sfx.play('tap');
      if (s.wait) {
        // 光っている所は さわれる（ring は pointer-events: none）
        await new Promise(res => { const t = setInterval(() => { let ok = false; try { ok = s.wait(); } catch (e) {} if (ok) { clearInterval(t); res(); } }, 150); });
      } else {
        await new Promise(res => { const go = e => { e.stopPropagation(); box.removeEventListener('click', go, true); res(); }; setTimeout(() => box.addEventListener('click', go, true), 250); });
      }
      if (s.after) await s.after();
    }
    box.classList.remove('on'); box.innerHTML = '';
    Tut.active = false;
  }

  // クリーニングのチュートリアル（最初のなかまの岩で）
  async function clean() {
    Tut.hold = true; // 説明のあいだは 時間が へらない
    await new Promise(res => { const t = setInterval(() => { const st = Clean._st(); if (st && st.phase === 'play') { clearInterval(t); res(); } }, 100); });
    const st = () => Clean._st();
    await coach([
      { sel: '#cleanInfo', text: '上の画面に「のこり時間」「出てきた」「化石の元気」が出るッピ。化石をたくさん出して、傷つけないのが コツッピ！' },
      { sel: '#cleanCanvas', text: 'まずは ハンマー！ 岩を 何回かタップして、外がわから わっていくッピ。', wait: () => st().hits.hammer >= 4 },
      { sel: '#xrayBtn', text: 'X線を おすと、岩の中の化石が すけて見えるッピ。おしてみて！', wait: () => st().xray > 0 || st().xrayCool > 0 },
      { sel: '.cleanTools .tool[data-tool=drill]', text: '化石の近くは ドリルで ていねいに。ドリルを えらぶッピ！', wait: () => st().tool === 'drill' },
      { sel: '#cleanCanvas', text: '指で おさえたまま 動かすと けずれるッピ。下に出るルーペに 手元が大きく見えるッピ。', wait: () => Clean._measure().exposed >= 0.2 },
      { text: 'いい感じッピ！ あとは 時間内に 化石を ぜんぶ出すッピ。点数が「成功ライン」より低いと 化石がこわれちゃうから 気をつけて！' },
    ]);
    Tut.hold = false;
  }

  async function explore() {
    await sleep(500);
    await coach([
      { sel: '#exploreCanvas', text: 'ここは 発掘マップ。行きたい所を タップすると 歩いていくッピ。', who: HELP },
      { sel: '.radar', text: 'レーダーは 化石に近いほど 強く反応するッピ。反応が いちばん強い所を さがすッピ！' },
      { sel: '#digBtn', text: '化石の 真上に来ると ボタンが光るッピ。そこで「掘る」！' },
      { sel: '#exploreCanvas', text: 'ホネドロ団に さわると バトルになるッピ。いちばん上にいるのが ボスッピ！ ボスをたおすと 次のエリアに行けるッピ。' },
    ]);
    Meta.flag('tutExplore');
  }

  async function battle() {
    await sleep(700);
    await coach([
      { sel: '#foeRow', text: '上が 相手、下が きみの なかまッピ。まん中のなかまは 強いけど ねらわれやすいッピ。' },
      { sel: '#moveBox', text: 'なかまを えらんで、技を えらんで、相手を タップすると こうげきするッピ。' },
      { sel: '#stGauge', text: 'ST（スタミナ）は チームみんなで いっしょ。強い技ほど たくさん使うッピ。ターンごとに たまるッピ。' },
      { sel: '#endBtn', text: '技を 決めたら「ターン終了」！ 相手の番に なるッピ。' },
    ]);
    Meta.flag('tutBattle');
  }

  async function museum() {
    const steps = [
      { sel: '#goDig', text: '「発掘に行く」で 化石を さがしに行くのじゃ。ボスを たおすと 次のエリアに 行けるぞ。', who: PROF },
      { sel: '#goTeam', text: '「なかま」で バトルに出る3体を えらべるぞ。長押しすると くわしい強さや「とっくん」が 見られる。', who: PROF },
      { sel: '#goDex', text: '「図鑑」では どの骨を どこまで 集めたか 見られる。そろえると「コンプ報酬」も もらえるぞ。', who: PROF },
      { sel: '#goBag', text: '「もちもの」には ガチャで 出た 化石の石が 入る。タップして 削ると 化石が 手に入るのじゃ。', who: PROF },
      { sel: '#goMission', text: '「ミッション」は 毎日 かわる おつかいじゃ。クリアすると G や ダイヤが もらえる。赤い丸は 受けとれる しるしじゃ。', who: PROF },
      { sel: '#goTower', text: '「アジト」は ホネドロ団の 塔じゃ。1階ずつ のぼって ごほうびを もらえ。ささやきの森の ボスを たおすと 入れるぞ。', who: PROF },
      { sel: '#goShop', text: '「ショップ」で G を 使って ハンマーや ドリルを 強くできる。クリーニングが らくになるぞ。', who: PROF },
      { sel: '#goProfile', text: '「プロフィール」では 称号を つけたり、見た目を 着せかえたりできる。カードを 友だちに 自慢するのじゃ！', who: PROF },
      { sel: '#goRank', text: '「ランキング」で 友だちと 競争じゃ。名前を 長押しすると その人の 恐竜が 見られるぞ。', who: PROF },
      { sel: '#goGacha', text: '「ガチャ」は ダイヤで 引ける。レアな 化石の 入った 石が 出るぞ！', who: PROF },
      { sel: '#museum .goldBox', text: '左上は きみの G と ダイヤじゃ。おすと 集め方が 見られるぞ。', who: PROF },
    ];
    const ev = document.getElementById('evBanner');
    if (ev && ev.offsetParent) steps.push({ sel: '#evBanner', text: 'ここは イベントじゃ。期間中だけの 恐竜や 衣装が 手に入るぞ。', who: PROF });
    steps.push({ sel: '#goSettings', text: '⚙は 設定じゃ。ほかの端末や ホーム画面のアプリに 続きを持っていく「引き継ぎコード」も ここじゃ。', who: PROF });
    await coach(steps);
    Meta.flag('tutorial'); Meta.flag('tutMenu2');
    if (window.Ext) setTimeout(() => Ext.museum(), 300); // ログインボーナスなど
  }

  Object.assign(Tut, { opening, nameEntry, coach, clean, explore, battle, museum });
  window.Tut = Tut;
})();
