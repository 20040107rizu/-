// Everything that has a name. Pure data.
export const KINDS = { // sp = metres per second, turn = how fast it can change its mind, r = body radius, n = how many people it counts for under the umbrella, grip = how hard it is to throw off
  kaisha: { n: '会社員', model: ['kaisha', 'kaisha', 'bucho', 'ol'], sp: 5.0, turn: 13, r: .30, n_: 1, grip: 1, pt: 100, d: '定時に出た。傘はない。会議の資料は、もう濡れている。' },
  oba: { n: '全力疾走するおばちゃん', model: ['oba'], sp: 7.7, slow: 3.0, turn: 12, r: .32, n_: 1, grip: 1.5, pt: 150, d: '最初の二秒は、陸上部より速い。二秒しか、もたない。' },
  riku: { n: '陸上部', model: ['riku'], sp: 7.6, turn: 5.2, r: .28, n_: 1, grip: .8, pt: 180, d: 'まっすぐなら誰にも負けない。角には負ける。' },
  sumo: { n: '巨大な力士', model: ['sumo'], sp: 4.0, turn: 5, r: .62, n_: 3, grip: 3.2, pt: 400, d: '一人で三人分。悪気はない。本当に、ない。' },
  inu: { n: '犬', model: ['inu'], sp: 6.8, turn: 17, r: .26, n_: .5, grip: .55, pt: 120, d: '雨やどりのお礼に、中で体をぶるぶるする。' },
  chari: { n: '自転車の人', model: ['chari'], sp: 9.4, turn: 2.6, r: .42, n_: 1, grip: 1, pt: 220, d: '一直線に来る。ベルを鳴らしたら、もう止まれない。' },
  kasao: { n: '傘を持っている人', model: ['kasao'], sp: 5.3, turn: 11, r: .34, n_: 1, grip: 1.2, pt: 260, d: '持っている。さしている。それでも、入りたい。' },
  kyoryu: { n: '巨大な恐竜', model: ['kyoryu'], sp: 5.0, turn: 3, r: 1.35, n_: 6, grip: 99, pt: 5000, d: '六千六百万年ぶりの雨。濡れるのは、いやだ。' },
};
export const KK = Object.keys(KINDS);
export const POWERS = {
  spin: { n: '傘回転アタック', s: '回転', t: 1.5, d: '傘を高速でまわし、まわりを全員はじき飛ばす。', up: ['1.5秒', '2.0秒', '2.5秒・範囲1.3倍'] },
  giant: { n: '巨大化', s: '巨大', t: 5, d: '自分も傘も3倍。人をはね飛ばして走る。', up: ['5秒', '6.5秒', '8秒'] },
  thunder: { n: '雷の威嚇', s: '雷', t: .5, d: '雷を落とし、まわりをしびれさせる。', up: ['2.5秒', '3.5秒', '4.5秒・恐竜にも効く'] },
  fake: { n: '偽物の傘', s: '偽傘', t: 7, d: '道に傘を置く。みんな、そっちへ行く。', up: ['7秒', '9秒', '11秒・最後に破裂'] },
  dummy: { n: '替え玉', s: '替え玉', t: 7, d: '自分そっくりの人形が走り、追っ手を連れていく。', up: ['7秒', '9秒', '2体に増える'] },
};
export const PK = Object.keys(POWERS);
export const UMB = { // r radius, cap how many fit, dur, sp speed, power multiplier for spin throws, col
  vinyl: { n: 'ビニール傘', r: .95, cap: 6, dur: 100, sp: 1, fl: 1, cost: 0, d: 'コンビニで五百円。だれもが欲しがる、透明な屋根。' },
  oritatami: { n: '折りたたみ傘', r: .76, cap: 4, dur: 70, sp: 1.14, fl: 1.1, cost: 150, d: '小さい。入れない。入れたくない人に、おすすめ。' },
  wagasa: { n: '和傘', r: 1.0, cap: 6, dur: 125, sp: .97, fl: 1.55, cost: 400, d: 'まわすために生まれた傘。人もよく飛ぶ。' },
  higasa: { n: 'レースの日傘', r: .84, cap: 5, dur: 60, sp: 1.08, fl: 1.2, bonus: 1.35, cost: 700, d: '雨の日にさすものではない。だから、得点が高い。' },
  golf: { n: 'ゴルフ傘', r: 1.24, cap: 9, dur: 150, sp: .92, fl: .9, cost: 1100, d: '大きい。九人入れる。入れてどうする。' },
  parasol: { n: 'ビーチパラソル', r: 1.62, cap: 12, dur: 190, sp: .84, fl: 1.1, bonus: 1.2, cost: 1700, d: '海から借りてきた。返す予定はない。' },
  koumori: { n: '紳士のこうもり傘', r: .95, cap: 6, dur: 140, sp: 1.05, fl: 1.25, dash: 1.35, cost: 2400, d: '無言でかわし、無言で去る。回避が長い。' },
  kinpaku: { n: '金ぱくの傘', r: 1.0, cap: 7, dur: 120, sp: 1.02, fl: 1.2, bonus: 1.8, bait: 1.4, cost: 4000, d: '目立つ。遠くの人まで、走ってくる。' },
};
export const UK = Object.keys(UMB);
export const WEATHER = {
  yudachi: { n: '夕立', rain: .75, wind: 0, light: 0, night: .15, d: 'すぐやむ、と言われている。' },
  ooame: { n: '大雨', rain: 1, wind: 0, light: 0, night: .45, d: '水たまりが多い。すべります。' , puddle: 1.6 },
  raiu: { n: '雷雨', rain: 1, wind: .3, light: 1, night: .7, d: 'ときどき落ちる。追っ手にも落ちる。' },
  boufu: { n: '暴風雨', rain: 1.1, wind: 1, light: 0, night: .35, d: '傘が、持っていかれます。' },
  yoru: { n: '夜の豪雨', rain: 1.15, wind: .2, light: .3, night: 1, d: '暗い。傘は、よく見える。', bait: 1.15 },
  tenki: { n: 'きつねの嫁入り', rain: .5, wind: 0, light: 0, night: 0, d: '晴れているのに、降っている。', bonus: 1.15 },
};
export const WK = Object.keys(WEATHER);
export const AREAS = {
  ekimae: { n: '駅前', b: ['office', 'office2', 'zakkyo2', 'drug', 'konbini', 'karaoke', 'ramen', 'cafe', 'zakkyo', 'koban', 'pachinko'], park: .06, rank: 0 },
  shoten: { n: '商店街', b: ['yaoya', 'honya', 'hanaya', 'cleaning', 'cafe', 'ramen', 'sento', 'kasaya', 'konbini', 'zakkyo', 'drug'], park: .06, rank: 1 },
  jutaku: { n: '住宅地', b: ['ie', 'ie2', 'apato', 'mansion', 'ie', 'ie2', 'konbini', 'koban', 'cleaning', 'sento'], park: .18, rank: 2 },
  yokocho: { n: '飲み屋横丁', b: ['izakaya', 'ramen', 'karaoke', 'zakkyo', 'izakaya', 'pachinko', 'sento', 'zakkyo2'], park: .03, rank: 3 },
  kaihatsu: { n: '再開発地区', b: ['koji', 'office2', 'office', 'stand', 'koji', 'mansion', 'zakkyo2', 'kasaya'], park: .12, rank: 4 },
};
export const AK = Object.keys(AREAS);
export const BW = { ramen: 6, konbini: 12, drug: 9, yaoya: 6, cafe: 6, izakaya: 6, honya: 6, cleaning: 6, karaoke: 6, zakkyo: 6, zakkyo2: 9, office: 12, office2: 9, mansion: 12, apato: 9, ie: 6, ie2: 6, sento: 12, koban: 6, pachinko: 12, stand: 12, hanaya: 6, kasaya: 6, koji: 12 };
export const EVENTS = {
  taikin: { n: '退勤ラッシュ', s: 'いっせいに、定時です', k: 'kaisha', c: 46, side: 1 }, bukatsu: { n: '部活帰り', s: '隊列を組んで、走ってきます', k: 'riku', c: 16, side: 1 }, sale: { n: 'タイムセール終了', s: 'おばちゃんが、外に出ます', k: 'oba', c: 22, side: 0 },
  keiko: { n: '相撲部屋、全員で外出', s: '道が、せまくなります', k: 'sumo', c: 7, side: 1 }, sanpo: { n: '散歩の時間', s: '犬は、列を守りません', k: 'inu', c: 14, side: 0 }, chari: { n: '自転車の集団', s: 'ベルの音に注意', k: 'chari', c: 9, side: 1 }, kasao: { n: '傘を持っている人たち', s: '持っているのに、来ます', k: 'kasao', c: 12, side: 0 },
};
// waves: what may appear, how many are on the street at the beginning and the end, how long it rains
export const WAVE = (n) => ({ len: n ? 80 + Math.min(40, n * 10) : 95, from: [5, 30, 55, 80][Math.min(n, 3)] + Math.max(0, n - 3) * 15, to: Math.min(230, [62, 110, 155, 200][Math.min(n, 3)] + Math.max(0, n - 3) * 20), sp: 1 + Math.min(.22, n * .05), dino: n ? 34 : 26, dinos: n > 2 ? 2 : 1 });
export const RANKS = [[0, '見習いの相棒'], [60000, '駅前の避難所'], [200000, '入れない人'], [500000, '雨をよぶ者'], [1100000, '商店街の敵'], [2200000, '傘の番人'], [4000000, '低気圧の化身'], [8000000, '降水確率百パーセント'], [15000000, '俺の傘だ']];
export const rankOf = (t) => { let r = 0; RANKS.forEach(([a], i) => { if (t >= a) r = i; }); return r; };

