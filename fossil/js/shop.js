// ショップ：道具（Lv5まで）・技伝授本・日替わり
(() => {
  const $ = id => document.getElementById(id);
  const S = () => Game.S;

  // 道具。lv() は いまの Lv（1〜5）。price[n] は Lv n に 上げる ねだん
  const TOOLS = [
    { id: 'drill', name: 'ドリル', ic: '🪛', lv: () => S().up.drill || 1, set: n => S().up.drill = n,
      price: [0, 0, 300, 1500, 4000, 9000], text: n => `ドリルが 太くなって、化石も 傷つきにくくなる（Lv${n}）` },
    { id: 'hammer', name: 'ハンマー', ic: '🔨', lv: () => S().up.hammer || 1, set: n => S().up.hammer = n,
      price: [0, 0, 300, 1500, 4000, 9000], text: n => `化石が 傷つきにくくなる（Lv${n}）` },
    { id: 'time', name: 'クリーニング時間', ic: '⏱', lv: () => (S().up.time || 0) + 1, set: n => S().up.time = n - 1,
      price: [0, 0, 400, 1800, 4500, 10000], text: n => `時間が のびる（+${(n - 1) * 10}秒）` },
    { id: 'radar', name: 'レーダー', ic: '📡', lv: () => S().up.radar || 1, set: n => S().up.radar = n,
      price: [0, 0, 500, 2000, 5000, 10000], text: n => ['', '', '化石が どっちに あるか 矢印で わかる', '近くの 化石が 地図に うつる・化石の 岩が 6こ→7こ に ふえる', '化石の ★の数が わかる・★3いじょうが 1.2ばい 出やすい', 'エリアの 化石が ぜんぶ 地図に うつる・岩が 8こに ふえる・★3いじょうが 1.4ばい'][n] + `（Lv${n}）` },
  ];

  // 技伝授本：恐竜の 限定技（sig_）いがいの 技は ぜんぶ いつでも 売っている。
  // 強い 技ほど ものすごく 高い（威力の 3じょうで 上がる）。属性の ある 技は 同じ 属性の なかまだけ
  const r500 = n => n >= 10000 ? Math.round(n / 1000) * 1000 : Math.round(n / 500) * 500;
  function bookPrice(m) {
    if (m.kind === 'guard') return 5000;
    if (m.kind === 'burn') return 8000;
    if (m.kind === 'stun') return m.st >= 3 ? 12000 : 9000;
    const v = m.pow * (m.all ? 1.6 : 1) * (m.kind === 'heal' ? 1.2 : 1) * (m.stun ? 1.15 : 1);
    return r500(1000 + 0.12 * v * v * v);
  }
  // 恐竜の 限定技 ＝ sig_ と、1体だけが もっている 技（その 恐竜 とくべつの 技）
  const users = {}; for (const sp of DATA.SPECIES) for (const k of sp.moves) users[k] = (users[k] || 0) + 1;
  const BOOKS = Object.keys(DATA.MOVES).filter(k => !/^(sig_|evo_|combo_)/.test(k) && users[k] !== 1).map(k => [k, bookPrice(DATA.MOVES[k])]).sort((a, b) => a[1] - b[1]);
  const bookKey = mid => 'book/' + mid;
  let bookTab = 'all';
  const kindText = m => m.kind === 'atk' ? '威力' + m.pow + (m.all ? '・全体' : '') + (m.stun ? '・まひ' : '') : { heal: '回復' + (m.all ? '・全体' : ''), guard: 'ぼうぎょ', burn: 'やけど', stun: 'まひ' }[m.kind];
  const canLearn = (id, mid) => { const m = DATA.MOVES[mid], sp = DATA.species(id); return Game.isRevived(id) && (!m.el || m.el === sp.el) && !sp.moves.includes(mid) && (S().dex[id].book !== mid); };

  // ---------- 日替わり ----------
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  function daily() {
    const k = dayKey(), r = Art.rng(Art.hash('shop' + k));
    if (!S().shopDay || S().shopDay.k !== k) S().shopDay = { k, got: {} };
    const pick = a => a[Math.floor(r() * a.length)];
    const out = [];
    // 化石の 石（ガチャと 同じ 石）
    const g = r() < 0.2 ? 4 : r() < 0.55 ? 3 : 2;
    out.push({ id: 'stone', name: `★${g}いじょうの 化石の石`, text: 'ガチャと 同じ 石。もちもので 削ると 化石が 出る', price: { 2: 900, 3: 2500, 4: 9000 }[g], buy: () => { const it = Gacha.roll(g); S().items.push(it); return `★${it.grade}の 石を もちものに 入れた！`; } });
    // なかまの かけら
    const rev = Object.keys(S().dex).filter(Game.isRevived);
    if (rev.length) {
      const id = pick(rev), sp = DATA.species(id);
      out.push({ id: 'frag', name: `${sp.name}の かけら ×3`, text: '限界突破に 使える', price: 600 + (sp.grade || sp.rare) * 400, buy: () => { const d = S().dex[id]; d.frag = (d.frag || 0) + 3; return `${sp.name}の かけらを 3こ 手に入れた！（いま ${d.frag}こ）`; } });
    }
    // ダイヤ
    out.push({ id: 'gems', name: '💎 ダイヤ 100こ', text: 'ガチャに 使える', price: 3000, buy: () => { S().gems = (S().gems || 0) + 100; return 'ダイヤを 100こ 手に入れた！'; } });
    return out;
  }

  function sec(box, title, note) { box.append(Game.el('h3', 'shopSec', title + (note ? `<small>${note}</small>` : ''))); }
  function pay(price) {
    if (S().gold < price) { Game.toast('お金が たりない'); Sfx.play('bad'); return false; }
    S().gold -= price; return true;
  }

  function open() {
    const box = $('shopList'); box.innerHTML = '';
    const keeper = Art.img('chara/shopkeeper');
    if (keeper) box.append(Game.el('div', 'shopKeeper', `<img src="${keeper.src}" alt=""><p>いらっしゃい！ 発掘の道具から ひみつの 技の本まで、なんでも そろってるよ。</p>`));
    $('shopGold').textContent = S().gold;

    // 日替わり
    sec(box, '🗓 日替わり', 'あしたの 0時に 入れかわる・1日 1回ずつ');
    for (const it of daily()) {
      const got = S().shopDay.got[it.id];
      const b = Game.el('button', 'shopItem daily', `<b>${it.name}</b><small>${it.text}</small><span>${got ? '買った' : it.price + 'G'}</span>`);
      b.disabled = !!got;
      b.onclick = () => {
        if (!pay(it.price)) return;
        S().shopDay.got[it.id] = 1; const msg = it.buy();
        Game.save(); Sfx.play('found'); Game.toast(msg); if (window.Gacha) Gacha.updateHead(); open();
      };
      box.append(b);
    }

    // 道具
    sec(box, '🔧 道具', 'Lv5 まで 強くできる');
    for (const t of TOOLS) {
      const n = t.lv(), max = n >= 5;
      const ti = Art.img('icon/tool_' + t.id);
      const b = Game.el('button', 'shopItem' + (ti ? ' hasIc' : ''), `${ti ? `<img class="shopIc" src="${ti.src}" alt="">` : ''}<b>${ti ? '' : t.ic + ' '}${t.name} <em class="tlv">${'■'.repeat(n)}${'□'.repeat(5 - n)}</em></b><small>${max ? 'さいこう Lv5！' : 'Lv' + n + ' → ' + t.text(n + 1)}</small><span>${max ? 'MAX' : t.price[n + 1] + 'G'}</span>`);
      b.disabled = max;
      b.onclick = () => { if (!pay(t.price[n + 1])) return; t.set(n + 1); Game.save(); Sfx.play('found'); Game.toast(`${t.name}が Lv${n + 1} に なった！`); if (window.Meta) Meta.check(); open(); };
      box.append(b);
    }

    // 技伝授本（ぜんぶ いつでも）
    sec(box, '📕 技伝授本', 'なかま 1体に 5つめの 技を おしえる・恐竜の 限定技は 売っていない');
    const tabs = Game.el('div', 'bookTabs');
    for (const [k, label] of [['all', 'ぜんぶ'], ['fire', '火'], ['leaf', '草'], ['water', '水'], ['none', 'だれでも']]) {
      const t = Game.el('button', 'small' + (bookTab === k ? ' on' : ''), k === 'all' || k === 'none' ? label : `${Art.icon('el_' + k)}${label}`);
      t.onclick = () => { Sfx.play('tap'); bookTab = k; const y = window.scrollY; open(); window.scrollTo(0, y); };
      tabs.append(t);
    }
    box.append(tabs);
    for (const [mid, p] of BOOKS) {
      const m = DATA.MOVES[mid];
      if (bookTab !== 'all' && (m.el || 'none') !== bookTab) continue;
      const el = m.el ? `${Art.icon('el_' + m.el)}${DATA.ELEMENTS[m.el].name}の なかまだけ` : 'だれでも';
      const bi = Art.img(bookKey(mid));
      const b = Game.el('button', 'shopItem book' + (bi ? ' hasIc' : '') + (p >= 50000 ? ' legend' : p >= 20000 ? ' rare' : ''), `${bi ? `<img class="shopIc" src="${bi.src}" alt="">` : ''}<b>${bi ? '' : '📕 '}${m.name}</b><small>${kindText(m)}・ST${m.st}　${el}</small><span>${p.toLocaleString()}G</span>`);
      b.onclick = () => teach(mid, p);
      box.append(b);
    }
    // 本と 道具の 絵は ショップを ひらいたときに 読む
    const keys = BOOKS.map(([k]) => bookKey(k)).concat(TOOLS.map(t => 'icon/tool_' + t.id)).filter(k => !Art.img(k));
    if (keys.length && !open.loading) { open.loading = true; Art.need(keys).then(() => { open.loading = false; if ($('shop').classList.contains('on') && keys.some(k => Art.img(k))) { const y = window.scrollY; open(); window.scrollTo(0, y); } }); }

    // キラキラ衣装
    if (META.AVATARS.some(a => a.gem && Art.img(a.key))) { const g = Game.el('button', 'shopItem gemShop', '<b>💎 キラキラ衣装コーナー</b><small>宝石の衣装を 買って カードを 自慢しよう</small><span>見る ▶</span>'); g.onclick = () => { Sfx.play('tap'); Meta.profile('looks'); }; box.append(g); }
    Game.show('shop');
  }

  // 本を 買って だれに おしえるか えらぶ（えらんでから お金を はらう）
  function teach(mid, price, after) {
    Sfx.play('tap');
    const m = DATA.MOVES[mid], box = $('extBox'); box.innerHTML = '';
    const back = Game.el('button', 'small topClose', '← もどる'); back.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(back);
    box.append(Game.el('h3', '', `📕 ${m.name}`));
    box.append(Game.el('p', 'shopNote', `${kindText(m)}・ST${m.st}　（${price}G）<br>おしえる なかまを えらんでね。5つめの 技に なるよ。<br><small>もう 本の 技を おぼえている なかまは、前の 本の 技を わすれて 入れかわる</small>`));
    const ids = Object.keys(S().dex).filter(id => canLearn(id, mid)).sort((a, b) => (S().team.includes(b) - S().team.includes(a)) || S().dex[b].lv - S().dex[a].lv);
    if (!ids.length) box.append(Game.el('p', 'shopNote', m.el ? `${DATA.ELEMENTS[m.el].name}の なかまが いない（または みんな もう おぼえている）` : 'おしえられる なかまが いない'));
    const list = Game.el('div', 'bookList');
    for (const id of ids) {
      const sp = DATA.species(id), d = S().dex[id], old = d.book && DATA.MOVES[d.book];
      const c = Game.el('button', 'bookMate', `<img src="${Art.thumb(Art.myURL(id))}" loading="lazy" alt=""><b>${sp.name}</b><small>Lv${d.lv}${S().team.includes(id) ? '・チーム' : ''}${old ? `<br>いま：📕${old.name}` : ''}</small>`);
      c.onclick = () => {
        if (old && !confirm(`${sp.name}は「${old.name}」を わすれて「${m.name}」を おぼえる。いい？`)) return;
        if (!pay(price)) return;
        d.book = mid; if (after) after();
        Game.save(); Sfx.play('win'); box.classList.remove('on');
        Game.toast(`${sp.name}は「${m.name}」を おぼえた！`); open();
      };
      list.append(c);
    }
    box.append(list);
    box.classList.add('on'); box.scrollTop = 0;
  }

  window.Shop = { open, TOOLS, BOOKS, daily, bookPrice };
})();
