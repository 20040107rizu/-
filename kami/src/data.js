// The god's clinical record: which worlds, which orders, what a nose can learn, and everything worth writing down.
export const W = {
  inaka: { n: '田舎町', d: 'のどかな朝。いまの ところは。', by: '人口 62人と 牛 9頭', c: '#7aa84a' },
  city: { n: '大都市', d: '保険会社が いちばん おそれる場所。', by: '人口 120万人', c: '#8a6ab0' },
  park: { n: '遊園地', d: '絶叫マシンが、ほんとうに 絶叫する。', by: '本日の 来園者 3千人', c: '#e0708a' },
  dino: { n: '恐竜時代', d: '絶滅の原因には、諸説ある。', by: '6600万年前', c: '#b07a3c' },
  sky: { n: '天空都市', d: '神さまの ご近所。回覧板が 回ってくる。', by: '標高 8000メートル', c: '#4a9ad0' },
  moon: { n: '月面基地', d: '空気がない。なのに、風が ふく。', by: '重力は 地球の6分の1', c: '#8a8a9a' },
  solar: { n: '太陽系', d: '惑星が 玉つきを はじめる。', by: '半径 45億キロ', c: '#e08a3a' },
  galaxy: { n: '銀河系', d: 'もう、だれにも しかられない。', by: '星の数 2千億こ', c: '#a05ad0' } };
