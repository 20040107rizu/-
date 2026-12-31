// Everything that is written down about ojisan. Tiers, the seven ways to be born, twenty-four legends, daily rules, things that happen, titles.
export const RAD = [0, .64, .83, 1.04, 1.27, 1.52, 1.80, 2.10, 2.42, 2.76, 3.12, 3.50];
export const TIER = [null,
  { n: '近所のおじさん', s: '近所', act: 'roll', c: '#e2a53a', d: 'いつもいる。いつからいるかは、だれも知らない。' },
  { n: 'サラリーマン', s: '会社員', act: 'paper', c: '#2c4a86', d: '満員電車で鍛えた体は、どんなすきまにも入る。' },
  { n: '係長', s: '係長', act: 'golf', c: '#2f8d62', d: '係が何の係なのか、本人も説明できない。' },
  { n: '課長', s: '課長', act: 'talk', c: '#d57a2e', d: '残された髪の一本一本に、名前がついている。' },
  { n: '部長', s: '部長', act: 'stand', c: '#b8283c', d: '急に立つ。理由は、立ってから考える。' },
  { n: '社長', s: '社長', act: 'sneeze', c: '#6b43a4', d: 'くしゃみひとつで、株価が動く。' },
  { n: '財閥会長', s: '会長', act: 'money', c: '#3a3640', d: 'お札のおうぎで、夏をしのいでいる。' },
  { n: '国王', s: '国王', act: 'order', c: '#2f7fd6', d: '国土はこの水そう。国民は全員おじさん。' },
  { n: '仙人', s: '仙人', act: 'float', c: '#8fc9a8', d: '山にこもって三百年。スマホは最新。' },
  { n: '宇宙おじさん', s: '宇宙', act: 'zerog', c: '#9fe0c4', d: '地球には、昼ごはんを食べに来ている。' },
  { n: '全知全能のおじさん', s: '全能', act: 'create', c: '#ffc83a', d: 'なんでも知っている。燃えるゴミの日以外は。' }];
export const ACT = {
  roll: { n: '寝返り', t: '矢印のほうへ、ごろんと転がる', T: 1.9, D: 1.1, k: 'gen' }, paper: { n: '新聞', t: '横に大きく広がって、両どなりを押す', T: 2.0, D: 3.4, k: 'gen' }, golf: { n: '素振り', t: '矢印のほうにいる人を、打ち上げる', T: 2.1, D: .7, k: 'gen' },
  talk: { n: '話しかけ', t: '同じ種類のおじさんを、引き寄せる', T: 1.7, D: 2.6, k: 'gen' }, stand: { n: '起立', t: '急に立って、上の人をはね上げる', T: 1.9, D: 1.7, k: 'gen' }, sneeze: { n: 'くしゃみ', t: 'まわりを全員、吹き飛ばす', T: 2.3, D: .6, k: 'gen' },
  money: { n: '札束の風', t: '矢印のほうへ、お札の風を送る', T: 2.0, D: 1.5, k: 'big' }, order: { n: '号令', t: '全員がとび上がり、同じ種類が寄る', T: 2.2, D: 1.6, k: 'big' }, float: { n: '浮遊', t: 'ふわりと浮いて、上へぬけ出す', T: 1.8, D: 3.2, k: 'big' }, zerog: { n: '無重力', t: '水そうの重力が、しばらく消える', T: 2.2, D: 2.8, k: 'big' }, create: { n: '天地創造', t: 'いちばん小さい人を、ひとつ進化させる', T: 2.2, D: 1.0, k: 'big' } };
