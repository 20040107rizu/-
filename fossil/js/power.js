// 進化・合体技の ノート・進化の 演出
(function () {
  const $ = id => document.getElementById(id), sp = id => DATA.species(id);
  const NEED = { stone: 20, gold: 200000, lv: 99, score: 95 };
  window.POWER_ART = ['icon/evo_stone', 'icon/combo', 'tile/under_ground', 'tile/under_block', 'tile/under_dug', 'tile/stairs'];
  const stones = () => Ext.X().stone || 0;
  const stoneIcon = () => { const im = Art.img('icon/evo_stone'); return im ? `<img class="pIco" src="${im.src}" alt="">` : '🔮'; };
  const isEvo = id => ((Game.S.dex[id] || {}).star || 0) >= 6;
  // 進化できるか。だめなら 理由
  function why(id) {
    const d = Game.S.dex[id];
    if ((d.star || 0) < 5) return '先に 限界突破で 凸MAXに しよう';
    if (d.lv < NEED.lv) return `Lv${NEED.lv}まで 育てよう`;
    const low = DATA.PART_ORDER.filter(p => !(d.parts[p] >= NEED.score)); if (low.length) return `4つの 骨を ぜんぶ ${NEED.score}点いじょうに しよう（あと ${low.map(p => DATA.PARTS[p].name).join('・')}）`;
    if (stones() < NEED.stone) return `古代の石が たりない（${stones()}/${NEED.stone}）。発掘中に 見つかる「まぼろしの地層」や、チャレンジの 上級で 手に入る`;
    if (Game.S.gold < NEED.gold) return `Gが たりない（${NEED.gold}G）`;
    return '';
  }
  // 進化の試練：その恐竜 1体だけで「古代の 自分」に 勝つ。いどむたびに 石を 1こ つかう。TRIAL_K＝恐竜ごとの 強さ（オートで 4回に1回くらい 勝てる）
  const TRIAL_K = { flarex: 0.85, magmaspino: 0.915, meteorex: 1.04, wavemosa: 0.805, kronoking: 0.945, leviathan: 1.045, scythetheri: 0.72, verdantgiga: 0.945, skyargent: 0.98, kibasmilo: 0.895, terratitan: 0.985, mysterysaur: 0.96 };
  const TRIAL_TURNS = 25;
  const trialOpts = id => ({ enemy: { name: '古代の かげ', team: [[id, 99, 6]] }, area: 'cave', boss: true, weekly: true, limit: TRIAL_TURNS, towerK: TRIAL_K[id] || 1 });
  function evolve(id) {
    const w = why(id); if (w) { Sfx.play('bad'); Game.toast(w, 2600); return; }
    if (!confirm(`進化の試練に いどむ？\n${sp(id).name} 1体だけで「古代の 自分」と たたかう。${TRIAL_TURNS}ターン いないに 勝てば 進化！\n\nいどむたびに 古代の石を 1こ つかう（負けても もどらない）。\n勝つと のこりの 石 ${NEED.stone - 1}こ と ${NEED.gold}G で 進化する。`)) return;
    const x = Ext.X(), S = Game.S; Weekly.restore();
    x.wk = x.wk || { w: -1, got: [0, 0, 0] }; x.wk.bak = S.team.slice(); S.team = [id]; x.stone--; Game.save(); // チームは おわったら もとに もどす
    document.querySelectorAll('.panel.on').forEach(e => e.classList.remove('on'));
    Battle.start(trialOpts(id), async win => {
      Weekly.restore();
      if (win) await transform(id);
      else if (win === false) await Game.talk(['古代の かげは きえていった…', 'もっと 作戦を ねって、もう一度 いどもう！ おぼえる技（技伝授本）を かえるのも 手じゃ。'], { key: 'chara/professor', color: '#6a8fb0' });
      Col.team(); Col.detail(id);
    });
  }
  async function transform(id) {
    const before = Game.stats(id, Game.S.dex[id].lv), oldSrc = Art.myURL(id), d = Game.S.dex[id];
    Ext.X().stone -= NEED.stone - 1; Game.S.gold -= NEED.gold; d.star = 6; delete d.look;
    Game.S.meta.st.evo = (Game.S.meta.st.evo || 0) + 1; Game.save();
    await Art.need(['creature_evo/' + id, 'creature/' + id, 'bg/evolve']);
    const af = Game.stats(id, d.lv), E = DATA.EVO[id], ov = Game.el('div', 'evoFx'); ov.id = 'evoFx';
    const bg = Art.img('bg/evolve'); if (bg) ov.style.backgroundImage = `url(${bg.src})`;
    const newSrc = Art.myURL(id); await Art.ready([newSrc]);
    ov.innerHTML = `<div class="evoRays"></div><img class="evoOld" src="${oldSrc}" alt=""><img class="evoNew" src="${newSrc}" alt=""><div class="evoTxt"><small>${sp(id).name} が 進化した！</small><b>${E.name}</b><p>HP ${before.hp} → ${af.hp}　こうげき ${before.atk} → ${af.atk}<br>ぼうぎょ ${before.def} → ${af.def}　すばやさ ${before.spd} → ${af.spd}<br>新しい技「${DATA.MOVES[E.move].name}」を おぼえた！</p><i>タップで とじる</i></div>`;
    document.body.append(ov); Sfx.play('found'); setTimeout(() => Sfx.play('win'), 2300);
    await new Promise(r => setTimeout(() => { ov.onclick = () => { ov.remove(); r(); }; }, 2800));
    Meta.check(); Meta.sync();
    return true;
  }
  const found = () => { const x = Ext.X(); return (x.combo = x.combo || {}); };
  function discover(c) { const f = found(); if (f[c.id]) return false; f[c.id] = Date.now(); Game.S.meta.st.combos = Object.keys(f).length; Game.save(); return true; }
  // いまの チームで つかえる 合体技（へんせい画面の おしらせ）
  function teamHint(team) {
    return DATA.COMBOS.filter(c => c.pair.every(id => team.includes(id))).map(c => found()[c.id] ? `🤝 合体技「${c.name}」が つかえる！` : '🤝 この チーム… 何かが おこりそうな よかん！').filter((t, i, a) => a.indexOf(t) === i).join('<br>');
  }
  let tab = 'combo';
  function note(t) {
    if (t) tab = t;
    const box = $('extBox'); box.innerHTML = '';
    const top = Game.el('button', 'small topClose', '← もどる'); top.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(top);
    const tabs = Game.el('div', 'tabs'); for (const [k, n] of [['combo', '🤝 合体技'], ['evo', '🌟 進化']]) { const b = Game.el('button', tab === k ? 'on' : '', n); b.onclick = () => { Sfx.play('tap'); note(k); }; tabs.append(b); } box.append(tabs);
    const f = found(), pic = (id, show) => `<span class="pn${show ? '' : ' unk'}"><img src="${Game.isRevived(id) ? Art.myURL(id) : Art.creatureURL(id)}" alt=""><small>${show ? sp(id).name : '？？？'}</small></span>`;
    if (tab === 'combo') {
      box.append(Game.el('p', 'hint', `見つけた 合体技 ${Object.keys(f).length}/${DATA.COMBOS.length}<br>なかよし（ライバル？）の 2体を いっしょに チームへ。ST${DATA.MOVES[DATA.COMBOS[0].mid].st}で、1バトルに 1回だけ うてる 大技！（2体とも 行動ずみに なる）`));
      for (const c of DATA.COMBOS) {
        const ok = !!f[c.id], have = c.pair.map(id => Game.isRevived(id));
        const r = Game.el('div', 'pRow' + (ok ? ' got' : '')); // 相手は 見つけるまで ひみつ（1体めだけ ヒント）
        r.innerHTML = `${pic(c.pair[0], ok || have[0])}<b>＋</b>${pic(c.pair[1], ok)}<div><b>${ok ? c.name : '？？？'}</b><small>${ok ? `${Art.icon('el_' + c.el, DATA.ELEMENTS[c.el].name)}威力${DATA.MOVES[c.mid].pow}${c.all ? '・全体' : ''}` : 'まだ 見つけていない'}</small></div>`;
        box.append(r);
      }
    } else {
      box.append(Game.el('p', 'hint', `とことん 育てた 恐竜だけが「古代の すがた」に 進化できる！<br><b>凸MAX・Lv${NEED.lv}・4つの骨が ぜんぶ ${NEED.score}点いじょう・${stoneIcon()}古代の石 ${NEED.stone}こ・${NEED.gold}G</b><br>さいごに「進化の試練」：その恐竜 1体だけで 古代の 自分に 勝とう！（1回 いどむたびに 石を 1こ つかう）<br> 強さが 大きく 上がって、新しい技も おぼえる。<br>もっている 古代の石：<b>${stones()}こ</b>`));
      // なかまに した 恐竜だけ：進化ずみ → いどめる → 凸・Lvが 高い じゅん
      const rank = id => { const d = Game.S.dex[id]; return (isEvo(id) ? 1e6 : why(id) ? 0 : 5e5) + (d.star || 0) * 1000 + d.lv * 5 + sp(id).grade; };
      const ids = Object.keys(DATA.EVO).filter(Game.isRevived).sort((a, b) => rank(b) - rank(a));
      box.append(Game.el('p', 'hint', `進化ずみ <b>${ids.filter(isEvo).length}</b>/${Object.keys(DATA.EVO).length}体　（ふっかつした 恐竜は みんな 進化できる！）`));
      for (const id of ids) {
        const rev = Game.isRevived(id), e = isEvo(id), r = Game.el('button', 'pRow' + (e ? ' got' : ''));
        r.innerHTML = `${pic(id, rev)}<div><b>${e ? DATA.EVO[id].name : rev ? sp(id).name : '？？？'} ${Game.stars(sp(id).grade)}</b><small>${e ? '進化ずみ！' : rev ? why(id) || '進化の試練に いどめる！ タップしてね' : 'まだ ふっかつ していない'}</small></div>`;
        r.onclick = () => { if (!rev) { Game.toast('まだ なかまに なっていない'); return; } Sfx.play('tap'); box.classList.remove('on'); Col.detail(id); };
        box.append(r);
      }
    }
    box.classList.add('on'); box.scrollTop = 0;
  }
  window.Power = { trialOpts, evolve, why, note, discover, teamHint, isEvo, stones, stoneIcon, NEED, found };
})();