export const WO = Object.keys(W), NEED = [0, 5, 12, 20, 29, 39, 50, 62]; // stars that open each world
// g: what must happen. rate % destroyed · hit: buildings to bring down · keep: buildings to spare · chain · far (m) · boom (explosions)
// n sneezes, p sneezes for the second star, x third star, w wind
export const M = {
  inaka: [
    { t: 'はじめての くしゃみ', g: { rate: 35 }, n: 3, p: 2, x: { perf: 1 }, w: 0 },
    { t: '学校を 休みたい', g: { hit: [20] }, n: 3, p: 1, x: { rate: 40 }, w: .15 },
    { t: '玉つき 田舎町', g: { chain: 5 }, n: 3, p: 1, x: { chain: 9 }, w: .3 },
    { t: '神社は ほかの神の家', g: { rate: 45, keep: [18, 19] }, n: 4, p: 3, x: { rate: 60 }, w: .5 },
    { t: '更地の 朝', g: { rate: 85 }, n: 4, p: 3, x: { rate: 95 }, w: .6 }],
  city: [
    { t: '大都市、はなごえ', g: { rate: 30 }, n: 3, p: 2, x: { chain: 4 }, w: .2 },
    { t: 'クレーンの 足もと', g: { hit: [13, 11] }, n: 3, p: 1, x: { rate: 30 }, w: .4 },
    { t: 'ドミノ商店街', g: { chain: 6 }, n: 3, p: 1, x: { chain: 9 }, w: .3 },
    { t: '電波塔だけは 勘弁', g: { rate: 35, keep: [0] }, n: 5, p: 4, x: { rate: 50 }, w: .6 },
    { t: '都市計画、白紙', g: { rate: 65 }, n: 6, p: 5, x: { rate: 80 }, w: .8 }],
  park: [
    { t: '本日 強風につき', g: { rate: 35 }, n: 3, p: 2, x: { chain: 3 }, w: .3 },
    { t: 'ころがれ 観覧車', g: { hit: [1, 8] }, n: 4, p: 2, x: { perf: 2 }, w: .4 },
    { t: 'お城の 立ちのき', g: { hit: [0], keep: [4, 9] }, n: 3, p: 1, x: { rate: 25 }, w: .3 },
    { t: '風船より 遠くへ', g: { far: 700 }, n: 3, p: 1, x: { far: 1000 }, w: .6 },
    { t: '閉園の お知らせ', g: { rate: 85 }, n: 5, p: 4, x: { rate: 96 }, w: .8 }],
  dino: [
    { t: '氷河期の まえに', g: { rate: 35 }, n: 3, p: 2, x: { boom: 3 }, w: .3 },
    { t: '火山に くしゃみ', g: { hit: [0] }, n: 3, p: 1, x: { boom: 8 }, w: .3 },
    { t: '巣は こわさない', g: { rate: 40, keep: [25, 24] }, n: 4, p: 3, x: { rate: 55 }, w: .5 },
    { t: '石ころ 大連鎖', g: { chain: 5 }, n: 3, p: 1, x: { chain: 8 }, w: .6 },
    { t: '絶滅の 真相', g: { rate: 75 }, n: 6, p: 5, x: { rate: 90 }, w: .9 }],
  sky: [
    { t: 'ご近所トラブル', g: { rate: 35 }, n: 3, p: 2, x: { chain: 4 }, w: .4 },
    { t: '鐘を 鳴らすな', g: { hit: [4, 15] }, n: 3, p: 2, x: { chain: 3 }, w: .5 },
    { t: '奥の塔は 残して', g: { rate: 45, keep: [0] }, n: 4, p: 3, x: { rate: 60 }, w: .6 },
    { t: '空の 玉つき', g: { chain: 6 }, n: 3, p: 1, x: { chain: 10 }, w: .6 },
    { t: '天空、地上に なる', g: { rate: 75 }, n: 6, p: 5, x: { rate: 90 }, w: 1 }],
  moon: [
    { t: '空気を 読まない', g: { rate: 35 }, n: 3, p: 2, x: { perf: 2 }, w: .3 },
    { t: '打ち上げ 予定外', g: { hit: [0, 1] }, n: 3, p: 2, x: { boom: 2 }, w: .4 },
    { t: '農園は 食料です', g: { rate: 35, keep: [2] }, n: 4, p: 3, x: { rate: 50 }, w: .5 },
    { t: '月から とばす', g: { far: 1000 }, n: 3, p: 1, x: { far: 1500 }, w: .6 },
    { t: '静かの海、さわぐ', g: { rate: 82 }, n: 6, p: 5, x: { rate: 95 }, w: 1 }],
  solar: [
    { t: '惑星 直列', g: { rate: 35 }, n: 3, p: 2, x: { perf: 1 }, w: .3 },
    { t: '土星の 輪はずし', g: { hit: [6, 5] }, n: 3, p: 2, x: { rate: 50 }, w: .4 },
    { t: '地球だけは やめて', g: { rate: 38, keep: [3] }, n: 5, p: 4, x: { rate: 55 }, w: .6 },
    { t: '太陽に くしゃみ', g: { hit: [0], keep: [3] }, n: 3, p: 1, x: { boom: 1 }, w: .5 },
    { t: '宇宙の 大そうじ', g: { rate: 75 }, n: 6, p: 5, x: { rate: 92 }, w: 1 }],
  galaxy: [
    { t: '星くずの 鼻水', g: { rate: 40 }, n: 3, p: 2, x: { boom: 2 }, w: .4 },
    { t: '超新星 三つ', g: { boom: 3 }, n: 4, p: 3, x: { chain: 3 }, w: .5 },
    { t: '亀の上の 世界', g: { rate: 42, keep: [10] }, n: 5, p: 4, x: { rate: 65 }, w: .6 },
    { t: '穴が あったら', g: { swal: 30 }, n: 3, p: 2, x: { swal: 55 }, w: .5 },
    { t: 'ビッグクシャミ', g: { rate: 80 }, n: 6, p: 5, x: { rate: 95 }, w: 1 }] };