export const ROUTE = ['roll', 'paper', 'golf', 'talk', 'stand', 'sneeze', 'miracle'];
export const RN = { roll: '寝返り進化', paper: '新聞進化', golf: '素振り進化', talk: 'おしゃべり進化', stand: '起立進化', sneeze: 'くしゃみ進化', miracle: '奇跡の進化' };
export const RHOW = { roll: '寝返りの最中に合体', paper: '新聞を広げている間に合体', golf: '素振りの最中に合体', talk: '話しかけている間に合体', stand: '立ち上がる間に合体', sneeze: 'くしゃみの前後に合体', miracle: '3連鎖以上、またはえらい人のわざの間に合体' };
// name | things he wears | suit colour | note
const V = {
  2: ['寝過ごしサラリーマン|nightcap|#4f79c9|終点の駅名を、すべて言える。', '新聞かぶとの新入社員|kabuto|#5a5e6e|端午の節句に入社した。', '接待見習い|visor|#3f8a5a|「ナイスショット」だけが、うまい。', '名刺くばり名人|meishi|#2f7f8f|昨日は、犬にもくばった。', 'つり革サラリーマン|straps|#6a4f8a|つかまるのではなく、生えてきた。', '花粉症サラリーマン|mask,tissue|#7a8a3a|春のあいだ、名前を呼ばれても気づかない。', '忍者サラリーマン|ninja,shuriken|#2f3350|定時になると、煙とともに消える。'],
  3: ['こたつ係長|kotatsu|#8f3a34|十月から四月まで、こたつごと出勤。', '号外係長|kabuto,megaphone|#3a4a6a|たいてい、三日前のニュース。', 'バンカー係長|bunker,visor|#4aa06a|砂場から出られなくなって二年。', '井戸ばた係長|mug,balloonspk|#b06a3a|給湯室の情報は、すべてここに集まる。', 'ラジオ体操係長|megaphone,stopwatch|#3a8ac0|第三まである、と主張している。', 'ティッシュ係長|tissue,drip|#5a9a9a|駅前で一日に四十個もらった記録をもつ。', '応援団係長|bancho,megaphone|#20202c|他人の仕事を、大声で応援する係。'],
  4: ['まくら課長|pillowtop|#a86a8a|会議には、かならず自分のまくらを持参。', '切りぬき課長|pencil,folder|#8a6a3a|自分がのった記事は、まだない。', '頭がグリーンの課長|green|#c0a03a|18番ホールは、つむじ。', '長電話課長|phone_top,handset|#4a6a9a|切るタイミングを、昭和から待っている。', '竹馬課長|stilts|#5a8a3a|目線の高い提案を、心がけている。', '鼻ちょうちん課長|boogie|#c86a4a|割れると、いいアイデアが出る。', 'さむらい課長|mage,katana|#2f3a5a|切りすてるのは、おもに経費。'],
  5: ['アイマスク部長|sleepmask|#4a3a7a|寝ていない。目を休めている。', '株価部長|stock,pencil|#1f5a4a|上がると立つ。下がっても立つ。', '優勝部長|visor,medal,flagstick|#2a7a5a|参加者は、ひとりだった。', 'カラオケ部長|mic,speaker|#c83a8a|二番を歌いきるまで、帰れない。', '表彰台部長|pedestal,medal|#c8802a|台は、毎朝自分で運んでいる。', '突風部長|windbag|#3a8a9a|せきばらいで、窓があく。', 'マジシャン部長|silk,rabbit,wand|#241f34|予算を消すのが、得意。'],
  6: ['ふとん社長|futonwrap,sleepmask|#b85a7a|社長室には、ふとんしかない。', '新聞王社長|kabuto,sash,cane|#4a4a5a|自社の記事は、かならず一面。', 'ホールインワン社長|green,flagstick,medal|#2f8a4a|お祝いで、会社がかたむいた。', '大演説社長|goldmic,sash|#a83a3a|「最後にひとつだけ」が、十四個ある。', 'ロケット社長|rocket,goggles|#3a5ac0|右かた上がりを、自分でやった。', '加湿器社長|mist,mask|#4aa0a8|社長室が、つねに霧。', 'サイボーグ社長|cyber,antenna|#4a5260|半分は機械。もう半分は、気合い。'],
  7: ['玉座で昼寝の会長|throne,sleepmask|#4a2a3a|起こした者は、まだいない。', '老眼会長|roshi,sheet|#5a4a2a|腕の長さが、足りなくなってきた。', '黄金クラブ会長|scepterclub,visor|#2a5a3a|クラブも、カートも、芝生も金。', '昔ばなし会長|mug,cloudhat|#6a5a7a|「わしが若いころ」から、三時間。', '銅像会長|pedestal|bronze|完成記念に、自分も銅になった。', '暴風会長|whirl|#3a5a6a|天気予報に、名前がのる。', '竜の会長|dragon|#7a1f2a|池のこいが、ある日のぼった。'],
  8: ['おやすみ国王|nightcap,cape|#5a6ac8|国民の休日を、毎日にした。', 'おふれ国王|crown,cape,bigscroll|#2f8a8a|一、おじさんを大切にすること。', 'ゴルフ国王|crown,scepterclub,bluecape|#3a9a5a|国土の八割が、フェアウェイ。', '歌う国王|crown,cape,goldmic,speaker|#c84a8a|国歌を、毎週作りなおす。', '王冠が高すぎる国王|tallcrown,cape|#3a5ac0|天井に、専用の穴がある。', '城をとばした国王|crown,castle,tissue|#7a8ac0|くしゃみの前に、避難命令が出る。', '海底の国王|seacrown,trident,bluecape|#1f7a8a|息つぎの回数は、国家機密。'],
  9: ['雲で寝る仙人|cloud,nightcap|#a0b8e0|雨の日は、布団がわるい。', '巻物仙人|cloud,bigscroll,roshi|#c8b07a|読み終えると、最初を忘れている。', '霞ゴルフ仙人|cloud,scepterclub,visor|#6ab06a|ボールは、まだ落ちてこない。', '弟子を作る仙人|cloud,staff,minioji|#c89aa0|弟子は、すべて自分にそっくり。', '竹馬仙人|stilts,staff|#7aa84a|修行のすえ、少しだけ背がのびた。', 'つむじ風仙人|whirl,hauchiwa|#6aa8b8|洗たく物が、よくかわく。', 'いなずま仙人|cloud,lightning,staff|#4a4a7a|怒ってはいない。静電気。'],
  10: ['冬眠カプセル宇宙おじさん|antenna,capsule|#7ab0e0|目ざましは、二千年後にセット。', '電子版宇宙おじさん|antenna,helmet,tablet|#5a6a8a|地球のニュースは、天気だけ見る。', '月面ゴルファー|visor,moon,flagstick|#f0e8c8|飛距離、三十八万キロ。', '交信中の宇宙おじさん|dish,handset|#c8a0e0|相手は、実家の母。', '発射する宇宙おじさん|helmet,rocket|#f0a05a|帰りの燃料は、考えていない。', 'すい星宇宙おじさん|antenna,comets|#4a7ac8|七十六年に一度、くしゃみをする。', '銀河将軍おじさん|helmet,galaxycoat|#2a2050|部下は一万星雲。全員有給中。'],
  11: ['夢を見る全能のおじさん|halo,cloud,sleepmask|#cfd8ff|この世界は、この人の夢らしい。', 'すべて読んだ全能のおじさん|halo,roshi,bigscroll|#f0dcb0|結末も知っているが、言わない。', '惑星を打つ全能のおじさん|planets,scepterclub|#dff0d8|銀河系は、ミスショットのあと。', '全員と話す全能のおじさん|halo,minioji,goldmic|#ffdce8|八十億件の相談に、同時にうなずく。', '天をつく全能のおじさん|tower,flowery|#fff0c0|立ったら、宇宙に頭をぶつけた。', 'ビッグバンおじさん|mush,comets|#ffd0a8|はじまりは、一回のくしゃみだった。', '太陽おじさん|minisun,bigwings,flowery|#fff6d8|毎朝のぼる。休んだことは、ない。'] };
