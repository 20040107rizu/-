// Puddings, stages, records. Everything here is a number or a word; nothing draws.
export const STAGES = {
  tokyo:   { name: '東京の夜景', en: 'TOKYO', ev: ['curve', 'work', 'jump', 'storm', 'curve'], g: 1, grip: 1, rain: 1, strike: null, v: 'r_tokyo' },
  snow:    { name: '雪山', en: 'SNOW PASS', ev: ['curve', 'strike', 'work', 'curve', 'strike'], g: 1, grip: .72, rain: 0, strike: 'snow', v: 'r_snow' },
  desert:  { name: '砂漠', en: 'DESERT', ev: ['jump', 'strike', 'wind', 'jump', 'strike'], g: 1, grip: .95, rain: 0, strike: 'weed', v: 'r_desert' },
  sea:     { name: '海上高速道路', en: 'SEA LINE', ev: ['wind', 'strike', 'curve', 'wind', 'storm'], g: 1, grip: .92, rain: .6, strike: 'wave', v: 'r_sea' },
  volcano: { name: '火山', en: 'VOLCANO', ev: ['strike', 'curve', 'jump', 'strike', 'work'], g: 1, grip: 1, rain: 0, strike: 'lava', v: 'r_volcano' },
  space:   { name: '宇宙高速道路', en: 'SPACE', ev: ['jump', 'strike', 'curve', 'jump', 'strike'], g: .5, grip: .9, rain: 0, strike: 'meteor', v: 'r_space' },
};
export const ORDER = ['tokyo', 'snow', 'desert', 'sea', 'volcano', 'space'];

// w: natural frequency (Hz, elasticity) · z: damping · c: how hard inertia pushes it (weight) · hard: resistance to losing its shape · acc: how briskly the loaded car pulls
export const PUDDINGS = {
  purin:  { name: 'カスタードプリン', kana: 'ふつうの、最高傑作', w: 1.18, z: .15, c: 1, hard: 1, acc: 1, mul: 1, R: 1.12, H: 1.5, note: 'すべてのプリンの基準。揺れて、戻る。', need: null },
  tofu:   { name: '豆腐', kana: '絹ごし・一丁', w: 1.75, z: .24, c: .92, hard: .62, acc: 1.05, mul: 1.15, R: 1.1, H: 1.12, note: 'あまり揺れない。ただし、角が欠けやすい。', need: ['dist', 1500, '累計1.5kmを走る'] },
  jelly:  { name: 'ゼリー', kana: 'いちご味', w: 1.5, z: .075, c: .98, hard: 1.7, acc: 1.1, mul: 1.25, R: 1.08, H: 1.4, note: 'いつまでも揺れる。だが、めったに崩れない。', need: ['near', 15, 'ギリギリ回避を累計15回'] },
  kyodai: { name: '巨大プリン', kana: '当社比1.4倍', w: .92, z: .17, c: 1.06, hard: 1.15, acc: .8, mul: 1.5, R: 1.42, H: 1.95, note: '重い。揺れはゆっくりで、大きい。', need: ['best', 12000, '1回で12,000ぷる'] },
  sandan: { name: '三段プリン', kana: '建築基準法、未確認', w: .98, z: .13, c: 1.12, hard: .85, acc: .92, mul: 1.9, R: 1.2, H: 2.25, note: '高い。とにかく高い。', need: ['bestDist', 3000, '1回で3kmを走る'] },
  bucket: { name: 'バケツプリン', kana: '10リットル', w: .84, z: .2, c: 1.1, hard: 1.35, acc: .7, mul: 2.1, R: 1.32, H: 2.1, note: '夢の量。車が、かわいそう。', need: ['saves', 30, '立て直しを累計30回'] },
  gold:   { name: '黄金のプリン', kana: '卵、すべて金', w: 1.12, z: .12, c: 1.14, hard: 1, acc: .85, mul: 3, R: 1.12, H: 1.5, note: '得点3倍。緊張も3倍。', need: ['best', 60000, '1回で60,000ぷる'] },
  legend: { name: '伝説のプッチン前のプリン', kana: 'まだ、出していない', w: 1.05, z: .13, c: .95, hard: 1.1, acc: .95, mul: 2.4, R: 1.1, H: 1.55, note: '容器に守られ、一度だけ耐える。その一度で、プッチンされる。', need: ['allStages', 6, '宇宙高速道路に到達'], cup: 1 },
};
export const PKEYS = Object.keys(PUDDINGS);