export const nextOf = (s) => { for (let w = 0; w < 8; w++) for (let i = 0; i < 5; i++) if (!(s.st[WO[w]]?.[i] > 0)) return NEED[w] <= starsOf(s) ? [WO[w], i] : null; return null; };
export const starsOf = (s) => WO.reduce((a, w) => a + (s.st[w] || []).reduce((x, y) => x + ((y & 1) + (y >> 1 & 1) + (y >> 2 & 1)), 0), 0);
const J = { rate: (v) => `${v}%を こわす`, far: (v, m) => `${dist(v, m)} とばす`, chain: (v) => `${v}連鎖する`, boom: (v) => `${v}回 爆発させる`, swal: (v) => `穴に ${v}こ すわせる`, perf: (v) => (v > 1 ? `会心を ${v}回だす` : '会心の くしゃみをだす') };
const uniq = (a) => [...new Set(a)];
export const goalText = (m, st) => { const g = m.g, o = []; if (g.hit) o.push(`${uniq(g.hit.map((i) => st.b[i].n)).join('と ')}${g.hit.length > uniq(g.hit.map((i) => st.b[i].n)).length ? `${g.hit.length}つ` : ''}を こわす`); for (const k of ['rate', 'far', 'chain', 'boom', 'swal']) if (g[k]) o.push(J[k](g[k])); return o; };
export const keepText = (m, st) => (m.g.keep ? `${uniq(m.g.keep.map((i) => st.b[i].n)).join('と ')}は のこす` : '');
export const starText = (m) => { const k = Object.keys(m.x)[0]; return ['目標を 達成する', `くしゃみ ${m.p}回までで 達成`, J[k](m.x[k])]; };
export const dist = (m, big) => { if (m >= 9.46e14) return (m / 9.46e15).toFixed(m < 9.46e16 ? 1 : 0) + '光年'; if (m >= 1e12) return Math.round(m / 1.08e12) + '光時'; if (m >= 1e11) return (m / 1e11).toFixed(1) + '億キロ'; if (m >= 1e7) return Math.round(m / 1e7) + '万キロ'; if (m >= 1e4) return (m / 1000).toFixed(1) + 'キロ'; return Math.round(m) + 'メートル'; };
// ---- what the nose can be given. one of the last three at a time; the first three always work
export const IT = {
  pepper: { n: 'コショウ', d: 'くしゃみが 強くなる', f: (l) => `威力 ＋${l * 6}%`, max: 5 }, pollen: { n: '花粉', d: 'くしゃみの はばが 広がる', f: (l) => `はば ＋${l * 7}%`, max: 5 }, feather: { n: '羽毛', d: '会心の タイミングが 長くなる', f: (l) => `会心の幅 ＋${l * 14}%`, max: 5 },
  chili: { n: '唐辛子', d: 'こわれた建物が もえて、はじける', f: () => '炎の くしゃみ', max: 1, eq: 'fire' }, mint: { n: 'ミント', d: 'たえた建物を こおらせ、もろくする', f: () => '氷の くしゃみ', max: 1, eq: 'ice' }, cat: { n: 'ねこの毛', d: '軽いものが うずをまいて 高くとぶ', f: () => 'うずの くしゃみ', max: 1, eq: 'swirl' } };
