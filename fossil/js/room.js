// 博物館の 展示室：ふっかつした恐竜と かざりを 好きな 場所に おく。ランキングの 友だちにも 見せられる
(function () {
  const $ = id => document.getElementById(id);
  const MAX_D = 6, MAX_I = 10;
  // もようがえ（背景）。絵（bg/room_*）が 来るまでは alt の 背景を つかう。★ならびは かえない（番号で 友だちに 送る）。ふやすときは うしろに
  const THEMES = [
    { id: 'hall', name: 'いつもの 博物館', alt: 'bg/museum', price: 0 },
    { id: 'jungle', name: 'ジャングル温室', alt: 'bg/forest', price: 2000 },
    { id: 'aqua', name: '海の トンネル', alt: 'bg/coast', price: 2000 },
    { id: 'lava', name: 'ようがん どうくつ', alt: 'bg/volcano', price: 3000 },
    { id: 'ice', name: '氷の きゅうでん', alt: 'bg/glacier', price: 3000 },
    { id: 'night', name: '夜の 博物館', alt: 'bg/ranking', price: 4000 },
    { id: 'space', name: '星空ドーム', alt: 'bg/crater', medal: 6 },
    { id: 'palace', name: '黄金の おうかん広間', alt: 'bg/profile', medal: 12 },
  ];
  // かざり。w：大きさ（部屋の よこはばの ％）
  const ITEMS = [
    { id: 'rope', name: 'ロープの さく', em: '🚧', w: 24, price: 0 },
    { id: 'plant', name: '大きな 葉っぱ', em: '🪴', w: 17, price: 0 },
    { id: 'ammonite', name: 'アンモナイト台', em: '🐚', w: 16, price: 0 },
    { id: 'bench', name: '木の ベンチ', em: '🪑', w: 24, price: 300 },
    { id: 'lamp', name: 'スポットライト', em: '💡', w: 14, price: 300 },
    { id: 'sign', name: 'あんない板', em: '🪧', w: 14, price: 300 },
    { id: 'globe', name: 'ちきゅうぎ', em: '🌍', w: 15, price: 500 },
    { id: 'telescope', name: 'ぼうえんきょう', em: '🔭', w: 18, price: 500 },
    { id: 'books', name: '本だな', em: '📚', w: 22, price: 500 },
    { id: 'rug', name: '足あと じゅうたん', em: '🐾', w: 34, price: 800, flat: true },
    { id: 'nest', name: 'たまごの す', em: '🥚', w: 20, price: 800 },
    { id: 'skull', name: '恐竜の 頭骨台', em: '💀', w: 22, price: 1000 },
    { id: 'amber', name: 'こはくの ランプ', em: '🟠', w: 13, price: 1000 },
    { id: 'crystal', name: 'クリスタルの 山', em: '💠', w: 20, price: 1500 },
    { id: 'aquarium', name: '古代魚の 水そう', em: '🐟', w: 26, price: 1500 },
    { id: 'volcano', name: 'もくもく 火山', em: '🌋', w: 24, price: 2000 },
    { id: 'fountain', name: '恐竜の ふんすい', em: '⛲', w: 28, price: 3000 },
    { id: 'chest', name: '宝の はこ', em: '🧰', w: 19, price: 3000 },
    { id: 'meteor', name: '光る いんせき', em: '☄️', w: 20, medal: 2 },
    { id: 'flag', name: 'チャンピオンの はた', em: '🚩', w: 17, medal: 3 },
    { id: 'trophy', name: '黄金の トロフィー', em: '🏆', w: 17, medal: 5 },
    { id: 'goldrex', name: '黄金の ティラノ像', em: '🦖', w: 30, medal: 10 },
  ];
  window.ROOM_ART = ['icon/menu_weekly', 'icon/menu_room', 'icon/medal_challenge', 'chara/arena_master'];
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const spIds = () => DATA.SPECIES.map(s => s.id).sort();
  // 部屋：t＝もよう、d＝恐竜 [id, x, y, 左右]、i＝かざり [番号, x, y, 左右]。x・y は 0〜63
  function X() { const x = Ext.X(); x.room = x.room || { t: 0, own: {}, d: [], i: [[0, 32, 36, 0], [1, 8, 40, 0], [2, 55, 40, 0]] }; return x.room; }
  const has = (o, own) => o.price === 0 || !!own[o.id];

  // 友だちに 送る 短い 文字（['#r', 文字]）。何も かざっていなければ 送らない
  function pack() {
    const x = Ext.X().room; if (!x || (!x.d.length && !x.touched)) return null;
    const ids = spIds();
    const d = x.d.filter(e => Game.isRevived(e[0])).slice(0, MAX_D).map(([id, a, b, f]) => { const s = Game.S.dex[id], n = ids.indexOf(id) + (s.star >= 6 && s.look !== 'old' ? 512 : 0) + (f ? 1024 : 0) + (s.shiny && s.useShiny !== false ? 2048 : 0); return B64[n >> 6] + B64[n & 63] + B64[a] + B64[b]; });
    const i = x.i.slice(0, MAX_I).map(([n, a, b, f]) => B64[n + (f ? 32 : 0)] + B64[a] + B64[b]);
    return ['#r', B64[x.t] + B64[d.length] + d.join('') + i.join('')];
  }
  function unpack(team) {
    const o = Array.isArray(team) && team.find(x => Array.isArray(x) && x[0] === '#r'); if (!o) return null;
    const s = String(o[1] || ''), v = k => Math.max(0, B64.indexOf(s[k] || 'A')), ids = spIds();
    const r = { t: THEMES[v(0)] ? v(0) : 0, d: [], i: [] }, n = Math.min(MAX_D, v(1)); let k = 2;
    for (let j = 0; j < n && k + 4 <= s.length; j++, k += 4) { const q = v(k) * 64 + v(k + 1), id = ids[q & 511]; if (id) r.d.push([id, v(k + 2), v(k + 3), q & 1024 ? 1 : 0, q & 2048 ? 1 : 0, q & 512 ? 6 : 0]); }
    for (; k + 3 <= s.length && r.i.length < MAX_I; k += 3) { const q = v(k); if (ITEMS[q & 31]) r.i.push([q & 31, v(k + 1), v(k + 2), q & 32 ? 1 : 0]); }
    return r;
  }

  function itemEl(it) {
    const im = Art.img('deco/' + it.id);
    if (im) return Object.assign(Game.el('img'), { src: im.src, alt: it.name, draggable: false });
    return Game.el('span', 'dEm', it.em);
  }
  function setBg(e, t) {
    const T = THEMES[t] || THEMES[0], tag = String(Math.random()); e.dataset.bg = tag;
    const put = im => { if (e.dataset.bg === tag) e.style.backgroundImage = `url(${im.src})`; };
    let main = false; if (T.price !== 0) Art.when('bg/room_' + T.id, im => { main = true; put(im); });
    if (!main) Art.when(T.alt, im => { if (!main) put(im); });
  }
  const artKeys = () => ITEMS.map(i => 'deco/' + i.id);
  // 部屋を 1つ かく。edit があれば うごかせる
  function stage(room, edit) {
    const st = Game.el('div', 'roomStage' + (edit ? ' edit' : ''));
    setBg(st, room.t);
    const place = (e, a) => { e.style.left = a[1] / 63 * 100 + '%'; e.style.top = a[2] / 63 * 100 + '%'; const k = 0.62 + 0.55 * a[2] / 63; e.style.width = e.dataset.w * k + '%'; e.style.zIndex = (e.dataset.flat ? 0 : 100) + a[2]; e.firstChild.style.transform = a[3] ? 'scaleX(-1)' : ''; };
    const add = (kind, a) => {
      const e = Game.el('div', 'rObj ' + kind);
      if (kind === 'dino') { e.dataset.w = 27; const im = Game.el('img'); im.draggable = false; im.src = edit ? Art.myURL(a[0]) : Art.monURL(a[0], a[4], a[5]); e.append(im); e.style.setProperty('--dl', `-${(a[1] * 37 % 30) / 10}s`); }
      else { const it = ITEMS[a[0]]; e.dataset.w = it.w; if (it.flat) e.dataset.flat = 1; e.append(itemEl(it)); }
      place(e, a);
      if (edit) {
        if (edit.sel === a) e.classList.add('sel');
        e.onpointerdown = ev => {
          ev.preventDefault(); const r = st.getBoundingClientRect(), dx = ev.clientX - (r.left + a[1] / 63 * r.width), dy = ev.clientY - (r.top + a[2] / 63 * r.height);
          try { e.setPointerCapture(ev.pointerId); } catch (x) {}
          st.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); e.classList.add('sel'); edit.pick(a, kind);
          e.onpointermove = m => { a[1] = clamp(Math.round((m.clientX - dx - r.left) / r.width * 63), 2, 61); a[2] = clamp(Math.round((m.clientY - dy - r.top) / r.height * 63), 14, 62); place(e, a); };
          e.onpointerup = e.onpointercancel = () => { e.onpointermove = e.onpointerup = e.onpointercancel = null; edit.moved(); };
        };
      }
      st.append(e);
    };
    room.i.forEach(a => ITEMS[a[0]] && add('item', a)); room.d.forEach(a => DATA.species(a[0]) && add('dino', a));
    return st;
  }

  let tab = 'dino', sel = null, selKind = '', wide = false; // wide：えらぶ 欄を 大きく（部屋は 小さく）
  async function open() { sel = null; Game.show('room'); draw(); await Art.need(artKeys()); if ($('room').classList.contains('on')) draw(); }
  const save = () => { X().touched = 1; Game.save(); };
  const medalIcon = () => { const im = Art.img('icon/medal_challenge'); return im ? `<img class="pIco" src="${im.src}" alt="メダル">` : '🏅'; };
  const cost = o => o.medal ? `${medalIcon()}${o.medal}` : `${o.price}G`;
  function buy(o) {
    const ex = Ext.X(), S = Game.S;
    if (o.medal ? (ex.medal || 0) < o.medal : S.gold < o.price) { Sfx.play('bad'); Game.toast(o.medal ? `メダルが たりない（週がわりチャレンジで もらえる）` : 'Gが たりない'); return false; }
    if (!confirm(`「${o.name}」を ${o.medal ? `チャレンジメダル ${o.medal}まい` : o.price + 'G'} で 手に入れる？`)) return false;
    if (o.medal) ex.medal -= o.medal; else S.gold -= o.price;
    X().own[o.id] = Date.now(); S.meta.st.roomBuy = (S.meta.st.roomBuy || 0) + 1; save(); Sfx.play('win'); Game.toast(`「${o.name}」を 手に入れた！`); Meta.check();
    return true;
  }
  function draw() {
    const x = X(); x.d = x.d.filter(a => Game.isRevived(a[0]));
    const box = $('roomBody'), y = (box.querySelector('.roomTray') || {}).scrollTop || 0; box.innerHTML = '';
    $('roomGold').innerHTML = `${Game.S.gold}G　${medalIcon()}${Ext.X().medal || 0}`;
    $('room').classList.toggle('wide', wide);
    const bar = Game.el('div', 'roomBar');
    const drawBar = () => {
      bar.innerHTML = '';
      const w = Game.el('button', 'small roomWide', wide ? '🔽 部屋を 大きく' : '🔼 一覧を 大きく'); w.onclick = () => { Sfx.play('tap'); wide = !wide; draw(); };
      if (!sel) { bar.append(w, Game.el('small', '', `🦖 ${x.d.length}/${MAX_D}　🪴 ${x.i.length}/${MAX_I}<br>ゆびで うごかせるよ`)); return; }
      bar.append(Game.el('small', '', selKind === 'dino' ? DATA.species(sel[0]).name : ITEMS[sel[0]].name));
      const f = Game.el('button', 'small', '↔ はんてん'); f.onclick = () => { Sfx.play('tap'); sel[3] = sel[3] ? 0 : 1; save(); draw(); };
      const r = Game.el('button', 'small', '📦 しまう'); r.onclick = () => { Sfx.play('tap'); const L = selKind === 'dino' ? x.d : x.i; const k = L.indexOf(sel); if (k >= 0) L.splice(k, 1); sel = null; save(); draw(); };
      bar.append(f, r, w); w.textContent = wide ? '🔽' : '🔼'; w.setAttribute('aria-label', wide ? '部屋を 大きく' : '一覧を 大きく');
    };
    box.append(stage(x, { sel, pick: (a, k) => { sel = a; selKind = k; drawBar(); }, moved: save }), bar); drawBar();
    const tabs = Game.el('div', 'tabs roomTabs');
    for (const [k, n] of [['dino', '🦖 恐竜'], ['item', '🪴 かざり'], ['theme', '🖼 もよう']]) { const b = Game.el('button', tab === k ? 'on' : '', n); b.onclick = () => { Sfx.play('tap'); tab = k; draw(); box.querySelector('.roomTray').scrollTop = 0; }; tabs.append(b); }
    const tray = Game.el('div', 'roomTray'); box.append(tabs, tray);
    const spot = n => [10 + (n * 17) % 44, 40 + (n * 7) % 18];
    if (tab === 'dino') {
      const ids = DATA.SPECIES.filter(s => Game.isRevived(s.id)).sort((a, b) => b.grade - a.grade).map(s => s.id);
      if (!ids.length) tray.append(Game.el('p', 'hint', 'ふっかつした 恐竜を かざれるよ'));
      for (const id of ids) {
        const on = x.d.find(a => a[0] === id), c = Game.el('button', 'rCell' + (on ? ' on' : '')), im = Game.el('img'); im.src = Art.thumb(Art.myURL(id)); im.decoding = 'async'; im.loading = 'lazy'; c.append(im, Game.el('small', '', DATA.species(id).name));
        c.onclick = () => { if (on) { x.d.splice(x.d.indexOf(on), 1); if (sel === on) sel = null; } else { if (x.d.length >= MAX_D) { Game.toast(`恐竜は ${MAX_D}体まで`); return; } const a = [id, ...spot(x.d.length), 0]; x.d.push(a); sel = a; selKind = 'dino'; } Sfx.play('tap'); save(); draw(); if (window.Meta) Meta.check(); };
        tray.append(c);
      }
    } else if (tab === 'item') ITEMS.forEach((it, n) => {
      const own = has(it, x.own), on = x.i.find(a => a[0] === n), c = Game.el('button', 'rCell' + (on ? ' on' : '') + (own ? '' : ' buy') + (it.medal ? ' med' : '')); c.append(itemEl(it), Game.el('small', '', it.name)); if (!own) c.append(Game.el('b', 'rPrice', cost(it)));
      c.onclick = () => { if (!own) { if (!buy(it)) return; } else Sfx.play('tap'); if (on) { x.i.splice(x.i.indexOf(on), 1); if (sel === on) sel = null; } else { if (x.i.length >= MAX_I) { Game.toast(`かざりは ${MAX_I}こまで`); draw(); return; } const a = [n, ...spot(x.i.length + 3), 0]; x.i.push(a); sel = a; selKind = 'item'; } save(); draw(); };
      tray.append(c);
    });
    else THEMES.forEach((T, n) => {
      const own = has(T, x.own), c = Game.el('button', 'rCell theme' + (x.t === n ? ' on' : '') + (own ? '' : ' buy') + (T.medal ? ' med' : '')); const v = Game.el('i', 'rThumb'); setBg(v, n); c.append(v, Game.el('small', '', T.name)); if (!own) c.append(Game.el('b', 'rPrice', cost(T)));
      c.onclick = () => { if (!own && !buy(T)) return; Sfx.play('tap'); x.t = n; save(); draw(); };
      tray.append(c);
    });
    tray.scrollTop = y;
  }
  // 友だちの 展示室を 見る（r：ランキングの 行）
  function parse(r) { let t = null; try { t = JSON.parse(r.team || 'null'); } catch (e) {} if (!Array.isArray(t) || Meta.ownedUnpack(t) === 'old') return null; return unpack(t); }
  async function view(r) {
    const room = parse(r); if (!room) { Game.toast('まだ 展示室が ない'); return; }
    await Art.need(artKeys());
    const box = $('detBox'); box.innerHTML = '';
    const b = Game.el('button', 'small topClose', '← もどる'); b.onclick = () => { Sfx.play('tap'); box.classList.remove('on'); }; box.append(b);
    const h = Game.el('h3'); h.textContent = `🏛 ${String(r.name || 'ともだち').slice(0, 8)} の 展示室`;
    box.append(h, stage(room), Game.el('p', 'hint', room.d.map(a => DATA.species(a[0]).name + (a[4] ? '✨' : '')).join('・') || 'まだ 恐竜は いない'));
    box.classList.add('on'); box.scrollTop = 0;
  }
  window.Room = { medalIcon, open, view, pack, unpack, parse, THEMES, ITEMS };
})();
