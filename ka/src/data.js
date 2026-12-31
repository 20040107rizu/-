// Who sleeps where, what they do about it, and what she may become.
export const WHO = {
  jun: { n: '丸井 みのる', job: '寝不足の受験生', boss: 0, room: 'kodomo', pj: ['#8fb6d9', '#f3f0e4', 0], futon: ['#e2703a', '#f7e3b5'], hair: '#3a2618', pil: '#f4efe6', fat: 0, tip: '眠りは深い。まずは血を吸って、水辺に帰ろう' },
  neda: { n: '寝田 かえる', job: '寝相の悪い会社員', boss: 1, room: 'oneroom', pj: ['#f1efe8', '#3c5f8f', 2], futon: ['#3f6f8f', '#e9d9b0'], hair: '#1c1410', pil: '#dfe6ee', fat: .1, tip: '鼻が鳴ったら、寝返りの合図' },
  yama: { n: 'ねむり山', job: 'よく食べる力士', boss: 0, room: 'sumo', pj: ['#2a3350', '#c9a13c', 0], futon: ['#7a2f3f', '#efd9a0'], hair: '#17120f', pil: '#e8dcc0', fat: 1, tip: '血は横綱級。いびきの風に気をつけろ' },
  haya: { n: '速水 はやと', job: '反射神経のアスリート', boss: 1, room: 'camp', pj: ['#e9ecef', '#d8322e', 1], futon: ['#2d6b5a', '#f1e6c0'], hair: '#1a1210', pil: '#f4efe6', fat: 0, tip: '手は二度くる。よけた直後が、いちばん危ない' },
  bou: { n: '珍念 和尚', job: '虫も殺さぬお坊さん', boss: 0, room: 'tera', pj: ['#ece7da', '#5a5f6e', 1], futon: ['#5b4a86', '#dcc98a'], hair: '#3a3430', pil: '#e8dcc0', fat: .05, tip: '木魚の三拍目に、手がくる' },
  gen: { n: '無心流 源じい', job: '達人のおじいちゃん', boss: 1, room: 'dojo', pj: ['#31455f', '#1f2d40', 0], futon: ['#8f6a34', '#efe0b8'], hair: '#d9d5ca', pil: '#d9c9a4', fat: 0, tip: '箸は、おまえの行き先を読む。まっすぐ飛ぶな' },
  haka: { n: '蚊取 賢治 博士', job: '蚊対策を極めた研究者', boss: 1, room: 'lab', pj: ['#eef2f3', '#7fc8b4', 1], futon: ['#b9d8d6', '#4c8f8a'], hair: '#7c838b', pil: '#eef4f5', fat: 0, tip: '青い光は、わな。煙の中では、音がひびく' },
  robo: { n: '対蚊決戦兵器 カトリオン', job: '巨大ロボット', boss: 1, room: 'hangar', pj: ['#ffffff', '#ffffff', 0], futon: ['#8a5a22', '#e8c46a'], fat: 0, hs: 1.38, tip: '赤い光に当たるな。やわらかい管から、油が吸える' },
};
const N = (x, y, z, m, s = 1, ry = 0) => ({ x, y, z, m, s, ry }), F = (x, z, y0, sw = .45, w = .5, k = .42) => ({ x, z, y0, yaw: y0, sw, w, k });
export const ROOM = {
  kodomo: { top: .49, cur: '#3f5f9a', water: N(1.42, .70, .05, 'w_cup', 1.35), fan: null }, oneroom: { top: .49, cur: '#8a4f3a', water: N(1.42, .70, .05, 'w_bowl', 1.1), fan: F(-1.85, .95, 2.05, .5, .45) },
  sumo: { top: .23, cur: null, water: N(1.42, .39, .05, 'w_bowl', 1.45), fan: null }, camp: { top: .49, cur: '#d9cfae', water: N(1.42, .70, .05, 'w_beaker', 1.15), fan: F(-1.9, 1.05, 2.1, .6, .75, .5) },
  tera: { top: .23, cur: null, water: N(1.42, .0, .05, 'w_tsuku', 1.35, 3.0), fan: null }, dojo: { top: .23, cur: null, water: N(1.42, .0, .05, 'w_tsuku', 1.35, 3.0), fan: null },
  lab: { top: .49, cur: null, water: N(1.42, .70, .05, 'w_beaker', 1.25), fan: F(-1.9, 1.2, 2.2, .35, .6, .45) }, hangar: { top: .49, cur: null, water: N(1.42, .0, .05, 'w_tank', 1.7), fan: F(-1.95, 1.15, 2.1, .7, .55, .6) },
};
export const ORDER = ['jun', 'neda', 'yama', 'haya', 'bou', 'gen', 'haka', 'robo'];
// how good a drink each part is: flow, how fast it itches, what it is called
export const AREA = { cheek: [1.15, 1.15, 'ほっぺ'], brow: [1.05, 1.0, 'おでこ'], nose: [1.35, 1.6, '鼻'], ear: [1.7, 2.2, '耳たぶ'], neck: [1.3, 1.1, '首すじ'], belly: [1.1, .9, 'おなか'], arm: [1, .8, 'うで'], hand: [.95, 1.1, '手'], thigh: [1.1, .75, 'ふともも'], shin: [.85, .6, 'すね'], foot: [.75, .8, '足の甲'], sole: [.6, 1.5, '足のうら'] };
export const NO = ['第一夜', '第二夜', '第三夜', '第四夜', '第五夜', '第六夜', '第七夜', '第八夜']; export const nightName = (i) => NO[i] || `第${i + 1}夜`;
export const DAWN = { jun: '目ざましは、鳴らない', neda: '始発の音が、遠くで聞こえる', yama: 'ちゃんこの匂いが、してきた', haya: '朝のジョギングの時間だ', bou: '朝の鐘が、鳴る', gen: '竹林に、朝日がさす', haka: '実験は、失敗に終わった', robo: '充電が、切れた' };
// tasting notes
export const VIN = { jun: 'カフェインが強い。将来への不安が、あと味に残る。', neda: '残業と、安い弁当の味。よく転がされていて、まろやか。', yama: '濃厚で、甘い。ちゃんこのだしが、しっかり出ている。', haya: 'さらさらで、飲みやすい。プロテインの香り。', bou: '精進料理の、澄んだ味。罪悪感が、すこしある。', gen: '八十年もの。力強く、しぶみがある。', haka: '虫よけの薬の味がする。くせになる。', robo: '血ではない。機械油である。それでも、彼女は飲んだ。' };
export const TASTE = { cheek: 'やわらかく、温かい。目の前に、巨大な口がある。', brow: '見晴らしがよい。考えごとの味がする。', nose: '勢いはあるが、くしゃみのおそれ。', ear: '極上。ただし、羽音がすべて聞こえている。', neck: '太い血管が通る、一等地。', belly: '広くて、のんびりしている。寝返りに注意。', arm: '毛をかきわけて進む、草原。', hand: '武器の上で、食事をする。', thigh: '血は豊か。布団の国境に近い。', shin: 'かたい。だが、だれも守っていない。', foot: '辺境の地。たまに、蹴られる。', sole: '皮が厚い。とても、くすぐったい。' };
const CAUSE = { slap: '平手', clap: '両手の平手', roll: '寝返り', kick: '足', rocket: 'ロケットハンド', gas: '殺虫スプレー', zap: '誘蛾灯', cat: '猫パンチ', late: '夜明け' }; const OWN = { yama: 'つっぱり', haya: '金メダル級の平手', bou: '合掌', gen: '達人の箸', haka: '電撃ラケット', robo: '鋼の平手' };
export const cause = (by, who) => (by === 'slap' && OWN[who]) || CAUSE[by] || '不明';
export const EPI = { slap: ['蚊の羽ばたきは、1秒に600回。', '平手は、1回で足りた。'], clap: ['拍手で送られた、', '最初で最後の蚊である。'], roll: ['彼は、なにも知らない。', '寝返りを打っただけである。'], kick: ['蹴ったことも、', '本人は、おぼえていない。'], rocket: ['蚊1匹に対し、', '開発費は、90億円だった。'], gas: ['有効成分は、', '彼女のために配合された。'], zap: ['あの光は、', '月ではなかった。'], cat: ['猫は、すこし見つめてから、', '寝た。'], late: ['夜は、短い。', 'たまごは、たりなかった。'] };
export const RARE = { red: ['赤い月', '血の量が 2倍'], cat: ['猫が 来た', '猫パンチに 注意'], blackout: ['停電', '風が 止まった'], ghost: ['ご先祖さま', '一度だけ 守ってくれる'], star: ['流れ星', '倍率 +1.5'] };
// how far she has carried the name
export const TITLE = [[0, '名もなき一匹'], [500, '夜の新人'], [1500, '寝室の旅人'], [3500, '血の収集家'], [6000, '月下の狩人'], [9000, '眠りの敵'], [13000, '伝説の羽音'], [19000, '種の希望'], [28000, '夏の女王'], [42000, '人類の天敵'], [65000, '生態系の頂点']];
export const titleOf = (n) => TITLE.filter((t) => n >= t[0]).pop()[1]; export const nextTitle = (n) => TITLE.find((t) => n < t[0]);
export const ACH = [
  ['first', '最初の一滴', '血を吸う', (s) => s.blood > 0], ['bank1', '小さな命', 'たまごを 水に産む', (s) => s.eggs > 0], ['full', 'はちきれそう', '満腹になる', (s) => s.full > 0], ['over', '欲ばりの報い', '満腹をこえて 吸い続ける', (s) => s.over >= 1.28],
  ['dodge1', '紙一重', 'ギリギリ回避を 決める', (s) => s.perf > 0], ['dodge50', '風を読む者', 'ギリギリ回避を 通算50回', (s) => s.perf >= 50], ['mult3', '波に乗る', '倍率を 3倍以上にする', (s) => s.mult >= 3], ['mult6', '無敵の羽', '倍率を 6倍以上にする', (s) => s.mult >= 6],
  ['big1', '大家族', '一度に 1,000個 産む', (s) => s.big >= 1000], ['big3', '一族の繁栄', '一度に 3,000個 産む', (s) => s.big >= 3000], ['ear', '命知らず', '耳たぶから 吸う', (s) => s.area.ear > 0], ['nose', 'くしゃみ寸前', '鼻から 吸う', (s) => s.area.nose > 0], ['sole', 'くすぐり上手', '足のうらから 吸う', (s) => s.area.sole > 0], ['areas', '全身制覇', '12か所すべてから 吸う', (s) => Object.keys(s.area).length >= 12],
  ['wake', '起こしてしまった', '人間が 目をさます', (s) => s.wakes > 0], ['awake', '目の前で一杯', '起きている人間から 吸う', (s) => s.brave > 0], ['clean', '完全犯罪', '一度も起こさず 夜をこえる', (s) => s.clean > 0], ['noslap', '夢の中', '一度も手を出されずに 夜をこえる', (s) => s.quiet > 0], ['one', '背水の夜', '脚が2本だけで 夜をこえる', (s) => s.last > 0], ['early', '早じまい', '20秒以上のこして 帰る', (s) => s.early >= 20],
  ['neda', '百回の寝返り', '寝田 かえるの夜をこえる', (s) => s.n.neda?.w > 0], ['haya', '記録更新', '速水 はやとの夜をこえる', (s) => s.n.haya?.w > 0], ['gen', '箸より速く', '源じいの夜をこえる', (s) => s.n.gen?.w > 0], ['haka', '計算ちがい', '蚊取博士の夜をこえる', (s) => s.n.haka?.w > 0], ['robo', '生命の勝利', 'カトリオンの夜をこえる', (s) => s.n.robo?.w > 0], ['end', 'もう、一匹ではない', '八つの夜を すべてこえる', (s) => s.ends > 0], ['lap', '終わらない夏', '九つ目の夜へ 進む', (s) => s.far >= 9],
  ['rare', '夜の事件簿', '5つの めずらしい出来事を見る', (s) => Object.keys(s.rare).length >= 5], ['evo', '進化の系統樹', '進化を 15種類 見つける', (s) => Object.keys(s.evo).length >= 15], ['gene', '濃い血筋', '遺伝子を 合計10段階 強くする', (s) => Object.values(s.gene).reduce((a, b) => a + b, 0) >= 10], ['die10', '十度目の絶滅', '10回 絶滅する', (s) => s.dead >= 10], ['egg', '十万の命', 'たまごを 通算 100,000個', (s) => s.eggs >= 100000]];