export const price = (k, l) => (IT[k].max === 1 ? { chili: 900, mint: 900, cat: 1400 }[k] : [120, 260, 480, 800, 1300][l]);
export const gear = (s) => ({ pow: 1 + .06 * (s.it.pepper || 0), wide: 1 + .07 * (s.it.pollen || 0), win: 1 + .14 * (s.it.feather || 0) });
// ---- curious phenomena. f(r): r is the story of one sneeze
export const PH = [
  ['cow', '牛、空を とぶ', '牛が くしゃみで とんだ。無事に 着地し、草を 食べている。', (r) => r.fly['牛']], ['cow5', '牛の 編隊', '牛が 5頭、いちどに とんだ。見事な V字だった。', (r) => r.fly['牛'] >= 5], ['suckcow', '鼻に 牛', '牛を 吸いこんだ。神さまは しばらく、牛の においが した。', (r) => r.suck['牛']], ['suck', '鼻に なにか 入った', '吸いこんだものは、くしゃみと いっしょに 返却された。', (r) => r.nsuck >= 1], ['suck6', '満員の 鼻', 'いちどに 6こ以上 吸いこんだ。鼻の穴は 2つしか ない。', (r) => r.nsuck >= 6],
  ['sakura', '最後の 花見', '桜が 8本 まとめて 散った。3秒間の 満開。', (r) => r.fly['桜'] >= 8], ['rice', '収穫、3秒で 完了', '稲が 30たば とんだ。農家は 複雑な顔を した。', (r) => r.fly['稲'] >= 30], ['roll', '観覧車、散歩に 出る', '観覧車が 軸を はなれて ころがった。', (r) => r.dead['観覧車']], ['roll2', '観覧車の 追いかけっこ', '2つの 観覧車が いちどに こわれた。', (r) => r.dead['観覧車'] >= 2], ['balloon', '風船の 大脱走', '風船が 20こ にげた。ひとつも つかまらない。', (r) => r.fly['風船'] >= 20],
  ['ele', 'ゾウ、とぶ', '耳は 関係なかった。', (r) => r.fly['ゾウ']], ['castle', '落城', '150年の 歴史が、4秒で おわった。設定上の 歴史だが。', (r) => r.dead['お城']], ['car10', '渋滞の 解消', '車が 10台 いちどに とんだ。道が すいた。', (r) => ((r.fly['車'] || 0) + (r.fly['タクシー'] || 0)) >= 10], ['bus', '時刻表に ない便', 'バスが とんだ。次の 停留所は 雲の上。', (r) => r.fly['バス']], ['crane', 'クレーンの ドミノ', 'クレーンが 倒れ、となりの ビルを 巻きこんだ。', (r) => r.dead['工事中のクレーン'] && r.chain >= 2],
  ['tower', '圏外', '電波塔が 倒れた。全員の 電話が 静かになった。', (r) => r.dead['電波塔']], ['volc', '火山の くしゃみ返し', '火山が もらいくしゃみを した。', (r) => r.dead['火山']], ['rex', '王者、とぶ', 'ティラノサウルスが とんだ。腕が 短いので つかまれない。', (r) => r.fly['ティラノサウルス']], ['dinos', '恐竜 大移動', '恐竜が 6頭 いちどに とんだ。これが 大移動の 正体。', (r) => ['ティラノサウルス', '首長の恐竜', 'トリケラトプス', 'ステゴサウルス'].reduce((a, n) => a + (r.fly[n] || 0), 0) >= 6], ['egg', '巣ごと ひっこし', '巣が とんだ。卵は ぜんぶ 無事。', (r) => r.dead['恐竜の巣']],
  ['ship', '飛行船、予定より 早く到着', '追い風 秒速 800メートル。', (r) => r.fly['飛行船']], ['fall', '天から 塔が ふる', '塔が 雲の下へ 落ちた。下の人へ。すみません。', (r) => r.dead['天空の塔']], ['astro', '宇宙遊泳 ぬきうち訓練', '宇宙飛行士が 5人 とんだ。いい 記録が 出た。', (r) => r.fly['宇宙飛行士'] >= 5], ['rocket', '打ち上げ 成功？', 'ロケットが 爆発した。無人だったので、成功とする。', (r) => r.dead['ロケット']], ['flag', '旗だけが のこらなかった', '月の 旗が とんだ。', (r) => r.fly['旗']],
  ['saturn', '土星、はだかに なる', '土星の 輪が はずれた。', (r) => r.dead['土星']], ['earth', '……地球？', 'きこえなかった ことに しよう。', (r) => r.dead['地球']], ['sun', '日が くれた', '太陽が こわれた。あとで 直しておきます。', (r) => r.dead['太陽']], ['hole', '穴の 食べすぎ', 'ブラックホールが 40こ のみこんだ。', (r) => r.swal >= 40], ['nova', '三連 超新星', '超新星が 3つ、いちどに かがやいた。', (r) => r.dead['超新星'] >= 3], ['whale', '宇宙クジラの 旅立ち', '歌が、すこしだけ 聞こえた。', (r) => r.fly['宇宙クジラ']], ['turtle', '世界が ひっくりかえる', '世界を のせた亀が こけた。', (r) => r.dead['世界亀']], ['ufo', '目撃者なし', 'UFOが とんだ。もともと とんでいたが。', (r) => r.fly['UFO']],
  ['chain10', '止まらない', '10連鎖。だれが 最初だったか、もう わからない。', (r) => r.chain >= 10], ['half', '一息で 半壊', 'くしゃみ 1回で 半分 こわした。', (r) => r.dr >= 50], ['all', '更地', 'なにも のこらなかった。すがすがしい。', (r) => r.rate >= 99.5], ['tiny', '小鳥の くしゃみ', '弱い くしゃみで 建物を ひとつだけ こわした。わざと なら、すごい。', (r) => r.c < .45 && r.nd === 1], ['back', 'ひっこんだ', 'がまんしすぎると こうなる。', () => false]];