export const CAUSE = {
  topple: ['横転', '遠心力に、敗北'], crash: ['追突', '前の車に、直撃'], form: ['自壊', 'ゆれすぎて、限界'], fall: ['落下', '速度が、足りない'], strike: ['直撃', '空から、来た'], spoon: ['完食', 'ごちそうさまでした'],
};
export const TITLES = [[0, '初心者マーク'], [3000, 'おつかい係'], [9000, '安全運転講習生'], [20000, 'プリン輸送員'], [40000, '首都高の甘党'], [75000, '揺れを読む者'], [130000, '慣性の友'], [220000, 'カスタード卿'], [380000, 'プリン首都高 名誉会長']];
export const titleOf = (x) => TITLES.filter((t) => x >= t[0]).pop()[1];
export const ACH = [
  { id: 'first', n: '初配達', t: '1回走る', ok: (s) => s.plays >= 1 }, { id: 'km1', n: '1km 無事', t: '1回で1kmを走る', ok: (s) => s.bestDist >= 1000 }, { id: 'km3', n: '県をまたいだ', t: '1回で3kmを走る', ok: (s) => s.bestDist >= 3000 }, { id: 'km8', n: '大気圏外配達', t: '1回で8kmを走る', ok: (s) => s.bestDist >= 8000 },
  { id: 'save10', n: '復元力', t: '立て直しを累計10回', ok: (s) => s.saves >= 10 }, { id: 'near50', n: '紙一重', t: 'ギリギリ回避を累計50回', ok: (s) => s.near >= 50 }, { id: 'combo8', n: '縫うように', t: '回避を8連続', ok: (s) => s.bestCombo >= 8 }, { id: 'v240', n: '出していい速度ではない', t: '時速240kmに到達', ok: (s) => s.vmax >= 239 },
  { id: 'spoon', n: '食い逃げならぬ、食わせ逃げ', t: 'スプーンの追跡者から逃げきる', ok: (s) => s.escapes >= 1 }, { id: 'eaten', n: 'おいしかったです', t: '追跡者に、すくわれる', ok: (s) => s.bites >= 1 }, { id: 'cherry', n: '正装', t: 'さくらんぼを乗せたまま500m走る', ok: (s) => s.cherryBest >= 500 }, { id: 'jump', n: '空飛ぶ洋菓子', t: 'ジャンプを累計20回', ok: (s) => s.jumps >= 20 },
  { id: 'causes', n: '崩れかた研究家', t: 'ゲームオーバーの原因を5種類見る', ok: (s) => Object.keys(s.deaths).length >= 5 }, { id: 'pud', n: '冷蔵庫、いっぱい', t: 'プリンを8種類そろえる', ok: (s) => PKEYS.every((k) => s.unl[k]) }, { id: 'daily', n: '毎朝の配達', t: '日替わり配達を5日', ok: (s) => Object.keys(s.daily).length >= 5 }, { id: 'space', n: '宇宙デザート', t: '宇宙高速道路に到達', ok: (s) => s.stages.space },
];
const RULES = [{ name: '大渋滞', desc: '車が、多い', mod: { dense: 1.4 } }, { name: '強風警報', desc: '横風が、強い', mod: { wind: 1.7 } }, { name: '月の重力', desc: 'ふわふわする', mod: { grav: .62 } }, { name: '全線、急カーブ', desc: '直線が、ない', mod: { curve: 1 } }, { name: '追跡者、三人前', desc: 'スプーンが、よく来る', mod: { chase: 1 } }, { name: '制限速度なし', desc: '加速が、すごい', mod: { fast: 1.18 } }, { name: '工事だらけ', desc: '年度末', mod: { work: 1 } }];
export function dailyInfo(d = new Date()) { const k = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); let h = Math.imul(k ^ 0x5bd1e995, 0x9e3779b1) >>> 0; h = (h ^ (h >>> 15)) >>> 0; const rule = RULES[h % RULES.length], pk = PKEYS[(h >>> 5) % PKEYS.length], i = (h >>> 9) % 3; return { key: String(k), seed: h, rule, pud: pk, first: ORDER[i], label: `${d.getMonth() + 1}月${d.getDate()}日` }; }