const BA = { 2: 'briefcase', 8: 'crown,cape,scepterclub,orb', 9: 'cloud,staff', 10: 'antenna,helmet', 11: 'halo,flowery', 7: 'cane', 1: 'uchiwa' };
export const DES = {}; export const ORDER = [];
const put = (o) => { o.no = ORDER.length + 1; DES[o.id] = o; ORDER.push(o.id); };
for (let t = 1; t <= 11; t++) { put({ id: 't' + t, t, r: null, n: TIER[t].n, a: (BA[t] || '').split(',').filter(Boolean), c: null, d: TIER[t].d }); if (t > 1) V[t].forEach((s, i) => { const [n, a, c, d] = s.split('|'); put({ id: 't' + t + ROUTE[i][0] + ROUTE[i][1], t, r: ROUTE[i], n, a: a.split(','), c, d }); }); }
export const vid = (t, r) => (r && t > 1 ? 't' + t + r[0] + r[1] : 't' + t);
export const POW = { warm: 'まわりの全員が、ぴょんととび上がる', feast: '小さいおじさん3人が、ひとつ進化する', sweep: '近所のおじさんと会社員を、点に変えて片づける', double: '15秒のあいだ、点が2倍', pat: '肩ポンが2回ふえる', gather: '同じ種類どうしが、引き寄せあう', calm: '15秒のあいだ、だれも動かない', lift: '3秒間、重力が消える', time: '10秒のあいだ、はみ出してもいい' };
const L = `imo|石焼きいもおじさん|imo,tenugui|warm|売り声が、三つ先の町まで届く。
ramen|屋台ラーメンおじさん|ramenbowl,hachimaki,yatai|feast|スープの秘密は、日によって変わる。
dagashi|駄菓子屋おじさん|lolly|pat|当たりは、かならず自分で引く。
tsuri|釣りおじさん|straw,rod|gather|逃がした魚が、年々大きくなる。
shogi|将棋おじさん|koma|calm|長考八時間。昼寝ではない、らしい。
bon|盆おどりおじさん|hachimaki,uchiwa|warm|曲が終わっても、まだ輪の中にいる。
karaoke|カラオケの帝王|goldmic,speaker|double|採点機のほうが、先に泣いた。
sento|銭湯の主|tenugui,bucket|calm|四十二度より下を、水とよぶ。
toryo|大工の棟梁|hachimaki,saw|feast|目分量で、五重塔を建てた。
sakana|魚屋の大将|hachimaki,fish|sweep|「奥さん」と、全員に言う。
sushi|すし職人おじさん|sushihat,nigiri|double|おまかせしか、受けつけない。
yubin|郵便屋おじさん|cap,letter|gather|宛名のない手紙も、なぜか届ける。
ekicho|伝説の駅長|ekicap,flagstick|time|この人が指をさすと、時間が止まる。
taxi|個人タクシーおじさん|taxicap,wheel|time|近道と言って、かならず遠回り。
kaito|怪盗おじさん|silk,domino,rose|sweep|予告状に、地図までつける。
tantei|名探偵おじさん|deer,loupe|gather|犯人は、まだこの中にいる。
kaizoku|海賊おじさん|pirate,eyepatch,saber|sweep|船よいが、ひどい。
farao|ファラオおじさん|nemes,crook|calm|四千年寝て、まだ眠い。
yuki|雪だるまおじさん|bucket,carrot,broom,yukiarms|lift|春になると、有給に入る。
santa|サンタおじさん|santa,sack|feast|三百六十四日は、下見。
kappa|かっぱおじさん|sara,shell,cucumber|lift|皿のかわきには、保湿クリーム。
oni|鬼のおじさん|horns,kanabo|warm|節分は、有給をとる。
tengu|天狗おじさん|tokin,crowwings,hauchiwa|lift|鼻が高いのは、生まれつき。
toki|時をかけるおじさん|goggles,pocketwatch|time|昨日のあなたに、会ってきた。`;
export const LEG = []; for (const s of L.split('\n')) { const [id, n, a, p, d] = s.split('|'); LEG.push(id); put({ id, t: 0, leg: 1, r: null, n, a: a.split(','), c: null, d, p }); }
export const COUNT = ORDER.length;
// what is different today
export const DAILY = [
  { id: 'kafun', n: '花粉の日', d: 'だれもが、くしゃみをする', all: 'sneeze', mix: .5 }, { id: 'moon', n: '月面の日', d: '重力が、いつもの六割', g: .6, r: .95 }, { id: 'mannin', n: '満員電車の日', d: '水そうが、せまい', w: .84 }, { id: 'asa', n: '朝刊の日', d: '新聞を読む人だらけ', all: 'paper', mix: .55 }, { id: 'open', n: 'ゴルフ大会の日', d: '全員が素振りをする', all: 'golf', mix: .55 }, { id: 'neboo', n: '日曜の朝', d: 'みんな、よく寝返りをうつ', all: 'roll', mix: .6, cd: .8 }, { id: 'taiso', n: 'ラジオ体操の日', d: '立ったり、座ったり', all: 'stand', mix: .55 }, { id: 'bouncy', n: 'はずむ日', d: 'おじさんが、ボールのようにはずむ', e: .62 }, { id: 'slip', n: 'ワックスがけの日', d: 'ゆかも、おじさんも、つるつる', mu: .06 }, { id: 'big', n: '食べすぎた日', d: '全員、ひとまわり大きい', r: 1.10 }, { id: 'slim', n: '健康診断の日', d: '全員、ひとまわり細い', r: .90, line: -1.4 }, { id: 'legend', n: '伝説がつどう日', d: '伝説のおじさんが、よく現れる', leg: 5 }, { id: 'kata', n: '肩ポンの日', d: '肩ポンが、すぐにたまる', pat: 2 }, { id: 'genki', n: '元気すぎる日', d: '全員が、いつもの倍動く', cd: .5 } ];
