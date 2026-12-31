// Everything the game knows: the buildings that drive, and the thirty-six places to leave them.
// Lengths are in blocks: 1 = 11 metres.  w across, l nose to tail, h up.  sway: how far the top swings, hz: how fast, lim is always 1.
export const B = {
  biru:   { n: 'ふつうのビル', h: 5.2, w: 2.3, l: 3.2, fl: 14, grip: 1, turn: 2.5, roll: 1, sway: .56, hz: .95, m: 1, mul: 1, d: '駅前にあった十四階建て。まだ、ローンが残っている。', st: 0 },
  konbini:{ n: 'コンビニ', h: 1.15, w: 2.6, l: 2.9, fl: 1, grip: 1.25, turn: 3.1, roll: 1.1, sway: .10, hz: 2.6, m: .35, mul: .8, d: '小まわりが、きく。走りながら、おでんも買える。', st: 3 },
  ie:     { n: '一軒家', h: 1.9, w: 2.2, l: 2.5, fl: 2, grip: 1.1, turn: 3.2, roll: .9, sway: .22, hz: 2.0, m: .3, mul: .85, d: '軽くて、よくすべる。三十五年ローン。', st: 8 },
  gakko:  { n: '学校', h: 2.4, w: 2.4, l: 5.4, fl: 4, grip: 1, turn: 1.75, roll: 1, sway: .24, hz: 1.7, m: .9, mul: 1.15, d: 'とにかく、長い。曲がるときは、遠足のつもりで。', st: 15 },
  mansion:{ n: 'マンション', h: 6.2, w: 2.0, l: 4.3, fl: 16, grip: 1, turn: 2.0, roll: 1, sway: .66, hz: .85, m: 1.2, mul: 1.25, d: '百二十世帯。洗濯物は、とりこんでから。', st: 24 },
  office: { n: 'オフィスビル', h: 9.2, w: 2.5, l: 3.5, fl: 25, grip: 1.05, turn: 2.3, roll: .95, sway: .80, hz: .66, m: 1.6, mul: 1.5, d: '二十五階、総ガラス張り。会議は、続いている。', st: 34 },
  shiro:  { n: 'お城', h: 4.6, w: 3.5, l: 3.7, fl: 5, grip: 1.15, turn: 2.1, roll: 1.15, sway: .45, hz: 1.1, m: 1.8, mul: 1.35, d: '築四百年。まさか、走るとは。', st: 45 },
  tower:  { n: '巨大タワー', h: 14.5, w: 2.5, l: 2.5, fl: 3, grip: .95, turn: 2.6, roll: .9, sway: 1.0, hz: .46, m: 1.1, mul: 1.9, d: '高さ、百六十メートル。ハンドルは、そっと切ること。', st: 57 },
  pyramid:{ n: 'ピラミッド', h: 3.0, w: 4.5, l: 4.5, fl: 0, grip: .7, turn: 1.7, roll: .55, sway: .04, hz: 3, m: 4, mul: 1.4, d: '四千五百年ぶりに、動いた。止まる気は、ない。', st: 70 },
  toshi:  { n: '移動式都市', h: 7.6, w: 4.7, l: 6.4, fl: 20, grip: 1, turn: 1.45, roll: .8, sway: .55, hz: .7, m: 6, mul: 1.8, d: '人口、二万人。市長も、乗っている。', st: 84 },
};
export const BK = Object.keys(B);
// ground: how well tyres hold, gravity
export const AREAS = [
  { k: 'eki', n: '駅前', look: 'day', mu: 1, g: 1, song: 'a1', d: '免許をとったばかりの、ビルへ。' },
  { k: 'rittai', n: '立体駐車場', look: 'dusk', mu: 1, g: 1, song: 'a2', d: '高さ制限は、もう意味がない。' },
  { k: 'minato', n: '夜の港', look: 'night', mu: .88, g: 1, song: 'a3', d: '海に落ちると、保険がきかない。' },
  { k: 'kita', n: '北国', look: 'snow', mu: .20, g: 1, song: 'a4', d: 'ブレーキは、気休め。' },
  { k: 'tensai', n: '天災', look: 'storm', mu: .8, g: 1, song: 'a5', d: 'それでも、停める。' },
  { k: 'tsuki', n: '月面', look: 'moon', mu: .42, g: .165, song: 'a6', d: '重さは、六分の一。慣性は、そのまま。' },
];
// start/slot: [x, z, heading in degrees] (0 looks up the screen, 90 to the right).  nb: parked neighbours, by side of the slot (L R F B) or placed.
// b: the open ground, with the town around it.  land: only these rectangles are solid, the rest is a long way down.
// wall: [x, z, w, d, h, kind].  deck: [x0, z0, x1, z1, y] or a ramp [x0, z0, x1, z1, ySouth/West, yNorth/East, 'z'|'x'].
export const STAGES = [
  // 駅前
  { n: 'はじめての駐車', s: '引っぱって、はなす', start: [0, 15, 0], slot: [0, -5, 0], b: [-10, -13, 10, 21], par: 2 },
  { n: 'おとなりさん', s: '両どなりに、当てない', start: [2.5, 16, 0], slot: [-1, -7, 0], nb: [['L', 'biru'], ['R', 'konbini']], b: [-11, -14, 11, 22], par: 2 },
  { n: '直角に、入れる', s: '走りながら、左右に引く', start: [-6, 17, 0], slot: [6, -6, 90], nb: [['L', 'ie'], ['R', 'biru']], b: [-12, -15, 13, 23], par: 3 },
  { n: '縦列駐車', s: '前と後ろは、他人のビル', start: [-1.5, 18, 0], slot: [4.6, -6, 0], nb: [['F', 'biru'], ['B', 'mansion']], b: [-7, -20, 9, 24], par: 3 },
  { n: 'うしろへ、まいります', s: '前へ引っぱると、バックする', start: [0, -9, 0], slot: [0, 11, 0], nb: [['L', 'mansion'], ['R', 'ie']], b: [-11, -16, 11, 18], par: 2 },
  { n: '裏通りのS字', s: '急に曲がると、上がゆれる', start: [-6.5, 21, 0], slot: [6.5, -15, 0], nb: [['L', 'konbini']], wall: [[-5, 9, 13, 1.4, 1.3, 'wall'], [5, -3, 13, 1.4, 1.3, 'wall']], b: [-12, -21, 12, 26], par: 4 },
  // 立体駐車場
  { n: '坂をのぼる', s: '勢いが、足りないと戻る', start: [0, 18, 0], slot: [0, -9, 0], deck: [[-5, 0, 5, 9, 0, 2.2, 'z'], [-10, -16, 10, 0, 2.2]], nb: [['L', 'ie'], ['R', 'konbini']], b: [-12, -18, 12, 24], par: 2 },
  { n: 'となりの屋上へ', s: '助走をつけて、飛ぶ', start: [0, 22, 0], slot: [0, -13, 0], deck: [[-6, 9, 6, 26, 2.2], [-5, 5, 5, 9, 2.2, 3.0, 'z'], [-8, -19, 8, .5, 1.6]], void: 1, land: [], b: [-12, -20, 12, 28], drop: 'pit', par: 2 },
  { n: 'まがる坂', s: '坂の上は、すぐ左', start: [7, 19, 0], slot: [-8, -8, 270], deck: [[3, 2, 11, 11, 0, 2.2, 'z'], [-13, -14, 11, 2, 2.2]], nb: [['L', 'biru']], b: [-14, -16, 13, 25], par: 3 },
  { n: '屋上の、はしっこ', s: '手すりは、工事中', start: [0, 18, 0], slot: [0, -11, 0], deck: [[-7, -13.6, 7, 23, 3.4]], land: [], void: 1, drop: 'pit', b: [-13, -20, 13, 26], par: 2 },
  { n: '回る床', s: '回っている間に、のって出る', start: [0, 19, 0], slot: [10.5, 0, 90], spin: [0, 0, 5.4, .62], nb: [['L', 'ie'], ['R', 'ie']], b: [-10, -10, 15, 25], par: 3 },
  { n: '最上階、空車あり', s: '三つの坂を、つなぐ', start: [-8, 21, 0], slot: [0, -17, 90], deck: [[-12, 6, -4, 14, 0, 2, 'z'], [-12, -2, -4, 6, 2], [-4, -2, 4, 6, 2, 4, 'x'], [4, -9, 12, 6, 4], [4, -13, 12, -9, 4], [-9, -21, 12, -13, 4]], land: [[-13, 14, 13, 27]], void: 1, drop: 'pit', nb: [], b: [-14, -23, 14, 27], par: 5 },
  // 夜の港
  { n: '岸壁', s: '白線のむこうは、海', start: [-3, 18, 0], slot: [2, -10, 0], land: [[-12, -13, 12, 24]], void: 1, drop: 'sea', nb: [['L', 'konbini']], b: [-12, -13, 12, 24], par: 2 },
  { n: 'コンテナ通り', s: '通れる幅は、ぎりぎり', start: [-8, 21, 0], slot: [8, -12, 0], wall: [[-1, 12, 3, 12, 1.6, 'cont'], [-10.6, 2, 3, 3, 1.6, 'cont'], [1.2, -2.5, 3, 9, 1.6, 'cont'], [10.8, 7, 2.4, 3, 1.6, 'cont']], nb: [['R', 'ie']], b: [-12, -18, 13, 26], par: 4 },
  { n: 'フェリーに乗る', s: '船は、待ってくれない', start: [0, 20, 0], slot: [0, -10, 0], land: [[-11, 2, 11, 26]], ferry: { r: [-5, -15, 5, 2], a: [5.5, 0], T: 7 }, void: 1, drop: 'sea', b: [-13, -16, 13, 26], par: 2 },
  { n: '跳ね橋', s: '橋は、上がったまま', start: [0, 25, 0], slot: [3.5, -15, 0], land: [[-9, 11, 9, 30], [-10, -21, 10, -1]], deck: [[-4, 5.5, 4, 12, 0, 1.6, 'z']], void: 1, drop: 'sea', nb: [['L', 'mansion']], b: [-11, -21, 11, 30], par: 3 },
  { n: 'クレーンの下', s: 'ゆれる荷物を、よけて', start: [0, 21, 0], slot: [0, -13, 0], mov: [{ x: 0, z: 8, w: 4.6, d: 1.7, h: 2.4, ax: 6.2, az: 0, T: 4.4, k: 'load' }, { x: 0, z: -2, w: 4.6, d: 1.7, h: 2.4, ax: 6.2, az: 0, T: 3.6, p: 2.2, k: 'load' }], nb: [['L', 'biru'], ['R', 'biru']], b: [-12, -19, 12, 26], par: 2 },
  { n: '台船の、縦列', s: 'ゆれる船の、すきまへ', start: [-4, 21, 0], slot: [5, -9, 0], land: [[-10, 6, 10, 26]], deck: [[-8, -20, 8, 6.4, .02]], bob: 1, void: 1, drop: 'sea', nb: [['F', 'konbini'], ['B', 'ie']], b: [-12, -20, 12, 26], par: 3 },
  // 北国
  { n: '氷上駐車', s: '早めに、はなす', start: [0, 18, 0], slot: [0, -8, 0], b: [-13, -18, 13, 24], par: 2 },
  { n: '氷の、直角', s: '横を向いて、すべる', start: [-7, 17, 0], slot: [6, -6, 90], nb: [['L', 'ie'], ['R', 'konbini']], b: [-14, -16, 14, 23], par: 3 },
  { n: '雪だるま通り', s: '町内会の、力作です', start: [0, 21, 0], slot: [0, -14, 0], prop: [['yuki', -3, 9], ['yuki', 3.4, 6], ['yuki', 0, 0], ['yuki', -5, -3], ['yuki', 4.6, -6], ['yuki', -2.8, -9]], b: [-12, -19, 12, 26], par: 3 },
  { n: '氷の、縦列', s: '止まるのは、壁ではなく線', start: [-3, 20, 0], slot: [6, -6, 0], nb: [['F', 'biru'], ['B', 'biru']], b: [-12, -20, 11, 26], par: 4 },
  { n: '除雪車が、通ります', s: 'むこうに、悪気はない', start: [0, 20, 0], slot: [0, -11, 0], mov: [{ x: 0, z: 5, w: 3, d: 1.6, h: 1.3, ax: 9, az: 0, T: 9, k: 'plow' }, { x: 0, z: -4, w: 3, d: 1.6, h: 1.3, ax: 9, az: 0, T: 7, p: 3, k: 'plow' }], nb: [['L', 'konbini'], ['R', 'ie']], b: [-13, -18, 13, 26], par: 2 },
  { n: 'ジャンプ台の、ふもと', s: 'もう、止まらない', start: [0, 25, 0], slot: [0, -14, 0], deck: [[-5, 18, 5, 30, 4.2], [-5, 6, 5, 18, 4.2, .4, 'z'], [-5, 4, 5, 6, .4, .9, 'z']], b: [-12, -21, 12, 30], par: 2 },
  // 天災
  { n: '強風', s: '風は、右から左へ', start: [4, 19, 0], slot: [0, -9, 0], wind: [-3.1, 0, .35], nb: [['L', 'biru']], b: [-13, -17, 13, 25], par: 2 },
  { n: '地震', s: 'ゆれの、合間に', start: [0, 18, 0], slot: [0, -9, 0], quake: 1, nb: [['L', 'biru'], ['R', 'mansion']], b: [-12, -17, 12, 24], par: 3 },
  { n: '台風の、目', s: '風むきが、回っていく', start: [-6, 19, 0], slot: [6, -9, 45], wind: [3.4, 0, .3, .55], nb: [['R', 'ie']], b: [-13, -17, 13, 25], par: 3 },
  { n: '地割れ', s: '落ちるか、飛ぶか', start: [0, 23, 0], slot: [-3, -14, 0], land: [[-12, 8, 12, 28], [-12, -20, 12, 3.4]], deck: [[-4, 7.8, 4, 11.4, 0, .9, 'z', 1]], quake: .5, void: 1, drop: 'pit', nb: [['R', 'biru']], b: [-12, -20, 12, 28], par: 3 },
  { n: '竜巻', s: '近づくと、もっていかれる', start: [0, 21, 0], slot: [0, -14, 0], twist: { x: 0, z: 1, r: 8, f: 11, ax: 6, T: 8 }, nb: [['L', 'ie'], ['R', 'ie']], b: [-13, -20, 13, 26], par: 3 },
  { n: '噴火', s: '赤い丸に、岩が落ちる', start: [0, 21, 0], slot: [0, -13, 0], rocks: 1.0, nb: [['L', 'mansion'], ['R', 'shiro']], b: [-12, -20, 12, 26], par: 2 },
  // 月面
  { n: '月面駐車', s: '軽いのに、止まらない', start: [0, 18, 0], slot: [0, -9, 0], b: [-14, -18, 14, 24], par: 2 },
  { n: 'クレーター', s: 'くぼみに、のまれる', start: [-7, 20, 0], slot: [6, -11, 0], bowl: [[0, 4, 6.4, 1.7]], nb: [['L', 'ie']], b: [-14, -18, 14, 26], par: 3 },
  { n: 'ふわりと、飛ぶ', s: 'いちど浮いたら、しばらく下りない', start: [0, 25, 0], slot: [0, -19, 0], land: [[-9, 10, 9, 30], [-9, -34, 9, -8]], deck: [[-4, 9.8, 4, 14, 0, 1.0, 'z']], void: 1, drop: 'space', b: [-12, -34, 12, 30], par: 2 },
  { n: '宇宙港', s: '手すりは、ない。空気も、ない', start: [-6, 19, 0], slot: [6, -9, 90], land: [[-10, -2, -2, 24], [-10, -13, 11, -2]], void: 1, drop: 'space', b: [-13, -16, 13, 26], par: 4 },
  { n: 'ブラックホール', s: '止まると、すわれる', start: [-6, 20, 0], slot: [6, -11, 0], hole: { x: 0, z: 4, r: 1.7, f: 26 }, nb: [['R', 'konbini']], b: [-14, -18, 14, 26], par: 3 },
  { n: '最後の、一台分', s: '宇宙で、いちばんせまい', start: [0, 28, 0], slot: [0, -19, 0], m: .55, wall: [[-7, 14, 9, 1.6, 1.4, 'rock'], [7, 4, 9, 1.6, 1.4, 'rock'], [-7, -6, 9, 1.6, 1.4, 'rock']], nb: [['L', 'toshi'], ['R', 'pyramid']], b: [-12, -26, 12, 34], par: 4 },
];
export const areaOf = (i) => AREAS[(i / 6) | 0], SN = STAGES.length;
export const GRADE = [[0, '違反駐車', 0], [1, '駐車', 1], [5200, '名駐車', 2], [7600, '神駐車', 3]];
export const starsOf = (q) => (q >= 7600 ? 3 : q >= 5200 ? 2 : 1);
// 修理費 is counted in 万円
export const yen = (m) => { m = Math.round(m); if (m < 1) return '0円'; const o = Math.floor(m / 10000), r = m % 10000; return (o ? `${o}億` : '') + (r ? `${r.toLocaleString('ja-JP')}万` : '') + '円'; };
export const BUDGET = 100000;
// what they call you, by stars
export const RANKS = [[0, '仮免許'], [4, '若葉マーク'], [12, 'ビル持ち'], [24, '優良運転者'], [38, '縦列の鬼'], [54, '一級ビル運転士'], [72, '伝説の誘導員'], [90, '街を動かす者'], [108, '駐車神']];
export const rankOf = (n) => { let r = 0; RANKS.forEach((x, i) => { if (n >= x[0]) r = i; }); return r; };
export const stars = (s) => Object.values(s.st).reduce((a, x) => a + (x.s || 0), 0);
export const cleared = (s, a) => { let n = 0; for (let i = a * 6; i < a * 6 + 6; i++) if (s.st[i]?.s) n++; return n; };
export const areaOpen = (s, a) => a === 0 || cleared(s, a - 1) >= 4;
export const openB = (s, k) => stars(s) >= B[k].st;
export const ACH = [
  ['first', 'はじめての駐車', 'ビルを、1棟 停める', (s) => s.parks >= 1], ['one', '一発で、停めた', '1回の操作だけで駐車する', (s) => s.one >= 1], ['perf', '寸分たがわず', '完璧な駐車をする', (s) => s.perf >= 1], ['perf10', '定規、いらず', '完璧な駐車を 10回', (s) => s.perf >= 10],
  ['drift', '横から、失礼', 'すべったまま駐車する', (s) => s.din >= 1], ['drift50', '横が、正面', '合計 1キロ すべる', (s) => s.drift * 11 >= 1000], ['angle', '直角ドリフト', '90度ちかく 横を向いてすべる', (s) => s.dmax > 1.35], ['near', '紙一重', 'となりのビルを ギリギリでかわす', (s) => s.near >= 1], ['near30', '塗装の、厚みぶん', 'ギリギリかわす 30回', (s) => s.near >= 30],
  ['clean', '無事故', '修理費 0円で 10回 駐車する', (s) => s.clean >= 10], ['cost', '桁が、ちがう', '1回で 修理費 1億円をこえる', (s) => s.maxCost >= 10000], ['broke', '倒産', '修理費で 会社をつぶす', (s) => s.dead.broke >= 1], ['topple', '横になりました', 'ビルを、倒す', (s) => s.dead.topple >= 1], ['fall', '一階が、上', 'ビルごと、落ちる', (s) => s.dead.fall >= 1], ['hole', '事象の地平面', 'ブラックホールに 吸いこまれる', (s) => s.dead.hole >= 1],
  ['air', '離陸', '2秒以上 空を飛ぶ', (s) => s.air >= 2], ['yuki', '町内会に、謝罪', '雪だるまを 10体 こわす', (s) => s.yuki >= 10], ['cars', '踏んでは、いない', '小さな車を 200台 はじく', (s) => s.cars >= 200], ['kana', '免許皆伝', 'すべての場所を ひらく', (s) => areaOpen(s, 5)], ['all', 'どこでも、停まる', '36の駐車場を ぜんぶクリア', (s) => Object.values(s.st).filter((x) => x.s).length >= 36], ['s3', '神は、細部に停まる', '星3つを 12か所', (s) => Object.values(s.st).filter((x) => x.s >= 3).length >= 12],
  ['tower', '百六十メートルの、度胸', '巨大タワーで 駐車する', (s) => s.by.tower >= 1], ['pyr', '王の、縦列', 'ピラミッドで 駐車する', (s) => s.by.pyramid >= 1], ['city', '市長、着きました', '移動式都市で 駐車する', (s) => s.by.toshi >= 1], ['god', '全制覇', '星を ぜんぶ集める', (s) => stars(s) >= 108],
];
// one lot a day, the same for everybody
const RULES = [['いつもの道が、いつもの速さではない', {}], ['今日は、全部凍っている', { ice: 1 }], ['今日は、風が強い', { wind: 2.6 }], ['今日は、左から風', { wind: -2.6 }]];
export function dailyInfo(d = new Date()) { const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const ok = [1, 2, 3, 4, 6, 8, 12, 16, 19, 20, 22, 24, 25, 26, 30, 31, 33]; const stage = ok[h % ok.length], a = (stage / 6) | 0; const b = ['konbini', 'ie', 'gakko', 'mansion', 'office', 'shiro', 'pyramid', 'biru'][(h >>> 8) % 8]; let r = (h >>> 14) % 4; if (a === 3 || a === 5) r = r % 2 ? 0 : 2; return { key, stage, b, rule: RULES[r][0], mod: RULES[r][1], seed: h % 9999 }; }
export const WHY = { topple: ['倒壊', '曲がりすぎました'], fall: ['落下', '白線の、むこう側へ'], hole: ['消失', '近づきすぎました'], broke: ['倒産', '修理費が 10億円を こえました'], tow: ['レッカー移動', '4回とも、わくの外でした'], time: ['時間ぎれ', '閉館の時間です'] };
