// ゲームの中身（キャラ・技・エリア）。tools/art-prompts.js もこのファイルを読んで絵の指示文を作る
(function (root) {
  // 属性: 火 > 草 > 水 > 火 、無はどれにも強くも弱くもない
  const ELEMENTS = {
    fire: { name: '火', color: '#ff6a3d', beats: 'leaf' },
    leaf: { name: '草', color: '#4cc25a', beats: 'water' },
    water: { name: '水', color: '#3d9bff', beats: 'fire' },
    none: { name: '無', color: '#b9a37a', beats: null },
  };

  // 部位: 頭を掘ると復活。ほかの部位は技が増えて少し強くなる
  const PARTS = {
    head: { name: '頭' },
    body: { name: '胴' },
    tail: { name: 'しっぽ' },
    legs: { name: '足' },
  };
  const PART_ORDER = ['head', 'body', 'tail', 'legs'];

  // 技: pow=威力, st=使うスタミナ, kind=atk/heal/guard/burn/stun, all=全体
  const MOVES = {
    bite: { name: 'かみつき', pow: 22, st: 0, kind: 'atk' },
    tackle: { name: 'たいあたり', pow: 20, st: 0, kind: 'atk' },
    peck: { name: 'つつく', pow: 18, st: 0, kind: 'atk' },
    flameFang: { name: 'ほのおのキバ', pow: 40, st: 2, kind: 'atk', el: 'fire' },
    lavaRoar: { name: 'マグマのほえ声', pow: 30, st: 4, kind: 'atk', el: 'fire', all: true },
    infernoRex: { name: 'ギガフレイム', pow: 85, st: 6, kind: 'atk', el: 'fire' },
    emberPlates: { name: 'ひばなの背びれ', pow: 0, st: 2, kind: 'burn', el: 'fire' },
    heatGuard: { name: 'ねっぱの守り', pow: 0, st: 2, kind: 'guard' },
    meteorTail: { name: 'いんせきテール', pow: 60, st: 4, kind: 'atk', el: 'fire' },
    vineWhip: { name: 'つるのムチ', pow: 36, st: 2, kind: 'atk', el: 'leaf' },
    hornRush: { name: 'みつまたホーン', pow: 55, st: 3, kind: 'atk', el: 'leaf' },
    leafStorm: { name: 'このはあらし', pow: 28, st: 4, kind: 'atk', el: 'leaf', all: true },
    forestHeal: { name: 'もりのいぶき', pow: 35, st: 3, kind: 'heal', all: true },
    clawSlash: { name: 'カギヅメ', pow: 42, st: 2, kind: 'atk', el: 'leaf' },
    shellGuard: { name: 'こうらガード', pow: 0, st: 2, kind: 'guard' },
    clubTail: { name: 'こんぼうテール', pow: 50, st: 3, kind: 'atk', stun: 0.3 },
    longNeck: { name: 'ロングネック', pow: 45, st: 3, kind: 'atk', el: 'leaf' },
    aquaJet: { name: 'アクアジェット', pow: 38, st: 2, kind: 'atk', el: 'water' },
    tidalWave: { name: 'だいつなみ', pow: 32, st: 4, kind: 'atk', el: 'water', all: true },
    deepBite: { name: 'しんかいのアゴ', pow: 80, st: 6, kind: 'atk', el: 'water' },
    spiralHeal: { name: 'うずまきの泉', pow: 45, st: 3, kind: 'heal' },
    inkCloud: { name: 'すみ雲', pow: 0, st: 2, kind: 'stun' },
    skyDive: { name: 'スカイダイブ', pow: 48, st: 3, kind: 'atk', el: 'water' },
    iceTusk: { name: 'こおりのキバ', pow: 46, st: 3, kind: 'atk' },
    stomp: { name: 'じならし', pow: 30, st: 4, kind: 'atk', all: true },
    saberFang: { name: 'サーベルファング', pow: 70, st: 4, kind: 'atk' },
    pounce: { name: 'とびかかり', pow: 40, st: 2, kind: 'atk', stun: 0.2 },
    curlUp: { name: 'まるまる', pow: 0, st: 1, kind: 'guard' },
    tinyCheer: { name: 'がんばれコール', pow: 25, st: 2, kind: 'heal', all: true },
  };

  // キャラ（復活した古代生物）。base: hp/atk/def/spd。moves は部位の順（頭・胴・しっぽ・足）でふえる
  // look: 絵の指示文に使う見た目の説明（英語）
  const SPECIES = [
    { id: 'flarex', name: 'フレアレックス', el: 'fire', rare: 3, base: [120, 34, 20, 14], role: 'アタッカー',
      moves: ['bite', 'flameFang', 'meteorTail', 'infernoRex'],
      text: '大地を焼いたといわれる王さま恐竜。ほえるとキバに火がともる。',
      look: 'a tyrannosaurus-like theropod with crimson scales, glowing orange cracks like magma along its body, small flames at the tips of its teeth' },
    { id: 'emberstego', name: 'ヒバナステゴ', el: 'fire', rare: 2, base: [130, 24, 30, 9], role: 'サポート',
      moves: ['tackle', 'emberPlates', 'heatGuard', 'lavaRoar'],
      text: '背中の板がまっ赤に光る。板どうしをこすると火花がとぶ。',
      look: 'a stegosaurus-like dinosaur with burnt-orange skin and back plates that glow like hot coals, spiked tail with small sparks' },
    { id: 'magmaspino', name: 'マグマスピノ', el: 'fire', rare: 4, base: [140, 38, 24, 12], role: 'アタッカー',
      moves: ['bite', 'flameFang', 'lavaRoar', 'infernoRex'],
      text: '火山の奥にねむっていた伝説の帆の恐竜。帆から熱い風をふき出す。',
      look: 'a spinosaurus-like dinosaur with a huge sail on its back that looks like flowing lava, dark obsidian scales and golden eyes' },
    { id: 'leafraptor', name: 'リーフラプトル', el: 'leaf', rare: 1, base: [85, 26, 14, 22], role: 'スピード',
      moves: ['bite', 'clawSlash', 'vineWhip', 'leafStorm'],
      text: 'むれで森をかけぬける小さなハンター。羽は木の葉の色。',
      look: 'a small raptor dinosaur with leaf-green feathers, a sickle claw on each foot, and leaf-shaped feather crest' },
    { id: 'greenceratops', name: 'ミドリケラトス', el: 'leaf', rare: 2, base: [135, 25, 30, 8], role: 'タンク',
      moves: ['tackle', 'hornRush', 'shellGuard', 'forestHeal'],
      text: '3本のツノと大きなえりかざり。えりにはコケと小さな花がはえている。',
      look: 'a triceratops-like dinosaur with three horns and a large frill covered with moss and tiny flowers, olive green skin' },
    { id: 'clubankylo', name: 'ハンマーアンキロ', el: 'leaf', rare: 2, base: [125, 22, 36, 6], role: 'タンク',
      moves: ['tackle', 'shellGuard', 'clubTail', 'stomp'],
      text: 'よろいのような背中と、こんぼうのようなしっぽ。森の門番。',
      look: 'an ankylosaurus-like armored dinosaur with bark-like armor plates, mushrooms growing on its back, and a heavy club tail' },
    { id: 'tallbrachio', name: 'ノッポブラキオ', el: 'leaf', rare: 3, base: [160, 22, 24, 7], role: 'サポート',
      moves: ['tackle', 'longNeck', 'forestHeal', 'leafStorm'],
      text: 'とても首が長い。首のまわりにツタがまきついている。',
      look: 'a brachiosaurus-like long-necked dinosaur with gentle eyes, vines and leaves wrapped around its long neck, pale green skin' },
    { id: 'aquaptera', name: 'アクアプテラ', el: 'water', rare: 1, base: [80, 25, 14, 24], role: 'スピード',
      moves: ['peck', 'aquaJet', 'skyDive', 'tidalWave'],
      text: '海の上をすべるように飛ぶ。つばさから水しぶきがおちる。',
      look: 'a pteranodon-like flying reptile with sea-blue wings, a long head crest shaped like a wave, and water droplets on its wing tips' },
    { id: 'spiralmonite', name: 'ウズマキモナイト', el: 'water', rare: 1, base: [95, 18, 26, 10], role: 'ヒーラー',
      moves: ['tackle', 'spiralHeal', 'inkCloud', 'tidalWave'],
      text: 'うずまきの貝がらの古代生物。貝の中にきれいな水をためている。',
      look: 'an ammonite with a pearly spiral shell in turquoise and white, small tentacles, big friendly eyes' },
    { id: 'wavemosa', name: 'ナミモササ', el: 'water', rare: 3, base: [130, 34, 22, 15], role: 'アタッカー',
      moves: ['bite', 'aquaJet', 'tidalWave', 'deepBite'],
      text: '大昔の海の王さま。しっぽのひとふりで大波をおこす。',
      look: 'a mosasaur-like marine reptile with deep navy scales, white belly, flipper limbs and a shark-like tail fin with wave patterns' },
    { id: 'tundramammo', name: 'ツンドラマンモ', el: 'none', rare: 2, base: [150, 28, 28, 7], role: 'タンク',
      moves: ['tackle', 'iceTusk', 'stomp', 'shellGuard'],
      text: '氷の中からほり出された。長い毛の下はぽかぽかあたたかい。',
      look: 'a woolly mammoth with shaggy chestnut fur, huge curved tusks with frost on them, and small ice crystals in its fur' },
    { id: 'kibasmilo', name: 'キバスミロ', el: 'none', rare: 3, base: [100, 36, 16, 20], role: 'アタッカー',
      moves: ['bite', 'pounce', 'saberFang', 'iceTusk'],
      text: '長いキバをもつ古代のネコ。しずかにしのびよる。',
      look: 'a saber-toothed cat with sandy fur and dark stripes, two very long fangs, strong front legs' },
    { id: 'trilobee', name: 'サンヨウチュン', el: 'none', rare: 1, base: [75, 16, 24, 12], role: 'サポート',
      moves: ['tackle', 'curlUp', 'tinyCheer', 'stomp'],
      text: 'どこでも見つかる小さななかま。まるまって身をまもる。',
      look: 'a small round trilobite with a segmented shell in sandy brown, many tiny legs, big round eyes' },
  ];

  // エリア: table=[キャラid, 出やすさ], rivals=見回りの敵, boss=エリアのボス
  const AREAS = [
    { id: 'forest', name: 'ささやきの森', color: '#3f7a3a', ground: '#6b9a4a', block: '#2e5a2a', rock: '#8a7552',
      table: [['leafraptor', 5], ['trilobee', 5], ['greenceratops', 3], ['clubankylo', 2]],
      rivals: [{ name: 'ホネドロ団の下っぱ', team: [['trilobee', 2], ['leafraptor', 2]] }, { name: 'ホネドロ団の下っぱ', team: [['leafraptor', 3]] }],
      boss: { name: 'ホネドロ団 リーダー・ガラン', team: [['leafraptor', 4], ['clubankylo', 4], ['greenceratops', 5]] } },
    { id: 'coast', name: 'あおなみ海岸', color: '#2f6f9a', ground: '#d9c58f', block: '#3a87b8', rock: '#9c8c6e',
      table: [['spiralmonite', 5], ['aquaptera', 5], ['trilobee', 3], ['wavemosa', 2]],
      rivals: [{ name: 'ホネドロ団の下っぱ', team: [['aquaptera', 6], ['spiralmonite', 6]] }, { name: 'ホネドロ団の下っぱ', team: [['trilobee', 6], ['aquaptera', 7]] }],
      boss: { name: 'ホネドロ団 リーダー・シズク', team: [['spiralmonite', 8], ['aquaptera', 8], ['wavemosa', 9]] } },
    { id: 'volcano', name: 'ほむら火山', color: '#7a2f22', ground: '#5a4a44', block: '#2b2222', rock: '#6e4b3a',
      table: [['emberstego', 5], ['flarex', 2], ['trilobee', 3], ['magmaspino', 1]],
      rivals: [{ name: 'ホネドロ団の下っぱ', team: [['emberstego', 10], ['leafraptor', 10]] }, { name: 'ホネドロ団の下っぱ', team: [['flarex', 11], ['trilobee', 10]] }],
      boss: { name: 'ホネドロ団 リーダー・ボルグ', team: [['emberstego', 12], ['flarex', 13], ['magmaspino', 13]] } },
    { id: 'glacier', name: 'しろがね氷河', color: '#7fb4d6', ground: '#e8f2fa', block: '#9cc6e3', rock: '#a7b7c4',
      table: [['tundramammo', 4], ['kibasmilo', 3], ['tallbrachio', 2], ['trilobee', 3]],
      rivals: [{ name: 'ホネドロ団の幹部', team: [['tundramammo', 15], ['kibasmilo', 15]] }, { name: 'ホネドロ団の幹部', team: [['wavemosa', 15], ['tallbrachio', 15]] }],
      boss: { name: 'ホネドロ団 ボス・ドクロード', team: [['kibasmilo', 18], ['magmaspino', 18], ['wavemosa', 19]] } },
  ];

  const SHOP = [
    { id: 'drill2', name: 'ドリル Lv2', price: 300, text: 'ドリルの太さが大きくなる' },
    { id: 'hammer2', name: 'ハンマー Lv2', price: 300, text: 'ハンマーで化石が傷つきにくくなる' },
    { id: 'time', name: 'クリーニング時間 +10秒', price: 400, text: '岩をけずる時間がのびる' },
    { id: 'radar2', name: 'レーダー Lv2', price: 500, text: '遠くの化石まで反応する' },
  ];

  // 画面のデザイン部品。kind: button=のびるボタン / panel=のびる枠(中もぬる) / frame=のびる枠(中は透明)
  //  icon=アイコン / center=まん中に置く絵 / bg=画面の背景（縦長）
  const UI_ART = [
    ['ui/btn_main', 'button', '大事なボタン（はじめる・発掘に行く・ターン終了・OK）'],
    ['ui/btn_sub', 'button', 'ふつうのボタン（もどる・なかま・図鑑など）'],
    ['ui/btn_ok', 'button', '決定ボタン（できた！）'],
    ['ui/btn_move', 'button', 'バトルの技ボタン'],
    ['ui/btn_tool', 'button', '道具ボタン（えらんでいない）'],
    ['ui/btn_tool_on', 'button', '道具ボタン（えらんでいる）'],
    ['ui/btn_dig', 'center', '丸い「掘る」ボタン'],
    ['ui/dpad_arrow', 'center', '十字キーの矢印ボタン（上向き1枚を回して使う）'],
    ['ui/panel', 'panel', '明るい紙の枠（会話・メッセージ）'],
    ['ui/card', 'panel', '暗い板の枠（カード・ショップ・お金・レーダー）'],
    ['ui/unit_frame', 'panel', 'バトルのキャラ枠'],
    ['ui/title_plate', 'panel', '画面の見出しの札'],
    ['ui/tray', 'frame', 'クリーニング台の枠'],
    ['ui/map_frame', 'frame', '探索マップの枠'],
    ['ui/result_rays', 'center', 'ふっかつした時の後光'],
    ['ui/badge', 'center', '点数ランクのメダル（文字なし）'],
    ['ui/burst', 'center', 'クリーニング結果の星形バナー（文字なし）'],
    ['icon/xray', 'icon', 'X線'],
    ['icon/menu_dig', 'icon', 'メニュー: 発掘'], ['icon/menu_team', 'icon', 'メニュー: なかま'],
    ['icon/menu_dex', 'icon', 'メニュー: 図鑑'], ['icon/menu_shop', 'icon', 'メニュー: ショップ'],
    ['icon/back', 'icon', 'もどる'], ['icon/dig', 'icon', '掘る'], ['icon/swap', 'icon', '入れかえ'], ['icon/run', 'icon', 'にげる'],
    ['icon/st_on', 'icon', 'スタミナ（ある）'], ['icon/st_off', 'icon', 'スタミナ（ない）'],
    ['icon/el_fire', 'icon', '属性: 火'], ['icon/el_leaf', 'icon', '属性: 草'], ['icon/el_water', 'icon', '属性: 水'], ['icon/el_none', 'icon', '属性: 無'],
    ['bg/areas', 'bg', 'エリアえらびの背景'], ['bg/clean', 'bg', 'クリーニングの背景'], ['bg/team', 'bg', 'なかま画面の背景'],
    ['bg/dex', 'bg', '図鑑の背景'], ['bg/shop', 'bg', 'ショップの背景'],
  ];

  const DATA = { ELEMENTS, PARTS, PART_ORDER, MOVES, SPECIES, AREAS, SHOP, UI_ART };
  DATA.species = id => SPECIES.find(s => s.id === id);
  if (typeof module !== 'undefined') module.exports = DATA; else root.DATA = DATA;
})(this);
