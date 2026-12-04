// 新しい機能（ホーム画面アイコン・オープニング・着せかえ・称号・ランキング）の絵の指示文。art-prompts.js から使う
module.exports = (add, STYLE, STRETCH) => {
  add('icon/app.png', `App icon for a kids' fossil-digging adventure RPG game, shown on a smartphone home screen. Same art style as the game: bold clean dark-brown outlines, bright cel shading. Design: the red fire T-rex hero creature (Flarex, the same creature as before) bursting happily out of a cracked rock, with a small pickaxe and a white fossil bone in front, warm golden glow behind. Big, simple and readable even when tiny. Square 1024x1024, the picture FILLS THE WHOLE SQUARE edge to edge (NO transparency, NO rounded corners, NO border; the phone rounds the corners itself), keep important parts away from the outer 10%, no text, no letters.`);

  const OP = {
    'scene/op1': 'Long, long ago: a sunny prehistoric island full of lush jungle, giant ferns and a calm volcano in the distance; several cute prehistoric creatures (a small T-rex, a long-neck, a winged flyer, a sea creature in the water) living peacefully together. Warm, bright and happy.',
    'scene/op2': 'The island volcano erupting dramatically: orange lava, ash clouds and falling rocks; the prehistoric creatures running away; the sky turns dark red. Exciting but kid-friendly, not scary, no injury.',
    'scene/op3': 'The present day: inside a bright island museum lab, a kind old scientist with a big white mustache, round glasses and a white lab coat proudly presents a big brass-and-glass revival machine with glowing tubes; a fossil skeleton lies on its platform.',
    'scene/op4': 'Night on the island: a comical gang of fossil thieves in dark purple jumpsuits and bone-pattern cloth masks sneaking away with sacks full of fossils, under moonlight; funny and sneaky, kid-friendly, not scary.',
    'scene/op5': 'A brave cheerful 11-year-old kid explorer in an orange vest and a yellow mining helmet with a lamp, standing on a hill holding a pickaxe high, the island and the museum below, morning sun rising, a tiny flying bone-shaped mascot beside them. Hopeful and adventurous, the start of a journey.',
  };
  for (const [k, v] of Object.entries(OP)) add(k + '.png', `Story illustration for the opening of a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean bold shapes, cinematic. Portrait 1024x1536, fills the whole image (no transparency), no text. Keep the bottom 30% calm and simple because story text is placed there. Scene: ${v}`);

  const AV = {
    av_girl: 'A cheerful 11-year-old girl fossil hunter: orange explorer vest with many pockets, yellow mining helmet with a lamp, brown ponytail, a small brush and pickaxe on the belt, big energetic smile.',
    av_ranger: 'A kid forest ranger explorer: green ranger hat with a leaf badge, olive vest, binoculars around the neck, a leaf-pattern scarf.',
    av_diver: 'A kid sea diver explorer: blue-and-yellow diving suit, diving goggles on the forehead, a small air tank on the back, holding a shell.',
    av_fire: 'A kid in a silver-orange heat-proof volcano suit with a round visor helmet (face visible), thick gloves, holding a heat-proof hammer.',
    av_snow: 'A kid in a fluffy white-and-sky-blue winter parka with a fur hood, snow goggles on the forehead, mittens, holding an ice pick.',
    av_doctor: 'A kid dressed as a mini scientist: an oversized white lab coat with rolled sleeves, round glasses, holding a big magnifying glass and a small fossil.',
    av_ninja: 'A kid "digging ninja": dark blue ninja outfit with a bone-pattern headband, a small pickaxe used like a ninja tool, cool action pose (kid-friendly).',
    av_knight: 'A kid "bone knight": shining armor decorated with fossil bone shapes, a small cape, a shield shaped like a dinosaur skull, proud pose.',
    av_king: 'A kid "fossil king": a royal red cape with white fur trim, a golden crown decorated with amber and small bones, holding a scepter topped with an ammonite.',
    av_legend: 'A legendary kid expedition captain: a long dark explorer coat with gold trim, a captain hat with a golden fossil emblem, a glowing amber pendant, confident heroic pose, majestic.',
    av_desert: 'A kid desert ruins explorer: a sand-colored explorer outfit with a scarf over the mouth pulled down, a wide-brim hat, goggles, holding a brush and a small golden relic.',
    av_cave: 'A kid cave explorer: a dark blue caving suit with a bright headlamp helmet, a coil of rope, holding a glowing crystal lantern.',
    av_sky: 'A kid sky pilot: a brown leather flight jacket with a fur collar, aviator cap with goggles, a long white scarf blowing in the wind, a small propeller backpack.',
    av_tower: 'A kid tower raider: a purple-and-gold adventurer outfit with a captured thieves banner as a cape, a big key on the belt, confident pose.',
    ev_winter: 'A kid in a cozy winter festival outfit: a fluffy white-and-red coat with snowflake patterns, a pom-pom hat, mittens, holding a small ice lantern, rosy cheeks.',
  };
  for (const [id, v] of Object.entries(AV)) add(`chara/${id}.png`, `${STYLE.person} ${v} Same body proportions and art style as the hero (chara/player).`);

  // キラキラ衣装（宝石）。かわいくて かっこいい、きらきら光る衣装
  const GEM = 'The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly.';
  const GEMS = {
    gem_ruby: 'A kid in a ruby dress-armor: deep red shining ruby plates on the shoulders and chest, a short flowing red cape, a small ruby tiara-helmet, holding a ruby-tipped explorer pickaxe.',
    gem_sapphire: 'A kid sapphire knight: royal blue armor inlaid with big sapphires, a silver-blue cape, a small shield with a sapphire in the center.',
    gem_emerald: 'A kid in an emerald explorer outfit: a green explorer jacket studded with emeralds, an emerald-trimmed safari hat, a green gem pendant.',
    gem_topaz: 'A kid topaz idol: a bright yellow-orange stage outfit decorated with topaz gems, a star-shaped topaz hair clip, holding a sparkly microphone.',
    gem_amethyst: 'A kid amethyst wizard: a purple robe and pointy hat decorated with amethyst crystals, holding a staff topped with a big glowing amethyst cluster.',
    gem_garnet: 'A kid garnet phantom thief: a dark red tailcoat and top hat with garnet buttons, a small domino mask, a white cape lined with deep red, a garnet brooch (cool and playful, kid-friendly).',
    gem_pearl: 'A kid pearl princess / prince: a white and soft pink outfit covered with strings of shining pearls, a pearl crown, a seashell-shaped pearl scepter.',
    gem_aquamarine: 'A kid aquamarine sea captain: a light sea-blue captain coat with aquamarine buttons and epaulettes, a captain hat with an aquamarine badge, a small telescope.',
    gem_opal: 'A kid opal fairy: a shimmering outfit that changes color like opal (pink, blue, green flashes), small translucent fairy wings, an opal flower crown.',
    gem_moonstone: 'A kid moon messenger in a moonstone outfit: a pale silver-blue flowing robe with glowing moonstones, a crescent-moon headpiece, soft blue glow.',
    gem_amber: 'A kid ancient king of amber: golden-orange robes, a crown and scepter made of amber with tiny ancient insects and fossil shapes visible inside, warm golden glow.',
    gem_diamond: 'A kid diamond king / queen: a brilliant white-silver royal outfit covered in clear diamonds, a big diamond crown, a long white cape with diamond sparkles, the most dazzling of all.',
    gem_crystal: 'A kid crystal guardian: clear quartz crystal armor with prism-like rainbow reflections, crystal shoulder spikes, a crystal sword.',
    gem_rose: 'A kid rose-quartz star: a soft pink stage costume with heart-shaped rose quartz gems, a pink ribbon, a sparkly star wand.',
    gem_obsidian: 'A kid obsidian dark knight: glossy black obsidian armor with purple gem accents and a dark purple cape, cool and mysterious (kid-friendly, not scary).',
    gem_gold: 'A kid golden tycoon: a shining gold suit with gold nugget buttons, a golden top hat, gold coins and golden gems sparkling around.',
    gem_star: 'A kid shooting-star costume made of star sapphires: deep blue outfit with gems that show a six-ray star, a comet-tail scarf, star sparkles trailing behind.',
    gem_rainbow: 'A legendary kid seven-color gem monarch: a magnificent outfit decorated with ruby, topaz, emerald, sapphire, amethyst and diamond in rainbow order, a rainbow gem crown, a rainbow cape, glowing aura. The most special costume.',
  };
  for (const [id, v] of Object.entries(GEMS)) add(`chara/${id}.png`, `${STYLE.person} ${v} ${GEM} Same body proportions and art style as the hero (chara/player), same kid face.`);
  add('card/sparkle.png', 'Game visual effect overlay for a player card: many small bright sparkles, star-shaped glints and soft glowing light dots scattered around the edges and the middle of the image (leave the very center a little emptier), white, pale gold and light pink-blue colors, bright cel-shaded style. Square 1024x1024, fully transparent background, no text, no characters.');

  const CARD = 'Background art for a player profile card in a kids\' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top.';
  const BG = {
    basic: 'Warm museum hall: wooden walls, a big dinosaur skeleton silhouette faintly in the back, soft lamp light.',
    forest: 'A deep green fern forest with sunbeams through the leaves.',
    coast: 'A bright sea coast with blue waves, cliffs with fossil layers and seagulls.',
    volcano: 'A dramatic volcano with glowing lava rivers and a red-orange sky.',
    glacier: 'A shining ice glacier with blue ice cliffs, snow and aurora lights.',
    night: 'A beautiful starry night sky over the island with a big moon and shooting stars.',
    gold: 'A gleaming treasure-gold background: golden light rays, gold coins and golden fossils sparkling.',
    rainbow: 'A magical rainbow background: soft pastel rainbow light, sparkles and floating glowing amber.',
    desert: 'Golden desert dunes with ancient stone ruins and a bright sun.',
    cave: 'A mysterious cave full of glowing purple and blue crystals.',
    sky: 'Floating islands in a bright blue sky with clouds and waterfalls.',
    ev_winter: 'A snowy winter festival night: snowflakes, ice lanterns, a big decorated ice tree with lights, soft aurora.',
  };
  for (const [id, v] of Object.entries(BG)) add(`card/bg_${id}.png`, `${CARD} Theme: ${v}`);

  const FR = {
    wood: 'warm honey-colored wood with brass corner rivets and tiny bone details (the basic frame)',
    silver: 'polished silver metal with engraved fossil patterns and small blue gems in the corners',
    gold: 'shining gold with ornate carvings, small dinosaur skulls at the corners and red gems',
    rainbow: 'a legendary rainbow crystal frame: shimmering rainbow gradient, crystal shards and sparkles at the corners, glowing',
  };
  for (const [id, v] of Object.entries(FR)) add(`card/frame_${id}.png`, `${STYLE.ui} A decorative frame for a player profile card, made of ${v}. Portrait 1024x1536. The frame is a fairly THIN border (about 6% of the width) running along all four edges, with decorations in the corners and at the top center. The WHOLE INSIDE of the frame is fully TRANSPARENT (empty), and outside the rounded corners is also transparent.`);

  ['bronze (warm copper-brown metal)', 'silver (shiny light gray metal)', 'gold (bright shining gold metal with a small gem at each end)', 'rainbow (shimmering rainbow crystal with sparkles, the most special one)'].forEach((v, i) =>
    add(`ui/tplate_${i}.png`, `${STYLE.ui} A title nameplate (a long horizontal plaque where the player's title text goes) made of ${v}. ${STRETCH} The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the middle a smooth flat LIGHT area so dark text is easy to read.`));

  const TT = {
    dig: 'a pickaxe stuck in a pile of dirt', revive: 'a fossil bone glowing with golden revival sparks', great: 'a big golden star with a check mark', perfect: 'a golden medal with a laurel wreath, perfectly round and shining', streak: 'three small flames in a row',
    fail: 'a cracked broken bone with a little sweat drop (funny, not sad)', special: 'a hand brush and a small drill crossed, with a sparkle', rare: 'a shining purple crystal gem', el_fire: 'a red-orange flame', el_leaf: 'a green fern leaf', el_water: 'a blue water drop with a little wave', el_none: 'a beige stone with an ammonite',
    parts: 'a complete little dinosaur skeleton', area: 'a folded treasure map with a red X', battle: 'two crossed bone swords', level: 'a green up arrow with a small star', team: 'three small dinosaur heads side by side', gold: 'a stack of gold coins', login: 'a calendar page with a dinosaur footprint', time: 'an hourglass with sand', star: 'a rainbow star with sparkles', gem: 'a big shining faceted gemstone with star glints',
    shiny: 'a rainbow sparkle star', tower: 'a small stone tower with a purple flag', mission: 'a clipboard with a check mark', friend: 'two small dinosaur heads facing each other', event: 'a festival lantern with confetti',
  };
  for (const [id, v] of Object.entries(TT)) add(`icon/tt_${id}.png`, `${STYLE.icon} A small round emblem badge for a title category: ${v}.`);

  add('ui/title_get.png', `${STYLE.text} The Japanese words 「称号ゲット！」, with a little shining star burst and confetti around the letters. Wide image 1536x1024.`);
  ['gold, with a red ribbon', 'silver, with a blue ribbon', 'bronze, with a green ribbon'].forEach((v, i) =>
    add(`ui/rank_${i + 1}.png`, `${STYLE.icon} A round ranking medal in ${v}${i === 0 ? ' and a small crown on top' : ''}. Show the place only as ${i + 1} small star${i ? 's' : ''} on the medal (no numbers, no text).`));
  add('ui/tut_hand.png', `${STYLE.icon} A cute cartoon white-gloved hand pointing up-left with the index finger (a tap gesture), a few small tap lines near the fingertip.`);
  add('ui/lock.png', `${STYLE.icon} A chunky brass padlock, closed.`);
  add('bg/profile.png', `${STYLE.bg} Scene: an explorer's trophy room in the museum: wooden shelves with medals, trophies, framed fossils and certificates, a warm spotlight in the center.`);
  add('bg/ranking.png', `${STYLE.bg} Scene: a festive outdoor stage with a big three-step winners' podium, flags and banners, confetti, blue sky.`);
  add('icon/menu_profile.png', `${STYLE.icon} An explorer ID card with a small helmet portrait and a gold medal.`);
  add('icon/menu_rank.png', `${STYLE.icon} A golden trophy cup with a small bone decoration.`);
  add('icon/menu_settings.png', `${STYLE.icon} A brass gear (settings) with a small wrench.`);
  add('icon/share.png', `${STYLE.icon} A card with an arrow flying out of it (share / send).`);
  // ---------- やり込み（ミッション・アジト・かけら・色ちがい・イベント） ----------
  add('icon/menu_mission.png', `${STYLE.icon} A clipboard with a checklist and a small red check mark (daily missions).`);
  add('icon/menu_tower.png', `${STYLE.icon} A spooky-but-cute tall stone tower with a purple flag showing a bone mark (the thieves' hideout tower).`);
  add('icon/menu_comp.png', `${STYLE.icon} A golden trophy standing on an open encyclopedia book.`);
  add('icon/frag.png', `${STYLE.icon} A glowing amber-orange puzzle piece made of fossil bone (a fossil fragment used to power up).`);
  add('icon/charm.png', `${STYLE.icon} A cute lucky charm: a small pink-and-gold pouch amulet with a sparkling star gem and a little bell.`);
  add('icon/shiny.png', `${STYLE.icon} A rainbow sparkle mark: one big four-pointed star with two small stars, shining.`);
  add('icon/star_on.png', `${STYLE.icon} A bright shining gold five-pointed star (a power-up level star).`);
  add('icon/star_off.png', `${STYLE.icon} The same five-pointed star but empty: dull dark gray, no shine.`);
  add('icon/friend_battle.png', `${STYLE.icon} Two small dinosaur heads facing each other with a lightning spark between them (friendly battle).`);
  add('bg/tower.png', `${STYLE.bg} Scene: inside the hideout tower of a comical gang of fossil thieves: a stone hall with purple banners showing a bone mark, torches, stolen fossils on shelves, a big spiral staircase going up. Mysterious but kid-friendly, not scary.`);
  add('bg/mission.png', `${STYLE.bg} Scene: an explorers' mission board room in the museum: a cork board with maps, photos and checklist notes, a desk with a compass and binoculars, warm light.`);
  add('chara/tower_guard.png', `${STYLE.person} A guard of the comical gang of fossil thieves: dark purple jumpsuit, a cloth mask with a white bone pattern, a helmet with a bone crest, holding a big wooden shield shaped like a bone, funny proud pose (kid-friendly).`);
  add('chara/tower_keeper.png', `${STYLE.person} The tower keeper of the gang of fossil thieves: a big strong person in purple armor decorated with fossil bones, a dinosaur-skull-shaped helmet, holding a giant key and a club, dramatic pose (cool, kid-friendly, not scary).`);
  add('ui/login_bonus.png', `${STYLE.text} The Japanese words 「ログインボーナス」 with a small gift box and sparkles. Wide image 1536x1024.`);
  add('ui/ev_winter2026.png', `Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「冬の氷河まつり」 in big chunky rounded icy-blue letters with a thick dark-navy outline and snow on top, next to a fluffy white feathered T-rex wearing a red scarf, snowflakes, ice crystals and festival lanterns. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.`);
  // ---------- 季節イベント（限定の衣装・特別衣装・カードの背景・バナー） ----------
  const EVC = {
    ev_winter2: 'A kid in a dazzling aurora costume: a flowing cape that shimmers green-pink-blue like the northern lights, a white fur-trimmed outfit with ice-crystal ornaments, a small crown of ice crystals, holding a staff with a glowing snowflake.',
    ev_valentine: 'A kid chocolatier: a cute brown-and-pink pastry chef outfit with a heart-pattern apron, a puffy chef hat with a small heart, holding a whisk and a heart-shaped chocolate box.',
    ev_valentine2: 'A kid in a royal heart costume: a pink-and-red outfit with golden heart ornaments, a short cape with heart patterns, a small heart tiara-crown, holding a heart-topped scepter (can suit a prince or a princess).',
    ev_spring: 'A kid on a cherry-blossom picnic: a light pink spring jacket with petal patterns, a straw hat with a cherry blossom, a picnic basket, petals floating around.',
    ev_spring2: 'A kid cherry-blossom spirit: a flowing pink-and-white outfit made of petals, cherry-blossom hair ornaments, light floating petals and soft sparkles around, gentle magical pose.',
    ev_rainy: 'A kid in a frog-style raincoat: a bright green raincoat with a cute frog-face hood, yellow rain boots, holding a blue umbrella with raindrops.',
    ev_rainy2: 'A kid rainbow wizard: a purple-blue robe decorated with hydrangea flowers and raindrop gems, a pointy hat with a small rainbow arching over it, holding a staff that sprinkles rainbow light.',
    ev_summer: 'A kid on a summer beach: a colorful tropical shirt over swim shorts, sunglasses on the head, a striped float ring around the waist, holding a shovel and a starfish.',
    ev_summer2: 'A kid in a festival yukata (a light summer kimono) with a firework pattern in navy blue and orange, a fan in one hand and a small paper lantern in the other, a few fireworks sparkles behind.',
    ev_moon: 'A kid moon-viewing explorer: a navy outfit with silver star patterns, a rabbit-ear hood, holding a small telescope and a plate of round white rice dumplings.',
    ev_moon2: 'A kid moon royal: a flowing silver-white robe with crescent-moon ornaments, a small crescent moon crown, glowing pale gold light, elegant pose (can suit a prince or a princess).',
    ev_halloween: 'A kid in a Halloween witch costume: a purple-and-orange outfit, a big pointy hat with a pumpkin badge, a small broom, a jack-o-lantern candy bucket. Cute, not scary.',
    ev_halloween2: 'A kid wearing a full-body cute ghost-dinosaur onesie costume: pale purple, softly see-through looking fabric, a spiky sail on the back, the kid\'s face visible in the hood. Funny and cute, not scary.',
  };
  for (const [id, v] of Object.entries(EVC)) add(`chara/${id}.png`, `${STYLE.person} ${v} Same body proportions and art style as the hero (chara/player).`);
  const EVBG = {
    ev_valentine: 'A sweet chocolate shop: shelves of heart-shaped chocolates, pink ribbons, floating hearts and soft warm light.',
    ev_spring: 'A road lined with cherry trees in full bloom, pink petals falling, blue spring sky.',
    ev_rainy: 'A rainy garden full of blue and purple hydrangeas, raindrops, a rainbow appearing in the sky.',
    ev_summer: 'A summer night beach with big colorful fireworks in the sky reflecting on the sea.',
    ev_moon: 'A huge golden full moon over quiet grass fields at night, with pampas grass and stars.',
    ev_halloween: 'A cute Halloween night: glowing jack-o-lanterns, purple sky, friendly ghosts and a big moon. Kid-friendly, not scary.',
  };
  for (const [id, v] of Object.entries(EVBG)) add(`card/bg_${id}.png`, `${CARD} Theme: ${v}`);
  const EVBN = {
    valentine: ['チョコっと化石フェア', 'chocolate-brown letters with a pink outline and small hearts', 'a velociraptor with chocolate-brown feathers and a pink heart crest, heart-shaped chocolates and ribbons'],
    spring: ['春の花ふぶき祭', 'pink letters with a white outline and cherry petals on them', 'a parasaurolophus with a cherry-blossom crest, falling petals'],
    rainy: ['あじさい雨まつり', 'blue-purple letters with a navy outline and raindrops', 'a stegosaurus with hydrangea-flower plates, raindrops and a rainbow'],
    summer: ['夏の海と花火まつり', 'bright orange-yellow letters with a navy outline', 'a plesiosaur with a striped float ring, fireworks and sea splashes'],
    moon: ['お月見まつり', 'pale gold letters with a dark-navy outline', 'a pteranodon with a crescent-moon crest flying in front of a big full moon, pampas grass'],
    halloween: ['ハロウィン化石ナイト', 'orange letters with a purple outline', 'an ankylosaurus with a jack-o-lantern tail club, cute friendly ghosts and bats'],
  };
  for (const [id, [txt, col, pic]] of Object.entries(EVBN)) add(`ui/ev_${id}.png`, `Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「${txt}」 in big chunky rounded ${col}, next to ${pic}. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.`);
  add('ui/levelup_star.png', `${STYLE.fx} A burst of golden light with a big shining five-pointed star in the center and small stars flying outward (power-up effect).`);
};