// things that happen to the whole tank
export const HAP = { train: { n: '満員電車', d: '左右に大きくゆれます', T: 5 }, lunch: { n: '昼休み', d: 'みんなで寝返り', T: 3 }, taiso: { n: 'ラジオ体操', d: '左から順に、起立', T: 4 }, bonus: { n: 'ボーナス支給', d: '12秒間、点が2倍', T: 12 }, trip: { n: '社員旅行', d: '全員、ふわりと浮きます', T: 3.4 }, meet: { n: '名刺交換会', d: '同じ種類どうしが、近づきます', T: 4 } };
export const RANK = [[0, 'おじさんのたまご'], [1500, 'おじさん見習い'], [5000, 'おじさん飼育員'], [12000, 'おじさん研究員'], [22000, 'おじさん博士'], [35000, 'おじさん使い'], [55000, 'おじさんの父'], [85000, 'おじさんの神'], [130000, 'おじさんそのもの']];
export const rankOf = (s) => { let r = RANK[0][1]; for (const [k, n] of RANK) if (s >= k) r = n; return r; };
export const ACH = [
  ['first', 'はじめまして', '合体を1回する', (s) => s.merges >= 1], ['m100', 'まとめ役', '合体を100回する', (s) => s.merges >= 100], ['m1000', '人事部長', '合体を1000回する', (s) => s.merges >= 1000], ['chain3', 'ドミノ倒し', '3連鎖する', (s) => s.chain >= 3], ['chain5', '玉つき事故', '5連鎖する', (s) => s.chain >= 5], ['chain7', 'おじさんの滝', '7連鎖する', (s) => s.chain >= 7],
  ['t6', '起業', '社長まで進化させる', (s) => s.top >= 6], ['t8', '建国', '国王まで進化させる', (s) => s.top >= 8], ['t9', '入山', '仙人まで進化させる', (s) => s.top >= 9], ['t10', '第一種接近遭遇', '宇宙おじさんに会う', (s) => s.top >= 10], ['t11', '光あれ', '全知全能のおじさんに会う', (s) => s.top >= 11],
  ['r1', 'ながら進化', '特殊進化を1回する', (s) => s.routes >= 1], ['r50', '寄り道の達人', '特殊進化を50回する', (s) => s.routes >= 50], ['r7', '七つの道', '7種類すべての進化をする', (s) => Object.keys(s.rk || {}).length >= 7], ['leg1', '伝説との遭遇', '伝説のおじさんを1人呼ぶ', (s) => s.nleg >= 1], ['leg12', '伝説の飲み会', '伝説を12人集める', (s) => s.nleg >= 12], ['leg24', '伝説の忘年会', '伝説を24人集める', (s) => s.nleg >= 24],
  ['iro1', '虹色のおじさん', '色ちがいに1回会う', (s) => s.niro >= 1], ['iro20', '色とりどり', '色ちがいを20種類集める', (s) => s.niro >= 20], ['z30', 'おじさんコレクター', '30種類集める', (s) => s.nz >= 30], ['z60', 'おじさん博物館', '60種類集める', (s) => s.nz >= 60], ['z105', 'おじさん大全', '全種類集める', (s) => s.nz >= COUNT],
  ['pat30', '肩たたき', '肩ポンを30回使う', (s) => s.pats >= 30], ['daily3', '三日ぼうず卒業', 'きょうの水そうを3日あそぶ', (s) => Object.keys(s.daily || {}).length >= 3], ['s10k', '1万点', '1回で1万点をとる', (s) => s.best >= 10000], ['s30k', '3万点', '1回で3万点をとる', (s) => s.best >= 30000]];
export const day = (d = new Date()) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
export const dailyOf = (k = day()) => { let h = (k * 2654435761) >>> 0; h ^= h >>> 15; const n = Math.floor(Date.UTC(Math.floor(k / 10000), Math.floor(k / 100) % 100 - 1, k % 100) / 864e5); return { ...DAILY[(n * 5 + 3) % DAILY.length], seed: h || 1, key: k }; };
