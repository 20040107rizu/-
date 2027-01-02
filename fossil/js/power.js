// 進化・合体技の ノート・進化の 演出
(function () {
  const $ = id => document.getElementById(id), sp = id => DATA.species(id);
  const NEED = { stone: 20, gold: 200000, lv: 99, score: 95 };
  window.POWER_ART = ['ui/myth_logo', 'bg/myth', 'icon/evo_stone', 'icon/combo', 'tile/under_ground', 'tile/under_block', 'tile/under_dug', 'tile/stairs'];
  const stones = () => Ext.X().stone || 0;
  const stoneIcon = () => { const im = Art.img('icon/evo_stone'); return im ? `<img class="pIco" src="${im.src}" alt="">` : '🔮'; };
  const isEvo = id => ((Game.S.dex[id] || {}).star || 0) >= 6;
  // 進化できるか。だめなら 理由
  function why(id) {
    const d = Game.S.dex[id];
    if ((d.star || 0) < 5) return '先に 限界突破で 凸MAXに しよう';
    if (d.lv < NEED.lv) return `Lv${NEED.lv}まで 育てよう`;
    const low = DATA.PART_ORDER.filter(p => !(d.parts[p] >= NEED.score)); if (low.length) return `4つの 骨を ぜんぶ ${NEED.score}点いじょうに しよう（あと ${low.map(p => DATA.PARTS[p].name).join('・')}）`;
    if (stones() < NEED.stone) return `古代の石が たりない（${stones()}/${NEED.stone}）。協力バトル（2人いじょう）・発掘中の「まぼろしの地層」・チャレンジの 上級で 手に入る`;
    if (Game.S.gold < NEED.gold) return `Gが たりない（${NEED.gold}G）`;
    return '';
  }
  // 進化の試練：その恐竜 1体だけで「古代の 自分」に 勝つ。いどむたびに 石を 1こ つかう。TRIAL_K＝恐竜ごとの 強さ（オートで 4回に1回くらい 勝てる）
  const TRIAL_K = {
    flarex: 0.85, magmaspino: 0.915, meteorex: 1.04, wavemosa: 0.805, kronoking: 0.945, leviathan: 1.045, scythetheri: 0.72, verdantgiga: 0.945, skyargent: 0.98, kibasmilo: 0.895, terratitan: 0.985, mysterysaur: 0.96,
    acheroraptor: 0.557, ajisaistego: 0.688, alamosaur: 0.524, amagumosa: 1.049, anchiornis: 0.513, aquaptera: 0.601, argentavis: 0.721, armorfish: 0.685, ashpachy: 0.655, auroraquetz: 1.005, basilemys: 0.59, bellcrest: 0.371,
    bigantler: 0.535, bigbird: 0.601, bigheaddimor: 0.568, bigjaw: 0.82, blazeceratops: 0.655, blazeterror: 0.787, blindfish: 0.415, bloommaia: 0.349, bubbleplesio: 0.426, cactusnodo: 0.655, carcharo: 0.836, cavebear: 0.71,
    cavehyena: 0.645, cavesalam: 0.579, champso: 0.535, chocoraptor: 0.655, cinderaptor: 0.535, clawchalico: 0.513, cloudptero: 0.655, clubankylo: 0.657, clubglypto: 0.666, coalankylo: 0.655, coralcrino: 0.39, dakotaraptor: 0.798,
    deepmegalo: 0.83, deinosuchus: 0.787, denversaur: 0.645, desertscorp: 0.48, devilfrog: 0.612, didelpho: 0.579, direwolfy: 0.688, downtusk: 0.675, dropdiplo: 0.655, dunevelo: 0.535, eggovi: 0.448, emberelephant: 0.688,
    emberiguano: 0.48, emberstego: 0.655, ferndmonto: 0.447, fernpara: 0.371, finwalker: 0.546, flamenura: 0.535, flarebird: 0.59, flarecarno: 0.83, fluffysino: 0.448, forestdeino: 0.685, fourwing: 0.634, frostlio: 0.83,
    g_abyssleviathan: 1.027, g_blazewyvern: 1.058, g_celestialptera: 0.426, g_chronodraco: 0.699, g_cinderdrake: 0.71, g_coralguard: 0.382, g_emeraldquetz: 1.093, g_frostfang: 1.104, g_gaiarex: 1.104, g_glacierhorn: 1.081, g_hellraptor: 1.049, g_hydraplesio: 0.677,
    g_infernokaiser: 1.114, g_ironmammoth: 1.038, g_jungletitan: 1.082, g_magmatitan: 1.035, g_meganeura: 1.082, g_pharaosaur: 0.688, g_phoenixornis: 0.479, g_pyrocerato: 1.038, g_ragnaraptor: 1.104, g_shadowrex: 1.159, g_skullking: 1.137, g_solarspino: 1.049,
    g_stormptera: 1.049, g_thornblade: 1.059, g_thunderhorn: 1.104, g_tidalkaiser: 1.103, g_venomspino: 0.666, g_yggdrabrachio: 0.699, galegalli: 0.59, gerrothorax: 0.579, ghostspino: 1.082, giantmonitor: 0.721, giantrhino: 0.7, gigantopith: 0.699,
    glacierbasilo: 0.83, greenceratops: 0.655, hanabirex: 1.082, hanamibrachio: 0.973, hatzego: 0.83, heartcera: 0.798, heatgorgo: 0.787, hellpig: 0.776, hornnose: 0.71, hotbaryonyx: 0.776, icaronyc: 0.655, ichthyovenator: 0.655,
    infernoquetz: 0.961, inkbelem: 0.524, jungletitan: 0.918, koolasuchus: 0.822, lavallo: 0.787, leafraptor: 0.579, leaftailrham: 0.502, longneckty: 0.787, lotusnushi: 0.975, magmanite: 0.491, mamenchi: 0.655, megapede: 0.513,
    minmi: 0.677, mirageptera: 0.612, mistelasmo: 0.601, mistserpent: 1.049, mixosaurus: 0.524, monony: 0.666, moonmammo: 0.975, mossiguano: 0.579, mossmega: 0.657, muttaburra: 0.513, nanotyranno: 0.645, natsuplesio: 0.645,
    nothosaur: 0.59, nyctosaurus: 0.578, pearlnauti: 0.374, pelagornis: 1.082, pentacera: 0.688, pharaotitan: 0.984, proganochelys: 0.579, pumpkylo: 0.688, rainanomalo: 0.535, rosekentro: 0.688, sailourano: 0.546, sakurasaur: 0.535,
    sandcamel: 0.677, sandproto: 0.568, sandstormdelta: 1.016, sawhelico: 0.765, scimitarcat: 0.71, scutosaur: 0.688, seascorpion: 0.524, seaturtle: 0.649, seedglypto: 0.655, shellcrusher: 0.567, shonisaurus: 0.809, sievptera: 0.769,
    smokedimetro: 0.48, snowrex: 0.82, solrex: 0.94, sparkcompy: 0.546, spiralmonite: 0.327, sproutpsitta: 0.513, starfallcera: 0.984, stegodon: 0.657, stonepachy: 0.59, stubbornmoscho: 0.599, suchomi: 0.724, sunptera: 0.592,
    supercroc: 0.825, tallbrachio: 0.647, tapejara: 0.371, tenonto: 0.448, thescelo: 0.457, thornstyraco: 0.688, tideichthyo: 0.535, titanoboa: 0.83, torchtrilo: 0.479, torosaurus: 0.721, treediplo: 0.688, trilobee: 0.535,
    troodon: 0.699, tsukimiptera: 0.688, tundramammo: 0.645, twinhornarsi: 0.699, utahraptor: 1.082, vineamarga: 0.513, volcanosaur: 0.688, windconfu: 0.512, woollyrhino: 0.699, xenacanth: 0.771, yutyrannus: 0.721, zuul: 0.721,
    g_crimsongiga: 1.104, g_volcarno: 1.115, g_novatyrant: 1.049, g_homuramusha: 1.115, g_blastvelo: 1.071, g_prominence: 1.06, g_volcastyraco: 1.093, g_lavagorgon: 1.038, g_hououarchae: 0.47, g_infernocerbero: 0.71,
    g_absoluterex: 1.115, g_abyssmegalo: 1.115, g_ryujinspino: 1.049, g_tsunamibaryo: 1.115, g_aquablade: 1.071, g_blizzardazhd: 1.048, g_poseidonarche: 1.014, g_icebergkera: 1.18, g_seraphplesio: 0.364, g_krakenammo: 0.645,
    g_yggdratyrant: 1.115, g_jadescythe: 1.115, g_ryokuryu: 1.049, g_yoroikamagi: 1.115, g_shinobideino: 1.06, g_shippugrif: 1.06, g_castlestego: 1.18, g_colossusargen: 1.027, g_fairypara: 0.352, g_hydratitano: 0.732,
    g_galaxyrex: 1.126, g_darkknightallo: 1.148, g_raijingigas: 1.049, g_mechatyrant: 1.125, g_lightstruthio: 1.081, g_fallenptera: 1.104, g_diamondankylo: 1.104, g_oricalmammoth: 1.06, g_holymonokero: 0.448, g_dimensiondraco: 0.68,
    hinodestyraco: 1.082, kadomatsukylo: 0.688, mokohitsuji: 0.42,
  };
  const TRIAL_TURNS = 25;
  // TRIAL_K を はかった ときの 進化の のび。のびを 変えても 試練の 相手の 強さは そのまま
  const K0 = { 1: 1.64, 2: 1.44, 3: 1.36, 4: 1.23, 5: 1.14 }, trialK = id => (TRIAL_K[id] || 1) * (sp(id).gacha ? 1 : K0[sp(id).grade] / DATA.EVO[id].k);
  const trialOpts = id => ({ enemy: { name: '古代の かげ', team: [[id, 99, 6]] }, area: 'cave', boss: true, weekly: true, limit: TRIAL_TURNS, towerK: trialK(id) });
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
    await Art.need(['creature_evo/' + id, 'creature/' + id, 'bg/evolve', ...(d.shiny ? ['creature_shiny/' + id] : [])]);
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
    const f = found(), pic = (id, show) => `<span class="pn${show ? '' : ' unk'}"><img src="${Art.thumb(Game.isRevived(id) ? Art.myURL(id) : Art.creatureURL(id))}" loading="lazy" alt=""><small>${show ? sp(id).name : '？？？'}</small></span>`;
    if (tab === 'combo') {
      box.append(Game.el('p', 'hint', `見つけた 合体技 ${Object.keys(f).length}/${DATA.COMBOS.length}<br>なかよし（ライバル？）の 2体を いっしょに チームへ。ST${DATA.MOVES[DATA.COMBOS[0].mid].st}で、1バトルに 1回だけ うてる 大技！（2体とも 行動ずみに なる）<br>必殺技 2発より ずっと 強くて、かならず 当たる。属性は 2体の うち よく 効く ほうに なるよ。`));
      // もう うてる → 2体とも いる（まだ ためしていない）→ 1体 いる → その ほか
      const own = c => c.pair.filter(id => Game.isRevived(id)).length, rk = c => own(c) === 2 ? (f[c.id] ? 3 : 4) : own(c);
      for (const c of DATA.COMBOS.slice().sort((a, b) => rk(b) - rk(a))) {
        const ok = !!f[c.id], have = c.pair.map(id => Game.isRevived(id)), both = have[0] && have[1];
        const r = Game.el('div', 'pRow' + (ok ? ' got' : '')); // 相手は 見つけるまで ひみつ（1体めだけ ヒント）
        r.innerHTML = `${pic(c.pair[0], ok || have[0])}<b>＋</b>${pic(c.pair[1], ok || both || (have[1] && !have[0]))}<div><b>${ok ? c.name : '？？？'}</b><small>${ok ? `${c.els.map(e => Art.icon('el_' + e, DATA.ELEMENTS[e].name)).join('')}威力${DATA.MOVES[c.mid].pow}${c.all ? '・全体' : ''}` : both ? '2体とも いる！ いっしょに チームへ 入れて バトルで ためそう' : 'まだ 見つけていない'}</small></div>`;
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
