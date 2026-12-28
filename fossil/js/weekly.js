// 週がわりチャレンジ：毎週 月曜に かわる「しばり」つきの ボス戦。全員を Lv50・凸0 に そろえるので、レベルでは 勝てない
(function () {
  const $ = id => document.getElementById(id);
  const HOST = { key: 'chara/arena_master', color: '#c07a2a' };
  const EQ = 50; // そろえる レベル
  const g = id => DATA.species(id);
  const elOnly = (el, name) => ({ name: `${name}タイプ だけ`, icon: `el_${el}`, text: `${name}タイプの 恐竜だけで チームを 組もう。`, ok: id => g(id).el === el });
  // k：初級・中級・上級の 強さ（オートで 何十回も たたかわせて 決めた）
  const RULES = [
    { id: 'none', ...elOnly('none', '無'), foe: ['pharaotitan', 'flarecarno', 'kronoking'], area: 'desert', k: [0.85, 0.88, 0.921] },
    { id: 'low', name: '★3いか だけ', em: '⭐', text: '★3いかの 恐竜だけで いどもう。小さな力を 合わせるのじゃ！', ok: id => g(id).grade <= 3, foe: ['verdantgiga', 'leviathan', 'magmaspino'], area: 'forest', k: [0.79, 0.78, 0.888] },
    { id: 'fire', ...elOnly('fire', '火'), foe: ['skyargent', 'kronoking', 'utahraptor'], area: 'volcano', k: [0.65, 0.68, 0.647] },
    { id: 'noheal', name: '回復 きんし', em: '🚫', text: '回復の技が つかえない（あいても つかえない）。やられる前に たおせ！', noHeal: true, foe: ['jungletitan', 'leviathan', 'infernoquetz'], area: 'crater', k: [0.96, 0.98, 0.879] },
    { id: 'water', ...elOnly('water', '水'), foe: ['meteorex', 'verdantgiga', 'pelagornis'], area: 'coast', k: [0.77, 0.79, 0.775] },
    { id: 'turns', name: '8ターン しょうぶ', em: '⏱', text: '8ターンが おわるまでに たおさないと 負け。せめて せめて せめまくれ！', turns: 8, foe: ['armorfish', 'tallbrachio', 'emberstego'], area: 'glacier', k: [1.13, 1.20, 1.250] },
    { id: 'leaf', ...elOnly('leaf', '草'), foe: ['leviathan', 'solrex', 'terratitan'], area: 'swamp', k: [0.70, 0.73, 0.710] },
    { id: 'mix', name: '役わり バラバラ', em: '🎭', text: 'アタッカー・タンク・ヒーラーなど、役わりが みんな ちがう 3体で 組もう。', team: t => t.length === 3 && new Set(t.map(id => g(id).role)).size === 3, teamMsg: '役わりが みんな ちがう 3体に してね', foe: ['jungletitan', 'meteorex', 'shonisaurus'], area: 'sky', k: [0.90, 0.95, 0.850] },
  ];
  const TIERS = [
    { name: '初級', lv: 45, r: { gold: 500, gems: 30, medal: 1 } },
    { name: '中級', lv: 52, r: { gold: 1000, gems: 60, ufrag: 2, medal: 2 } },
    { name: '上級', lv: 60, r: { gold: 2000, gems: 100, ufrag: 3, medal: 3, stone: 1 } },
  ];
  const DAY = 864e5, BASE = Date.UTC(2026, 11, 21); // 2026/12/21（月）から 0週め
  const weekNo = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - BASE) / DAY / 7);
  const ruleOf = w => RULES[((w % RULES.length) + RULES.length) % RULES.length];
  const leftDays = () => { const d = new Date(); return 7 - ((d.getDay() + 6) % 7); };
  const open = () => !!Game.S.cleared.forest;
  function X() { const x = Ext.X(); const w = weekNo(); x.wk = x.wk || { w, got: [0, 0, 0] }; if (x.wk.w !== w) { x.wk.w = w; x.wk.got = [0, 0, 0]; x.wk.seen = 0; } return x.wk; }
  const icon = R => R.em ? `<span class="wkEm">${R.em}</span>` : `<span class="wkEm">${Art.icon(R.icon, '')}</span>`;
  const enemy = (R, t) => ({ name: `${TIERS[t].name}の ばんにん`, team: R.foe.map(id => [id, TIERS[t].lv, 0]) });
  const opts = (R, t, w) => ({ enemy: enemy(R, t), area: R.area, boss: true, weekly: true, eq: EQ, noHeal: !!R.noHeal, limit: R.turns || 0, towerK: R.k[t] });
  const pw = id => { const s = Game.stats(id, EQ, [85, 85, 85, 85], 0); return s.hp * 0.5 + s.atk * 3 + s.def * 2 + s.spd; };
  const rtext = r => [r.gold && r.gold + 'G', r.gems && '💎' + r.gems, r.ufrag && '🧩' + r.ufrag, r.medal && Room.medalIcon() + r.medal, r.stone && Power.stoneIcon() + r.stone].filter(Boolean).join('・');

  // チャレンジの あいだだけ チームを 入れかえる。とちゅうで アプリを とじても もとに もどす
  function restore() { const x = Ext.X(); if (x.wk && x.wk.bak) { Game.S.team = x.wk.bak.filter(id => Game.isRevived(id)); delete x.wk.bak; Game.save(); } }

  function show() {
    if (!open()) { Game.toast('ささやきの森の ボスを たおすと ちょうせんできる！'); return; }
    restore();
    const x = X(), R = ruleOf(x.w), nx = ruleOf(x.w + 1);
    x.seen = 1; Game.save();
    Art.when('bg/weekly', im => $('weekly').style.backgroundImage = `linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.45)), url(${im.src})`);
    const box = $('weeklyBody'); box.innerHTML = '';
    const host = Art.img(HOST.key) || Art.img('chara/professor');
    box.append(Game.el('div', 'wkRule', `${host ? `<img class="wkHost" src="${host.src}" alt="">` : ''}<div><small>今週の しばり（のこり ${leftDays()}日）</small><b>${icon(R)}${R.name}</b><p>${R.text}</p></div>`));
    box.append(Game.el('p', 'hint wkEq', `みんな <b>Lv${EQ}・凸0</b> に そろえて たたかう。レベルでは なく 組み合わせで 勝とう！<br>チャレンジメダル <b>${Room.medalIcon()}${Ext.X().medal || 0}</b>（展示室の とくべつな かざりと こうかん）`));
    TIERS.forEach((T, t) => {
      const got = !!x.got[t], lock = t > 0 && !x.got[t - 1];
      const row = Game.el('div', 'wkTier t' + t + (got ? ' got' : '') + (lock ? ' lock' : ''));
      const foes = R.foe.map(id => `<span><img data-dino="${T.lv},0,0" src="${Art.creatureURL(id)}" alt=""><small>${Art.icon('el_' + g(id).el, DATA.ELEMENTS[g(id).el].name)}Lv${T.lv}</small></span>`).join('');
      row.innerHTML = `<div class="wkHead"><b>${T.name}</b><small>${got ? '✔ 今週の ごほうび ゲットずみ' : 'はじめて 勝つと ' + rtext(T.r)}</small></div><div class="wkFoes">${foes}</div>`;
      const b = Game.el('button', lock || got ? 'small' : 'big', lock ? `🔒 ${TIERS[t - 1].name}に 勝つと あそべる` : got ? 'もう一度 たたかう' : 'ちょうせん！');
      b.onclick = () => { if (lock) { Game.toast(`先に ${TIERS[t - 1].name}に 勝とう！`); return; } Sfx.play('tap'); fight(R, t); };
      row.append(b); box.append(row);
    });
    box.append(Game.el('p', 'hint', `来週の しばり：${nx.name}`));
    const rb = Game.el('button', '', '🏛 展示室へ'); rb.onclick = () => { Sfx.play('tap'); Room.open(); }; box.append(rb);
    Game.show('weekly');
  }

  // はじめに 出す チーム：前回 いどんだ チーム（同じ しばりの ときの もの → なければ 直前の チャレンジの もの）。まだ なければ ふだんの チーム
  function first(R) {
    const x = X(), can = id => DATA.species(id) && Game.isRevived(id) && (!R.ok || R.ok(id)), same = (x.last || {})[R.id], old = same || x.lastTeam;
    if (!old) return pick(R);
    const t = old.filter(can);
    if (t.length && t.length === old.length && (same || t.length === 3) && (!R.team || R.team(t))) return t;
    return pick(R, t);
  }
  function pick(R, base = Game.S.team) {
    const ids = DATA.SPECIES.map(s => s.id).filter(id => Game.isRevived(id) && (!R.ok || R.ok(id))).sort((a, b) => pw(b) - pw(a));
    const keep = base.filter(id => ids.includes(id));
    const okT = t => !R.team || R.team(t);
    if (keep.length === 3 && okT(keep)) return keep;
    if (R.team) { const seen = new Set(), t = []; for (const id of ids) if (!seen.has(g(id).role) && t.length < 3) { seen.add(g(id).role); t.push(id); } return t; }
    return [...keep, ...ids.filter(id => !keep.includes(id))].slice(0, 3);
  }
  async function fight(R, t) {
    const x = X(), team = first(R), wk = x.w;
    if (!team.length) { Game.toast(`${R.name}：つかえる 恐竜が まだ いない。発掘で あつめよう！`); return; }
    x.bak = Game.S.team.slice(); Game.S.team = team; Game.save();
    const yes = await Col.prep(enemy(R, t), { ok: R.ok, eq: EQ, best: () => pick(R), note: `しばり：${R.name}　${R.text}<br>みんな Lv${EQ}・凸0 で たたかうよ`, teamOK: R.team, teamMsg: R.teamMsg });
    if (!yes) { restore(); return; }
    (x.last = x.last || {})[R.id] = x.lastTeam = Game.S.team.slice(); Game.save(); // つぎに いどむ ときの はじめの チーム
    Battle.start(opts(R, t), async win => {
      restore();
      let msg = null;
      if (win) {
        const y = X();
        Game.S.meta.st.wkClear = (Game.S.meta.st.wkClear || 0) + (y.w === wk && !y.got[t] ? 1 : 0);
        if (y.w === wk && !y.got[t]) {
          y.got[t] = 1; const got = Ext.give(TIERS[t].r);
          if (t === 2) { const st = Game.S.meta.st; st.wkHard = (st.wkHard || 0) + 1; y.done = y.done || {}; y.done[R.id] = 1; if (RULES.every(r => y.done[r.id])) Game.S.meta.flags.wkAll = Game.S.meta.flags.wkAll || Date.now(); }
          msg = [`${TIERS[t].name}を クリア！ ${got} を 手に入れた！`, t < 2 ? `つぎは ${TIERS[t + 1].name}に ちょうせんだ！` : '今週の チャレンジを ぜんぶ クリアした！ すごい！'];
        }
        Game.save(); Meta.check(); Meta.sync();
      }
      show();
      if (msg) { Sfx.play('win'); await Game.talk(msg, Art.img(HOST.key) ? HOST : { key: 'chara/professor', color: '#6a8fb0' }); }
    });
  }
  function badge() { const b = $('goWeekly'); if (!b) return; restore(); b.classList.toggle('locked', !open()); b.classList.toggle('dot', open() && !X().seen); }
  window.Weekly = { show, badge, restore, RULES, TIERS, opts, ruleOf, weekNo, pick, first };
})();