export const PCOST = [0, 120, 400];
export const ACH = [
  ['first', 'はじめての雨', '1回、外に出る', (s) => s.plays >= 1], ['sun1', '雨あがり', 'はじめて晴れ間を見る', (s) => s.waves >= 1], ['sun3', '三度の晴れ間', '1回で、3度晴れさせる', (s) => s.bestWave >= 3], ['near50', '紙一重', 'ギリギリかわしを、通算50回', (s) => s.near >= 50], ['near1k', '当たらない人', 'ギリギリかわしを、通算1,000回', (s) => s.near >= 1000],
  ['fling5', '遠心力', 'ひと振りで、5人を飛ばす', (s) => s.bestFling >= 5], ['fling12', '人間洗濯機', 'ひと振りで、12人を飛ばす', (s) => s.bestFling >= 12], ['full', '満員御礼', '定員いっぱいから、立て直す', (s) => s.over >= 1], ['in10', '相合い傘（大）', '10人と、いっしょに入る', (s) => s.bestIn >= 10], ['sumo', '土俵ぎわ', '力士を、振り落とす', (s) => s.sumo >= 1],
  ['bike', '前方不注意', '自転車を3台、壁にぶつける', (s) => s.bikes >= 3], ['kasa', '持ってるよね', '傘を持っている人と、傘をぶつける', (s) => s.kasa >= 1], ['dino', '紙一重（白亜紀）', '恐竜のひとかみを、かわす', (s) => s.dino >= 1], ['dino20', '恐竜に慣れた', '恐竜のひとかみを、20回かわす', (s) => s.dino >= 20], ['combo40', '雨よりも速く', '連続40', (s) => s.bestCombo >= 40],
  ['umb4', '傘立て', '傘を4本そろえる', (s) => Object.keys(s.umb).length >= 4], ['umb8', '傘屋がひらける', '傘を8本そろえる', (s) => Object.keys(s.umb).length >= 8], ['lost100', '見失われる', '100人を、まく', (s) => s.lost >= 100], ['m3', '三分間の雨', '3分、外にいる', (s) => s.bestT >= 180], ['m5', '五分間の雨', '5分、外にいる', (s) => s.bestT >= 300],
];
const RULES = [['shizuka', '静かな雨', '追っ手は半分。でも、傘もぼろぼろ', { durK: .5, popK: .5 }], ['inu', '犬の日', '追っ手の六割が、犬', { mix: 'inu' }], ['oba', '特売日', 'おばちゃんが、町じゅうにいる', { mix: 'oba' }], ['riku', '大会当日', '陸上部が、全員そろっている', { mix: 'riku' }], ['sumo', '初日', '力士の割合が、とても高い', { mix: 'sumo' }], ['kasao', '全員、傘を持っている', '持っているのに、来る', { mix: 'kasao' }], ['kyou', '恐竜、朝から', '恐竜が、はじめからいる', { dino: 1 }]];
export const dailyInfo = (d = new Date()) => { const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; let h = 7; for (const c of key) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; h = Math.imul(h ^ (h >>> 15), 2654435761) >>> 0; return { key, seed: h, rule: RULES[h % RULES.length], area: AK[(h >>> 5) % AK.length], weather: WK[(h >>> 9) % WK.length] }; };
export const grade = (v) => (v >= 1000000 ? ['快晴', 'この雨は、あなたのものです'] : v >= 500000 ? ['晴れ', '傘が、あなたを選んでいます'] : v >= 250000 ? ['薄日', 'もう、だれも入れません'] : v >= 100000 ? ['くもり', 'なかなか、入れてもらえません'] : v >= 30000 ? ['小雨', '肩が、すこし濡れました'] : ['本降り', '全員、濡れました']);
