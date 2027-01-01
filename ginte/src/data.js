// Halls, seats, people, prizes. Everything a fan would put in a shoebox.
import { VEN, VID } from './venue.js'; import { MEM } from './show.js'; import { SEATS } from './sim.js'; import { rng, clamp } from './rng.js';
export { VEN, VID, MEM, SEATS }; export const GROUP = '夜明けカタパルト';
// venue → song key, unlock, three goals, how far the front and the back row are from the stage
export const LIVE = {
  chika: { s: 'u1', t: '終電まで、あと一曲', need: 0, g: [['n', 20], ['score', 15000], ['both', 4]], z: [2.9, 7.4], tour: '地下二階から、全世界へ', p: '東京・地下二階', lv: .6 },
  house: { s: 'u2', t: '爆音パスポート', need: 1, g: [['n', 25], ['score', 24000], ['maxC', 12]], z: [4, 19], tour: '初ワンマン、はじめました。', p: '名古屋・倉庫街', lv: .8 },
  hall: { s: 'u3', t: 'カーテンコールの向こう', need: 3, g: [['n', 25], ['score', 24000], ['maxH', 3.2]], z: [5.5, 26], tour: '着席推奨（むり）', p: '京都・大きなホール', lv: .9 },
  arena: { s: 'u4', t: '銀色カタパルト', need: 5, g: [['n', 32], ['score', 38000], ['oshi', 6]], z: [8, 44], tour: '銀色カタパルト 発射公演', p: '横浜・海のアリーナ', lv: 1 },
  fes: { s: 'u6', t: '夕立サンダー', need: 8, g: [['n', 20], ['score', 14000], ['nori', 14]], z: [8, 48], tour: '土と汗と夕立フェス', p: '山のふもと', lv: 1.1 },
  dome: { s: 'u5', t: '五万分の一', need: 11, g: [['n', 26], ['score', 30000], ['maxC', 15]], z: [26, 74], tour: '五万人、全員主役', p: '東京・まるい屋根', lv: 1.3 },
  space: { s: 'u7', t: '無重力ラブコール', need: 14, g: [['n', 32], ['score', 28000], ['maxH', 3.3]], z: [10, 46], tour: '大気圏、解散しません', p: '軌道上ステーション', lv: 1.5 },
}; export const LO = Object.keys(LIVE);
export const gText = ([k, v]) => ({ n: `${v}本 つかむ`, score: `${v.toLocaleString('en-US')}点`, both: `両手獲り ${v}回`, maxC: `${v}本 つづけて取る`, maxH: `高さ ${v.toFixed(1)}m で取る`, oshi: `推しカラーを ${v}本`, nori: `拍に合わせて ${v}回 とぶ` })[k];
export const gVal = (r, k) => (k === 'oshi' ? r.cnt.oshi : r[k]); export const gOk = (r, [k, v]) => gVal(r, k) >= v - 1e-6;
// ---- seats
export const SW = [['front', 6], ['fore', 18], ['mid', 22], ['back', 19], ['last', 11], ['side', 12], ['pa', 8], ['kan', 4]]; export const RARE = { front: 3, kan: 3, pa: 2, last: 1, side: 1, fore: 2, mid: 1, back: 1 };
export const draw = (r, luck = 1) => r.weighted(SW.map(([k, w]) => [k, RARE[k] > 2 ? w * luck : w]));
export const seatNo = (v, k, seed) => { const r = rng(seed + 5), f = SEATS[k].f, n = { front: 1, last: '最後' }[k] ?? Math.round(2 + f * 38 + r() * 4); const b = 'ABCDEFGH'[Math.min(7, Math.floor(f * 7))]; return v === 'chika' ? `整理番号 ${Math.round(3 + f * 90 + r() * 10)}番` : v === 'house' ? `${b}ブロック　${Math.round(12 + f * 1400 + r() * 60)}番` : v === 'hall' ? `1階 ${n}列 ${r.int(8, 31)}番` : v === 'fes' ? `${b}ゾーン　${n}列あたり` : v === 'space' ? `第${b}居住区　${n}列 ${r.int(1, 40)}番` : `アリーナ ${b}${r.int(1, 9)}ブロック　${n}列 ${r.int(1, 48)}番`; };
export const seatZ = (v, k) => { const [a, b] = LIVE[v].z; return a + (b - a) * SEATS[k].f; }; export const seatX = (v, k) => (SEATS[k].x ? ({ chika: 2.2, house: 6, hall: 7.5, arena: 11, dome: 15, fes: 12, space: 10 })[v] : 0);
// ---- what is printed on the strips. one line from each of the five in every hall, and the official one
export const MSG = {
  chika: ['地下二階公演　ご来場ありがとうございました', 'きょう来てくれた120人、全員おぼえた。', '狭い。暑い。最高。以上。', 'おなかすいたって言ったらみんな笑った。なんで？', 'この銀テ、リハで切ったのわたしです。', '地下にも、星はあります。'],
  house: ['初ワンマン　爆音パスポート', '声が出なくなるまでが、ワンマンです。', '泣いてない。汗。', 'からあげ2,400個ぶんの愛。', 'うちの畑より広い！', '出国審査は、笑顔だけで結構です。'],
  hall: ['全国ホールツアー　カーテンコールの向こう', '二階の奥の人！　見えてたよ！', '着席推奨って、書いたの私。ごめん。', 'ドレス、三回ふまれた。', '緞帳って「どんちょう」って読むんだって。', '幕が降りても、わたしたちは消えません。'],
  arena: ['銀色カタパルト　発射公演', '取ったな？　それ、一生もんだぞ！', '遠い席ほど、よく見てる。ほんとに。', 'これ、食べられないよ。一応。', '一万七千本ぜんぶに、手を振りました。', '落ちてくる銀を、流星と呼ぶことにします。'],
  fes: ['土と汗と夕立フェス', '雨、呼んだの私！　ごめん！　最高！', '髪が終わった。ライブは始まった。', '屋台、ぜんぶ回った。', 'この土、いい土です。', '雷さまのぶんの席も、あけておきました。'],
  dome: ['五万分の一　ドーム公演', '五万人いても、きみはひとりだけ。', '……泣いた。今日は、泣いた。', 'ドーム弁当、ふたつ食べた。', '地元のみんな、全員きてる。', '五万の灯りを、銀河と呼んでもいいですか。'],
  space: ['無重力ラブコール　軌道上公演', '地球ーーー！　聞こえてるかーーー！', '落ちてこない。銀テが落ちてこない。', '宇宙食、おかわりした。', 'とまと、宇宙でも育つらしい。', 'ただいま。……わたしの、ふるさとに。'],
  enc: ['もう一回だけ'],
  gold: ['', '朱里　直筆サイン', '澪　直筆サイン', 'こがね　直筆サイン', 'わかば　直筆サイン', 'しおん　直筆サイン'],
};
export const TAPES = [...LO.flatMap((v) => MSG[v].map((t, i) => ({ id: v + i, v, c: i - 1, t }))), { id: 'enc0', v: 'enc', c: -1, t: MSG.enc[0] }, ...[1, 2, 3, 4, 5].map((i) => ({ id: 'gold' + i, v: 'gold', c: i - 1, t: MSG.gold[i], au: 1 }))]; export const TAPE = Object.fromEntries(TAPES.map((t) => [t.id, t]));
// ---- what to wear. b: body, perk kept small: skill first
export const WEAR = [
  { id: 'white', n: '無地の白T', d: 'はじめては、だいたいこれ。', top: [.85, .85, .84], sub: [.3, .5, .9], u: null },
  { id: 'oshi', n: '推し色のT', d: '推しカラーが少し増える。', top: 'oshi', sub: [.9, .9, .9], p: { oshi: 1.25 }, u: ['oshiN', 15, '推しカラーを 15本'] },
  { id: 'black', n: 'ツアーT（黒）', d: '背中に会場名。走るのが速い。', top: [.045, .045, .05], sub: 'oshi', p: { run: 1.08 }, prt: 1, u: ['shows', 5, '5公演に 行く'] },
  { id: 'towel', n: 'マフラータオル', d: '拭いて、巻いて、回す。', b: ['m3', 'f1'], top: [.75, .75, .74], sub: 'oshi', p: { combo: 1.15 }, prt: 1, u: ['maxC', 15, '15本 つづけて取る'] },
  { id: 'suit', n: '会社から直行', d: '時間がなかった。手は長く見える。', b: ['m4', 'f3'], top: [.09, .10, .14], sub: [.6, .08, .1], p: { arm: .04 }, u: ['night', 1, '夜8時すぎに 参戦'] },
  { id: 'happi', n: '特攻 法被', d: '背中で語る。押されにくい。', b: ['m5', 'm5'], top: 'oshi', sub: [.95, .95, .92], p: { firm: .5 }, u: ['tapes', 300, 'のべ 300本'] },
  { id: 'jersey', n: '部活のジャージ', d: '高くとべる気がする。とべる。', top: [.10, .16, .48], sub: [.95, .95, .95], p: { jump: 1.05 }, u: ['maxH', 3.4, '高さ 3.4m で取る'] },
  { id: 'neon', n: '蛍光イエロー', d: '二階席からも見つかる。ファンサが少し増える。', top: [.85, 1.1, .08], sub: [.05, .05, .05], p: { fan: 1.3 }, u: ['fansa', 3, 'ファンサを 3回 もらう'] },
  { id: 'stripe', n: 'おとなりさんの服', d: '銀テを人にあげた証。', b: ['m2', 'f2'], top: [.75, .45, .40], sub: [.9, .8, .7], p: { luck: 1.3 }, u: ['give', 5, '銀テを 5回 あげる'] },
  { id: 'foil', n: '全身アルミホイル', d: '銀テに、なった。', top: [1.5, 1.55, 1.65], sub: [1.2, 1.2, 1.3], p: { rain: 1.08 }, u: ['one', 50, '1公演で 50本'] },
  { id: 'rain', n: 'フェスのポンチョ', d: '風に強い。見た目はかっぱ。', top: [.15, .60, .55], sub: [.95, .9, .3], p: { calm: .8 }, u: ['v:fes', 2, '野外フェスで 星2'] },
  { id: 'astro', n: '宇宙作業着', d: '軌道上では、これが正装。', top: [1.0, .42, .08], sub: [.9, .95, 1], p: { jump: 1.03, arm: .02 }, u: ['v:space', 1, '宇宙ライブで 星1'] },
  { id: 'gold', n: '金の法被', d: '直筆を手にした者だけが、まぶしい。', b: ['m5', 'm5'], top: [1.3, .85, .22], sub: [.6, .05, .06], p: { gold: 1.4 }, u: ['gold', 1, '直筆サイン入り金テープを つかむ'] },
  { id: 'legend', n: '古参の黒', d: '何も書いていない。書く必要がない。', top: [.012, .012, .014], sub: [.02, .02, .02], p: { nori: 1.3 }, u: ['stars', 21, '星を 21こ 集める'] },
]; export const WR = Object.fromEntries(WEAR.map((w) => [w.id, w]));
export const BACKT = ['地下二階公演', '初ワンマン', 'ホールツアー', '発射公演', '夕立フェス', 'ドーム公演', '軌道上公演'];
// ---- how long have you been at this
export const FAN = [[0, 'きょうが初現場'], [40, 'にわか（自称）'], [110, 'グッズ列の人'], [220, '最後列の常連'], [380, '前ブロ請負人'], [600, '遠征は日帰り'], [900, '有給は推しのもの'], [1300, '銀テの申し子'], [1800, '出待ちはしない派'], [2500, '現場の生き字引'], [3400, '推しに名前を覚えられた人'], [4600, '古参（公認）'], [6200, 'もはや機材'], [8500, '銀テープ本体']];
export const fanOf = (p) => FAN.reduce((a, f, i) => (p >= f[0] ? i : a), 0);
export const ACH = [
  ['first', 'はじめての一本', '銀テープを つかむ', (s) => s.tapes >= 1], ['ten', '手首に巻くほど', '1公演で 10本', (s) => s.one >= 10], ['thirty', '銀テまみれ', '1公演で 30本', (s) => s.one >= 30], ['sixty', '回収業者', '1公演で 60本', (s) => s.one >= 60], ['k', 'へやが銀色', 'のべ 1,000本', (s) => s.tapes >= 1000],
  ['high', '人類の手', '高さ 3.0m で取る', (s) => s.maxH >= 3], ['higher', 'リングに届く', '高さ 3.5m で取る', (s) => s.maxH >= 3.5], ['sky', '重力に勝った', '高さ 4.0m で取る', (s) => s.maxH >= 4], ['both', '両手に銀', '両手獲りを 10回', (s) => s.both >= 10], ['both2', '二刀流', '両手獲りを 100回', (s) => s.both >= 100],
  ['c10', '止まらない', '10本 つづけて取る', (s) => s.maxC >= 10], ['c30', '誰か止めて', '30本 つづけて取る', (s) => s.maxC >= 30], ['oshi', '一途', '推しカラーを 50本', (s) => s.oshiN >= 50], ['fake', 'それは紙', '紙吹雪を 30回 つかむ', (s) => s.fake >= 30],
  ['fansa', '目が合った', 'ファンサを もらう', (s) => s.fansa >= 1], ['fansa10', '認知', 'ファンサを 10回', (s) => s.fansa >= 10], ['mira', '奇跡', '奇跡のファンサ', (s) => s.miracle >= 1], ['gold', '家宝', '直筆サイン入り金テープ', (s) => s.gold >= 1], ['gold5', '五人ぶんの家宝', '金テープを 5人ぶん', (s) => [1, 2, 3, 4, 5].every((i) => s.col['gold' + i])],
  ['enc', 'もう一回だけ', 'アンコールを 呼ぶ', (s) => s.enc >= 1], ['enc20', '帰る気がない', 'アンコールを 20回', (s) => s.enc >= 20], ['give', 'やさしい世界', '銀テを あげる', (s) => s.give >= 1], ['keep', '俺のだ。', '10回 ゆずらない', (s) => s.keep >= 10], ['both3', '仏と鬼', 'あげるも ゆずらないも 10回', (s) => s.give >= 10 && s.keep >= 10],
  ['seat', '全席制覇', '8種類の席 ぜんぶで参戦', (s) => Object.keys(s.seats).length >= 8], ['front', '最前、引いた', '最前列に 当たる', (s) => s.seats.front], ['pit', '銀テ図鑑 半分', 'テープを 24種', (s) => Object.keys(s.col).length >= 24], ['full', '銀テ図鑑 完成', 'テープを 48種', (s) => Object.keys(s.col).length >= 48], ['world', '全会場制覇', '7会場すべてで 星1', (s) => LO.every((v) => s.st[v])], ['star', '伝説の現場', '星を 21こ', (s) => starN(s) >= 21],
];
export const cnt = (v = 0) => (v & 1) + ((v >> 1) & 1) + ((v >> 2) & 1), starN = (s) => LO.reduce((a, v) => a + cnt(s.st[v]), 0), open = (s, v) => starN(s) >= LIVE[v].need, nextV = (s) => LO.find((v) => open(s, v) && cnt(s.st[v]) < 1) || LO.filter((v) => open(s, v)).sort((a, b) => cnt(s.st[a]) - cnt(s.st[b]))[0];
export const wearVal = (s, k) => (k === 'stars' ? starN(s) : k.startsWith('v:') ? cnt(s.st[k.slice(2)]) : s[k] || 0), owned = (s, w) => !w.u || !!s.wear[w.id];
// ---- one show a day, the same for everybody
const DAY = [['暴風公演', '空調が こわれている。風が 2倍。', { air: 2 }], ['推し一色公演', '色つきは ぜんぶ 推しカラー。', { oshi: 9 }], ['紙吹雪公演', '半分は 紙。よく見て。', { fake: .48 }], ['大放出公演', '発射装置が 止まらない。1.5倍。', { rain: 1.5 }], ['満員電車公演', 'ずっと 押されている。', { push: 2.2 }], ['月面ルール公演', 'からだが 軽い。', { grav: .55 }], ['修羅場公演', 'まわり全員 本気。', { riv: 1.9 }], ['独占公演', 'となりが 全員 欠席。', { riv: .05, rain: .85 }], ['高みの見物公演', '高い位置だけ 点が入る。', { hi: 1 }], ['金の気配公演', '金テープの 確率が 30倍。', { gold: 30 }]];
export const dailyOf = (d = new Date()) => { const key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), r = rng(key * 7 + 3); for (let i = 0; i < 4; i++) r(); const [n, t, x] = r.pick(DAY); return { key, n, d: t, x, v: r.pick(LO), seat: draw(r, 2), seed: r.int(1, 99999) }; };
export const comma = (n) => Math.round(n).toLocaleString('en-US');