// ---- things that flew
export const TH = ['牛', '車', 'タクシー', 'バス', '軽トラ', 'トラクター', '干し草', 'かかし', '自動販売機', '物干し', '郵便ポスト', '稲', '桜', '木', '街路樹', 'しげみ', '信号機', '街灯', 'カラーコーン', 'コーヒーカップ', 'ゾウ', '風船', 'ベンチ', 'ティラノサウルス', '首長の恐竜', 'トリケラトプス', 'ステゴサウルス', '翼竜', 'ヤシ', 'シダ', '岩', '骨', '飛行船', '気球', 'ちいさな雲', '宇宙飛行士', '月面車', '着陸船', '旗', 'コンテナ', '月', '小惑星', '彗星', '人工衛星', 'UFO', '星', '星のかけら', '宇宙クジラ'];
export const RANK = [[0, '鼻かぜの 神'], [5, 'むずむずの 神'], [12, '突風の 神'], [22, '大声の 神'], [35, '花粉の 神'], [50, 'くしゃみ大明神'], [68, '鼻息 天災級'], [88, '歩く 台風'], [108, '宇宙の 鼻'], [120, '全知全鼻']];
export const rankOf = (n) => RANK.filter((r) => r[0] <= n).pop()[1];
export const ACH = [
  ['first', '最初の ひと吹き', 'くしゃみを 1回する', (s) => s.sn >= 1], ['sn50', '花粉の 季節', 'くしゃみを 50回する', (s) => s.sn >= 50], ['sn300', '慢性 鼻炎', 'くしゃみを 300回する', (s) => s.sn >= 300], ['pf1', '時が 止まった', '会心の くしゃみを だす', (s) => s.pf >= 1], ['pf30', '鼻の 名人', '会心を 30回だす', (s) => s.pf >= 30], ['pf100', '鼻の 仙人', '会心を 100回だす', (s) => s.pf >= 100], ['rowpf', '三連 会心', '会心を 3回 つづける', (s) => s.row >= 3], ['bk', 'がまんの 限界', 'くしゃみが 引っこむ', (s) => s.bk >= 1],
  ['ch5', 'となりの めいわく', '5連鎖する', (s) => s.chain >= 5], ['ch10', '玉つき 大災害', '10連鎖する', (s) => s.chain >= 10], ['ch15', '因果の 果て', '15連鎖する', (s) => s.chain >= 15], ['b100', '解体屋', '建物を 100こ こわす', (s) => s.dead >= 100], ['b1000', '都市計画の 敵', '建物を 1000こ こわす', (s) => s.dead >= 1000], ['cow20', '牛飼い 泣かせ', '牛を のべ 20頭 とばす', (s) => s.cow >= 20],
  ['f1k', '1キロの 旅', '1キロ とばす', (s) => s.farE >= 1000], ['f2k', '国境 こえ', '2キロ とばす', (s) => s.farE >= 2000], ['w3', '三つの 世界', '3つの 世界を すべて クリア', (s) => WO.filter((w) => (s.st[w] || []).filter((x) => x).length === 5).length >= 3], ['w8', '天地 鳴動', '8つの 世界を すべて クリア', (s) => WO.filter((w) => (s.st[w] || []).filter((x) => x).length === 5).length >= 8], ['s60', '星 六十', '星を 60こ 集める', (s) => starsOf(s) >= 60], ['s120', '全知 全鼻', '星を 120こ 集める', (s) => starsOf(s) >= 120],
  ['ph10', '気象 観測員', '珍しい現象を 10こ 記録', (s) => Object.keys(s.ph).length >= 10], ['ph25', '怪奇 編集長', '珍しい現象を 25こ 記録', (s) => Object.keys(s.ph).length >= 25], ['phA', '森羅万象', '珍しい現象を すべて 記録', (s) => Object.keys(s.ph).length >= PH.length], ['th30', '飛行物 図鑑', '30種類 とばす', (s) => Object.keys(s.th).length >= 30], ['it', '鼻の ごちそう', '鼻の薬味を 3種類 そろえる', (s) => Object.values(s.it).filter((x) => x).length >= 3], ['day3', '予報 的中', '今日の くしゃみ予報を 3日 あそぶ', (s) => Object.keys(s.daily).length >= 3]];
