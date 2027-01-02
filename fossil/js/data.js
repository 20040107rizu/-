// ゲームの中身（キャラ・技・エリア）。tools/art-prompts.js もこのファイルを読んで絵の指示文を作る
(function (root) {
  // 属性: 火 > 草 > 水 > 火 、無はどれにも強くも弱くもない
  const ELEMENTS = {
    fire: { name: '火', color: '#ff6a3d', beats: 'leaf' },
    leaf: { name: '草', color: '#4cc25a', beats: 'water' },
    water: { name: '水', color: '#3d9bff', beats: 'fire' },
    none: { name: '無', color: '#b9a37a', beats: 'none' },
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
    greatForest: { name: 'だいしんりんの いかり', pow: 82, st: 6, kind: 'atk', el: 'leaf' }, // ショップの 技伝授本
    // ここから ショップの 技伝授本で おぼえる 技（どの 恐竜も もともとは 持っていない）
    blazeCharge: { name: 'フレイムチャージ', pow: 58, st: 3, kind: 'atk', el: 'fire' },
    flameWall: { name: 'ほのおの かべ', pow: 0, st: 2, kind: 'guard', el: 'fire' },
    scorchBreath: { name: 'やけつく いき', pow: 0, st: 2, kind: 'burn', el: 'fire' },
    volcanoBurst: { name: 'ボルケーノバースト', pow: 95, st: 7, kind: 'atk', el: 'fire' },
    thornCharge: { name: 'いばらタックル', pow: 58, st: 3, kind: 'atk', el: 'leaf' },
    pollenSleep: { name: 'ねむりの 花粉', pow: 0, st: 2, kind: 'stun', el: 'leaf' },
    bloomHeal: { name: 'はなの いやし', pow: 50, st: 3, kind: 'heal', el: 'leaf' },
    verdantStorm: { name: 'みどりの だいせんぷう', pow: 44, st: 5, kind: 'atk', el: 'leaf', all: true },
    worldTree: { name: 'せかいじゅの いかり', pow: 95, st: 7, kind: 'atk', el: 'leaf' },
    bubbleShot: { name: 'あわシャワー', pow: 32, st: 1, kind: 'atk', el: 'water' },
    torrent: { name: 'げきりゅう', pow: 58, st: 3, kind: 'atk', el: 'water' },
    frostBreath: { name: 'こおりの いき', pow: 0, st: 2, kind: 'stun', el: 'water' },
    tideHeal: { name: 'しおの めぐみ', pow: 38, st: 4, kind: 'heal', el: 'water', all: true },
    maelstrom: { name: 'だいうずしお', pow: 44, st: 5, kind: 'atk', el: 'water', all: true },
    abyssCrush: { name: 'アビスクラッシュ', pow: 95, st: 7, kind: 'atk', el: 'water' },
    ironGuard: { name: 'てっぺきの かまえ', pow: 0, st: 1, kind: 'guard' },
    roar: { name: 'いかくの ほえごえ', pow: 0, st: 3, kind: 'stun' },
    boneBoomerang: { name: 'ホネブーメラン', pow: 62, st: 4, kind: 'atk' },
    quake: { name: 'だいじしん', pow: 48, st: 6, kind: 'atk', all: true },
    ancientPower: { name: 'こだいの ちから', pow: 100, st: 8, kind: 'atk' },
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

  // ---------- 追加の技 ----------
  Object.assign(MOVES, {
    emberShot: { name: 'ひのこ', pow: 30, st: 1, kind: 'atk', el: 'fire' },
    blazeRush: { name: 'かえんタックル', pow: 54, st: 3, kind: 'atk', el: 'fire' },
    heatWave: { name: 'ねっぷう', pow: 26, st: 3, kind: 'atk', el: 'fire', all: true },
    warmLight: { name: 'ぬくもりの光', pow: 30, st: 3, kind: 'heal', all: true },
    sunBurst: { name: 'たいようフレア', pow: 92, st: 7, kind: 'atk', el: 'fire' },
    waterGun: { name: 'みずでっぽう', pow: 30, st: 1, kind: 'atk', el: 'water' },
    hydroTail: { name: 'アクアテール', pow: 54, st: 3, kind: 'atk', el: 'water' },
    bubbleHeal: { name: 'あわのいやし', pow: 30, st: 3, kind: 'heal', all: true },
    abyssWave: { name: 'しんかいのうず', pow: 92, st: 7, kind: 'atk', el: 'water' },
    seedShot: { name: 'タネマシンガン', pow: 30, st: 1, kind: 'atk', el: 'leaf' },
    thornSpear: { name: 'いばらのやり', pow: 54, st: 3, kind: 'atk', el: 'leaf' },
    pollenMist: { name: 'かふんの霧', pow: 0, st: 2, kind: 'stun' },
    leafGuard: { name: 'はっぱのたて', pow: 0, st: 1, kind: 'guard' },
    gaiaForce: { name: 'だいちのいかり', pow: 92, st: 7, kind: 'atk', el: 'leaf' },
    rockThrow: { name: 'いわおとし', pow: 30, st: 1, kind: 'atk' },
    headbutt: { name: 'ずつき', pow: 50, st: 3, kind: 'atk', stun: 0.2 },
    sandCloud: { name: 'すなけむり', pow: 0, st: 2, kind: 'stun' },
    thickFur: { name: 'あついけがわ', pow: 0, st: 1, kind: 'guard' },
    boneCrush: { name: 'ホネくだき', pow: 92, st: 7, kind: 'atk' },
  });

  // 属性ごとの技の種類
  const EL_MOVES = {
    fire: { shot: 'emberShot', mid: 'flameFang', strong: 'blazeRush', all: 'heatWave', heal: 'warmLight', status: 'emberPlates', guard: 'heatGuard', big: 'infernoRex', ult: 'sunBurst' },
    water: { shot: 'waterGun', mid: 'aquaJet', strong: 'hydroTail', all: 'tidalWave', heal: 'bubbleHeal', status: 'inkCloud', guard: 'shellGuard', big: 'deepBite', ult: 'abyssWave' },
    leaf: { shot: 'seedShot', mid: 'vineWhip', strong: 'thornSpear', all: 'leafStorm', heal: 'forestHeal', status: 'pollenMist', guard: 'leafGuard', big: 'hornRush', ult: 'gaiaForce' },
    none: { shot: 'rockThrow', mid: 'pounce', strong: 'headbutt', all: 'stomp', heal: 'tinyCheer', status: 'sandCloud', guard: 'thickFur', big: 'saberFang', ult: 'boneCrush' },
  };
  // 役わりごとの強さ（レア度1のとき）と、技のならび（頭→胴→しっぽ→足）
  const ROLE = {
    'アタッカー': { base: [105, 32, 18, 15], moves: ['bite', 'shot', 'strong', 'big'] },
    'スピード': { base: [85, 27, 15, 23], moves: ['bite', 'shot', 'mid', 'all'] },
    'タンク': { base: [140, 22, 32, 7], moves: ['tackle', 'guard', 'strong', 'all'] },
    'サポート': { base: [115, 22, 26, 11], moves: ['tackle', 'status', 'shot', 'all'] },
    'ヒーラー': { base: [105, 18, 24, 11], moves: ['tackle', 'heal', 'status', 'all'] },
  };

  // 追加のキャラ: [id, 名前, 属性, レア度, 役わり, 体のつくり, すむエリア, 見た目(英語), 図鑑の文]
  // 体のつくり(kind): dino / flyer / marine / fish / shell / bug / mammal / bird / snake / croc / lily
  const MORE = [
    // ---- 火 ----
    ['cinderaptor', 'ヒノコラプトル', 'fire', 1, 'スピード', 'dino', 'volcano', 'a small quick raptor dinosaur with ember-red feathers whose tips glow like sparks', 'しっぽをふると 火の粉がまう。むれで火山をかけまわる。'],
    ['blazeceratops', 'ホムラケラトプス', 'fire', 2, 'タンク', 'dino', 'volcano', 'a triceratops-like dinosaur with a frill shaped like a ring of flames and dark red scales', 'えりかざりが 赤くもえている。おこると 火の輪が大きくなる。'],
    ['ashpachy', 'ハイアタマパキ', 'fire', 2, 'タンク', 'dino', 'volcano', 'a pachycephalosaurus with a smoldering dome-shaped head covered in gray ash and orange cracks', '石頭から けむりが出ている。ずつきは 火山の岩もわる。'],
    ['lavallo', 'ヨウガンアロ', 'fire', 2, 'アタッカー', 'dino', 'volcano', 'an allosaurus-like predator with black scales and bright lava-orange stripes', 'しま模様の中を ようがんが流れている。足あとが こげている。'],
    ['coalankylo', 'スミヨロイアンキロ', 'fire', 2, 'タンク', 'dino', 'volcano', 'an ankylosaurus with armor plates like glowing lumps of coal and a tail club that smolders', 'よろいは すみのように黒く、中は まっ赤にもえている。'],
    ['sunptera', 'サンプテラ', 'fire', 2, 'スピード', 'flyer', 'volcano', 'a pterosaur with wide orange wings that glow like a sunset and a short pointed crest', 'つばさで 太陽の熱をあつめて 空高くまう。'],
    ['flarecarno', 'カエンカルノ', 'fire', 3, 'アタッカー', 'dino', 'volcano', 'a carnotaurus with two short horns that burn like torches and tiny arms, crimson skin', '頭の2本のツノに 火がともる。とても足が速い。'],
    ['smokedimetro', 'ケムリディメト', 'fire', 1, 'サポート', 'dino', 'volcano', 'a dimetrodon with a tall sail on its back that lets out soft gray smoke, rusty brown skin', '背中の帆から けむりを出して 身をかくす。'],
    ['heatgorgo', 'ネッパゴルゴ', 'fire', 2, 'アタッカー', 'mammal', 'volcano', 'a gorgonopsid (ancient saber-toothed reptile-like predator) with red-hot fangs and reddish hide', '大きなキバが 熱をもっている。大昔の 草原のハンター。'],
    ['emberelephant', 'ヒダルマンモ', 'fire', 3, 'タンク', 'mammal', 'volcano', 'a mammoth with fiery orange-red fur like flickering flames and tusks glowing at the tips', 'もえるような毛で 冷えた溶岩の上でも ぽかぽか。'],
    ['hotbaryonyx', 'ネツヅメバリオ', 'fire', 2, 'アタッカー', 'croc', 'volcano', 'a baryonyx with a long crocodile-like snout and huge hooked thumb claws that glow red-hot', '赤く熱いツメで 温泉の魚をとる。'],
    ['infernoquetz', 'グレンケツァル', 'fire', 4, 'アタッカー', 'flyer', 'volcano', 'a gigantic quetzalcoatlus-like pterosaur with vast wings trailing flames like a phoenix', '伝説の巨大な翼竜。羽ばたくと 空が赤くそまる。'],
    ['sparkcompy', 'パチパチコンプ', 'fire', 1, 'スピード', 'dino', 'volcano', 'a tiny compsognathus with yellow-orange scales that crackle with little sparks', '小さいけれど すばしっこい。走ると パチパチ音がする。'],
    ['flamenura', 'ホムラメガネウラ', 'fire', 1, 'スピード', 'bug', 'volcano', 'a giant prehistoric dragonfly (meganeura) with four flame-patterned wings and a red body', '大昔の巨大トンボ。はねが ほのおのように光る。'],
    ['volcanosaur', 'カザンサウルス', 'fire', 3, 'タンク', 'dino', 'volcano', 'a huge long-necked sauropod whose back has small rocky cones that puff steam like tiny volcanoes', '背中に小さな火山を のせている。のんびり屋。'],
    ['torchtrilo', 'タイマツサンヨウ', 'fire', 1, 'サポート', 'bug', 'volcano', 'a trilobite with a shell that glows orange like a lantern from inside', 'からが ランタンのように光る。暗い洞くつの道しるべ。'],
    ['magmanite', 'マグマモナイト', 'fire', 2, 'ヒーラー', 'shell', 'volcano', 'an ammonite with a dark spiral shell lined with glowing magma-orange ridges', 'からの中の あたたかいお湯で なかまを元気にする。'],
    ['flarebird', 'ヒノトリス', 'fire', 2, 'スピード', 'bird', 'volcano', 'an archaeopteryx-like early bird with flame-red feathers, toothy beak and clawed wings', 'ほのおの色の羽をもつ 大昔の鳥。'],
    ['hellpig', 'ヒゴロドン', 'fire', 2, 'アタッカー', 'mammal', 'volcano', 'an entelodont (huge prehistoric pig-like mammal) with a big bony jaw, coarse black-red bristles that smolder', '大きなアゴで なんでも かみくだく。毛が少しこげている。'],
    ['blazeterror', 'カエンテロル', 'fire', 2, 'アタッカー', 'bird', 'volcano', 'a terror bird (giant flightless predatory bird) with a huge hooked beak and fiery orange plumage', '飛べないけれど 足が速い。くちばしが 熱い。'],
    ['solrex', 'ソルレックス', 'fire', 4, 'アタッカー', 'dino', 'volcano', 'a majestic tyrannosaurus with golden scales and a radiant sun-like halo of flame around its neck', '太陽の王とよばれる 伝説の恐竜。'],
    ['emberiguano', 'ヒバナイグアノ', 'fire', 1, 'サポート', 'dino', 'volcano', 'an iguanodon with thumb spikes that glow like hot iron and warm brown skin with orange speckles', '親指のトゲを こすって 火花を出す。'],
    // ---- 水 ----
    ['bubbleplesio', 'アワプレシオ', 'water', 2, 'ヒーラー', 'marine', 'coast', 'a plesiosaur with a long neck, four flippers and a pale blue body dotted with shiny bubble patterns', '口から きれいな あわを出して なかまをいやす。'],
    ['tideichthyo', 'シオイクチオ', 'water', 1, 'スピード', 'marine', 'coast', 'a dolphin-shaped ichthyosaur with huge round eyes, a crescent tail and teal skin', '大きな目で 暗い海でもよく見える。泳ぎの名人。'],
    ['deepmegalo', 'シンカイメガロ', 'water', 3, 'アタッカー', 'fish', 'coast', 'a megalodon, a gigantic shark with rows of big triangular teeth and dark navy skin', '大昔の海の 巨大ザメ。歯の化石は手のひらより大きい。'],
    ['armorfish', 'ヨロイダンクル', 'water', 3, 'タンク', 'fish', 'coast', 'a dunkleosteus, an armored prehistoric fish with a heavy bony head plate and blade-like jaw plates', '頭が かたいよろいでおおわれた 大昔の魚。'],
    ['rainanomalo', 'アメアノマロ', 'water', 1, 'スピード', 'bug', 'coast', 'an anomalocaris with flowing side flaps, two spiky grabbing arms and big stalked eyes, blue-purple body', 'ひらひらのヒレで 水の中を すべるように泳ぐ。'],
    ['pearlnauti', 'シンジュノーチ', 'water', 1, 'ヒーラー', 'shell', 'coast', 'an orthocone nautiloid with a long straight cone-shaped pearly shell and soft tentacles', 'まっすぐな からを もつ。真珠のように光る。'],
    ['frostlio', 'コオリリオプレ', 'water', 3, 'アタッカー', 'marine', 'coast', 'a liopleurodon with a big crocodile-like head, four strong flippers and icy-blue skin with frost patterns', '海の大きなハンター。つめたい海の底にすむ。'],
    ['mistelasmo', 'キリエラスモ', 'water', 2, 'サポート', 'marine', 'coast', 'an elasmosaurus with an extremely long neck and a misty white-blue body', 'とても長い首で 海面のきりの上を 見わたす。'],
    ['seaturtle', 'オオウミガメロン', 'water', 2, 'タンク', 'marine', 'coast', 'an archelon, a giant prehistoric sea turtle with a leathery ridged shell and big front flippers', 'とても大きな 大昔のウミガメ。こうらは 船のよう。'],
    ['coralcrino', 'サンゴウミユリ', 'water', 1, 'ヒーラー', 'lily', 'coast', 'a crinoid (sea lily) with a long segmented stalk and feathery arms like a flower, coral pink and white', '花のように見えるけれど 動物。うでで なかまをなでる。'],
    ['inkbelem', 'スミベレム', 'water', 1, 'サポート', 'shell', 'coast', 'a belemnite, a squid-like creature with a bullet-shaped inner shell, ten arms and dark blue ink spots', 'すみをはいて てきの目をくらます。'],
    ['longneckty', 'ナガクビタニス', 'water', 2, 'アタッカー', 'marine', 'coast', 'a tanystropheus with an absurdly long stiff neck, a small head and a lizard body, sea-green skin', '体より長い首で 岩のすきまの魚をとる。'],
    ['glacierbasilo', 'ヒョウガバシロ', 'water', 3, 'アタッカー', 'marine', 'glacier', 'a basilosaurus, a long serpent-like ancient whale with small flippers and sharp teeth, ice-blue and white', 'へびのように長い 大昔のクジラ。'],
    ['dropdiplo', 'シズクディプロ', 'water', 2, 'タンク', 'mammal', 'coast', 'a diplocaulus, an amphibian with a wide boomerang-shaped head and a flat body, aqua blue', 'ブーメランのような頭で 流れの中でも ふんばる。'],
    ['sawhelico', 'ウズシオヘリコ', 'water', 2, 'アタッカー', 'fish', 'coast', 'a helicoprion, a shark-like fish with a spiral whorl of teeth in its lower jaw, steel blue', 'あごに うずまきの歯がならぶ ふしぎな魚。'],
    ['kronoking', 'カイリュウクロノ', 'water', 4, 'アタッカー', 'marine', 'coast', 'a gigantic kronosaurus with an enormous head, four powerful flippers and deep blue scales with glowing wave patterns', '海の王とよばれる 伝説の海竜。'],
    ['seascorpion', 'ウミサソリン', 'water', 1, 'スピード', 'bug', 'coast', 'a eurypterid (sea scorpion) with paddle legs, big pincers and a segmented teal body', '大昔の海の サソリのなかま。パドルの足で泳ぐ。'],
    ['shellcrusher', 'カイガラプラコ', 'water', 1, 'タンク', 'marine', 'coast', 'a placodus, a stocky marine reptile with flat crushing teeth, a bumpy back and short flippers', '平たい歯で 貝をバリバリ食べる。'],
    ['devilfrog', 'オオガエルベル', 'water', 2, 'サポート', 'mammal', 'coast', 'a beelzebufo, a huge round prehistoric frog with a wide mouth and green-blue skin with warty spots', 'とても大きなカエル。大きな声で なかまをはげます。'],
    ['finwalker', 'アシヒレティク', 'water', 1, 'スピード', 'fish', 'coast', 'a tiktaalik, a fish with sturdy leg-like front fins, a flat head and scaly olive-blue body', '陸に上がりかけた 大昔の魚。ヒレで歩く。'],
    ['sievptera', 'アミクチプテラ', 'water', 2, 'アタッカー', 'flyer', 'coast', 'a pterodaustro, a pink-tinted pterosaur with a long upward-curved jaw full of fine bristle teeth', '細い歯で 水をこして エサをとる 翼竜。'],
    ['leviathan', 'リヴァイアクジラ', 'water', 4, 'アタッカー', 'marine', 'glacier', 'a livyatan, a giant prehistoric sperm whale with enormous teeth on both jaws, dark blue-gray with white scars', '海の怪物とよばれた 伝説の大クジラ。'],
    // ---- 草 ----
    ['mossiguano', 'コケイグアノ', 'leaf', 1, 'タンク', 'dino', 'forest', 'an iguanodon covered in soft moss with tiny ferns growing on its back, thumb spikes', '背中のコケに 小鳥が巣をつくる。'],
    ['fernpara', 'シダパラサウ', 'leaf', 2, 'ヒーラー', 'dino', 'forest', 'a parasaurolophus with a long backward head crest shaped like a fern leaf, green and cream stripes', 'トサカで やさしい音をならして なかまをいやす。'],
    ['vineamarga', 'ツタアマルガ', 'leaf', 2, 'サポート', 'dino', 'forest', 'an amargasaurus with two rows of tall neck spines wrapped in green vines and small leaves', '首のトゲに ツタがからまっている。'],
    ['thornstyraco', 'トゲスティラコ', 'leaf', 2, 'アタッカー', 'dino', 'forest', 'a styracosaurus with a frill of long spikes like rose thorns and a big nose horn, dark green', 'えりのトゲは バラのトゲのように するどい。'],
    ['bloommaia', 'ハナマイア', 'leaf', 1, 'ヒーラー', 'dino', 'forest', 'a maiasaura with a gentle face and flowers blooming along its back, soft green skin', 'やさしい子育て上手。背中に花がさく。'],
    ['scythetheri', 'カマテリジノ', 'leaf', 3, 'アタッカー', 'dino', 'forest', 'a therizinosaurus with enormous scythe-like claws, a pot belly and leafy green feathers', '長いツメで 高い木の葉をかりとる。'],
    ['sproutpsitta', 'メブキプシッタ', 'leaf', 1, 'スピード', 'dino', 'forest', 'a psittacosaurus with a parrot-like beak, quill bristles on its tail like new sprouts', 'しっぽに 新芽のような毛がはえている。'],
    ['treediplo', 'ジュモクディプロ', 'leaf', 3, 'タンク', 'dino', 'forest', 'a diplodocus with a small tree growing on its back and a very long whip tail, bark-brown and green', '背中に 本物の木がはえている。'],
    ['galegalli', 'ハヤテガリミ', 'leaf', 2, 'スピード', 'dino', 'forest', 'a gallimimus, an ostrich-like dinosaur with long legs and leaf-green feathers', '森の中を 風のように走る。'],
    ['eggovi', 'タマゴオヴィ', 'leaf', 1, 'サポート', 'dino', 'forest', 'an oviraptor with a rounded head crest, a toothless beak and green-yellow feathers, holding a leaf', '木の実をあつめるのが大好き。'],
    ['forestdeino', 'モリデイノニクス', 'leaf', 2, 'アタッカー', 'dino', 'forest', 'a deinonychus with a big sickle claw on each foot and moss-green feathers with dark stripes', '大きなカギヅメで 森をまもる。'],
    ['leaftailrham', 'コノハランフォ', 'leaf', 1, 'スピード', 'flyer', 'forest', 'a rhamphorhynchus with a long tail ending in a leaf-shaped vane and green wings', 'しっぽの先が 葉っぱの形をしている翼竜。'],
    ['mossmega', 'クサメガテリ', 'leaf', 2, 'タンク', 'mammal', 'forest', 'a megatherium, a giant ground sloth standing tall with long claws and shaggy fur with moss growing in it', '大きな体の ナマケモノ。毛の中にコケがはえる。'],
    ['seedglypto', 'タネグリプト', 'leaf', 2, 'タンク', 'mammal', 'forest', 'a glyptodon, an armadillo-like mammal with a big dome shell where small plants and seeds sprout', 'まるいこうらに 草花がめばえている。'],
    ['bellcrest', 'スズランベオ', 'leaf', 2, 'ヒーラー', 'dino', 'forest', 'a lambeosaurus with a hatchet-shaped head crest decorated with bell-like white flowers', 'トサカの花が 鈴のような音をならす。'],
    ['ferndmonto', 'シダエドモン', 'leaf', 1, 'サポート', 'dino', 'forest', 'an edmontosaurus with a wide duck-like bill and fern-patterned green skin', 'たくさんの歯で 草をもぐもぐ食べる。'],
    ['rosekentro', 'バラケントロ', 'leaf', 2, 'アタッカー', 'dino', 'forest', 'a kentrosaurus with back plates turning into long spikes like rose stems, with a few red rose buds', 'バラのつぼみが トゲの先につく。'],
    ['twinhornarsi', 'フタツノアルシノ', 'leaf', 2, 'アタッカー', 'mammal', 'forest', 'an arsinoitherium, a rhino-like mammal with two huge horns side by side on its nose, olive-green skin', '鼻の上の大きな2本ヅノで おしだす。'],
    ['clawchalico', 'カギヅメカリコ', 'leaf', 2, 'サポート', 'mammal', 'forest', 'a chalicothere, a horse-like mammal with long front legs, knuckle-walking claws and leafy mane', 'ツメで枝を引きよせて 葉っぱを食べる。'],
    ['jungletitan', 'ジュカイタイタン', 'leaf', 4, 'タンク', 'dino', 'forest', 'a gigantic titanosaur whose back is a whole little forest with tall trees, vines hanging from its neck', '背中に森をのせて歩く 伝説の巨大恐竜。'],
    ['verdantgiga', 'ヨウリョクギガノ', 'leaf', 4, 'アタッカー', 'dino', 'forest', 'a majestic giganotosaurus with emerald scales, leaf-shaped crystal spikes along its spine and golden eyes', '森の王とよばれる 伝説の肉食恐竜。'],
    // ---- 無 ----
    ['stonepachy', 'イシアタマパキ', 'none', 1, 'タンク', 'dino', 'glacier', 'a pachycephalosaurus with a thick stone-gray dome skull ringed with little knobs', 'かたい石頭で なんでもはね返す。'],
    ['woollyrhino', 'ケサイノ', 'none', 2, 'タンク', 'mammal', 'glacier', 'a woolly rhinoceros with long shaggy brown fur and a huge flat front horn', 'ふさふさの毛で 雪の中でも へっちゃら。'],
    ['direwolfy', 'オオカミルフ', 'none', 2, 'スピード', 'mammal', 'glacier', 'a dire wolf, a big sturdy prehistoric wolf with gray fur and strong jaws', 'なかまと 息をあわせて かりをする。'],
    ['bigantler', 'オオツノシカロス', 'none', 2, 'サポート', 'mammal', 'glacier', 'a megaloceros (giant deer) with enormous wide palm-shaped antlers and reddish-brown coat', 'とても大きなツノを もつ大昔のシカ。'],
    ['cavebear', 'ホラアナベア', 'none', 2, 'アタッカー', 'mammal', 'glacier', 'a cave bear with a huge domed head, thick dark brown fur and big claws', '洞くつで ねむる大きなクマ。'],
    ['bigbird', 'ドッシリガストル', 'none', 1, 'タンク', 'bird', 'glacier', 'a gastornis, a huge flightless bird with a massive parrot-like beak and gray-brown feathers', '飛べないけれど 体がとても大きい鳥。'],
    ['bigjaw', 'アゴデカアンドリュ', 'none', 3, 'アタッカー', 'mammal', 'glacier', 'an andrewsarchus, a big hoofed predator mammal with a very long massive skull and dark fur', 'とても長いアゴをもつ 大昔のけもの。'],
    ['giantrhino', 'キョジンパラケラ', 'none', 3, 'タンク', 'mammal', 'glacier', 'a paraceratherium, a gigantic hornless rhino with a long neck and long legs, gray skin', 'キリンより せが高い 大昔のサイ。'],
    ['clubglypto', 'ハンマーグリプト', 'none', 2, 'タンク', 'mammal', 'glacier', 'a doedicurus, a glyptodont with a dome shell and a spiked club tail, sandy brown', 'しっぽの先の トゲこんぼうで みをまもる。'],
    ['scimitarcat', 'カタナネコ', 'none', 2, 'スピード', 'mammal', 'glacier', 'a homotherium (scimitar-toothed cat) with flat curved fangs, long front legs and pale tawny fur', '刀のような 平たいキバの ネコ。'],
    ['downtusk', 'シタキバデイノ', 'none', 2, 'タンク', 'mammal', 'glacier', 'a deinotherium, an elephant-like giant with tusks curving downward from its lower jaw', 'したアゴから 下向きのキバが生えている。'],
    ['stubbornmoscho', 'ガンコモスコ', 'none', 1, 'タンク', 'mammal', 'glacier', 'a moschops, a stocky barrel-chested synapsid with a thick skull and short legs, tan colored', 'とても がんこ。頭どうしで おしくらまんじゅう。'],
    ['bigheaddimor', 'オオアタマディモル', 'none', 1, 'スピード', 'flyer', 'glacier', 'a dimorphodon, a small pterosaur with a huge puffin-like head and colorful beak', '頭が大きい 小さな翼竜。'],
    ['fourwing', 'ヨツバネミクロ', 'none', 1, 'スピード', 'bird', 'glacier', 'a microraptor, a crow-sized feathered dinosaur with four wings (feathers on arms and legs), iridescent black', '4枚のつばさで 木から木へ すべるように飛ぶ。'],
    ['megapede', 'ムカデプレウラ', 'none', 2, 'サポート', 'bug', 'glacier', 'an arthropleura, a giant millipede with many segmented plates and lots of legs, brown and cream', '大昔の巨大ヤスデ。人より長い。'],
    ['giantmonitor', 'オオトカゲラニア', 'none', 2, 'アタッカー', 'croc', 'glacier', 'a megalania, a giant monitor lizard with a long forked tongue, spotted gray-brown scales', '大昔の 巨大なオオトカゲ。'],
    ['titanoboa', 'タイタンボア', 'none', 3, 'アタッカー', 'snake', 'glacier', 'a titanoboa, a gigantic prehistoric snake with thick coils and olive-brown diamond patterns', '大昔の 巨大なヘビ。とても長い。'],
    ['supercroc', 'スーパーワニクス', 'none', 3, 'アタッカー', 'croc', 'glacier', 'a sarcosuchus, a giant crocodile with a long snout ending in a bulb and armored back scutes', 'とても大きな 大昔のワニ。'],
    ['hornnose', 'ツノハナケラト', 'none', 2, 'アタッカー', 'dino', 'glacier', 'a ceratosaurus with a blade-like nose horn, small brow horns and a row of bony bumps on its back', '鼻のツノを ふりかざして たたかう。'],
    ['stegodon', 'ナガキバステゴドン', 'none', 2, 'タンク', 'mammal', 'glacier', 'a stegodon, an elephant-like animal with very long straight tusks close together and a domed head', 'とても長いキバの 大昔のゾウ。'],
    ['terratitan', 'テラタイタン', 'none', 4, 'タンク', 'dino', 'glacier', 'a colossal titanosaur with a body like a rocky mountain, stone plates on its back and a calm wise face', '大地そのもののような 伝説の巨大恐竜。'],
    ['mysterysaur', 'ハテナサウルス', 'none', 4, 'サポート', 'dino', 'glacier', 'a mysterious dinosaur whose skin shows a glowing white skeleton pattern, with question-mark-shaped crest and starry eyes', 'まだ だれも正体を知らない 伝説の恐竜。'],
    // ---- さばくの遺跡 ----
    ['sandproto', 'スナプロトケラ', 'none', 1, 'タンク', 'dino', 'desert', 'a protoceratops, a small sheep-sized horned dinosaur with a parrot-like beak and a short bony frill, sandy tan skin with darker spots', '砂の中で たまごを守る がんばり屋。'],
    ['dunevelo', 'サキュウヴェロキ', 'fire', 1, 'スピード', 'dino', 'desert', 'a velociraptor, a turkey-sized feathered raptor with a big sickle claw, sand-orange feathers with heat-red tips', '砂丘を かけまわる すばしっこいハンター。'],
    ['monony', 'ヒトツメモノニクス', 'none', 1, 'スピード', 'dino', 'desert', 'a mononykus, a tiny long-legged feathered dinosaur with one big claw on each short arm, pale sand feathers', '1本の大きなツメで シロアリの巣を ほる。'],
    ['desertscorp', 'サバクサソリプルモ', 'fire', 1, 'サポート', 'bug', 'desert', 'a pulmonoscorpius, a giant prehistoric scorpion with an amber-orange shell and a glowing red stinger tip', 'しっぽの先が 熱く光る 大昔の大サソリ。'],
    ['sailourano', 'ホバシラウラノ', 'fire', 2, 'サポート', 'dino', 'desert', 'an ouranosaurus, a duck-billed iguanodont with a tall sail on its back colored like a desert sunset (orange to purple)', '背中の帆に 夕日の色が うつる。'],
    ['mirageptera', 'シンキロウプテラ', 'fire', 2, 'スピード', 'flyer', 'desert', 'a tupandactylus, a pterosaur with a huge sail-like head crest striped in sand and orange, shimmering like a heat mirage', '大きなトサカで しんきろうを 作る。'],
    ['suchomi', 'スナガワスコミムス', 'none', 2, 'アタッカー', 'croc', 'desert', 'a suchomimus, a long-snouted crocodile-faced spinosaurid with big thumb claws and a low ridge on its back, sandy brown', 'オアシスで 魚をとる 長い鼻の恐竜。'],
    ['cactusnodo', 'サボテンノドサウルス', 'leaf', 2, 'タンク', 'dino', 'desert', 'a nodosaurus, a low armored dinosaur whose back spikes look like green cactus spines with tiny pink cactus flowers', '背中のトゲに サボテンの花がさく。'],
    ['sandcamel', 'オオラクダティタノ', 'none', 2, 'タンク', 'mammal', 'desert', 'a titanotylopus, a giant prehistoric camel with long legs, one big hump and shaggy tan fur', '大昔の 巨大なラクダ。水を たくさん ためられる。'],
    ['carcharo', 'サバクノキバカルカロ', 'fire', 3, 'アタッカー', 'dino', 'desert', 'a carcharodontosaurus, a huge predator with shark-like serrated teeth, sand-red scales and dark stripes', 'サメのようなキバをもつ 砂漠の王者。'],
    ['pharaotitan', 'ファラオティタン', 'none', 4, 'タンク', 'dino', 'desert', 'a majestic aegyptosaurus (long-necked sauropod) with golden markings like ancient royal ornaments and a calm noble face', '遺跡を守ってきた 伝説の巨大恐竜。'],
    ['sandstormdelta', 'スナアラシデルタ', 'fire', 4, 'スピード', 'dino', 'desert', 'a deltadromeus, a slender long-legged theropod wrapped in a swirling golden sandstorm, with glowing amber eyes', '砂あらしと いっしょに あらわれる 伝説の恐竜。'],
    // ---- やみの大洞くつ ----
    ['cavesalam', 'ドウクツエリオプス', 'water', 1, 'タンク', 'croc', 'cave', 'an eryops, a big flat-headed prehistoric amphibian with a wide mouth, pale blue-gray skin with glowing cyan dots', '地底湖で のんびり くらす 大きな両生類。'],
    ['icaronyc', 'コダイコウモリ', 'none', 1, 'スピード', 'bird', 'cave', 'an onychonycteris, an early prehistoric bat with clawed wing fingers, dusky purple fur and big ears', '大昔のコウモリ。まっ暗でも まよわない。'],
    ['mixosaurus', 'チテイミクソ', 'water', 1, 'スピード', 'marine', 'cave', 'a mixosaurus, a small dolphin-shaped ichthyosaur with big eyes and a softly glowing blue stripe', '地底湖を すいすい およぐ 小さな魚竜。'],
    ['blindfish', 'ヒカリシーラカンス', 'water', 2, 'ヒーラー', 'fish', 'cave', 'a coelacanth, a chunky lobe-finned fish with thick fleshy fins and gentle glowing white spots on deep blue scales', '光る もようで なかまを いやす 生きた化石。'],
    ['minmi', 'クリスタルミンミ', 'none', 2, 'タンク', 'dino', 'cave', 'a minmi, a small armored dinosaur whose back plates are clear purple crystals', '背中に 水晶が生えた 小さなよろい恐竜。'],
    ['troodon', 'カゲトロオドン', 'none', 2, 'スピード', 'dino', 'cave', 'a troodon, a slim feathered dinosaur with very big shining golden eyes and dark gray feathers', '大きな目で 暗やみでも よく見える かしこい恐竜。'],
    ['xenacanth', 'ヤミノゼナカンサス', 'water', 2, 'アタッカー', 'fish', 'cave', 'a xenacanthus, an eel-like prehistoric freshwater shark with a long spine on its head, dark teal with glowing edges', '頭のトゲが 光る 地底湖のサメ。'],
    ['cavehyena', 'ドウクツハイエナ', 'none', 1, 'アタッカー', 'mammal', 'cave', 'a cave hyena with spotted gray-brown fur, strong jaws and a sneaky grin', 'むれで 洞くつを たんけんする。'],
    ['koolasuchus', 'ヌマノヌシクーラ', 'water', 3, 'アタッカー', 'croc', 'cave', 'a koolasuchus, a giant salamander-like amphibian with a huge wide head, dark green-blue skin and glowing cave-moss patches', '地底湖の ヌシと よばれる 巨大な両生類。'],
    ['gigantopith', 'オオザルギガント', 'none', 3, 'タンク', 'mammal', 'cave', 'a gigantopithecus, a huge gentle prehistoric ape with shaggy dark orange fur, holding a glowing crystal', '大昔の 巨大なサル。光る石を 大事にしている。'],
    ['shonisaurus', 'クリスタルショニサ', 'water', 4, 'ヒーラー', 'marine', 'cave', 'a gigantic shonisaurus (ichthyosaur) with long flippers covered in shining blue crystals, softly glowing', '地底の海を守る 伝説の巨大魚竜。'],
    ['utahraptor', 'カゲノオウユタ', 'none', 4, 'アタッカー', 'dino', 'cave', 'a large utahraptor with jet-black feathers and huge glowing violet crystal claws, mysterious and cool', 'やみの王とよばれる 伝説のラプトル。'],
    // ---- 天空の島 ----
    ['cloudptero', 'クモプテロダク', 'none', 1, 'スピード', 'flyer', 'sky', 'a pterodactylus, a small pterosaur with a short crest and soft white-gray wings like little clouds', '雲の上を とぶ 小さな翼竜。'],
    ['windconfu', 'カゼコンフキ', 'leaf', 1, 'スピード', 'bird', 'sky', 'a confuciusornis, a crow-sized early bird with a beak, two long ribbon tail feathers and green-white plumage', '長いしっぽの羽を 風に なびかせる。'],
    ['fluffysino', 'フワフワシノ', 'leaf', 1, 'サポート', 'dino', 'sky', 'a sinosauropteryx, a small fluffy feathered dinosaur with a ginger-and-white striped tail', 'ふわふわの羽毛で 風に のってジャンプ。'],
    ['anchiornis', 'ニジハネアンキ', 'leaf', 1, 'スピード', 'bird', 'sky', 'an anchiornis, a small four-winged feathered dinosaur with black and white wing feathers and a red crown', '頭の赤い かざり羽が じまん。'],
    ['nyctosaurus', 'ツノカンムリニクト', 'leaf', 2, 'スピード', 'flyer', 'sky', 'a nyctosaurus, a pterosaur with a huge antler-like head crest and leafy green wing patterns', 'ツノのような トサカで 風をよむ。'],
    ['tapejara', 'ハナカンムリタペ', 'leaf', 2, 'ヒーラー', 'flyer', 'sky', 'a tapejara, a pterosaur with a tall colorful head crest decorated like flower petals in pink and green', 'トサカの花の かおりで なかまを いやす。'],
    ['argentavis', 'オオワシアルゲン', 'none', 2, 'アタッカー', 'bird', 'sky', 'an argentavis, a giant prehistoric eagle-like bird with huge wings and brown-gold feathers', 'とても大きな つばさの 大昔の鳥。'],
    ['mamenchi', 'クモマデマメンチ', 'leaf', 2, 'タンク', 'dino', 'sky', 'a mamenchisaurus, a sauropod with an extremely long neck reaching up into the clouds, soft green skin with leafy patterns', '首が長すぎて 頭が いつも雲の中。'],
    ['yutyrannus', 'ハネユウティラ', 'leaf', 3, 'アタッカー', 'dino', 'sky', 'a yutyrannus, a large feathered tyrannosaur with fluffy green-and-white feathers and a small crest', '羽毛のある 大きなティラノ。寒い空でも へっちゃら。'],
    ['hatzego', 'テンクウハツェゴ', 'none', 3, 'アタッカー', 'flyer', 'sky', 'a hatzegopteryx, a giant pterosaur with a massive heavy beak and broad gray-blue wings', '大きなくちばしの 空の王者。'],
    ['skyargent', 'テンクウアルゼン', 'leaf', 4, 'タンク', 'dino', 'sky', 'a colossal argentinosaurus floating among clouds, with leafy wing-like frills along its neck and a glowing green aura', '空に うかぶ島を ささえる 伝説の巨大恐竜。'],
    ['pelagornis', 'ライメイペラゴル', 'none', 4, 'アタッカー', 'bird', 'sky', 'a pelagornis, a giant seabird with bony tooth-like spikes on its beak, storm-gray feathers crackling with small lightning sparks', 'かみなり雲を つれてくる 伝説の巨鳥。'],
    // ---- イベント限定（events.json の期間だけ 出てくる） ----
    ['snowrex', 'ユキレックス', 'water', 3, 'アタッカー', 'dino', 'event', 'a fluffy white feathered tyrannosaurus with ice-blue crystal spikes on its back, frosty breath and a cozy red winter scarf', '冬の氷河まつりにだけ あらわれる ふしぎな雪の恐竜。'],
    ['auroraquetz', 'オーロラケツァル', 'water', 4, 'スピード', 'flyer', 'event', 'a majestic quetzalcoatlus, a giant pterosaur whose huge wings shimmer with flowing green-pink-blue aurora light, ice crystals on its crest', '冬の夜空に オーロラを えがく 伝説の翼竜。'],
    ['chocoraptor', 'チョコラプトル', 'fire', 3, 'スピード', 'dino', 'event', 'a velociraptor with glossy chocolate-brown feathers, a pink heart-shaped crest and a little ribbon on its tail', 'あまい かおりの 羽毛で 走りまわる。'],
    ['heartcera', 'ハートケラトプス', 'leaf', 4, 'ヒーラー', 'dino', 'event', 'a triceratops with a big pink heart-shaped frill decorated with small flowers, gentle eyes and soft rosy-green skin', 'ハートの えりかざりで みんなを なかよくする 伝説の恐竜。'],
    ['sakurasaur', 'サクラロフス', 'leaf', 3, 'サポート', 'dino', 'event', 'a parasaurolophus whose long head crest blooms with pink cherry blossoms, petals drifting around it, light green and pink skin', 'トサカを ならすと 桜ふぶきが まいあがる。'],
    ['hanamibrachio', 'ハナミブラキオ', 'leaf', 4, 'タンク', 'dino', 'event', 'a gentle giant brachiosaurus with a whole blooming cherry tree growing on its back, pink petals falling, soft green skin', 'せなかに 満開の桜を のせて歩く 伝説の巨大恐竜。'],
    ['ajisaistego', 'アジサイステゴ', 'water', 3, 'タンク', 'dino', 'event', 'a stegosaurus whose back plates are round clusters of blue and purple hydrangea flowers, raindrops shining on them', '雨がふると せなかの 花が きれいに さく。'],
    ['amagumosa', 'アマグモモササ', 'water', 4, 'アタッカー', 'marine', 'event', 'a mighty mosasaurus with a small dark raincloud above its head, fins glowing with a rainbow edge, splashing raindrops', '雨雲を つれて 泳ぐ 伝説の海の王者。'],
    ['natsuplesio', 'ナツプレシオ', 'water', 3, 'スピード', 'marine', 'event', 'a cheerful plesiosaur with a striped summer float ring around its long neck, sunny turquoise skin and sparkling splashes', '夏の海で いちばん はしゃぐ 首長竜。'],
    ['hanabirex', 'ハナビレックス', 'fire', 4, 'アタッカー', 'dino', 'event', 'a powerful tyrannosaurus with colorful fireworks bursting from the spikes on its back, glowing orange-gold scales', 'ほえると 夜空に 大きな花火が あがる 伝説の恐竜。'],
    ['tsukimiptera', 'ツキミプテラ', 'none', 3, 'スピード', 'flyer', 'event', 'a pteranodon with a silver crescent-moon-shaped crest, pale lavender wings with tiny star patterns', '満月の夜に 月へ むかって とぶ。'],
    ['moonmammo', 'ツキミマンモス', 'none', 4, 'タンク', 'mammal', 'event', 'a big fluffy white mammoth with softly glowing moonlight tusks, a crescent moon mark on its forehead and silver fur', '月の光を あびて かがやく 伝説のマンモス。'],
    ['pumpkylo', 'カボチャンキロ', 'fire', 3, 'タンク', 'dino', 'event', 'an ankylosaurus with a cute carved jack-o-lantern pumpkin as its tail club, orange glow, dark green armor', 'しっぽの カボチャが 夜に ぼんやり 光る。'],
    ['ghostspino', 'ゴーストスピノ', 'none', 4, 'アタッカー', 'dino', 'event', 'a spinosaurus that is softly see-through and glowing pale purple like a friendly ghost, wisps of light floating from its sail', 'ハロウィンの夜だけ すがたを あらわす 伝説のゆうれい恐竜。'],
    ['kadomatsukylo', 'カドマツアンキロ', 'leaf', 3, 'タンク', 'dino', 'event', 'an ankylosaurus with a grand Japanese New Year kadomatsu (three diagonally cut green bamboo stalks, pine branches and red-and-gold ribbons) growing from its armored back, jade-green armor plates with gold trim, a tail club wrapped in a thick twisted straw shimenawa rope', 'せなかの 門松で 新しい年の 福を よびこむ。'],
    ['mokohitsuji', 'モコヒツジリュウ', 'none', 3, 'ヒーラー', 'dino', 'event', 'a sturdy pachyrhinosaurus-like dinosaur covered in thick fluffy cream-white sheep wool, big curled golden ram horns, a small red-and-gold Japanese festival cord with a bell around its neck, gentle eyes', 'ひつじ年の 恐竜。もこもこの 毛で みんなを あたためる。'],
    ['hinodestyraco', 'ヒノデスティラコ', 'fire', 4, 'アタッカー', 'dino', 'event', 'a majestic styracosaurus whose frill spikes radiate like the rays of the first sunrise of the New Year, a glowing crimson sun disc in the center of the frill, black-and-red lacquer armor with gold wave and cloud patterns, golden light and tiny gold flakes around it', '初日の出と ともに あらわれ、一年の 運を てらす 神話の恐竜。'],
  ];
  // 最初の13体の体のつくりと、すむエリア
  const FIRST = { flarex: ['dino', 'volcano'], emberstego: ['dino', 'volcano'], magmaspino: ['dino', 'volcano'], leafraptor: ['dino', 'forest'], greenceratops: ['dino', 'forest'], clubankylo: ['dino', 'forest'], tallbrachio: ['dino', 'forest'], aquaptera: ['flyer', 'coast'], spiralmonite: ['shell', 'coast'], wavemosa: ['marine', 'coast'], tundramammo: ['mammal', 'glacier'], kibasmilo: ['mammal', 'glacier'], trilobee: ['bug', 'all'] };
  for (const s of SPECIES) [s.kind, s.home] = FIRST[s.id];
  for (const [id, name, el, rare, role, kind, home, look, text] of MORE) {
    const R = ROLE[role], k = 1 + 0.08 * (rare - 1);
    const moves = R.moves.map(m => m === 'bite' || m === 'tackle' ? (kind === 'flyer' || kind === 'bird' ? 'peck' : m) : EL_MOVES[el][m]);
    if (rare >= 4) moves[3] = EL_MOVES[el].ult;
    SPECIES.push({ id, name, el, rare, role, kind, home, look, text, base: R.base.map((v, i) => Math.round(v * (i === 3 ? 1 : k))), moves });
  }

  // ---- ガチャ限定（化石ガチャでしか 手に入らない ★4・★5）----
  // [id, 名前, 属性, ★, 役わり, 体のつくり, 見た目(英語), 図鑑の文, [必殺技の名前, 威力, 種類, ほか]]
  const GACHA_SP = [
    ['g_infernokaiser', 'インフェルノカイザー', 'fire', 5, 'アタッカー', 'dino', 'a colossal tyrannosaurus emperor clad in black volcanic armor plates split by molten-gold cracks, a crown of blazing horns, magma dripping from its jaws, burning golden eyes', '火山の すべてを したがえる 炎の皇帝。ひと吠えで 空が 赤く そまる。', ['カイザーインフェルノ', 108, 'atk']],
    ['g_blazewyvern', 'ブレイズワイバーン', 'fire', 5, 'スピード', 'flyer', 'a sleek giant pterosaur whose wings are roaring sheets of fire edged with white-hot light, jet-like flames streaming behind it, sharp armored crest', '音より 速く とび、通ったあとに 炎の道を のこす。', ['ソニックブレイズ', 58, 'atk', { all: true }]],
    ['g_solarspino', 'ソルフレアスピノ', 'fire', 5, 'アタッカー', 'dino', 'a massive spinosaurus whose huge back sail blazes like the corona of the sun, golden armored scales, solar flares arcing around it', 'せなかの 帆に 太陽の 力を ためこむ。', ['コロナバースト', 60, 'atk', { all: true }]],
    ['g_magmatitan', 'マグマタイタン', 'fire', 4, 'タンク', 'dino', 'a huge ankylosaurus in jagged obsidian armor with rivers of lava between the plates, a tail club like a burning meteor', 'しっぽの 一撃は いんせきの ように 大地を くだく。', ['メテオハンマー', 92, 'atk', { stun: 0.3 }]],
    ['g_hellraptor', 'ヘルブレイドラプトル', 'fire', 4, 'スピード', 'dino', 'a lean utahraptor with dark crimson feathers and sickle claws that burn like red-hot blades, ember trails following each slash', '炎の カギヅメで 岩さえ きりさく。', ['ほむらの双刃', 96, 'atk']],
    ['g_pyrocerato', 'パイロケラトプス', 'fire', 4, 'タンク', 'dino', 'an armored triceratops with three horns burning with intense blue flame, a frill like a volcanic war shield, charcoal-black hide with glowing cracks', '青い 炎の 角で どんな かべも つきやぶる。', ['あおほむらの突進', 94, 'atk']],
    ['g_phoenixornis', 'フェニクスオルニス', 'fire', 4, 'ヒーラー', 'bird', 'a giant prehistoric terror bird reborn from flames, with phoenix-like fiery feathers, a long flowing burning tail and a golden beak', '灰の中から 何度でも よみがえる 不死の 巨鳥。', ['よみがえりの炎', 55, 'heal', { all: true }]],
    ['g_cinderdrake', 'シンダードレイク', 'fire', 4, 'サポート', 'croc', 'a giant armored prehistoric crocodile with smoldering ember scales, smoke pouring from its back ridges and glowing orange eyes', '灰の 嵐で 相手の 力を じわじわ うばう。', ['くすぶる灰嵐', 0, 'burn']],
    ['g_abyssleviathan', 'アビスリヴァイアサン', 'water', 5, 'タンク', 'marine', 'an enormous leviathan-like mosasaurus with abyss-black scales and glowing blue bioluminescent rune patterns, armored jaw and a whirlpool around it', '深海の 底から あらわれる 海の 魔王。', ['アビスメイルシュトロム', 58, 'atk', { all: true }]],
    ['g_tidalkaiser', 'タイダルカイザー', 'water', 5, 'アタッカー', 'marine', 'a gigantic liopleurodon with an armored trident-shaped jaw, deep navy and silver scales, crashing tidal waves curling around its body', 'ひと泳ぎで 大つなみを おこす 海の 皇帝。', ['カイザーストリーム', 108, 'atk']],
    ['g_stormptera', 'ストームプテラ', 'water', 5, 'スピード', 'flyer', 'a pteranodon wrapped in a raging hurricane, storm-gray wings crackling with blue lightning, rain swirling around it', 'あらしと いっしょに あらわれ、かみなりの 速さで おそいかかる。', ['テンペストダイブ', 105, 'atk']],
    ['g_frostfang', 'フロストファング', 'water', 4, 'アタッカー', 'mammal', 'a saber-toothed cat armored in jagged ice crystals, two huge frozen fangs, freezing mist flowing from its mouth', '氷の キバは どんな ものでも こおらせる。', ['ぜったいれいどの牙', 96, 'atk']],
    ['g_glacierhorn', 'グレイシャーホーン', 'water', 4, 'タンク', 'mammal', 'a massive elasmotherium with one gigantic ice-crystal horn, frost-white fur and armored ice plates on its shoulders', '氷山を つきくずす 一本角の 巨獣。', ['ひょうざんの角', 90, 'atk', { stun: 0.25 }]],
    ['g_hydraplesio', 'ハイドラプレシオ', 'water', 4, 'サポート', 'marine', 'a long-necked plesiosaur with spectral serpent heads made of swirling water rising around its neck, glowing aqua eyes', '水の へびで 相手を しばりつける。', ['みずちの呪縛', 0, 'stun']],
    ['g_coralguard', 'コーラルガーディアン', 'water', 4, 'ヒーラー', 'shell', 'a giant ammonite knight with a spiral shell armored in red coral and pearl plates, glowing tentacles holding a coral shield', '海の 聖域を 守る 古代の 騎士。', ['しんじゅの聖域', 55, 'heal', { all: true }]],
    ['g_gaiarex', 'ガイアレックス', 'leaf', 5, 'アタッカー', 'dino', 'a towering tyrannosaurus covered in ancient bark armor with glowing emerald veins, a crown of thorns, roots and vines bursting from the ground around it', '大地の 怒りが かたちに なった 森の 王。', ['ガイアブレイカー', 108, 'atk']],
    ['g_yggdrabrachio', 'ユグドラブラキオ', 'leaf', 5, 'タンク', 'dino', 'a colossal sauropod carrying a giant glowing world-tree on its back, roots wrapped around its legs like armor, floating golden leaves', 'せなかの 大樹が 世界じゅうの 森に 命を おくる。', ['せかいじゅの恵み', 62, 'heal', { all: true }]],
    ['g_thornblade', 'ソーンブレイド', 'leaf', 4, 'スピード', 'dino', 'a velociraptor with razor-sharp leaf blades along its arms and tail, dark green armored feathers, a storm of cut leaves around it', '千の 葉の 刃で 森を かけぬける。', ['しんりょくの千刃', 56, 'atk', { all: true }]],
    ['g_venomspino', 'ベノムスピノ', 'leaf', 4, 'サポート', 'dino', 'a spinosaurus with a sail of poisonous jungle flowers in deep purple and green, toxic mist drifting around, sharp vine whips', '毒の 花の 霧で 相手を うごけなく する。', ['どくばなの霧', 0, 'stun']],
    ['g_jungletitan', 'ジャングルタイタン', 'leaf', 4, 'タンク', 'mammal', 'a gigantic prehistoric ape armored with thick vines and mossy stone plates, huge fists, glowing green eyes', '森の 番人。こぶしで 大木を なぎはらう。', ['たいじゅのなぎはらい', 90, 'atk', { stun: 0.25 }]],
    ['g_emeraldquetz', 'エメラルドケツァル', 'leaf', 4, 'スピード', 'flyer', 'a huge quetzalcoatlus with wings of translucent emerald crystal leaves, a sharp crystal crest and a green wind spiral', 'エメラルドの 翼で 嵐を まきおこす。', ['エメラルドゲイル', 95, 'atk']],
    ['g_meganeura', 'メガネウラブレード', 'leaf', 4, 'アタッカー', 'bug', 'a giant prehistoric dragonfly with four razor-edged wings that shine like green steel blades, armored body and glowing compound eyes', 'はねの 刃で 空気ごと きりさく 古代の 巨大トンボ。', ['ぜんしんの翅刃', 95, 'atk']],
    ['g_shadowrex', 'シャドウレクス', 'none', 5, 'アタッカー', 'dino', 'a black obsidian-armored tyrannosaurus wreathed in violet shadow flames, glowing red eyes, spectral claws of darkness', 'やみの 中から あらわれ、光ごと のみこむ。', ['ダークネスファング', 110, 'atk']],
    ['g_thunderhorn', 'サンダーホーン', 'none', 5, 'タンク', 'dino', 'a gold-armored triceratops crackling with lightning, three horns charged with electricity, a frill shaped like a thunder shield', 'かみなりを まとって つっこむ 雷の 重戦車。', ['ライトニングチャージ', 98, 'atk', { stun: 0.3 }]],
    ['g_ragnaraptor', 'ラグナラプトル', 'none', 5, 'スピード', 'dino', 'a sleek silver-armored raptor with blades of white light on its arms, starlight trails and a glowing visor-like crest', '光の 刃で 世界の おわりを 切りひらく。', ['ラグナロクの閃光', 58, 'atk', { all: true }]],
    ['g_celestialptera', 'セレスティアルプテラ', 'none', 5, 'ヒーラー', 'flyer', 'a majestic pterosaur with wings full of stars and galaxies, a glowing halo above its crest, soft cosmic light', '星の 光で 仲間を いやす 天空の 守り神。', ['せいなる星光', 65, 'heal', { all: true }]],
    ['g_chronodraco', 'クロノドラコ', 'none', 5, 'サポート', 'dino', 'a mysterious dinosaur with golden clock-like rings orbiting its body and crystal plates on its back showing swirling galaxies', '時間を あやつる と いわれる なぞの 恐竜。', ['タイムブレイク', 0, 'stun']],
    ['g_ironmammoth', 'アイアンマンモス', 'none', 4, 'タンク', 'mammal', 'a mammoth in heavy iron-plated war armor with huge steel-capped tusks, battle scars and a fierce glare', '鉄の よろいで どんな 攻撃も はねかえす。', ['てっこうの突撃', 90, 'atk']],
    ['g_skullking', 'スカルキング', 'none', 4, 'アタッカー', 'dino', 'a carnotaurus wearing armor made of giant bone skulls, sharp bone horns, dark gray hide with glowing white eyes', 'ホネの かぶとを かぶった 荒野の 王。', ['ボーンクラッシャー', 96, 'atk']],
    ['g_pharaosaur', 'ファラオサウルス', 'none', 4, 'サポート', 'dino', 'a golden-armored ouranosaurus like an ancient desert pharaoh, with a sun-disk sail, blue and gold royal patterns and swirling sand', '砂の 王国を おさめた 古代の 王。', ['ファラオの呪い', 0, 'stun']],
  ];
  for (const [id, name, el, g, role, kind, look, text, [mv, pow, mk, ex]] of GACHA_SP) {
    const R = ROLE[role], k = 1 + 0.08 * 3;
    const moves = R.moves.map(m => m === 'bite' || m === 'tackle' ? (kind === 'flyer' || kind === 'bird' || kind === 'bug' ? 'peck' : m) : EL_MOVES[el][m]);
    MOVES['sig_' + id] = Object.assign({ name: mv, pow, st: 7, kind: mk }, el !== 'none' && mk === 'atk' ? { el } : {}, ex || {});
    moves[3] = 'sig_' + id;
    // ガチャ限定は ふつうの 伝説より 少し強い
    SPECIES.push({ id, name, el, rare: 4, grade: g, gacha: true, role, kind, home: 'gacha', look, text, base: R.base.map((v, i) => Math.round(v * (i === 3 ? 1.05 : k * 1.08))), moves });
  }

  // ---- 新しいエリア（みどりの大湿原・いんせきクレーター）。図鑑の 番号が ずれないよう いちばん うしろに 足す ----
  const MORE2 = [
    // みどりの大湿原
    ['tenonto', 'コケテノント', 'leaf', 1, 'サポート', 'dino', 'swamp', 'a tenontosaurus, a medium plant-eating dinosaur with a very long thick tail, moss-green skin with soft mossy patches on its back', 'しっぽが とても長い。せなかに コケが はえている。'],
    ['champso', 'ホソハナチャンプソ', 'water', 1, 'スピード', 'croc', 'swamp', 'a champsosaurus, a slim gharial-like reptile with a very long thin snout, olive-green skin with dark bands', '細長い はなで 小魚を すばやく つかまえる。'],
    ['gerrothorax', 'ヒラベッタゲロト', 'water', 1, 'タンク', 'croc', 'swamp', 'a gerrothorax, a flat wide-headed amphibian with frilly pink external gills and eyes on top of its head, mud-green skin', 'ぬまの そこで ぺったり まちぶせする。'],
    ['proganochelys', 'トゲコウラプロガノ', 'leaf', 1, 'タンク', 'croc', 'swamp', 'a proganochelys, an early turtle with a spiky-edged shell, a small spiked tail club and a lily pad stuck on top of its shell', 'さいしょの カメの なかま。こうらの トゲで みを まもる。'],
    ['deinosuchus', 'ヌマヌシデイノス', 'water', 2, 'アタッカー', 'croc', 'swamp', 'a deinosuchus, a huge alligator-like crocodile with a broad snout, dark green armored back with bumpy scutes', 'ぬまで いちばん こわい 大ワニ。かむ力が とても強い。'],
    ['nothosaur', 'ミズカキノトサウル', 'water', 2, 'スピード', 'marine', 'swamp', 'a nothosaurus, a slim long-necked swimming reptile with webbed feet and needle-like teeth, swamp-teal skin', 'みずかきの 足で 水の中を すいすい 泳ぐ。'],
    ['muttaburra', 'ハナコブムッタ', 'leaf', 2, 'サポート', 'dino', 'swamp', 'a muttaburrasaurus, a plant-eater with a big round hollow bump on its nose, green skin with reed-like stripes', 'はなの コブで 「ブォー」と 大きな 音を ならす。'],
    ['scutosaur', 'ゴツゴツスクトサウ', 'none', 2, 'タンク', 'croc', 'swamp', 'a scutosaurus, a stocky armored plant-eating reptile with a bony knobby head and bumpy plates, mossy green-brown', 'ゴツゴツの よろいで どんな こうげきも へっちゃら。'],
    ['ichthyovenator', 'ナミホカケイクチオ', 'water', 3, 'スピード', 'dino', 'swamp', 'an ichthyovenator, a spinosaurid with a wavy two-part sail on its back, a long crocodile-like snout, aqua-blue and green scales', 'なみうつ 帆を もつ 魚とりの 名人。'],
    ['pentacera', 'イツツノペンタケラ', 'leaf', 3, 'タンク', 'dino', 'swamp', 'a pentaceratops, a horned dinosaur with five horns and a huge tall frill decorated with moss and little swamp flowers', '5本の ツノと 大きな えりかざりを もつ。'],
    ['lotusnushi', 'ハスノヌシサウルス', 'leaf', 4, 'タンク', 'dino', 'swamp', 'a colossal sauropod wading through a swamp with a whole lotus pond and reeds growing on its back, fireflies glowing around it, wise calm eyes', 'せなかに 池を のせて歩く 湿原の 伝説の ヌシ。'],
    ['mistserpent', 'キリノオロチ', 'water', 4, 'アタッカー', 'snake', 'swamp', 'a gigantic ancient water snake whose long body fades into glowing white mist, pale jade scales with silver patterns and glowing eyes', 'きりの 中から あらわれる 伝説の 大ヘビ。'],
    // いんせきクレーター
    ['didelpho', 'チビディデルフォ', 'none', 1, 'スピード', 'mammal', 'crater', 'a didelphodon, a small opossum-like early mammal with strong jaws, gray-brown fur and a long tail', '小さいけれど アゴの 力は とても強い。'],
    ['thescelo', 'ハイイロテスケロ', 'leaf', 1, 'サポート', 'dino', 'crater', 'a thescelosaurus, a small plant-eating dinosaur with a long tail and a beak, ash-gray skin with leafy green stripes', 'はいの 中から 新しい 芽を さがす。'],
    ['acheroraptor', 'ヒノコアケロ', 'fire', 1, 'スピード', 'dino', 'crater', 'an acheroraptor, a small feathered raptor with dark ash-gray feathers tipped with ember orange', '羽の 先が 火の粉のように 光る。'],
    ['basilemys', 'イワコウラバシレ', 'none', 1, 'タンク', 'croc', 'crater', 'a basilemys, a big low prehistoric turtle with a heavy domed shell covered in small rocks and pebbles', 'いわみたいな こうらで じっと 身を まもる。'],
    ['torosaurus', 'オオエリトロサウ', 'none', 2, 'アタッカー', 'dino', 'crater', 'a torosaurus, a horned dinosaur with an enormous frill with two big holes, ember-red frill edge and gray skin', 'とても大きな えりかざりで あいてを おどかす。'],
    ['dakotaraptor', 'モエガラダコタ', 'fire', 2, 'アタッカー', 'dino', 'crater', 'a dakotaraptor, a large feathered raptor with big sickle claws, charcoal feathers with glowing orange edges', 'もえる ような 羽の 大型ラプトル。'],
    ['alamosaur', 'ハイカブリアラモ', 'none', 2, 'サポート', 'dino', 'crater', 'an alamosaurus, a long-necked sauropod dusted with gray volcanic ash, pale blue-gray skin', '長い首で とおくの 空を 見はっている。'],
    ['denversaur', 'トゲカタデンバー', 'fire', 2, 'タンク', 'dino', 'crater', 'a denversaurus, a wide armored nodosaur with big shoulder spikes, ash-gray armor with glowing ember cracks', 'かたの 大きな トゲと ひびわれた よろい。'],
    ['nanotyranno', 'ホシクズナノティラ', 'fire', 3, 'スピード', 'dino', 'crater', 'a nanotyrannus, a slim fast young tyrannosaur with dark scales speckled with tiny glowing star-like dots', '星くずの もようを もつ すばやい ティラノ。'],
    ['zuul', 'トゲオズール', 'none', 3, 'タンク', 'dino', 'crater', 'a zuul, an armored ankylosaur with a long spiked tail club and a horned face, dark rocky armor speckled with shiny meteorite metal', 'いんせきの 金属が まざった よろいを もつ。'],
    ['meteorex', 'メテオレックス', 'fire', 4, 'アタッカー', 'dino', 'crater', 'a mighty tyrannosaurus whose back glows with burning meteor-like rocks, scales like cooled crater stone with glowing orange cracks, a trail of shooting stars', '空から ふってきた 星の 力を もつ 伝説の 王。'],
    ['starfallcera', 'ホシフリトリケラ', 'none', 4, 'タンク', 'dino', 'crater', 'a majestic triceratops with a frill made of shining star-metal like a meteorite, silver-blue skin with tiny starry sparkles, calm brave eyes', 'ながれ星の 夜に うまれた 伝説の トリケラトプス。'],
  ];
  for (const [id, name, el, rare, role, kind, home, look, text] of MORE2) {
    const R = ROLE[role], k = 1 + 0.08 * (rare - 1);
    const moves = R.moves.map(m => m === 'bite' || m === 'tackle' ? (kind === 'flyer' || kind === 'bird' ? 'peck' : m) : EL_MOVES[el][m]);
    if (rare >= 4) moves[3] = EL_MOVES[el].ult;
    SPECIES.push({ id, name, el, rare, role, kind, home, look, text, base: R.base.map((v, i) => Math.round(v * (i === 3 ? 1 : k))), moves });
  }

  // ---- 新しい ガチャ限定 40体（ぜんぶ ★5。属性ごとに 10体）。いちばん 強い 恐竜たち ----
  // 絵（creature と fossil）が 入るまで ゲームに 出ない（hideNoArt）。[id, 名前, 属性, 役わり, 体のつくり, 見た目(英語), 図鑑の文, [必殺技, 威力, 種類, ほか]]
  const GACHA2 = [
    // 火
    ['g_crimsongiga', 'クリムゾンギガノス', 'fire', 'アタッカー', 'dino', 'a gigantic giganotosaurus, layered crimson and black blade-like armor scales, four long horns swept back like a crown, a mane of white-hot fire, a ridge of flaming sword blades running from neck to tail, molten gold eyes', 'せなかに ならぶ 炎の剣は、たたかうたびに 1本ずつ ふえると いう。', ['ぐれん王の裁き', 120, 'atk']],
    ['g_volcarno', 'ヴォルガノカルノ', 'fire', 'アタッカー', 'dino', 'a brutal carnotaurus, two enormous spiral horns of glowing magma, cracked obsidian hide with lava light burning inside, broken burning chains hanging from its wrists and ankles', '火山の 底に つながれていたが、くさりを ひきちぎって 地上へ 出てきた。', ['マグマホーンブレイク', 118, 'atk']],
    ['g_novatyrant', 'ノヴァティラノス', 'fire', 'アタッカー', 'dino', 'a towering daspletosaurus, a chest core like an exploding star shining through crystal ribs, orange and violet plasma streaming off its back, two broken rings of fire orbiting its body', 'むねの 中に 生まれたての 星を かかえる 恐竜。ほえると 夜が 昼に なる。', ['スーパーノヴァ', 66, 'atk', { all: true }]],
    ['g_homuramusha', 'ホムラムシャ', 'fire', 'アタッカー', 'dino', 'a noble allosaurus in samurai-style armor, red lacquered plates tied with gold cords, a golden crescent helmet crest, long katana-like claws wrapped in flame, a torn war banner of fire streaming from its back', '炎の よろいを まとう 古代の 武者。ひと太刀で 勝負を きめる。', ['ごうか一閃', 122, 'atk']],
    ['g_blastvelo', 'ブラストヴェロス', 'fire', 'スピード', 'dino', 'a sleek velociraptor, carbon-black aerodynamic armor with glowing orange lines, jet-like flame vents on its legs and tail, a sharp visor-shaped crest, fiery afterimages behind it', 'あしと しっぽから 炎を ふきだし、目にも とまらない 速さで かけぬける。', ['マッハバースト', 114, 'atk']],
    ['g_prominence', 'プロミネンスプテラ', 'fire', 'スピード', 'flyer', 'a majestic giant pterosaur, wings made of arching solar flames, six long ribbon tails of light, a golden sun disk shining behind its crest', '太陽の まわりを とぶと いわれる 翼竜。羽ばたくと 炎の アーチが かかる。', ['プロミネンスレイン', 63, 'atk', { all: true }]],
    ['g_volcastyraco', 'ヴォルカスティラコ', 'fire', 'タンク', 'dino', 'a fortress-like styracosaurus, a frill shaped like a ring of erupting volcanoes, a huge nose horn of glowing magma, thick basalt armor with golden rivets and rivers of lava between the plates', 'うごく 火山の とりで。とつげきすると 地面が さける。', ['フォートレスイラプション', 104, 'atk', { stun: 0.35 }]],
    ['g_lavagorgon', 'ラヴァゴルゴン', 'fire', 'タンク', 'mammal', 'a monstrous gorgonops, a body of black cooled lava with blazing cracks, saber fangs of red-hot crystal, huge boulder-like shoulders burning like a furnace, sparks and embers around it', '体は とけた 岩。さわった ものは みんな とけてしまう。', ['だいふんかの咆哮', 60, 'atk', { all: true, stun: 0.15 }]],
    ['g_hououarchae', 'ホウオウアルカ', 'fire', 'ヒーラー', 'bird', 'a divine giant archaeopteryx, scarlet and gold feathers with flame-shaped tips, long peacock-like tail feathers with glowing gem eyes, a ring of sacred fire behind its head', 'その 炎は あつくなく、ふれた なかまの きずを いやす。', ['ほうおうの祝火', 72, 'heal', { all: true }]],
    ['g_infernocerbero', 'インフェルケルベロ', 'fire', 'サポート', 'mammal', 'a three-headed andrewsarchus, each head wearing a different horned iron mask, blue-white fire burning on its necks, spiked golden collars, a tail of smoke and embers', '3つの 頭が べつべつの 炎を はく、火口の 門番。', ['ごくえんの三重奏', 0, 'burn']],
    // 水
    ['g_absoluterex', 'アブソリュートレクス', 'water', 'アタッカー', 'dino', 'a colossal tyrannosaurus, armor of clear blue ice crystal with silver edges, a crown of giant icicle blades, one arm blade shaped like a frozen great sword, freezing white mist and floating ice shards, cold white eyes', 'ひとあしごとに 大地が こおる。時間さえ とまると いわれる 氷の 王。', ['ひょうけつの王剣', 121, 'atk']],
    ['g_abyssmegalo', 'アビスメガロドン', 'water', 'アタッカー', 'fish', 'a titanic megalodon shark, black deep-sea armor plates with glowing cyan lines, rows of shining blade teeth, scar-like light marks along its body, a spinning vortex of dark water around it', '光の とどかない 海の底から とびだす、海で いちばん おそれられた 影。', ['しんかいブレイカー', 120, 'atk']],
    ['g_ryujinspino', 'リュウジンスピノ', 'water', 'アタッカー', 'dino', 'a sacred giant spinosaurus, long flowing whiskers and golden antlers like an eastern sea god, a sail like a great breaking wave, teal and gold scales, a glowing pearl held in its claw, spiraling water around it', '海の 宮殿を 守る 竜神。手にした 玉で しおの みちひきを あやつる。', ['りゅうじんの大逆鱗', 66, 'atk', { all: true }]],
    ['g_tsunamibaryo', 'ツナミショウグン', 'water', 'アタッカー', 'dino', 'a fierce baryonyx in a general\'s armor, navy lacquered plates with silver wave patterns, a tall crest like a curling wave, a giant trident-shaped claw, a cape made of rushing water', '大波の 軍勢を ひきいる 将軍。せなかの マントは 本物の 海。', ['おおうねり一刀', 118, 'atk']],
    ['g_aquablade', 'アクアブレイダー', 'water', 'スピード', 'marine', 'a super fast ichthyosaur, a streamlined white and electric blue armored body, fins like long curved swords, a glowing energy line along its side, sharp water trails cutting the air', 'ひれの 刃で 海を まっぷたつに きりさいて 進む。', ['ハイドロスラッシュ', 114, 'atk']],
    ['g_blizzardazhd', 'ブリザードアズダル', 'water', 'スピード', 'flyer', 'a huge azhdarchid pterosaur, wings like stained glass made of ice, a long spear-like crystal beak, snowflake-shaped light patterns, a swirling blizzard with diamond dust around it', 'つばさは 氷の ステンドグラス。とおりすぎた 空に オーロラが のこる。', ['ダイヤモンドストーム', 63, 'atk', { all: true }]],
    ['g_poseidonarche', 'ポセイドンアーケロ', 'water', 'タンク', 'marine', 'a gigantic archelon sea turtle, an ancient sunken temple with glowing blue pillars built on its shell, golden shell armor, a coral crown, waterfalls pouring down from its back', 'こうらの 上に しずんだ 王国の 神殿を のせて、海を めぐりつづける。', ['しんでんの大津波', 60, 'atk', { all: true, stun: 0.15 }]],
    ['g_icebergkera', 'アイスバーグケラト', 'water', 'タンク', 'dino', 'a massive triceratops, a frill like a jagged iceberg wall, three giant horns of deep blue ice, thick frozen armor with silver chains, snow-white hide, cold mist rolling off its back', '氷山を そのまま せおった 重戦車。ぶつかれば 船も しずむ。', ['グレイシャルタックル', 104, 'atk', { stun: 0.35 }]],
    ['g_seraphplesio', 'セラフィプレシオ', 'water', 'ヒーラー', 'marine', 'an angelic elasmosaurus, six translucent wing-like fins glowing pearl and aqua, a halo of water above its head, a long graceful neck with golden rings, floating bubbles of light', '6まいの ひれで 海を てらす。その歌を 聞くと きずが ふさがる。', ['せいなる大海原', 72, 'heal', { all: true }]],
    ['g_krakenammo', 'クラーケンアンモス', 'water', 'サポート', 'shell', 'a giant ammonite sea king, a black and gold spiral shell with glowing runes, many powerful tentacles tipped with golden hooks, one huge glowing violet eye, dark swirling ink', 'からの もようを 見つめた ものは、うごけなくなって しまう。', ['しんかいの束縛', 0, 'stun']],
    // 草
    ['g_yggdratyrant', 'ユグドティラヌス', 'leaf', 'アタッカー', 'dino', 'an enormous tyrannosaurus, armor of ancient living wood with glowing emerald cracks, giant antler-like branches with golden leaves on its head, jaws of green crystal, roots and light bursting from its footsteps', '世界じゅうの 森の 怒りを あつめて うごきだした 大樹の 王。', ['せかいじゅの牙', 121, 'atk']],
    ['g_jadescythe', 'ジェイドデスサイズ', 'leaf', 'アタッカー', 'dino', 'a tall mysterious therizinosaurus, three giant jade crystal scythes on each arm, a hooded cloak of dark feathers and black leaves, a bone-white mask face with glowing green eyes, green spirit flames', '月の ない 夜だけ あらわれる 森の 死神。ヒスイの 大がまは 音も なく ふりおろされる。', ['ひすいの大断罪', 122, 'atk']],
    ['g_ryokuryu', 'リョクリュウオウ', 'leaf', 'アタッカー', 'dino', 'a dragon-like acrocanthosaurus, a tall back sail of emerald blades, long flowing mane of wind and leaves, golden horns, bright jade scales, a storm of glowing leaves spiraling around it', '嵐の 日に 森から とびたつ 緑の 竜王。', ['りょくりゅうの大嵐', 66, 'atk', { all: true }]],
    ['g_yoroikamagi', 'ヨロイカマギリオ', 'leaf', 'アタッカー', 'bug', 'a giant prehistoric mantis warrior, samurai-style green and gold armor shell, two huge curved blades for arms, a tall horned helmet, transparent wings like sharp leaves', '2本の かまで 風を きり、竹林を いっしゅんで 切りたおす。', ['ばんりょくの双鎌', 118, 'atk']],
    ['g_shinobideino', 'シノビデイノス', 'leaf', 'スピード', 'dino', 'an agile deinonychus dressed like a ninja, dark green cloth wraps and light black armor, a long flowing scarf of leaves, glowing green sickle claws like kunai, leaf-shaped afterimages', '木の葉に まぎれて 近づき、気づいた ときには もう うしろに いる。', ['みだれ木の葉斬り', 114, 'atk']],
    ['g_shippugrif', 'シップウグリフォス', 'leaf', 'スピード', 'bird', 'a four-winged microraptor grown to giant size, a regal griffin-like shape, emerald and gold metallic feathers like blades, a feather crown, green whirlwinds under its wings', '4まいの つばさで たつまきを よび、空から 森を 守る。', ['しんくうの四翼', 63, 'atk', { all: true }]],
    ['g_castlestego', 'キャッスルステゴ', 'leaf', 'タンク', 'dino', 'a gigantic stegosaurus, back plates like tall castle towers made of emerald and stone, mossy fortress armor with golden gates, glowing vines, a spiked tail like a battering ram', 'せなかに 森の 城を せおう。どんな 軍勢も この 城は おとせない。', ['だいちの破城槌', 104, 'atk', { stun: 0.35 }]],
    ['g_colossusargen', 'コロッサスアルゼン', 'leaf', 'タンク', 'dino', 'an unbelievably huge argentinosaurus, a whole ancient jungle with waterfalls on its back, stone giant armor with glowing green carvings on its legs, golden rings on its long neck, clouds around its shoulders', 'あるくだけで 地図が かわる、うごく 大陸。', ['せんねんじゅの行進', 60, 'atk', { all: true, stun: 0.15 }]],
    ['g_fairypara', 'フェアリアパラサ', 'leaf', 'ヒーラー', 'dino', 'an elegant parasaurolophus, a long crest like a crystal harp, large butterfly-like wings of light, a dress-like tail of glowing flower petals, soft green and pink aura with tiny lights', 'トサカの ハープを ならすと、かれた 森にも 花が さく。', ['ようせい王の歌', 72, 'heal', { all: true }]],
    ['g_hydratitano', 'ヒュドラティタノ', 'leaf', 'サポート', 'snake', 'a giant many-headed titanoboa, five heads each wearing a different poisonous flower crown, dark violet and toxic green scales with golden patterns, glowing poison mist', '5つの 頭が 5つの 毒を もつ。花の 香りに さそわれては いけない。', ['もうどくの五重花', 0, 'burn']],
    // 無
    ['g_galaxyrex', 'ギャラクシーレクス', 'none', 'アタッカー', 'dino', 'a cosmic tyrannosaurus, a body like the night sky full of moving stars and galaxies, floating armor pieces of white gold, a black hole shining in its open jaws, a planet-like ring around its body', '宇宙の はてから きた と いわれる。体の 中で 星が 生まれている。', ['ビッグバンファング', 122, 'atk']],
    ['g_darkknightallo', 'ダークナイトアロ', 'none', 'アタッカー', 'dino', 'a heroic allosaurus knight, full plate armor of black steel with violet glowing lines, a horned helmet with a glowing slit visor, a tattered dark cape, a huge sword-shaped tail blade', 'ほろびた 王国を いまも 守りつづける 黒い 騎士。', ['あんこくの王断', 120, 'atk']],
    ['g_raijingigas', 'ライジンギガス', 'none', 'アタッカー', 'dino', 'a thunder god mapusaurus, a ring of floating taiko drums behind its back crackling with golden lightning, stormy black clouds around its legs, golden bracelets, sharp lightning-shaped horns', 'せなかの たいこを うちならすと、空から 千の かみなりが おちる。', ['ばんらいの鉄槌', 66, 'atk', { all: true }]],
    ['g_mechatyrant', 'メカニカルタイラノ', 'none', 'アタッカー', 'dino', 'an ancient mechanical tyrannosaurus, silver and gunmetal armor with golden gears, a huge glowing energy cannon on its back, blue energy core in its chest, steam and sparks, one red glowing lens eye', '古代文明が のこした 決戦兵器。いまも どこかで 命令を まっている。', ['アルティメットカノン', 121, 'atk']],
    ['g_lightstruthio', 'ライトスピードルス', 'none', 'スピード', 'dino', 'an ultra fast struthiomimus, slim white and gold racing armor, glowing light wheels of energy at its ankles, a long lightning-shaped crest, streaks of golden light behind it', '光より 速く 走ると いわれる。だれも 正面から 見た ことが ない。', ['こうそくの閃き', 114, 'atk']],
    ['g_fallenptera', 'フォールンプテラ', 'none', 'スピード', 'flyer', 'a dramatic giant pterosaur, one side with pure white wings and the other side with jet black wings, a broken golden halo, silver armor with violet gems, falling black and white feathers', '白い 翼は 光を、黒い 翼は 闇を よぶ。空を おわれた 天の 翼竜。', ['だてんの黒翼', 63, 'atk', { all: true }]],
    ['g_diamondankylo', 'ダイヤモンドアンキロ', 'none', 'タンク', 'dino', 'a massive ankylosaurus, armor made entirely of brilliant cut diamonds with rainbow reflections, golden frames between the gems, a tail club like a giant gemstone hammer', '世界で いちばん かたい 恐竜。きずを つけた ものは まだ いない。', ['ダイヤモンドクラッシュ', 104, 'atk', { stun: 0.35 }]],
    ['g_oricalmammoth', 'オリハルコンマンモ', 'none', 'タンク', 'mammal', 'a god-like colossal mammoth, ancient golden orichalcum armor with glowing turquoise runes, four gigantic curved tusks, a shining temple crown on its head, sand and light swirling at its feet', '神話の 金属を まとう 巨神。そのあゆみは だれにも とめられない。', ['きょしんの大進撃', 60, 'atk', { all: true, stun: 0.15 }]],
    ['g_holymonokero', 'ホーリーモノケロス', 'none', 'ヒーラー', 'mammal', 'a sacred white elasmotherium, one long spiral horn of golden light, a flowing silver mane, white and gold holy armor, a stained-glass-like halo behind it, floating feathers of light', '角の 光は どんな きずも どんな 毒も きよめる。', ['せいじゅうの加護', 72, 'heal', { all: true }]],
    ['g_dimensiondraco', 'ディメンションドラコ', 'none', 'サポート', 'dino', 'a strange dracorex, crystal horns that split space like broken glass, floating cube-shaped fragments around it, a body half solid and half glowing purple grid lines, a clock-like third eye on its forehead', '空間を ガラスのように わって あらわれる。とじこめられたら 出られない。', ['じげんの牢獄', 0, 'stun']],
  ];
  // ここから 新しい ガチャ限定。古い ガチャ限定★5 より さらに 6% 強い
  const NEW_IDS = [];
  for (const [id, name, el, role, kind, look, text, [mv, pow, mk, ex]] of GACHA2) {
    const R = ROLE[role], k = (1 + 0.08 * 3) * 1.08 * 1.08 * 1.06;
    const moves = R.moves.map(m => m === 'bite' || m === 'tackle' ? (kind === 'flyer' || kind === 'bird' || kind === 'bug' ? 'peck' : m) : EL_MOVES[el][m]);
    MOVES['sig_' + id] = Object.assign({ name: mv, pow, st: 7, kind: mk }, el !== 'none' && mk === 'atk' ? { el } : {}, ex || {});
    moves[3] = 'sig_' + id; NEW_IDS.push(id);
    SPECIES.push({ id, name, el, rare: 4, grade: 5, gacha: true, wave: 2, boosted: 1, role, kind, home: 'gacha', look, text, base: R.base.map((v, i) => Math.round(v * (i === 3 ? 1.08 : k))), moves });
  }
  // 友だちに 送る「もっている 恐竜」「部屋の 恐竜」は この ならびの 番号。前からの 207体は 名前順、あとから ふえた 恐竜は かならず うしろに 足す（番号が ずれない）
  const ID_LIST = SPECIES.filter(s => !s.wave).map(s => s.id).sort(), ID_CUTS = [ID_LIST.length]; ID_LIST.push(...NEW_IDS); ID_CUTS.push(ID_LIST.length);
  // まだ 絵（すがたと 化石）が ない 新しい 恐竜は ゲームから はずす。絵を 入れれば じどうで 出る。has(key)＝その絵が あるか、own(id)＝もう もっているか
  function hideNoArt(has, own) { for (let i = SPECIES.length - 1; i >= 0; i--) { const s = SPECIES[i]; if (s.wave && !(has('creature/' + s.id) && has('fossil/' + s.id)) && !own(s.id)) { SPECIES.splice(i, 1); delete EVO[s.id]; } } }

  // エリア: table=[キャラid, 出やすさ], rivals=見回りの敵, boss=エリアのボス
  const AREAS = [
    { id: 'forest', name: 'ささやきの森', color: '#3f7a3a', ground: '#6b9a4a', block: '#2e5a2a', rock: '#8a7552',
      table: [['leafraptor', 5], ['trilobee', 5], ['greenceratops', 3], ['clubankylo', 2]],
      rivals: [{ name: 'ホネドロ団の下っぱ', team: [['trilobee', 1]] }, { name: 'ホネドロ団の下っぱ', team: [['leafraptor', 1], ['trilobee', 1]] }],
      boss: { name: 'ホネドロ団 リーダー・ガラン', team: [['trilobee', 2], ['leafraptor', 2], ['greenceratops', 3]] } },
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
    { id: 'desert', name: 'さばくの遺跡', color: '#c8903a', ground: '#e8c98a', block: '#a8743a', rock: '#c49a5a',
      table: [],
      rivals: [{ name: 'ホネドロ団の幹部', team: [['dunevelo', 21], ['sailourano', 21], ['suchomi', 22]] }, { name: 'ホネドロ団の幹部', team: [['cactusnodo', 22], ['mirageptera', 22], ['sandproto', 21]] }],
      boss: { name: 'ホネドロ団 幹部・サラマ', team: [['suchomi', 24], ['carcharo', 25], ['sailourano', 24]] } },
    { id: 'cave', name: 'やみの大洞くつ', color: '#3a3460', ground: '#5a5470', block: '#2a2440', rock: '#6a6080',
      table: [],
      rivals: [{ name: 'ホネドロ団の幹部', team: [['troodon', 27], ['xenacanth', 27], ['minmi', 28]] }, { name: 'ホネドロ団の幹部', team: [['blindfish', 27], ['cavehyena', 28], ['koolasuchus', 28]] }],
      boss: { name: 'ホネドロ団 幹部・クロウ', team: [['koolasuchus', 30], ['gigantopith', 31], ['troodon', 30]] } },
    { id: 'sky', name: '天空の島', color: '#7ab8e8', ground: '#cfeaa8', block: '#ffffff', rock: '#d8d0c0',
      table: [],
      rivals: [{ name: 'ホネドロ団の幹部', team: [['nyctosaurus', 33], ['argentavis', 34], ['tapejara', 33]] }, { name: 'ホネドロ団の幹部', team: [['mamenchi', 34], ['yutyrannus', 34], ['windconfu', 33]] }],
      boss: { name: 'ホネドロ団 総帥・ゼノス', team: [['hatzego', 37], ['yutyrannus', 38], ['argentavis', 37]] } },
    { id: 'swamp', name: 'みどりの大湿原', color: '#3f7a4a', ground: '#7a9a5a', block: '#2f5a3a', rock: '#6a7a5a',
      intro: 'ゼノス「ふっ…わたしを たおしても ムダだ。ホネドロ団には まだ 影の幹部と 黒幕が いる…！」',
      table: [],
      rivals: [{ name: 'ホネドロ団の残党', team: [['deinosuchus', 40], ['muttaburra', 40], ['champso', 41]] }, { name: 'ホネドロ団の残党', team: [['nothosaur', 41], ['scutosaur', 40], ['tenonto', 41]] }],
      boss: { name: 'ホネドロ団 影の幹部・ミドロ', team: [['pentacera', 43], ['ichthyovenator', 44], ['deinosuchus', 43]] } },
    { id: 'crater', name: 'いんせきクレーター', color: '#5a3a3a', ground: '#8a7a6a', block: '#3a2a2a', rock: '#7a6a5a',
      intro: 'ミドロ「く…黒幕さまが いんせきクレーターで まっている。あの方には 勝てまい…！」',
      table: [],
      rivals: [{ name: 'ホネドロ団の親衛隊', team: [['dakotaraptor', 46], ['torosaurus', 46], ['alamosaur', 47]] }, { name: 'ホネドロ団の親衛隊', team: [['denversaur', 47], ['nanotyranno', 46], ['acheroraptor', 47]] }],
      boss: { name: 'ホネドロ団 黒幕・メテオラ', team: [['zuul', 49], ['nanotyranno', 50], ['dakotaraptor', 49]] } },
  ];

  // ---------- 神話の恐竜（神話ハードの ボス せんよう。ぜったいに 手に 入らない） ----------
  // SPECIES とは 別の 名簿：図鑑・ガチャ・化石・ランキング・友だちに 送る 番号には 出てこない。DATA.species(id) で だけ 引ける
  const MYTH_SP = [
    ['m_silvanodon', '森神シルヴァノドン', 'leaf', 'タンク', 'a colossal quadruped dinosaur forest-god, its body grown from an ancient world tree, living dark bark plates edged with gold, an enormous crown of branching antlers with glowing emerald leaves and hanging golden fruit, roots coiling around its powerful legs, a radiant green heart-crystal in the chest, tiny spirits of light around it', '森の すべての 命を つかさどる 神。その いのちは 森が あるかぎり つきない。', ['せかいじゅの大審判', 58, { all: true }]],
    ['m_nereusdon', '海神ネレウスドン', 'water', 'サポート', 'a towering spinosaurus-like ocean-god standing on strong legs, deep navy abyssal scales, a gigantic translucent sail shaped like a breaking wave with star-like lights inside, silver and pearl divine armor, a crown of coral and trident-shaped horns, swirling rings of water around the body, glowing cyan eyes', '海の 力を すいあげる 神。その まえでは だれも 力を ためられない。', ['しんかいの大渦', 54, { all: true, stun: 0.15 }]],
    ['m_muspelgia', '炎神ムスペルギア', 'fire', 'アタッカー', 'a fearsome two-legged tyrannosaur fire-god, cracked black volcanic armor with blinding white-gold magma inside, six burning sword-like horns forming a crown, a huge mane and cape of crimson flame, arms in golden gauntlets with claws of molten metal, a broken sun-shaped halo of fire behind the back', '大地を やきつくし、また 新しく うみだす 神。その 足あとは マグマの 海に なる。', ['しゅうえんの業火', 55, { kind: 'burn', all: true }]],
    ['m_frosgard', '氷神フロスガルド', 'water', 'スピード', 'a majestic long-legged carnivorous dinosaur ice-god, transparent glacier-crystal armor over dark blue scales, a crown of tall icicle horns, frozen feather-like blades sweeping back from the arms and tail, a silver-white mane of blizzard, pale blue glowing eyes, aurora light shining inside the ice', '時さえも こおらせる 神。だれよりも 先に うごく。', ['ぜったいれいどの裁き', 62, { all: true }]],
    ['m_anubidos', '砂神アヌビドス', 'none', 'アタッカー', 'a tall proud carnivorous dinosaur desert-god with a jackal-like slender head and long upright ear-like crests, black obsidian skin with bands of gold and lapis-blue inlay, a broad golden pharaoh-style collar, sand swirling around the legs, floating broken golden sun-disk behind the back, glowing amber eyes', '命の おもさを はかる 砂の神。その 砂あらしは いやしの 力を けしさる。', ['おうごんの大砂葬', 62, { all: true }]],
    ['m_nyxleia', '闇神ニュクスレイア', 'none', 'サポート', 'a mysterious elegant dragon-like dinosaur night-goddess, deep violet and black crystal body, six large floating gems around it in red, blue and green, a long flowing cloak of starry darkness, a crescent-moon shaped horn crown of silver, three glowing violet eyes, purple cavern crystals growing from the back', '姿を かえつづける 闇の神。その ほんとうの 色を 知る ものは いない。', ['むげんの黒夜', 52, { all: true, stun: 0.15 }]],
    ['m_zephyrodon', '天神ゼピュロドン', 'leaf', 'スピード', 'a colossal feathered sky-god dinosaur standing on powerful legs, two pairs of enormous half-folded wings of white and emerald feathers with golden edges, a crown of wind-shaped golden horns, rings of cloud and green lightning around the body, a long ribbon-like tail of glowing wind', '風 そのものと なった 天空の神。こうげきは 風のように すりぬけていく。', ['てんくうの神風', 62, { all: true }]],
    ['m_apsradon', '沼神アプスラドン', 'water', 'タンク', 'a monstrously heavy crocodile-and-sauropod-like swamp-god dinosaur on thick legs, dark teal armor scales covered with moss and glowing blue lotus flowers, a giant ancient turtle-like shell with a ruined stone temple on top, curved golden tusks, misty water flowing down from the shell, calm frightening turquoise eyes', '底なしの 沼に ねむる 神。その 霧の まもりは よわみを つくらないと やぶれない。', ['そこなしの大沈降', 58, { all: true }]],
    ['m_astragia', '星神アストラギア', 'fire', 'アタッカー', 'the supreme star-god dinosaur: a gigantic heroic tyrannosaur with black meteorite armor split by blazing orange and magenta starfire, enormous comet-shaped horns and shoulder blades, a flowing mane and tail of burning nebula with tiny stars, small burning planets orbiting the body, a huge golden ring like a galaxy behind the back', '星と ともに おちてきた さいごの神。すべての 神話は ここから はじまった。', ['ほしのおわり', 64, { all: true }]],
  ].map(([id, name, el, role, look, text, [mv, pow, ex]]) => {
    const R = ROLE[role]; MOVES['sig_' + id] = Object.assign({ name: mv, pow, st: 7, kind: 'atk', el }, ex);
    const moves = R.moves.map(m => m === 'bite' || m === 'tackle' ? m : EL_MOVES[el][m]); moves[3] = 'sig_' + id;
    return { id, name, el, rare: 5, grade: 5, myth: true, role, kind: 'dino', home: 'myth', look, text, base: R.base.map((v, i) => Math.round(v * (i === 3 ? 1.1 : 1.85))), moves };
  });

  // ---------- 神話ハード（ウルトラハードの 上）。エリアごとに 特別ルール。まだ ない エリアは「じゅんびちゅう」 ----------
  // rule: regen=敵が 回復 / st=こちらの STが たまりにくい / heat=火タイプ いがい 毎ターン ダメージ。p=[ふつう, ボスの 体力が 半分を きった あと]
  // k=敵の 強さ（進化ずみ Lv99の ★5チームの 平均 3〜9%、いちばん よい 組み合わせで 5〜9割 勝てるくらい。ウルトラの 最後は 平均 100%）。team の はじめが まん中。ボスは 進化した すがた
  const MYTH = {
    forest: { rule: 'regen', short: '敵が 毎ターン 回復', p: [0.05, 0.09], name: '命あふれる森', text: '敵が 毎ターン 回復する', tip: 'やけどや 大技で 一気に たおそう', k: { boss: 1.44, rival: 1.6, god: 1.47 }, god: 'm_silvanodon',
      boss: ['g_castlestego', 'g_yggdratyrant', 'g_jadescythe'], rivals: [['g_colossusargen', 'g_gaiarex', 'g_shippugrif'], ['g_yggdrabrachio', 'g_ryokuryu', 'g_fairypara']] },
    coast: { rule: 'st', short: 'STが たまりにくい', p: [0.6, 0.45], name: '力をうばう海', text: 'こちらの STが たまりにくい', tip: 'STの 少ない 技と 弱点を うまく つかおう', k: { boss: 1.49, rival: 1.6, god: 1.52 }, god: 'm_nereusdon',
      boss: ['g_poseidonarche', 'g_absoluterex', 'g_abyssmegalo'], rivals: [['g_icebergkera', 'g_tidalkaiser', 'g_aquablade'], ['g_abyssleviathan', 'g_tsunamibaryo', 'g_seraphplesio']] },
    volcano: { rule: 'heat', short: '毎ターン ダメージ', p: [0.05, 0.08], name: '灼熱の大地', text: '火タイプ いがいは 毎ターン ダメージを うける', tip: '長びくほど 苦しくなる。弱点を ついて 早く たおそう', k: { boss: 1.47, rival: 1.6, god: 1.5 }, god: 'm_muspelgia',
      boss: ['g_volcastyraco', 'g_homuramusha', 'g_volcarno'], rivals: [['g_lavagorgon', 'g_infernokaiser', 'g_blastvelo'], ['g_volcastyraco', 'g_crimsongiga', 'g_hououarchae']] },
    glacier: { rule: 'first', short: '敵が 先に 動く', p: [2, 4], name: '時こおる大地', text: '敵が 先に 動き、STも 早く たまる', tip: 'さいしょの こうげきに たえて、弱点で うちかえそう', k: { boss: 1.75, rival: 1.6, god: 1.78 }, god: 'm_frosgard',
      boss: ['g_icebergkera', 'g_aquablade', 'g_tidalkaiser'], rivals: [['g_absoluterex', 'g_icebergkera', 'g_seraphplesio'], ['g_aquablade', 'g_abyssmegalo', 'g_poseidonarche']] },
    desert: { rule: 'dry', short: '回復は 1回だけ', p: [1, 0], name: 'かわきの砂漠', text: '回復の 技が 1回しか つかえない', tip: '回復に たよらず、こうげきと ぼうぎょで 勝とう', k: { boss: 1.45, rival: 1.6, god: 1.48 }, god: 'm_anubidos',
      boss: ['g_diamondankylo', 'g_galaxyrex', 'g_oricalmammoth'], rivals: [['g_fallenptera', 'g_diamondankylo', 'g_galaxyrex'], ['g_oricalmammoth', 'g_dimensiondraco', 'g_fallenptera']] },
    cave: { rule: 'shift', short: '敵の 属性が かわる', bar: '敵の 属性が かわる', p: [0, 1], name: 'うつろう闇', text: '敵の 属性が 毎ターン かわる（火→水→草）', rtext: 'つぎの 属性が わからない', tip: '火・水・草を 1体ずつ つれていこう', k: { boss: 1.48, rival: 1.6, god: 1.45 }, god: 'm_nyxleia',
      boss: ['g_dimensiondraco', 'g_galaxyrex', 'g_fallenptera'], rivals: [['g_dimensiondraco', 'g_fallenptera', 'g_diamondankylo'], ['g_galaxyrex', 'g_oricalmammoth', 'g_dimensiondraco']] },
    sky: { rule: 'dodge', short: '敵が よく よける', bar: '敵が よく よける（合体技は 必中）', p: [0.25, 0.4], name: '風神の空', text: '敵が こうげきを よく よける（合体技は かならず 当たる）', tip: '合体技の くみあわせを つれていこう', k: { boss: 1.57, rival: 1.6, god: 1.55 }, god: 'm_zephyrodon',
      boss: ['g_shippugrif', 'g_ryokuryu', 'g_jadescythe'], rivals: [['g_shippugrif', 'g_jadescythe', 'g_fairypara'], ['g_ryokuryu', 'g_yggdratyrant', 'g_shippugrif']] },
    swamp: { rule: 'mist', short: '霧で ダメージ半分', bar: 'まひ・やけど いがいは ダメージ半分', p: [0.5, 0.35], name: 'まもりの霧', text: 'まひ・やけどに なっていない 敵には ダメージが 半分', tip: 'まひ・やけどの 技を 先に 当てよう（さくせん「わざで しかける」）', k: { boss: 1.43, rival: 1.45, god: 1.52 }, god: 'm_apsradon',
      boss: ['g_abyssleviathan', 'g_poseidonarche', 'g_tsunamibaryo'], rivals: [['g_tsunamibaryo', 'g_abyssleviathan', 'g_seraphplesio'], ['g_poseidonarche', 'g_tidalkaiser', 'g_aquablade']] },
    crater: { rule: 'combo', short: '敵も 合体技', bar: '敵が 合体技を うつ', p: [4, 2], name: '神々の合体技', text: '敵も 4ターンごとに 合体技を うつ', rtext: '敵が 2ターンごとに 合体技を うつ', tip: '合体技の 前の ターンに ぼうぎょや 回復で そなえよう', k: { boss: 1.75, rival: 1.6, god: 1.7 }, god: 'm_astragia',
      boss: ['g_volcarno', 'g_homuramusha', 'g_infernokaiser'], rivals: [['g_crimsongiga', 'g_infernokaiser', 'g_lavagorgon'], ['g_novatyrant', 'g_homuramusha', 'g_volcarno']] },
  };
  MOVES.combo_myth = { name: '神話終焉・メテオノヴァ', pow: 95, st: 10, kind: 'atk', all: true, el: 'fire', els: ['fire'] }; // 神話ハード（クレーター）の 敵の 合体技

  // 掘れるキャラはエリアごとに自動で決める（レア度が高いほど出にくい）
  // 強さの星（★1〜★5）。★4（伝説）のうち 後半のエリアと イベントの 伝説は ★5（神話級）
  const LATE = ['glacier', 'desert', 'cave', 'sky', 'swamp', 'crater', 'event'];
  for (const s of SPECIES) {
    if (!s.gacha) s.grade = s.rare >= 4 ? (LATE.includes(s.home) ? 5 : 4) : s.rare;
    if (s.grade === 5 && !s.boosted) { s.base = s.base.map((v, i) => i === 3 ? v : Math.round(v * 1.08)); s.boosted = 1; }
  }
  // 出やすさ：最初のエリアは 弱い★1が たくさん。後ろのエリアほど 星の多い恐竜が 出やすい（エリアの順番 0〜6）
  const WEIGHT = {
    1: [14, 11, 9, 7, 5, 4, 3],
    2: [3, 5, 6, 6, 6, 5, 5],
    3: [0.5, 1, 1.6, 2.2, 2.8, 3.4, 4],
    4: [0.12, 0.25, 0.4, 0.6, 0.8, 1, 1.2],
    5: [0.08, 0.15, 0.25, 0.35, 0.5, 0.7, 0.9],
  };
  // 氷河から うしろの エリアには 住んでいる ★4が いないので、属性の 合う ★4が 遠くから 来ている（[id, 出やすさ]）
  // 森と 海岸は 住んでいる ★4が 出なさすぎるので、ここで 足している
  const GUESTS = {
    forest: [['jungletitan', 0.4], ['verdantgiga', 0.4]], coast: [['kronoking', 0.9]],
    glacier: [['kronoking', 0.6], ['jungletitan', 0.6]], desert: [['solrex', 0.7], ['infernoquetz', 0.7]], cave: [['kronoking', 0.9], ['magmaspino', 0.9]],
    sky: [['infernoquetz', 1.2], ['verdantgiga', 1.2]], swamp: [['jungletitan', 1.2], ['verdantgiga', 1.2]], crater: [['magmaspino', 1.2], ['solrex', 1.2]],
  };
  AREAS.forEach((a, i) => { a.table = SPECIES.filter(s => s.home === a.id || s.home === 'all').map(s => [s.id, WEIGHT[s.grade][Math.min(i, 6)]]); });

  // ---------- 進化（凸MAX の つぎ。star = 6 で あらわす） ----------
  // 全員 進化できる。★が ひくい 恐竜ほど 大きく のびるが、進化しても ★5が いちばん 強い（同じ 役わりなら ★4いかの 最高 ＜ ★5の 最低）。ガチャ限定は もともと 強いので ひかえめ
  const EVO_K = { 1: 1.42, 2: 1.28, 3: 1.21, 4: 1.15, 5: 1.14 };
  // とくべつな 12体：[id, 進化した 名前, 進化の技]
  const EVO = {};
  for (const [id, name, move] of [
    ['flarex', 'エンシェント・フレアレックス', 'げんしの ごうえん'], ['magmaspino', 'エンシェント・マグマスピノ', 'マグマオーバーロード'], ['meteorex', 'エンシェント・メテオレックス', 'りゅうせい ばくげき'],
    ['wavemosa', 'エンシェント・ナミモササ', 'タイダルファング'], ['kronoking', 'エンシェント・クロノ', 'しんえんの だいかいてん'], ['leviathan', 'エンシェント・リヴァイア', 'かいおうの さばき'],
    ['scythetheri', 'エンシェント・カマテリジノ', 'せかいじゅの 大がま'], ['verdantgiga', 'エンシェント・ギガノ', 'エメラルドクラッシュ'], ['skyargent', 'エンシェント・アルゼン', 'てんくうの 大ふみつけ'],
    ['kibasmilo', 'エンシェント・スミロ', 'ひょうがの 大キバ'], ['terratitan', 'エンシェント・タイタン', 'たいりく プレス'], ['mysterysaur', 'エンシェント・ハテナ', 'せかいの なぞ'],
  ]) { const s = SPECIES.find(x => x.id === id); EVO[id] = { name, move: 'evo_' + id }; MOVES['evo_' + id] = Object.assign({ name: move, pow: 118, st: 7, kind: 'atk' }, s.el !== 'none' ? { el: s.el } : {}); }
  // ほかの みんな：いちばん 強い こうげき技が「真・〇〇」に なる
  for (const s of SPECIES) {
    if (!EVO[s.id]) {
      const top = s.moves.map(m => MOVES[m]).filter(m => m.kind === 'atk').sort((a, b) => b.pow - a.pow)[0], sig = s.gacha && s.moves.some(m => m.startsWith('sig_') && MOVES[m] === top);
      EVO[s.id] = { name: 'エンシェント・' + s.name, move: 'evo_' + s.id };
      MOVES['evo_' + s.id] = Object.assign({}, top, { name: '真・' + top.name }, sig ? { pow: Math.round(top.pow * 1.15) } : top.all ? { pow: 72, st: 7 } : { pow: 118, st: 7 });
    } else EVO[s.id].special = true;
    EVO[s.id].k = s.gacha ? 1.12 : EVO_K[s.grade];
  }
  // ★5サポートの 必殺技：やけど／まひ だけだと 弱いので、敵 ぜんぶに ダメージも（進化の技は 前の まま に するため、ここで つける）
  for (const s of SPECIES) { const m = MOVES['sig_' + s.id]; if (m && s.grade === 5 && s.role === 'サポート') Object.assign(m, { pow: 50, all: true }); }

  // ---------- 合体技：決まった 2体が チームに いると 1バトルに 1回だけ つかえる ----------
  const COMBO_ST = 10, COMBO_POW = { one: [480, 530, 580, 680], all: [290, 320, 350, 400] }; // ガチャ限定が 0・1・2体・★5どうし
  const COMBOS = [
    ['rival', 'flarex', 'greenceratops', 'ライバル・クラッシュ', 'fire', 0], ['steam', 'magmaspino', 'kronoking', 'スチーム・エクスプロージョン', 'water', 1], ['meteor', 'meteorex', 'starfallcera', 'ツイン・メテオ', 'fire', 0],
    ['abyss', 'leviathan', 'shonisaurus', 'しんかいの 大うず', 'water', 1], ['wing', 'skyargent', 'pelagornis', '天空の つばさ', 'leaf', 1], ['quake', 'terratitan', 'jungletitan', '大地と森の 大しんどう', 'none', 1],
    ['iceage', 'kibasmilo', 'tundramammo', 'ひょうがき ラッシュ', 'none', 0], ['dive', 'wavemosa', 'aquaptera', '海空 ツインダイブ', 'water', 0], ['blade', 'leafraptor', 'scythetheri', '千まいの 葉やいば', 'leaf', 0],
    ['rocket', 'emberstego', 'volcanosaur', 'ふんか ロケット', 'fire', 1], ['riddle', 'mysterysaur', 'troodon', 'なぞなぞ ビーム', 'none', 0], ['raptor', 'utahraptor', 'dakotaraptor', 'ラプター・コンビネーション', 'none', 0],
    ['flower', 'lotusnushi', 'fernpara', '花ふぶきの うた', 'leaf', 1], ['crunch', 'verdantgiga', 'carcharo', '巨竜の かみくだき', 'leaf', 0], ['sun', 'solrex', 'flarebird', 'たいようの フェニックス', 'fire', 1],
    ['roll', 'supercroc', 'deinosuchus', 'ワニワニ・デスロール', 'water', 0], ['bind', 'titanoboa', 'deepmegalo', 'まきつき ロックバイト', 'none', 0], ['pharaoh', 'pharaotitan', 'sandstormdelta', 'ファラオの すなあらし', 'fire', 1],
    ['fog', 'mistserpent', 'devilfrog', 'ぬまの おばけぎり', 'water', 1], ['hammer', 'clubankylo', 'ashpachy', 'いしあたま ハンマー', 'leaf', 0], ['rhino', 'giantrhino', 'woollyrhino', 'サイサイ とっしん', 'none', 0],
    ['bubble', 'bubbleplesio', 'seaturtle', 'あわあわ パレード', 'water', 1], ['whirl', 'infernoquetz', 'nyctosaurus', 'ほのおの つむじ風', 'fire', 1], ['neck', 'tallbrachio', 'treediplo', 'ロングネック・ウィップ', 'leaf', 0],
    // ガチャ限定の コンビ（ガチャ限定 70体は かならず どれかに 入っている）。g_＝ガチャ限どうし、x_＝ガチャ限と ふつうの 恐竜
    ['g_infernokaiser', 'g_infernokaiser', 'g_absoluterex', '氷炎 カイザーインパクト', '', 0], ['g_blazewyvern', 'g_blazewyvern', 'g_stormptera', '炎嵐 ダブルダイブ', '', 1], ['g_solarspino', 'g_solarspino', 'g_ryujinspino', '太陽と海の 帆王斬', '', 0],
    ['g_tidalkaiser', 'g_tidalkaiser', 'g_abyssmegalo', '深海王の 大津波', '', 1], ['g_abyssleviathan', 'g_abyssleviathan', 'g_krakenammo', 'アビス・ボルテックス', '', 1], ['g_gaiarex', 'g_gaiarex', 'g_yggdratyrant', '大地の 王牙', '', 0],
    ['g_yggdrabrachio', 'g_yggdrabrachio', 'g_castlestego', '世界樹の 城塞プレス', '', 1], ['g_shadowrex', 'g_shadowrex', 'g_darkknightallo', '漆黒の 双牙', '', 0], ['g_thunderhorn', 'g_thunderhorn', 'g_raijingigas', '雷神 メガボルト', '', 1],
    ['g_ragnaraptor', 'g_ragnaraptor', 'g_lightstruthio', '光速 クロスブレード', '', 0], ['g_celestialptera', 'g_celestialptera', 'g_fallenptera', '天と闇の 翼', '', 1], ['g_chronodraco', 'g_chronodraco', 'g_dimensiondraco', '時空 崩壊', '', 1],
    ['g_galaxyrex', 'g_galaxyrex', 'g_novatyrant', 'ビッグバン・ノヴァ', '', 1], ['g_homuramusha', 'g_homuramusha', 'g_tsunamibaryo', '将軍 炎水一閃', '', 0], ['g_crimsongiga', 'g_crimsongiga', 'g_skullking', '紅蓮の 骨くだき', '', 0],
    ['g_volcarno', 'g_volcarno', 'g_lavagorgon', '大噴火 マグマストーム', '', 1], ['g_blastvelo', 'g_blastvelo', 'g_hellraptor', '爆炎 ソニックブレード', '', 0], ['g_prominence', 'g_prominence', 'g_phoenixornis', '紅炎の 不死鳥', '', 1],
    ['g_volcastyraco', 'g_volcastyraco', 'g_pyrocerato', '火山角 チャージ', '', 0], ['g_hououarchae', 'g_hououarchae', 'g_seraphplesio', '祈りの 聖なる炎', '', 1], ['g_infernocerbero', 'g_infernocerbero', 'g_cinderdrake', '地獄の ごうか', '', 1],
    ['g_aquablade', 'g_aquablade', 'g_hydraplesio', '水刃 らんぶ', '', 0], ['g_blizzardazhd', 'g_blizzardazhd', 'g_frostfang', '絶対零度 ブリザード', '', 1], ['g_poseidonarche', 'g_poseidonarche', 'g_coralguard', '海神の 大うず', '', 1],
    ['g_icebergkera', 'g_icebergkera', 'g_glacierhorn', '氷山 クラッシュ', '', 0], ['g_jadescythe', 'g_jadescythe', 'g_thornblade', '翡翠の いばら鎌', '', 0], ['g_ryokuryu', 'g_ryokuryu', 'g_emeraldquetz', '翠竜 天空落とし', '', 0],
    ['g_yoroikamagi', 'g_yoroikamagi', 'g_meganeura', '千刃 むし時雨', '', 1], ['g_shinobideino', 'g_shinobideino', 'g_shippugrif', '疾風 忍びの舞', '', 1], ['g_colossusargen', 'g_colossusargen', 'g_jungletitan', '密林 巨人スタンプ', '', 1],
    ['g_fairypara', 'g_fairypara', 'g_holymonokero', '妖精と一角の 光', '', 1], ['g_hydratitano', 'g_hydratitano', 'g_venomspino', '九頭 ポイズンバイト', '', 0], ['g_mechatyrant', 'g_mechatyrant', 'g_ironmammoth', '鋼鉄 フルバースト', '', 0],
    ['g_diamondankylo', 'g_diamondankylo', 'g_oricalmammoth', '金剛 オリハルクラッシュ', '', 0], ['g_magmatitan', 'g_magmatitan', 'g_pharaosaur', '砂と溶岩の 大王国', '', 1], ['x_infernokaiser', 'g_infernokaiser', 'flarex', '王者の 火炎ほうしゃ', '', 0],
    ['x_gaiarex', 'g_gaiarex', 'greenceratops', '森の 大進撃', '', 0], ['x_thunderhorn', 'g_thunderhorn', 'starfallcera', 'いなずま 流星角', '', 0], ['x_shadowrex', 'g_shadowrex', 'kibasmilo', '影の 大キバ', '', 0],
    ['x_tidalkaiser', 'g_tidalkaiser', 'wavemosa', '大海原 ビッグウェーブ', '', 1], ['x_stormptera', 'g_stormptera', 'aquaptera', 'あらしの 編隊飛行', '', 1], ['x_solarspino', 'g_solarspino', 'magmaspino', 'ソーラー・マグマ', '', 1],
    ['x_yggdrabrachio', 'g_yggdrabrachio', 'tallbrachio', 'のびのび ネックアタック', '', 0], ['x_abyssleviathan', 'g_abyssleviathan', 'leviathan', '双海竜の うずしお', '', 1], ['x_absoluterex', 'g_absoluterex', 'tundramammo', '氷河期 ストライク', '', 1],
    ['x_galaxyrex', 'g_galaxyrex', 'meteorex', '銀河 メテオレイン', '', 1], ['x_jadescythe', 'g_jadescythe', 'scythetheri', '草かり 大がま', '', 0], ['x_shinobideino', 'g_shinobideino', 'leafraptor', 'このは がくれ', '', 0],
    ['x_krakenammo', 'g_krakenammo', 'spiralmonite', 'ぐるぐる アンモナイト', '', 1], ['x_diamondankylo', 'g_diamondankylo', 'clubankylo', 'ダイヤ ハンマー', '', 0],
  ].map(([id, a, b, name, el, all]) => {
    // 1バトルに 1回・2体ぶんの 行動なので、ふつうの 必殺技 2発より ずっと 強い。ガチャ限定が いると さらに 強い。属性は 2体の うち 相手に よく 効く ほう
    const G = [a, b].filter(x => /^g_/.test(x)), n = G.length === 2 && G.every(x => SPECIES.find(s => s.id === x).grade === 5) ? 3 : G.length, E = [...new Set([el, ...[a, b].map(x => SPECIES.find(s => s.id === x).el)].filter(Boolean))];
    MOVES['combo_' + id] = Object.assign({ name, pow: all ? COMBO_POW.all[n] : COMBO_POW.one[n], st: COMBO_ST, kind: 'atk', combo: [a, b], els: E }, all ? { all: true } : {});
    return { id, pair: [a, b], name, els: E, all: !!all, mid: 'combo_' + id };
  });

  const SHOP = [
    { id: 'drill2', name: 'ドリル Lv2', price: 300, text: 'ドリルの太さが大きくなる' },
    { id: 'hammer2', name: 'ハンマー Lv2', price: 300, text: 'ハンマーで化石が傷つきにくくなる' },
    { id: 'time', name: 'クリーニング時間 +10秒', price: 400, text: '岩をけずる時間がのびる' },
    { id: 'radar2', name: 'レーダー Lv2', price: 500, text: '遠くの化石まで反応する' },
  ];

  // 画面のデザイン部品。kind: button=のびるボタン / panel=のびる枠(中もぬる) / frame=のびる枠(中は透明)
  //  icon=アイコン / center=まん中に置く絵 / bg=画面の背景（縦長） / text=文字の絵 / fx=エフェクト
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
    // ふやしたボタン
    ['ui/btn_back', 'button', 'もどるボタン'],
    ['ui/btn_danger', 'button', 'にげる・やめるボタン（赤）'],
    // クリーニング画面
    ['ui/clean_board', 'bg', 'クリーニングで岩をのせる台（岩のうしろ）'],
    ['ui/clean_info', 'bg', 'クリーニングの上の画面（時間・進み具合）の板'],
    ['ui/timer_plate', 'center', '残り秒数をのせる札（数字なし）'],
    ['icon/bone_on', 'icon', '化石の状態メーター（元気）'], ['icon/bone_off', 'icon', '化石の状態メーター（欠けた）'],
    ['ui/loupe', 'center', 'ルーペの枠（まん中は透明）'],
    ['ui/count_3', 'text', 'カウントダウン 3'], ['ui/count_2', 'text', 'カウントダウン 2'], ['ui/count_1', 'text', 'カウントダウン 1'],
    ['ui/result_great', 'text', '結果の文字「大成功!!」'], ['ui/result_good', 'text', '結果の文字「成功!」'],
    ['ui/result_ok', 'text', '結果の文字「まあまあ」'], ['ui/result_bad', 'text', '結果の文字「しっぱい…」'],
    ['fx/hammer_hit', 'fx', 'ハンマーで叩いた時の衝撃'], ['fx/dust', 'fx', 'けずった岩のかけら'],
    ['fx/drill_cursor', 'fx', 'ドリルでけずる場所のしるし'], ['fx/crack', 'fx', '化石についた傷'],
    // ふっかつ
    ['bg/revive', 'bg', 'ふっかつした生き物のうしろの背景'], ['fx/revive_lines', 'fx', 'ふっかつ演出の集中線'],
    ['ui/revive_banner', 'text', '「ふっかつ！」の文字'],
    // 探索
    ['fx/sparkle', 'fx', '化石のありかが光るキラキラ'], ['fx/radar_wave', 'fx', 'レーダーの波'],
    // バトル
    ['ui/hp_frame', 'button', 'HPバーの入れ物'], ['ui/hp_fill', 'button', 'HPバーの中身'],
    ['fx/hit', 'fx', 'こうげきが当たった（無属性）'], ['fx/hit_fire', 'fx', '火のこうげきが当たった'],
    ['fx/hit_leaf', 'fx', '草のこうげきが当たった'], ['fx/hit_water', 'fx', '水のこうげきが当たった'],
    ['fx/heal', 'fx', '回復'], ['fx/guard', 'fx', 'ぼうぎょ'],
  ];

  // イベント（毎年 同じ時期に くりかえす）。species: 限定の恐竜（★3 と ★4）
  // title / look（衣装）/ look2（特別衣装）/ bg（カードの背景）: ポイントの ごほうび
  const EVENT_THEMES = [
    { theme: 'newyear', name: '新春！お正月化石まつり', from: '12-28', to: '01-12', area: 'volcano', species: ['hinodestyraco', 'kadomatsukylo', 'mokohitsuji'], bonus: { shiny: 3, gold: 2 }, omikuji: true, toshi: true,
      text: '初日の出の 恐竜と 門松の恐竜、ひつじ年の 恐竜が あらわれる！ 色ちがいが 3ばい 出やすい（ガチャも！）・バトルのお金が 2ばい。まいにち おみくじが 引けて、1月1日からは お年玉も もらえる！',
      title: ['ev_newyear', '新春の福まねき'], look: ['ev_newyear', '紋付はかまの 発掘隊'], look2: ['ev_newyear2', '獅子舞の 武者'], bg: ['ev_newyear', '初日の出', ['#ffb04a', '#a01c24']] },
    { theme: 'winter', name: '冬の氷河まつり', from: '12-01', to: '12-27', area: 'glacier', species: ['snowrex', 'auroraquetz'], bonus: { shiny: 2, gold: 1.5 },
      text: '雪の恐竜と オーロラの翼竜が あらわれる！ 色ちがいが 出やすい・バトルのお金が 1.5ばい。',
      title: ['ev_winter2026', '雪まつりの勇者'], look: ['ev_winter', '雪まつりの隊員'], look2: ['ev_winter2', 'オーロラの 使者'], bg: ['ev_winter', '雪まつり', ['#e8f6ff', '#7ab0e0']], banner: 'ui/ev_winter2026' },
    { theme: 'valentine', name: 'チョコっと化石フェア', from: '02-01', to: '02-14', area: 'forest', species: ['chocoraptor', 'heartcera'], bonus: { shiny: 1.5, gold: 1.5 },
      text: 'チョコの羽毛の ラプトルと ハートの伝説の恐竜が あらわれる！ バトルのお金が 1.5ばい。',
      title: ['ev_valentine', 'ハートの発掘家'], look: ['ev_valentine', 'チョコの パティシエ'], look2: ['ev_valentine2', 'ハートの 王子・姫'], bg: ['ev_valentine', 'チョコフェア', ['#ffd0e0', '#7a3a2a']] },
    { theme: 'spring', name: '春の花ふぶき祭', from: '03-20', to: '04-15', area: 'forest', species: ['sakurasaur', 'hanamibrachio'], bonus: { shiny: 2 },
      text: '桜を まとった 恐竜たちが あらわれる！ 色ちがいが 2ばい 出やすい。',
      title: ['ev_spring', '花ふぶきの探検家'], look: ['ev_spring', 'お花見の 隊員'], look2: ['ev_spring2', '桜の 精'], bg: ['ev_spring', '桜並木', ['#ffe0ee', '#d07aa0']] },
    { theme: 'rainy', name: 'あじさい雨まつり', from: '06-01', to: '06-21', area: 'coast', species: ['ajisaistego', 'amagumosa'], bonus: { gold: 2 },
      text: 'あじさいの ステゴと 雨雲の 海の王者が あらわれる！ バトルのお金が 2ばい。',
      title: ['ev_rainy', '雨の日の発掘家'], look: ['ev_rainy', 'カッパの 隊員'], look2: ['ev_rainy2', '虹の 魔法使い'], bg: ['ev_rainy', 'あじさい', ['#c8d8ff', '#6a5ab0']] },
    { theme: 'summer', name: '夏の海と花火まつり', from: '07-20', to: '08-31', area: 'coast', species: ['natsuplesio', 'hanabirex'], bonus: { shiny: 2, gold: 1.5 },
      text: 'うき輪の 首長竜と 花火の 伝説の恐竜が あらわれる！ 色ちがいが 出やすい・バトルのお金が 1.5ばい。',
      title: ['ev_summer', '夏まつりの主役'], look: ['ev_summer', '夏の 海の隊員'], look2: ['ev_summer2', '花火の ゆかた'], bg: ['ev_summer', '花火の夜', ['#2a3a8a', '#0a0a30']] },
    { theme: 'moon', name: 'お月見まつり', from: '09-10', to: '09-30', area: 'desert', species: ['tsukimiptera', 'moonmammo'], bonus: { shiny: 3 },
      text: '月の 翼竜と 月の光の 伝説のマンモスが あらわれる！ 色ちがいが 3ばい 出やすい。',
      title: ['ev_moon', '月夜の探検家'], look: ['ev_moon', 'お月見の 隊員'], look2: ['ev_moon2', '月の 王子・姫'], bg: ['ev_moon', '満月', ['#2a2a5a', '#d8c070']] },
    { theme: 'halloween', name: 'ハロウィン化石ナイト', from: '10-15', to: '11-05', area: 'cave', species: ['pumpkylo', 'ghostspino'], bonus: { shiny: 2, gold: 1.5 },
      text: 'カボチャの 恐竜と ゆうれいの 伝説の恐竜が あらわれる！ 色ちがいが 出やすい・バトルのお金が 1.5ばい。',
      title: ['ev_halloween', 'ハロウィンの主役'], look: ['ev_halloween', 'カボチャの 魔女・魔法使い'], look2: ['ev_halloween2', 'ゆうれい恐竜の 着ぐるみ'], bg: ['ev_halloween', 'ハロウィン', ['#ff9a3a', '#3a1a5a']] },
  ];
  for (const t of EVENT_THEMES) for (const id of t.species) { const s = SPECIES.find(x => x.id === id); if (s) s.ev = t.theme; }
  // その年の イベント（id: テーマ＋始まる年）
  const eventsOf = (y0, y1) => { const out = []; for (let y = y0; y <= y1; y++) for (const t of EVENT_THEMES) out.push({ id: t.theme + y, theme: t.theme, start: `${y}-${t.from}`, end: `${t.to < t.from ? y + 1 : y}-${t.to}` }); return out; };

  const DATA = { MYTH, MYTH_SP, GUESTS, ELEMENTS, PARTS, PART_ORDER, MOVES, SPECIES, AREAS, SHOP, EVO, EVO_K, COMBOS, UI_ART, EVENT_THEMES, eventsOf, ID_LIST, ID_CUTS, hideNoArt };
  DATA.species = id => SPECIES.find(s => s.id === id) || MYTH_SP.find(s => s.id === id);
  if (typeof module !== 'undefined') module.exports = DATA; else root.DATA = DATA;
})(this);
