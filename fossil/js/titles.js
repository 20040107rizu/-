// 称号・見た目（アバター・カードの背景・カードの枠）・新しく増えた絵の一覧
// 称号の条件は M（その人の記録。meta.js が作る）を見て決める
(function () {
  const D = typeof DATA !== 'undefined' ? DATA : require('./data.js');
  // tier: 0=銅 1=銀 2=金 3=虹 4=神話 5=神話・極（称号の札の色）。cat: 称号のマーク（icon/tt_<cat>）
  const T = [];
  const add = (id, name, tier, cat, desc, cond) => T.push({ id, name, tier, cat, desc, cond });
  const cnt = (k, n) => M => (M.st[k] || 0) >= n;

  // 発掘（クリーニングした回数）
  [[1, 'はじめての発掘', 0], [10, '見習い発掘家', 0], [30, '発掘になれてきた', 0], [50, '一人前の発掘家', 1], [100, 'ベテラン発掘家', 1], [200, '発掘マニア', 2], [300, '発掘の鬼', 2], [500, '伝説の発掘家', 3]]
    .forEach(([n, name, t]) => add('dig' + n, name, t, 'dig', `化石を${n}回 クリーニングした`, cnt('cleans', n)));
  // ふっかつ
  [[1, 'はじめてのふっかつ', 0], [5, 'なかまが増えた', 0], [10, '小さな博物館', 0], [20, 'にぎやかな博物館', 1], [30, '化石コレクター', 1], [50, '図鑑はんぶん', 2], [75, '化石博士', 2], [100, '図鑑コンプリート', 3]]
    .forEach(([n, name, t]) => add('rev' + n, name, t, 'revive', `${n}体 ふっかつさせた`, M => M.revived >= n));
  // 大成功（90点いじょう）
  [[1, 'はじめての大成功', 0], [10, 'ていねいな手つき', 1], [30, 'クリーニング職人', 1], [50, '神の手', 2], [100, 'ゴッドハンド', 3]]
    .forEach(([n, name, t]) => add('great' + n, name, t, 'great', `大成功を${n}回 出した`, cnt('great', n)));
  add('perfect1', 'パーフェクト！', 1, 'perfect', '100点を出した', cnt('perfect', 1));
  add('perfect10', '完璧主義者', 3, 'perfect', '100点を10回 出した', cnt('perfect', 10));
  [[3, '3連続大成功', 1], [5, '5連続大成功', 2], [10, '10連続大成功', 3]]
    .forEach(([n, name, t]) => add('streak' + n, name, t, 'streak', `大成功を${n}回 続けて出した`, M => (M.st.bestStreak || 0) >= n));
  // しっぱい
  [[1, 'こわしちゃった…', 0], [10, 'ドジっ子発掘家', 0], [30, 'くじけない心', 1]]
    .forEach(([n, name, t]) => add('fail' + n, name, t, 'fail', `クリーニングに${n}回 しっぱいした`, cnt('fails', n)));
  // とくべつなクリーニング
  add('speed', '早業', 1, 'special', '残り60秒いじょうで 大成功', cnt('speed60', 1));
  add('speed2', '電光石火', 2, 'special', '残り70秒いじょうで 大成功', cnt('speed70', 1));
  add('lastsec', 'ギリギリセーフ', 1, 'special', '残り3秒いかで 成功', cnt('lastsec', 1));
  add('noxray', 'X線いらず', 1, 'special', 'X線を使わずに 大成功', cnt('noxrayGreat', 1));
  add('hammeronly', 'ハンマー一本', 2, 'special', 'ドリルを使わずに 成功', cnt('hammerOnly', 1));
  add('drillonly', 'ドリル職人', 1, 'special', 'ハンマーを使わずに 成功', cnt('drillOnly', 1));
  add('nohurt', '無傷の化石', 1, 'special', '化石の元気100%で 成功', cnt('noHurt', 1));
  // レア
  add('rare3', 'めずらしい化石', 0, 'rare', '★3の化石で 成功', cnt('rare3ok', 1));
  add('rare4', '伝説との出会い', 1, 'rare', '★4の化石で 成功', cnt('rare4ok', 1));
  add('legend1', '伝説をよみがえらせし者', 2, 'rare', '★4を1体 ふっかつさせた', M => M.revLegend >= 1);
  add('legendall', '伝説コンプリート', 3, 'rare', '★4を ぜんぶ ふっかつさせた', M => M.revLegend >= M.allLegend);
  add('greatr4', '伝説の大成功', 2, 'rare', '★4の化石で 大成功', cnt('rare4great', 1));
  // 属性
  const EL = [['fire', '炎'], ['leaf', '森'], ['water', '海'], ['none', '大地']];
  for (const [e, w] of EL) add(e + '5', `${w}の友`, 1, 'el_' + e, `${{ fire: '火', leaf: '草', water: '水', none: '無' }[e]}の なかまを5体 ふっかつ`, M => M.revEl[e] >= 5);
  for (const [e, w] of EL) add(e + 'all', `${w}の王`, 2, 'el_' + e, `${{ fire: '火', leaf: '草', water: '水', none: '無' }[e]}の なかまを ぜんぶ ふっかつ`, M => M.revEl[e] >= M.allEl[e]);
  // 部位
  [[1, '完全体', 1], [10, '完全体コレクター', 2], [50, '完全体マスター', 3]]
    .forEach(([n, name, t]) => add('full' + n, name, t, 'parts', `頭・胴・しっぽ・足が ぜんぶそろった なかまが${n}体`, M => M.full >= n));
  // エリア
  add('area_forest', '森の守り手', 0, 'area', 'ささやきの森のボスを たおした', M => !!M.cleared.forest);
  add('area_coast', '海辺の守り手', 1, 'area', 'あおなみ海岸のボスを たおした', M => !!M.cleared.coast);
  add('area_volcano', '火山の守り手', 1, 'area', 'ほむら火山のボスを たおした', M => !!M.cleared.volcano);
  add('area_glacier', '氷河の守り手', 2, 'area', 'しろがね氷河のボスを たおした', M => !!M.cleared.glacier);
  add('area_all', '島の英雄', 3, 'area', '森・海岸・火山・氷河を クリアした', M => ['forest', 'coast', 'volcano', 'glacier'].every(a => M.cleared[a]));
  add('area_desert', '遺跡の守り手', 2, 'area', 'さばくの遺跡のボスを たおした', M => !!M.cleared.desert);
  add('area_cave', '洞くつの守り手', 2, 'area', 'やみの大洞くつのボスを たおした', M => !!M.cleared.cave);
  add('area_sky', '天空の守り手', 3, 'area', '天空の島のボスを たおした', M => !!M.cleared.sky);
  add('area_all7', '伝説の探検隊', 3, 'area', '7つのエリアを ぜんぶ クリアした', M => ['forest', 'coast', 'volcano', 'glacier', 'desert', 'cave', 'sky'].every(a => M.cleared[a]));
  add('area_swamp', '湿原の守り手', 3, 'area', 'みどりの大湿原のボスを たおした', M => !!M.cleared.swamp);
  add('area_crater', '星の守り手', 3, 'area', 'いんせきクレーターのボスを たおした', M => !!M.cleared.crater);
  add('area_all9', 'ホネドロ団の天敵', 3, 'area', '9つのエリアを ぜんぶ クリアした', M => D.AREAS.every(a => M.cleared[a.id]));
  add('hard1', 'ハードの挑戦者', 1, 'area', 'ハードモードの ボスを はじめて たおした', M => Object.keys(M.hardCleared || {}).length >= 1);
  add('ultra1', 'ウルトラの挑戦者', 2, 'area', 'ウルトラハードの ボスを はじめて たおした', M => Object.keys(M.ultraCleared || {}).length >= 1);
  add('ultra_all', '伝説を超えた隊長', 3, 'area', 'ウルトラハードで 9つのエリアを ぜんぶ クリアした', M => D.AREAS.every(a => (M.ultraCleared || {})[a.id]));
  // 神話ハードだけの 特別な 称号（tier 4=神話 5=神話・極。黒い 札に 光が 流れる。色は style.css の .tt-<id>）
  const mythN = M => Object.keys(M.mythCleared || {}).length;
  add('myth1', '神話に いどむ者', 4, 'myth', '神話ハードの ボスを はじめて たおした', M => mythN(M) >= 1);
  add('myth3', '神に みとめられし者', 4, 'myth', '神話ハードで 3つの エリアを クリアした', M => mythN(M) >= 3);
  add('myth6', '神々の 好敵手', 4, 'myth', '神話ハードで 6つの エリアを クリアした', M => mythN(M) >= 6);
  add('myth_fast', '神速の 一撃', 4, 'myth', '神話ハードの ボスを 8ターン いないに たおした', cnt('mythFast', 1));
  add('myth_safe', '神をも 退ける盾', 4, 'myth', '神話ハードの ボスに だれも たおれずに 勝った', cnt('mythSafe', 1));
  add('myth30', '神話の 支配者', 5, 'myth', '神話ハードの ボスを 30回 たおした', cnt('mythWins', 30));
  add('myth_all', '神話を こえし者', 5, 'myth', '神話ハードで 9つのエリアを ぜんぶ クリアした', M => D.AREAS.every(a => (M.mythCleared || {})[a.id]));
  add('hard_all', '真の探検隊長', 3, 'area', 'ハードモードで 9つのエリアを ぜんぶ クリアした', M => D.AREAS.every(a => (M.hardCleared || {})[a.id]));
  // バトル
  [[1, 'はじめての勝利', 0], [10, 'バトルなれ', 0], [30, 'バトル好き', 1], [50, '歴戦の隊員', 1], [100, 'バトルマスター', 2], [200, '無敵の隊長', 3]]
    .forEach(([n, name, t]) => add('win' + n, name, t, 'battle', `バトルに${n}回 勝った`, cnt('wins', n)));
  add('ko100', 'なぎたおす者', 2, 'battle', '相手を100体 たおした', cnt('ko', 100));
  add('flawless', 'パーフェクトゲーム', 1, 'battle', 'だれも たおれずに勝った', cnt('flawless', 1));
  add('comeback', '大逆転', 1, 'battle', '残り1体で 勝った', cnt('comeback', 1));
  add('quick', '速攻', 1, 'battle', '2ターンいないに 勝った', cnt('quick', 1));
  add('bigmove', '大技使い', 0, 'battle', 'ST6いじょうの 大技を使った', cnt('bigmove', 1));
  add('lose1', '負けて強くなる', 0, 'battle', 'バトルに 負けた', cnt('loses', 1));
  // 週がわりチャレンジ・展示室
  add('wk1', 'チャレンジャー', 0, 'battle', '週がわりチャレンジを はじめて クリアした', cnt('wkClear', 1));
  add('wkhard1', 'しばりの達人', 1, 'battle', '週がわりチャレンジの 上級を クリアした', cnt('wkHard', 1));
  add('wkhard10', '知恵の王者', 3, 'battle', '週がわりチャレンジの 上級を 10回 クリアした', cnt('wkHard', 10));
  add('wkall', 'どんな しばりも こわくない', 3, 'battle', '8しゅるいの しばりを ぜんぶ 上級で クリアした', M => !!M.flags.wkAll);
  add('room5', 'もようがえ好き', 1, 'star', '展示室の かざりや もようを 5つ 手に入れた', cnt('roomBuy', 5));
  add('room20', '名物館長', 2, 'star', '展示室の かざりや もようを 20こ 手に入れた', cnt('roomBuy', 20));
  // まぼろしの地層・合体技・進化
  add('under1', 'まぼろしの はっけん者', 1, 'dig', 'まぼろしの地層に はじめて 入った', cnt('under', 1));
  add('under20', '地下の たんけん王', 2, 'dig', 'まぼろしの地層に 20回 入った', cnt('under', 20));
  add('combo1', 'なかよしコンビ', 0, 'battle', '合体技を 1つ 見つけた', cnt('combos', 1));
  add('combo10', 'コンビ研究家', 2, 'battle', '合体技を 10こ 見つけた', cnt('combos', 10));
  add('comboall', '合体技マスター', 3, 'battle', `合体技を ${D.COMBOS.length}こ ぜんぶ 見つけた`, cnt('combos', D.COMBOS.length));
  add('evo1', '古代の めざめ', 2, 'level', 'なかまを 進化させた', cnt('evo', 1));
  add('evoall', '古代の王', 3, 'level', '12体 進化させた', cnt('evo', 12));
  // レベル
  [[10, '育て屋さん', 0], [20, 'きたえ上手', 1], [30, 'トレーナー', 2], [50, '最強のなかま', 3], [70, '限界をこえし者', 3], [99, 'レベルの頂点', 3]]
    .forEach(([n, name, t]) => add('lv' + n, name, t, 'level', `なかまを Lv${n}まで 育てた`, M => M.maxLv >= n));
  // チーム
  for (const [e, w] of EL) add('team_' + e, `${w}のチーム`, 0, 'team', `${{ fire: '火', leaf: '草', water: '水', none: '無' }[e]}の3体で チームを組んだ`, M => M.teamEl === e);
  add('team_legend', '伝説のチーム', 3, 'team', '★4の3体で チームを組んだ', M => M.teamLegend);
  // お金
  add('gold1000', 'おこづかい', 0, 'gold', '1000Gを 持った', M => M.goldMax >= 1000);
  add('gold5000', 'お金持ち', 1, 'gold', '5000Gを 持った', M => M.goldMax >= 5000);
  add('gold20000', '大富豪', 2, 'gold', '20000Gを 持った', M => M.goldMax >= 20000);
  add('earn50000', '化石長者', 3, 'gold', 'ぜんぶで50000G かせいだ', cnt('earned', 50000));
  add('sell10', '博物館のお得意様', 0, 'gold', '化石を10回 売った', cnt('sold', 10));
  add('sell50', '化石商人', 1, 'gold', '化石を50回 売った', cnt('sold', 50));
  add('shopall', '道具コンプリート', 1, 'gold', 'ショップの道具を ぜんぶ買った', M => M.shopAll);
  // 遊んだ日
  [[3, '3日目の隊員', 0], [7, '1週間つづけた', 1], [14, '2週間の冒険', 1], [30, '1か月の隊員', 2], [100, '100日の伝説', 3]]
    .forEach(([n, name, t]) => add('day' + n, name, t, 'login', `${n}日 遊んだ`, M => M.days >= n));
  // 時間
  add('night', 'よふかし発掘家', 1, 'time', '夜中（0〜4時）に 発掘した', cnt('night', 1));
  add('morning', '早起き発掘家', 1, 'time', '朝早く（5〜7時）に 発掘した', cnt('morning', 1));
  // そのほか
  add('tutorial', '新米隊員', 0, 'star', 'はじめの説明を さいごまで見た', M => !!M.flags.tutorial);
  add('dressup', 'おしゃれ隊員', 0, 'star', 'プロフィールの見た目を 変えた', M => !!M.flags.dressup);
  add('rankjoin', 'ランキングデビュー', 0, 'star', 'ランキングを見た', M => !!M.flags.rank);
  add('share', '自慢したがり', 0, 'star', 'プロフィールカードを 保存・送信した', M => !!M.flags.share);
  add('titles10', '称号コレクター', 1, 'star', '称号を10こ あつめた', M => M.titleCount >= 10);
  add('titles30', '称号マニア', 2, 'star', '称号を30こ あつめた', M => M.titleCount >= 30);
  add('titles60', '称号マスター', 3, 'star', '称号を60こ あつめた', M => M.titleCount >= 60);
  add('titles99', '化石発掘隊 隊長', 3, 'star', 'ほかの称号を ぜんぶ あつめた', M => M.titleCount >= T.length - 1);
  // 色ちがい
  [[1, 'キラキラ発見', 1], [5, '色ちがいハンター', 2], [20, '色ちがいマスター', 3]]
    .forEach(([n, name, t]) => add('shiny' + n, name, t, 'shiny', `色ちがいの なかまを${n}体 手に入れた`, M => M.shiny >= n));
  // アジト（塔）
  [[5, 'アジト潜入', 0], [10, 'アジト突破', 1], [30, '塔のぼり名人', 2], [50, 'アジトの天敵', 3], [100, '百階の覇者', 3]]
    .forEach(([n, name, t]) => add('tower' + n, name, t, 'tower', `ホネドロ団のアジトで ${n}階を クリアした`, M => M.towerBest >= n));
  // ミッション
  add('mission1', 'ミッション開始', 0, 'mission', '毎日のミッションを 1つ クリアした', cnt('missions', 1));
  add('mission50', 'ミッションの達人', 1, 'mission', '毎日のミッションを 50こ クリアした', cnt('missions', 50));
  add('daily10', 'まいにち発掘隊', 1, 'mission', '毎日のミッションを ぜんぶクリアした日が 10日', cnt('dailyAll', 10));
  add('daily50', '皆勤賞', 2, 'mission', '毎日のミッションを ぜんぶクリアした日が 50日', cnt('dailyAll', 50));
  add('login7', '1週間 連続ログイン', 1, 'mission', '7日 つづけて 遊んだ', M => (M.st.bestLogin || 0) >= 7);
  // 限界突破
  add('lb1', '限界をこえて', 0, 'level', 'なかまを 限界突破した', M => M.maxStar >= 1);
  add('lb5', '限界のその先へ', 3, 'level', 'なかまを 凸MAXまで 限界突破した', M => M.maxStar >= 5);
  // 図鑑コンプ
  add('comp1', 'コンプリーター', 1, 'parts', '図鑑のコンプ報酬を 1つ 受けとった', M => M.comps >= 1);
  add('comp5', 'コンプの鬼', 2, 'parts', '図鑑のコンプ報酬を 5つ 受けとった', M => M.comps >= 5);
  // 友だちバトル
  [[1, 'ライバル登場', 0], [10, '友だちキラー', 1], [50, '最強のライバル', 2]]
    .forEach(([n, name, t]) => add('friend' + n, name, t, 'friend', `友だちのチームに ${n}回 勝った`, cnt('friendWins', n)));
  // イベント（events.json の イベントで 手に入る）
  for (const e of D.EVENT_THEMES) add(e.title[0], e.title[1], 2, 'event', `イベント「${e.name}」で ポイントを 600 あつめた`, M => !!M.flags[e.title[0]]);
  add('ev3', 'イベントの常連', 2, 'event', 'イベントの称号を 3つ あつめた', M => M.evTitles >= 3);
  add('evall', '四季の達人', 3, 'event', `イベントの称号を ${D.EVENT_THEMES.length}つ ぜんぶ あつめた`, M => M.evTitles >= D.EVENT_THEMES.length);
  add('evrev1', 'まつりの出会い', 1, 'event', 'イベント限定の恐竜を 1体 ふっかつさせた', M => M.evRev >= 1);
  add('evrev10', '限定恐竜ハンター', 3, 'event', 'イベント限定の恐竜を 10体 ふっかつさせた', M => M.evRev >= 10);

  // キラキラ衣装（宝石の衣装）
  add('gem1', 'はじめてのキラキラ', 0, 'gem', 'キラキラ衣装を 1着 手に入れた', M => M.gems >= 1);
  add('gem6', '宝石コレクター', 1, 'gem', 'キラキラ衣装を 6着 手に入れた', M => M.gems >= 6);
  add('gemall', '宝石王', 2, 'gem', 'お店のキラキラ衣装を ぜんぶ 手に入れた', M => M.gemShopAll);

  const TITLE_CATS = { dig: '発掘', myth: '神話', revive: 'ふっかつ', great: '大成功', perfect: '100点', streak: '連続', fail: 'しっぱい', special: 'わざあり', rare: 'レア', el_fire: '炎', el_leaf: '森', el_water: '海', el_none: '大地', parts: '完全体', area: 'エリア', battle: 'バトル', level: '育成', team: 'チーム', gold: 'お金', login: '日数', time: '時間', star: 'とくべつ', gem: 'キラキラ', shiny: '色ちがい', tower: 'アジト', mission: 'ミッション', friend: '友だちバトル', event: 'イベント' };
  const TIERS = ['銅', '銀', '金', '虹', '神話', '神話・極'];

  // 見た目。need: 使えるようになる称号（null は最初から）
  const AVATARS = [
    { id: 'player', key: 'chara/player', name: '探検家', need: null },
    { id: 'av_girl', key: 'chara/av_girl', name: '探検家（ガール）', need: 'rev1' },
    { id: 'av_ranger', key: 'chara/av_ranger', name: '森のレンジャー', need: 'area_forest' },
    { id: 'av_diver', key: 'chara/av_diver', name: '海のダイバー', need: 'area_coast' },
    { id: 'av_fire', key: 'chara/av_fire', name: '火山の防火服', need: 'area_volcano' },
    { id: 'av_snow', key: 'chara/av_snow', name: '氷河の防寒服', need: 'area_glacier' },
    { id: 'av_desert', key: 'chara/av_desert', name: '遺跡の探検服', need: 'area_desert' },
    { id: 'av_cave', key: 'chara/av_cave', name: '洞くつのライト隊', need: 'area_cave' },
    { id: 'av_sky', key: 'chara/av_sky', name: '天空のパイロット', need: 'area_sky' },
    { id: 'av_tower', key: 'chara/av_tower', name: 'アジト破りの隊員', need: 'tower30' },
    // イベントでもらえる（own: もらった印）
    ...D.EVENT_THEMES.flatMap(e => [e.look, e.look2].map(([id, name]) => ({ id, key: 'chara/' + id, name, own: id, event: e.theme }))),
    { id: 'av_doctor', key: 'chara/av_doctor', name: 'ミニ博士', need: 'rev30' },
    { id: 'av_ninja', key: 'chara/av_ninja', name: '発掘忍者', need: 'great30' },
    { id: 'av_knight', key: 'chara/av_knight', name: 'ホネの騎士', need: 'win50' },
    { id: 'av_king', key: 'chara/av_king', name: '化石キング', need: 'titles30' },
    { id: 'av_legend', key: 'chara/av_legend', name: '伝説の隊長', need: 'legendall' },
    // キラキラ衣装（宝石）。price: お金で買う。need: 称号で使えるようになる。絵が入るまでは出さない
    ...[
      ['ruby', 'ルビーの ドレスアーマー', 800], ['sapphire', 'サファイアの 騎士', 800], ['emerald', 'エメラルドの 探検服', 800],
      ['topaz', 'トパーズの アイドル', 1200], ['amethyst', 'アメジストの 魔法使い', 1500], ['garnet', 'ガーネットの 怪盗', 2000],
      ['pearl', '真珠の プリンセス', 2500], ['aquamarine', 'アクアマリンの 船長', 3000], ['opal', 'オパールの 妖精', 4000],
      ['moonstone', 'ムーンストーンの 月の使者', 5000], ['amber', '琥珀の 古代王', 6000], ['diamond', 'ダイヤモンドの 王', 10000],
    ].map(([id, name, price]) => ({ id: 'gem_' + id, key: 'chara/gem_' + id, name, need: null, price, gem: true })),
    ...[
      ['crystal', '水晶の 守り手', 'perfect10'], ['rose', 'ローズクォーツの スター', 'day30'], ['obsidian', '黒曜石の ダークナイト', 'win100'],
      ['gold', '黄金の 大富豪', 'gold20000'], ['star', 'スターサファイアの 流れ星', 'streak10'], ['rainbow', '七色の 宝石王', 'gemall'],
    ].map(([id, name, need]) => ({ id: 'gem_' + id, key: 'chara/gem_' + id, name, need, gem: true })),
  ];
  const CARD_BGS = [
    { id: 'basic', name: '博物館', need: null, color: ['#c98a45', '#6a3f1c'] },
    { id: 'forest', name: '森', need: 'area_forest', color: ['#5fae4a', '#22521f'] },
    { id: 'coast', name: '海辺', need: 'area_coast', color: ['#58b8e8', '#1d5a8a'] },
    { id: 'volcano', name: '火山', need: 'area_volcano', color: ['#f07a3a', '#6a1a10'] },
    { id: 'glacier', name: '氷河', need: 'area_glacier', color: ['#cfeeff', '#4a7aa8'] },
    { id: 'night', name: '星空', need: 'night', color: ['#3a3a8a', '#0a0a2a'] },
    { id: 'desert', name: '遺跡', need: 'area_desert', color: ['#f0c070', '#8a5a20'] },
    { id: 'cave', name: '洞くつ', need: 'area_cave', color: ['#6a5aa0', '#1a1430'] },
    { id: 'sky', name: '天空', need: 'area_sky', color: ['#bfe6ff', '#5a9ad8'] },
    ...D.EVENT_THEMES.map(e => ({ id: e.bg[0], name: e.bg[1], own: 'bg_' + e.bg[0], event: e.theme, color: e.bg[2] })),
    { id: 'gold', name: '黄金', need: 'great50', color: ['#ffe066', '#b07a10'] },
    { id: 'rainbow', name: '虹', need: 'titles60', color: ['#ff9ad5', '#7ad0ff'] },
  ];
  const FRAMES = [
    { id: 'wood', name: '木', need: null, color: '#8a5a2a' },
    { id: 'silver', name: '銀', need: 'titles10', color: '#c8d0d8' },
    { id: 'gold', name: '金', need: 'titles30', color: '#f2c230' },
    { id: 'rainbow', name: '虹', need: 'titles60', color: '#ff7ad0' },
  ];

  // オープニングの場面（絵がなければ今ある背景を使う）
  const OPENING = [
    { key: 'scene/op1', alt: 'bg/forest', lines: ['ずっと ずっと 大昔。', 'この島には ふしぎな生き物たちが 元気にくらしていた。'] },
    { key: 'scene/op2', alt: 'bg/volcano', lines: ['ある日、島の火山が 大ふん火！', '生き物たちは 岩の中に とじこめられて…長い ながい ねむりについた。'] },
    { key: 'scene/op3', alt: 'bg/museum', lines: ['そして 今。', '島の博物館では、館長のドクター・ルーペが 化石をよみがえらせる機械を 完成させた！'] },
    { key: 'scene/op4', alt: 'bg/glacier', lines: ['ところが…化石をねらう「ホネドロ団」が 島じゅうの化石を ぬすみはじめた！'] },
    { key: 'scene/op5', alt: 'bg/title', lines: ['化石を守れるのは きみだけ！', '今日から きみは「化石発掘隊」の隊員だ！'] },
  ];

  // 新しい絵（ChatGPT に作ってもらう）。tools/art-prompts.js と art.js が使う
  const META_ART = [
    'icon/app',
    ...OPENING.map(o => o.key),
    ...AVATARS.filter(a => a.id !== 'player').map(a => a.key),
    ...CARD_BGS.map(b => 'card/bg_' + b.id),
    ...FRAMES.map(f => 'card/frame_' + f.id),
    'ui/tplate_0', 'ui/tplate_1', 'ui/tplate_2', 'ui/tplate_3', 'ui/tplate_4', 'ui/tplate_5',
    ...Object.keys(TITLE_CATS).map(c => 'icon/tt_' + c),
    'ui/title_get', 'ui/rank_1', 'ui/rank_2', 'ui/rank_3', 'ui/tut_hand', 'ui/lock',
    'bg/profile', 'bg/ranking',
    'icon/menu_profile', 'icon/menu_rank', 'icon/menu_settings', 'icon/share', 'card/sparkle',
    // やり込み（ミッション・アジト・かけら・お守り・色ちがい・イベント）
    'icon/menu_mission', 'icon/menu_tower', 'icon/frag', 'icon/charm', 'icon/shiny', 'icon/star_on', 'icon/star_off', 'icon/menu_comp', 'icon/friend_battle',
    'bg/tower', 'chara/tower_guard', 'chara/tower_keeper', 'bg/mission', 'ui/login_bonus', 'ui/levelup_star', 'ui/omikuji', 'bg/omikuji', ...['daikichi', 'chukichi', 'shokichi', 'kichi', 'suekichi'].map(k => 'gacha/kuji_' + k), 'ui/otoshidama',
    ...D.EVENT_THEMES.map(e => e.banner || 'ui/ev_' + e.theme),
  ];

  const META = { TITLES: T, TITLE_CATS, TIERS, AVATARS, CARD_BGS, FRAMES, OPENING, META_ART, title: id => T.find(t => t.id === id) };
  if (typeof module !== 'undefined') module.exports = META; else window.META = META;
})();
