// ショップ：道具（Lv5まで）・技伝授本・日替わり
(() => {
  const $ = id => document.getElementById(id);
  const S = () => Game.S;

  // 道具。lv() は いまの Lv（1〜5）。price[n] は Lv n に 上げる ねだん
  const TOOLS = [
    { id: 'drill', name: 'ドリル', ic: '🪛', lv: () => S().up.drill || 1, set: n => S().up.drill = n,
      price: [0, 0, 300, 1500, 4000, 9000], text: n => `ドリルが 太くなる（Lv${n}）` },
    { id: 'hammer', name: 'ハンマー', ic: '🔨', lv: () => S().up.hammer || 1, set: n => S().up.hammer = n,
      price: [0, 0, 300, 1500, 4000, 9000], text: n => `化石が 傷つきにくくなる（Lv${n}）` },
    { id: 'time', name: 'クリーニング時間', ic: '⏱', lv: () => (S().up.time || 0) + 1, set: n => S().up.time = n - 1,
      price: [0, 0, 400, 1800, 4500, 10000], text: n => `時間が のびる（+${(n - 1) * 10}秒）` },
    { id: 'radar', name: 'レーダー', ic: '📡', lv: () => S().up.radar || 1, set: n => S().up.radar = n,
      price: [0, 0, 500, 2000, 5000, 10000], text: n => `遠くの 化石まで 反応する（Lv${n}）` },
  ];

  // 技伝授本：[技, ねだん]。属性の ある 技は 同じ 属性の なかまだけ おぼえられる
  const BOOKS = [
    ['shellGuard', 4000], ['inkCloud', 5000], ['stomp', 8000], ['spiralHeal', 9000],
    ['lavaRoar', 12000], ['leafStorm', 12000], ['tidalWave', 12000], ['forestHeal', 14000],
    ['saberFang', 16000], ['infernoRex', 25000], ['greatForest', 25000], ['deepBite', 25000],
  ];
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
    // 技伝授本の セール or ダイヤ
    if (r() < 0.5) {
      const [mid, p] = pick(BOOKS), m = DATA.MOVES[mid];
      out.push({ id: 'book', name: `📕 ${m.name}の 本（3わりびき）`, text: kindText(m), price: Math.round(p * 0.7 / 100) * 100, book: mid });
    } else out.push({ id: 'gems', name: '💎 ダイヤ 30こ', text: 'ガチャに 使える', price: 4000, buy: () => { S().gems = (S().gems || 0) + 30; return 'ダイヤを 30こ 手に入れた！'; } });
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
        if (it.book) return teach(it.book, it.price, () => { S().shopDay.got[it.id] = 1; });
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
      const b = Game.el('button', 'shopItem', `<b>${t.ic} ${t.name} <em class="tlv">${'■'.repeat(n)}${'□'.repeat(5 - n)}</em></b><small>${max ? 'さいこう Lv5！' : 'Lv' + n + ' → ' + t.text(n + 1)}</small><span>${max ? 'MAX' : t.price[n + 1] + 'G'}</span>`);
      b.disabled = max;
      b.onclick = () => { if (!pay(t.price[n + 1])) return; t.set(n + 1); Game.save(); Sfx.play('found'); Game.toast(`${t.name}が Lv${n + 1} に なった！`); if (window.Meta) Meta.check(); open(); };
      box.append(b);
    }

    // 技伝授本
    sec(box, '📕 技伝授本', 'なかま 1体に 5つめの 技を おしえる');
    for (const [mid, p] of BOOKS) {
      const m = DATA.MOVES[mid];
      const el = m.el ? `${Art.icon('el_' + m.el)}${DATA.ELEMENTS[m.el].name}の なかまだけ` : 'だれでも';
      const b = Game.el('button', 'shopItem book', `<b>📕 ${m.name}</b><small>${kindText(m)}・ST${m.st}　${el}</small><span>${p}G</span>`);
      b.onclick = () => teach(mid, p);
      box.append(b);
    }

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
      const c = Game.el('button', 'bookMate', `<img src="${d.shiny && d.useShiny !== false ? Art.shinyURL(id) : Art.creatureURL(id)}" alt=""><b>${sp.name}</b><small>Lv${d.lv}${S().team.includes(id) ? '・チーム' : ''}${old ? `<br>いま：📕${old.name}` : ''}</small>`);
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

  window.Shop = { open, TOOLS, BOOKS, daily };
})();