// ---- a different sneeze every day
export const DAILY = [{ n: '強い 横風', d: '風が いつもの 倍。', w: 2 }, { n: '花粉 ひどい日', d: 'くしゃみの はばが 1.6倍。', it: { wide: 1.6 } }, { n: 'ひと息 勝負', d: 'くしゃみは 1回だけ。威力 1.8倍。', k: 1, it: { pow: 1.8 } }, { n: '唐辛子 注意報', d: 'こわれた建物が もえる。', sp: 'fire' }, { n: '寒波', d: 'たえた建物が こおる。', sp: 'ice' }, { n: 'ねこの 抜け毛', d: '軽いものが うずを まく。', sp: 'swirl' }, { n: '小さな 鼻', d: '威力は 7割。回数は 5回。', k: 5, it: { pow: .7 } }, { n: '無風', d: '風が まったく ない。', w: 0 }];
export const day = (d = new Date()) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
export const dailyOf = (k = day()) => { let h = (k * 2654435761) >>> 0; h ^= h >>> 15; const n = Math.floor(Date.UTC(Math.floor(k / 10000), Math.floor(k / 100) % 100 - 1, k % 100) / 864e5), q = DAILY[(n * 3 + 1) % DAILY.length]; return { ...q, key: k, seed: h || 1, s: WO[(n * 5 + 2) % 8], n0: q.k || 3 }; };
export const points = (r) => Math.round(r.rate * 100 + r.chain * 250 + r.perf * 500 + Math.min(3000, r.farE) + r.boom * 150);
// pictures: the things in order, then sixteen landmarks
export const LM = ['観覧車', 'お城', '工事中のクレーン', '電波塔', '火山', '恐竜の巣', '天空の塔', 'ロケット', '土星', '地球', '太陽', 'ブラックホール', '超新星', '世界亀', '民家', '高層ビル'];
export const PIC = Object.fromEntries([...TH, ...LM].map((n, i) => [n, i]));
export const PP = { cow: '牛', cow5: '牛', suckcow: '牛', suck: 'しげみ', suck6: 'カラーコーン', sakura: '桜', rice: '稲', roll: '観覧車', roll2: '観覧車', balloon: '風船', ele: 'ゾウ', castle: 'お城', car10: '車', bus: 'バス', crane: '工事中のクレーン', tower: '電波塔', volc: '火山', rex: 'ティラノサウルス', dinos: 'トリケラトプス', egg: '恐竜の巣', ship: '飛行船', fall: '天空の塔', astro: '宇宙飛行士', rocket: 'ロケット', flag: '旗', saturn: '土星', earth: '地球', sun: '太陽', hole: 'ブラックホール', nova: '超新星', whale: '宇宙クジラ', turtle: '世界亀', ufo: 'UFO', chain10: '高層ビル', half: '民家', all: '岩', tiny: '民家', back: 'ちいさな雲' };
