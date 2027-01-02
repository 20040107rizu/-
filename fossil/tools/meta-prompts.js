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

  // 着せかえ：あそぶのは 20代の 男の人。かわいい系ではなく、カッコよくて テンションが 上がる デザイン（ラインナップは そのまま）
  const COOL = 'DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look.';
  const PERSON = STYLE.person.replace('cute chibi proportions', 'chibi proportions');
  const KEEP = 'Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.';
  const AV = {
    av_girl: 'A tough female fossil hunter: a rugged burnt-orange explorer jacket with rolled sleeves and many tool pockets, a dented yellow mining helmet with a bright lamp, ponytail, fingerless gloves, a heavy pickaxe resting on her shoulder, a bold fearless grin.',
    av_ranger: 'A forest ranger commando: dark olive tactical jacket with a camo leaf-pattern scarf pulled down, a ranger hat with a sharp leaf emblem, binoculars and a long survival knife-shaped digging tool on a chest harness, crouched ready stance.',
    av_diver: 'A deep-sea combat diver: a sleek black-and-teal wetsuit with armored shoulder plates, a high-tech mask pushed up on the forehead, twin air tanks with glowing blue lights, holding a harpoon-shaped excavation spear.',
    av_fire: 'A volcano assault specialist: a heavy heat-proof suit in charcoal and molten orange with reinforced armor plates, a visor helmet with a glowing orange slit (face visible), a big hydraulic hammer with heat vents, sparks and embers around.',
    av_snow: 'A glacier strike explorer: a white-and-steel-blue armored parka with a fur hood, frost-covered goggles on the forehead, ice-climbing gear, twin sharp ice axes, cold breath mist, a stoic cool look.',
    av_doctor: 'A cool genius scientist: a long white lab coat worn open over a black tech suit, sleek glasses with a glowing HUD lens, a high-tech scanner gauntlet on one arm projecting a holographic fossil, a smug clever smile.',
    av_ninja: 'A digging ninja assassin: a dark navy-black ninja outfit with armored sleeves, a long flowing scarf, a bone-pattern headband, a pickaxe used like a kunai with a chain, a dynamic action pose with speed lines.',
    av_knight: 'A bone knight: heavy dark-silver armor reinforced with real fossil bone plates, a tattered dark red cape, a shield made from a dinosaur skull, a great sword with a bone hilt, a fierce battle-ready stance.',
    av_king: 'A fossil warlord king: a black-and-crimson royal coat with gold trim over armor, a jagged golden crown set with amber and fang shapes, a fur-lined mantle, holding a massive scepter-axe topped with an ammonite, commanding pose.',
    av_legend: 'A legendary expedition commander: a long dark navy greatcoat with gold trim and epaulettes flowing in the wind, a captain hat with a golden fossil emblem, a glowing amber pendant, one hand on a sheathed sword, golden aura, the most epic and heroic look.',
    av_desert: 'A desert ruin raider: a sand-and-black wrap outfit with a hooded scarf over the mouth, sharp tinted goggles, leather armor bracers, a curved digging blade on the back, holding a glowing golden relic, sand swirling.',
    av_cave: 'A cave recon specialist: a matte dark-blue armored caving suit, a helmet with twin bright headlamps, a climbing rope and carabiners across the chest, holding a glowing crystal lantern like a weapon, mysterious blue light.',
    av_sky: 'An ace sky pilot: a battered brown leather bomber jacket with a fur collar and squadron patches, aviator cap with goggles, a long white scarf whipping in the wind, a small jet-propeller backpack with exhaust flames, cocky salute.',
    av_tower: 'A tower raider: a black-and-gold infiltration outfit with armored shoulders, a torn purple thieves banner worn as a war cape, a giant iron key slung across the back like a weapon, a smirking victorious pose.',
    ev_winter: 'A winter festival guardian: a black-and-crimson armored winter coat with white fur trim and sharp snowflake emblems, a fur-lined hood, holding an ice lantern on a chain like a flail, frosty glow.',
  };
  for (const [id, v] of Object.entries(AV)) add(`chara/${id}.png`, `${PERSON} ${v} ${COOL} ${KEEP}`);

  // キラキラ衣装（宝石）。宝石の 光る 鎧や 武器。カッコよく ド派手に
  const GEM = 'The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character.';
  const GEMS = {
    gem_ruby: 'Ruby dress-armor reimagined as ruby battle armor: crimson ruby plates on the shoulders and chest, a long flowing red battle coat, a ruby-crested helmet-crown, holding a ruby-tipped war pickaxe trailing fire-red light.',
    gem_sapphire: 'A sapphire knight: royal blue full armor inlaid with big sapphires, a steel-blue cape, a tall kite shield with a sapphire core, a long sword glowing blue.',
    gem_emerald: 'An emerald ranger: a dark green long coat studded with emeralds, emerald shoulder guards, a hood with an emerald clasp, twin emerald daggers, green wind swirling.',
    gem_topaz: 'A topaz rock star: a black leather stage jacket with blazing yellow-orange topaz studs and spikes, a lightning-bolt topaz pin, playing a topaz-studded electric guitar with sparks flying, wild hair, stage-lighting glow.',
    gem_amethyst: 'An amethyst battle mage: a dark purple armored robe with sharp amethyst crystals growing from the shoulders, a high collar, a staff topped with a huge glowing amethyst cluster crackling with purple energy.',
    gem_garnet: 'A garnet phantom thief: a dark red tailcoat with garnet buttons over a black suit, a sharp top hat, a sleek mask, a cape lined with deep red, a cane-sword with a garnet pommel, slick cool pose.',
    gem_pearl: 'A pearl prince-paladin (also fine for a princess): white-and-silver armor trimmed with shining pearls, a tall pearl-set crown helm, a white cape, a shell-shaped pearl lance, noble and powerful (not frilly).',
    gem_aquamarine: 'An aquamarine pirate captain: a sea-blue captain greatcoat with aquamarine buttons and epaulettes, a tricorn hat with an aquamarine badge, a cutlass and a brass telescope, ocean spray around.',
    gem_opal: 'An opal spirit warrior: shimmering armor that flashes pink, blue and green like opal, sharp crystalline energy wings made of light (not fairy wings), an opal-bladed glaive, mysterious powerful aura.',
    gem_moonstone: 'A moonstone envoy of the moon: a silver-blue armored robe with glowing moonstones, a crescent-moon helm, a crescent-moon scythe, a cold blue-white glow and night-sky particles.',
    gem_amber: 'An ancient amber emperor: golden-orange armor and robes, a jagged crown and a heavy scepter made of amber with tiny ancient insects and fossil shapes inside, warm golden aura, imposing pose.',
    gem_diamond: 'A diamond king: brilliant white-silver royal armor covered in clear diamonds, a huge diamond crown, a long white cape bursting with diamond sparkles, a diamond greatsword, the most dazzling and overwhelming of all.',
    gem_crystal: 'A crystal guardian: clear quartz crystal armor with prism-like rainbow reflections, jagged crystal shoulder spikes, a crystal greatsword, a defensive stance with a crystal barrier glow.',
    gem_rose: 'A rose-quartz star: a rose-gold and black stage outfit with sharp rose-quartz crystal shoulder pieces, a long coat, holding a microphone-stand like a spear, spotlights and star sparks, a rock-star idol vibe (cool, not girly).',
    gem_obsidian: 'An obsidian dark knight: glossy black obsidian armor with sharp edges and purple gem accents, a dark purple cape, glowing violet eyes slit in the helmet visor, a jagged black sword.',
    gem_gold: 'A golden tycoon: a sharp gold suit with gold-nugget buttons, a golden top hat, gold rings, holding a gold cane, gold coins and golden gems raining around, smug rich pose.',
    gem_star: 'A shooting-star hero made of star sapphires: deep blue armor with gems that show a six-ray star, a comet-tail scarf of light, star sparks trailing behind a flying kick pose.',
    gem_rainbow: 'A legendary seven-gem monarch: magnificent armor set with ruby, topaz, emerald, sapphire, amethyst and diamond in rainbow order, a rainbow gem crown, a rainbow cape, a radiant rainbow aura and a giant gem sword. The most special and epic costume.',
  };
  for (const [id, v] of Object.entries(GEMS)) add(`chara/${id}.png`, `${PERSON} ${v} ${GEM} ${COOL} ${KEEP}`);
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

  // 神話ハードの 称号（中は 暗い：金の 文字が のる）
  ['MYTHIC rank: pitch-black obsidian with glowing crimson lava cracks along the edge, a heavy ornate ancient-gold border, two small roaring golden dinosaur-god heads at the left and right ends, tiny golden flames on top', 'the SUPREME mythic rank, above everything else: deep black star-filled crystal, a magnificent radiant white-gold border with two spread golden wings at the left and right ends, a small crown with a large rainbow gem at the top center, a thin aurora of rainbow light running along the border'].forEach((v, i) =>
    add(`ui/tplate_${i + 4}.png`, `${STYLE.ui} A title nameplate (a long horizontal plaque where the player's title text goes) for the hardest game mode, made of ${v}. ${STRETCH} The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the whole middle area a smooth flat very DARK empty area, because bright golden text is placed there by the game. No letters.`));

  const TT = {
    myth: 'a golden dinosaur-god skull with a crown of horns and a radiant halo, crimson flames behind it',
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
    ev_newyear: 'A Japanese New Year excavation leader: a formal black montsuki haori jacket with gold ammonite family crests over dark grey hakama trousers, a red-and-white cord, a haori flying open in the wind, a gold-trimmed pickaxe resting on the shoulder, a folded fan at the waist, golden sunrise light behind, confident smile.',
    ev_newyear2: 'A lion-dance (shishimai) warrior: crimson-and-gold lacquered samurai armor, a fierce red Japanese lion-dance head worn as a helmet pushed up so the face is clearly visible, a flowing white mane, a dark green cloak with white swirl patterns, a huge gold-edged blade, gold flakes and flames swirling, majestic and powerful.',
    ev_winter2: 'An aurora envoy: dark armor under a long flowing cape that shimmers green-violet-blue like the northern lights, sharp ice-crystal shoulder pieces, an ice-crystal crown-helm, a spear with a glowing snowflake blade.',
    ev_valentine: 'A dark chocolatier: a sharp black-and-dark-brown chef coat with gold buttons, a bandana instead of a chef hat, rolled sleeves, holding a big whisk and a chocolate-dipped cleaver like weapons, cool confident smirk.',
    ev_valentine2: 'A crimson heart king (also fine for a queen): black-and-deep-red royal armor with sharp gold ornaments, a dark red cape, a jagged crown with a ruby, a scepter-sword, majestic and dangerous (no cute hearts; at most one sharp ruby emblem).',
    ev_spring: 'A cherry-blossom samurai: a dark navy hakama-style outfit with a pink petal pattern on the haori jacket, a katana-shaped pickaxe at the waist, petals blowing in the wind, calm cool stance.',
    ev_spring2: 'A cherry-blossom spirit swordsman: flowing white-and-crimson armored robes, a mask with petal patterns pushed to the side, a long blade trailing a storm of glowing petals, mystic and powerful.',
    ev_rainy: 'A rain trooper: a dark green tactical raincoat with a frog-shaped helmet visor (cool, armored, not cute), heavy black boots, holding a black umbrella with a steel tip like a sword, rain splashing.',
    ev_rainy2: 'A rainbow storm mage: a deep blue-purple armored robe with raindrop gems, a hood with glowing runes, a staff that splits lightning into a rainbow, storm clouds swirling.',
    ev_summer: 'A summer beach surfer: an open tropical shirt over a black rash guard, board shorts, sunglasses, a surfboard with a fossil decal under one arm, a cool laid-back grin, splashing waves.',
    ev_summer2: 'A festival yukata warrior: a dark navy yukata with an orange firework pattern worn loosely, a tasuki sash, a fox mask on the side of the head, a paper fan held like a blade, fireworks exploding behind.',
    ev_moon: 'A moon-viewing ranger: a dark navy hooded outfit with silver star patterns and rabbit-ear-shaped hood tips styled like a ninja, a telescope on the back, a moonlit cool pose.',
    ev_moon2: 'A moon emperor: silver-white armored robes with crescent-moon ornaments, a crescent moon crown, a glowing pale gold aura, a moon-blade glaive, elegant and powerful.',
    ev_halloween: 'A Halloween dark warlock: a black-and-orange hooded coat, a tall pointed hat with a jack-o-lantern badge, a scythe-shaped broom, ghostly green flames floating around (cool, not scary, no gore).',
    ev_halloween2: 'A ghost-dino phantom: a hooded dark-purple cloak that looks like a ghostly dinosaur with a spiky sail and glowing eyes on the hood, the face visible inside, purple spirit flames around (cool, not scary).',
  };
  for (const [id, v] of Object.entries(EVC)) add(`chara/${id}.png`, `${PERSON} ${v} ${COOL} ${KEEP}`);
  // 作り直す 衣装（もう絵が あっても、まだの絵の ページに 出す）
  // 例: new Set([...Object.keys(AV), ...Object.keys(GEMS), ...Object.keys(EVC)].map(id => `chara/${id}.png`))（46枚の作り直しは 2026-12 に入れた）
  module.exports.REDO = new Set();
  const EVBG = {
    ev_newyear: 'The first sunrise of the New Year: a huge glowing red-gold sun rising behind a snow-capped mountain above a sea of clouds, golden light rays, flying white cranes, pine branches at the edges, gold flakes.',
    ev_valentine: 'A sweet chocolate shop: shelves of heart-shaped chocolates, pink ribbons, floating hearts and soft warm light.',
    ev_spring: 'A road lined with cherry trees in full bloom, pink petals falling, blue spring sky.',
    ev_rainy: 'A rainy garden full of blue and purple hydrangeas, raindrops, a rainbow appearing in the sky.',
    ev_summer: 'A summer night beach with big colorful fireworks in the sky reflecting on the sea.',
    ev_moon: 'A huge golden full moon over quiet grass fields at night, with pampas grass and stars.',
    ev_halloween: 'A cute Halloween night: glowing jack-o-lanterns, purple sky, friendly ghosts and a big moon. Kid-friendly, not scary.',
  };
  for (const [id, v] of Object.entries(EVBG)) add(`card/bg_${id}.png`, `${CARD} Theme: ${v}`);
  const EVBN = {
    newyear: ['新春！お正月化石まつり', 'red letters with a thick gold outline and a dark outer outline', 'a styracosaurus whose frill spikes shine like the rising sun, an ankylosaurus with a bamboo-and-pine kadomatsu on its back and a fluffy cream-white woolly dinosaur with curled ram horns, a big red sunrise, white cranes and gold flakes'],
    valentine: ['チョコっと化石フェア', 'chocolate-brown letters with a pink outline and small hearts', 'a velociraptor with chocolate-brown feathers and a pink heart crest, heart-shaped chocolates and ribbons'],
    spring: ['春の花ふぶき祭', 'pink letters with a white outline and cherry petals on them', 'a parasaurolophus with a cherry-blossom crest, falling petals'],
    rainy: ['あじさい雨まつり', 'blue-purple letters with a navy outline and raindrops', 'a stegosaurus with hydrangea-flower plates, raindrops and a rainbow'],
    summer: ['夏の海と花火まつり', 'bright orange-yellow letters with a navy outline', 'a plesiosaur with a striped float ring, fireworks and sea splashes'],
    moon: ['お月見まつり', 'pale gold letters with a dark-navy outline', 'a pteranodon with a crescent-moon crest flying in front of a big full moon, pampas grass'],
    halloween: ['ハロウィン化石ナイト', 'orange letters with a purple outline', 'an ankylosaurus with a jack-o-lantern tail club, cute friendly ghosts and bats'],
  };
  for (const [id, [txt, col, pic]] of Object.entries(EVBN)) add(`ui/ev_${id}.png`, `Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「${txt}」 in big chunky rounded ${col}, next to ${pic}. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.`);
  add('ui/omikuji.png', `${STYLE.icon} A Japanese shrine fortune box (omikuji): a hexagonal red-lacquered wooden shaker box with gold metal corners and a gold ammonite emblem, one thin wooden fortune stick popping out of the hole on top, gold sparkles. No letters.`);
  // おみくじの お札（文字も 絵の 中に 入れる）と 背景
  const KUJI = {
    daikichi: ['大吉', 'the best luck, the most luxurious of the set: a gold-leaf paper slip shining with rainbow light, a huge red rising sun behind the letters, a majestic gold tyrannosaurus head at the bottom, two white cranes, pine, bamboo and plum blossoms, gold flakes and sparkles; bright vermilion letters with a thick gold outline'],
    chukichi: ['中吉', 'great luck: a cream washi paper slip with a vermilion and gold frame, a proud triceratops at the bottom, red and white plum blossoms and gold clouds; vermilion letters with a gold outline'],
    shokichi: ['小吉', 'good luck: a cream washi paper slip with a deep green and gold frame, a cheerful ankylosaurus at the bottom, bamboo and pine branches; deep green letters with a gold outline'],
    kichi: ['吉', 'steady luck: a cream washi paper slip with a deep blue and gold frame, a gentle plesiosaur swimming through traditional wave patterns at the bottom; one single huge deep blue letter with a gold outline'],
    suekichi: ['末吉', 'luck that grows later: a cream washi paper slip with a purple and gold frame, a cute baby dinosaur hatching from an egg at the bottom, wisteria flowers; purple letters with a gold outline'],
  };
  for (const [id, [txt, look]] of Object.entries(KUJI)) add(`gacha/kuji_${id}.png`, `A single Japanese New Year fortune slip (omikuji) for a premium mobile RPG, seen straight from the front: a tall vertical ornate paper slip with a decorated top edge, a small gold ammonite crest at the top and layered gold trim. The Japanese word 「${txt}」 is written VERTICALLY (top to bottom) in the center in huge bold brush calligraphy, perfectly centered inside the frame, filling most of the width. This slip is ${look}. Bright polished cel-shaded style with thick clean outlines, rich detail, expensive-looking. All five slips of the set share the same outer shape and size. The letters must be EXACTLY as written, correct kanji, no other text anywhere. Tall image 1024x1536, the whole slip visible with a small margin. Only the slip (and the few small sparkles around it) is painted, the slip itself is fully opaque, and the background outside is fully transparent.`);
  add('bg/omikuji.png', `${STYLE.bg} Scene: a magical Japanese shrine courtyard at the first sunrise of the New Year: a grand vermilion torii gate with a thick shimenawa rope, stone lanterns glowing warmly, giant dinosaur fossils and golden ammonites worked into the shrine stones, plum blossoms, pine trees, gold flakes and petals drifting in the golden light. Keep the center area calm, open and a little darker, because a big fortune slip, text and a button are placed there.`);
  add('ui/otoshidama.png', `${STYLE.icon} A Japanese New Year money envelope (otoshidama): a small luxurious red envelope with gold wave patterns, tied with a red-and-white mizuhiki cord knot and a gold ammonite charm, blue diamonds and gold coins spilling out around it. No letters.`);
  // ---------- 化石ガチャ（ダイヤ・石・演出） ----------
  const HYPE = 'Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.';
  add('gacha/bg.png', `${STYLE.bg.replace('no creatures, ', '')} Scene: a dramatic underground gacha vault: a dark purple-and-navy crystal cavern, glowing gem veins in the walls, golden light pouring down from above onto a round stone altar in the center, floating sparkles. ${HYPE} Keep the center area clear for the effects.`);
  add('gacha/logo.png', `${STYLE.text.replace('playful and easy to', 'bold, powerful and easy to')} The Japanese words 「化石ガチャ」 in big heavy metallic gold letters with a dark outline, a sharp diamond gem and a fossil bone behind the letters, light rays and sparkles. ${HYPE} Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.`);
  // 属性ごとの ピックアップガチャ（ロゴ4・背景4）
  const PK = {
    fire: ['炎の化石ガチャ', 'fiery red-orange metallic letters with molten gold edges', 'roaring flames and a red dinosaur claw', 'a volcano temple cavern with lava falls and glowing red crystals, embers floating up'],
    water: ['海の化石ガチャ', 'shining deep-blue and aqua metallic letters with silver edges', 'a splashing wave and an ammonite shell', 'an underwater temple cavern with blue crystals, light rays from the surface above and rising bubbles'],
    leaf: ['森の化石ガチャ', 'emerald-green metallic letters with gold edges', 'giant fern leaves, vines and an amber gem', 'a giant ancient jungle temple with glowing green crystals, huge ferns, vines and floating fireflies'],
    none: ['大地の化石ガチャ', 'heavy golden-brown stone and gold letters', 'cracked rocks and a dinosaur skull', 'a grand desert canyon temple with golden sandstone pillars, glowing amber crystals and floating dust in golden light'],
  };
  for (const [e, [txt, col, pic, scene]] of Object.entries(PK)) {
    add(`gacha/logo_${e}.png`, `${STYLE.text.replace('playful and easy to', 'bold, powerful and easy to')} The Japanese words 「${txt}」 in big ${col}, with ${pic} behind the letters, light rays and sparkles. ${HYPE} Same layout style as the 「化石ガチャ」 logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.`);
    add(`gacha/bg_${e}.png`, `${STYLE.bg.replace('no creatures, ', '')} Scene: ${scene}, and a round stone altar in the lower center. ${HYPE} Keep the center area calm and slightly dark, because big dinosaurs, text and buttons are placed over it.`);
  }
  // 新キャラガチャ（★5が 新しい 40体だけ）
  add('gacha/logo_new.png', `${STYLE.text.replace('playful and easy to', 'bold, powerful and easy to')} The Japanese words 「新キャラガチャ」 in huge heavy iridescent metallic letters (magenta, violet and white-gold) with a dark purple outline, with a glowing divine halo, two crossed dragon-like dinosaur claws and exploding star light behind the letters, light rays and sparkles. ${HYPE} Same layout style as the 「化石ガチャ」 logo, but the most legendary one. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.`);
  add('gacha/bg_new.png', `${STYLE.bg.replace('no creatures, ', '')} Scene: a sacred celestial temple of ancient fossils high above the clouds at night, a gigantic glowing violet-gold halo gate behind a round altar in the lower center, floating broken pillars with ammonite carvings, magenta and violet aurora, shooting stars and golden light dust. ${HYPE} Keep the center area calm and slightly dark, because big dinosaurs, text and buttons are placed over it.`);
  // 神話ハード（ウルトラハードの 上の モード）
  add('ui/myth_logo.png', `${STYLE.text.replace('playful and easy to', 'bold, powerful and easy to')} The logo of the hardest game mode: the Japanese words 「神話ハード」 in huge heavy ancient gold letters with glowing crimson cracks like lava and a thick black-red outline. Behind the letters: a roaring golden dinosaur-god skull with a radiant halo, black and red flames, divine golden lightning. Overwhelming, divine and dangerous, but not gory. ${HYPE} One single line of big letters, readable at small size. Wide image 1536x1024, transparent background.`);
  add('bg/myth.png', `${STYLE.bg.replace('no creatures, ', '')} Scene: the gate to the realm of dinosaur gods, a gigantic ruined golden temple floating in a dark crimson storm sky, two colossal dinosaur-god statues standing symmetrically left and right, a blazing golden halo in the far distance exactly in the horizontal center, black clouds with red and gold lightning, floating broken stone islands. ${HYPE} Keep the whole image fairly dark and calm in the center, because many buttons and text are placed over it. Vertical image 1024x1536.`);
  // お正月 引き直しガチャ（1月1日だけ）
  add('gacha/logo_ny.png', `${STYLE.text.replace('playful and easy to', 'bold, powerful and easy to')} The Japanese words 「引き直しガチャ」 in huge heavy metallic gold and vermilion-red letters with a dark red outline, and a small red ribbon above the letters with the Japanese words 「お正月限定」 in white-gold. Behind the letters: a glowing first sunrise, a fierce golden dinosaur skull wearing a thick sacred straw rope with white paper streamers, pine branches, plum blossoms and two curved golden arrows forming a circle. Light rays, gold leaf and sparkles. ${HYPE} Same layout style as the 「化石ガチャ」 logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.`);
  add('gacha/bg_ny.png', `${STYLE.bg.replace('no creatures, ', '')} Scene: a magnificent Japanese shrine of ancient fossils on the first morning of the new year, a gigantic vermilion-and-gold torii gate carved with ammonites exactly in the horizontal center, a huge glowing first sunrise behind it, a round stone altar in the lower center with stone steps below, sacred straw ropes, pine and bamboo decorations, plum blossoms, floating gold leaf, a sea of clouds. ${HYPE} Perfectly symmetrical left and right. Keep the center area calm and slightly dark deep red, because big dinosaurs, text and buttons are placed over it.`);
  add('gacha/logo_all.png', `${STYLE.text.replace('playful and easy to', 'bold, powerful and easy to')} The main TITLE LOGO of the gacha screen: the Japanese words 「化石ガチャ」 in huge heavy metallic gold letters with a dark purple outline, slightly arched, a roaring T-rex skull rising behind the letters, four big gems (red, blue, green, amber) set below, golden light rays and sparkles. ${HYPE} Clearly more luxurious than an ordinary logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.`);
  add('gacha/machine_all.png', `${STYLE.icon.replace(', no text', '')} A gigantic luxurious ancient gacha machine: a glowing crystal dome held in the jaws of a golden dinosaur skull, full of shining fossil rocks in white, blue, gold, magenta and rainbow light, a stone-and-gold base with a big lever and four elemental gems (red, blue, green, amber). Front view, tall and symmetrical. ${HYPE} No text.`);
  add('gacha/bg_all.png', `${STYLE.bg.replace('no creatures, ', '')} Scene: a majestic round fossil shrine floating in a starry violet sky, four tall crystal pillars (red fire, blue water, green leaf, amber earth) around a glowing golden altar in the lower center, giant fossil carvings in the background, streams of light in four colors meeting above the altar. ${HYPE} Keep the center area calm and slightly dark, because text and buttons are placed over it.`);
  // 引いた ときの 登場の 演出（石は 入れない。ゲームが 石を かさねる）
  const EN = {
    fire: 'a burning meteor fire trail: huge flames streaming from the LOWER LEFT head of the meteor up to the UPPER RIGHT, the head itself is an empty bright hot glow',
    water: 'a tall powerful water column bursting straight upward with splashes, spiral ribbons of water and bubbles, brighter and emptier in the middle',
    leaf: 'a round tornado of green leaves, petals and glowing green wind seen from the front, a spiral ring with an empty glowing center',
    none: 'an earth eruption: cracked ground plates pushed up in a ring, flying rocks and golden dust, golden light shining from the crack in the center, low camera angle',
  };
  for (const [e, v] of Object.entries(EN)) add(`gacha/enter_${e}.png`, `${STYLE.fx} Gacha entrance effect: ${v}. Only the effect, no stone, no creature. Square, fully transparent background. ${HYPE}`);
  add('gacha/machine.png', `${STYLE.icon.replace(', no text', '')} A massive ancient gacha machine: a heavy stone-and-brass pedestal with a huge glass dome full of glowing fossil-filled rocks in white, blue, gold, magenta and rainbow light, a big brass lever, gem lights around the base. ${HYPE} No text.`);
  const STN = { 1: 'a plain gray-brown rock with thin faint white light leaking from a few cracks (common)', 2: 'a dark rock with bright BLUE light leaking from glowing cracks, a few blue sparks (uncommon)', 3: 'a dark rock with brilliant GOLD light bursting from deep cracks, gold sparks and a small glow halo (rare)', 4: 'a black obsidian-like rock with intense MAGENTA-PURPLE light blasting out of jagged cracks, purple lightning arcs and a strong aura (legendary)', 5: 'a black rock wrapped in a golden ornament, with blinding RAINBOW light exploding out of every crack, rainbow lightning, star sparkles and a huge halo (mythic, the rarest)' };
  for (const [g, v] of Object.entries(STN)) add(`gacha/stone_${g}.png`, `${STYLE.icon} A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): ${v}. Same rock shape for every rarity so they look like a set; only the light and decoration change.`);
  add('gacha/rays.png', `${STYLE.fx} A huge radial burst of light rays spreading out from the exact center to all edges, white-gold core, alternating thick and thin rays, sparkles. Square, fully transparent background (only the light). ${HYPE}`);
  add('icon/diamond.png', `${STYLE.icon} A brilliant cut cyan-blue diamond gem with sharp facets, white highlights and a small star glint (premium currency).`);
  add('icon/menu_gacha.png', `${STYLE.icon} A glowing rock cracked open with rainbow light bursting out and a small cyan diamond in front (gacha button).`);
  add('icon/menu_bag.png', `${STYLE.icon} A rugged leather explorer backpack with buckles, a glowing gold-cracked fossil rock peeking out of the top (inventory).`);
  // ---------- 強さの★（★1〜★5。1つの★の絵を ゲームが 数だけ ならべる）----------
  const GSTAR = 'A single five-pointed star icon that shows a creature\'s rarity in a mobile RPG, seen straight from the front. Premium, cool and expensive-looking like top gacha games: thick beveled 3D edges, faceted gem or metal surfaces, sharp bright highlights, a bold dark outline so it reads on any background. It must look good tiny (shown at about 20px, five in a row), so keep the shape clean and bold. Square 512x512, the star fills about 85% of the image, centered, fully transparent background, no text, no numbers, no other objects.';
  const GS = {
    1: 'Rarity 1 (common): a polished brushed-steel / silver star with a simple bevel, cool gray tones, a small white glint. Plain but solid and clean.',
    2: 'Rarity 2 (uncommon): a faceted emerald-green gem star set in a thin silver rim, green inner glow, one sharp sparkle.',
    3: 'Rarity 3 (rare): a faceted sapphire-blue crystal star set in a gold rim, bright blue inner glow, two sharp sparkles.',
    4: 'Rarity 4 (legendary): a heavy shining gold star with deep engraved bevels and a glowing ruby-red gem in the center, warm golden aura, strong sparkles.',
    5: 'Rarity 5 (mythic, the top rarity): a prism crystal star that shines with a full rainbow gradient (red, gold, green, cyan, violet) inside, set in an ornate gold rim with tiny wing-like points, a radiant white-gold glow and star sparkles around it. The most dazzling of the five.',
  };
  for (const [g, v] of Object.entries(GS)) add(`icon/gstar_${g}.png`, `${GSTAR} ${v} All five rarity stars must share the exact same star shape and size so they look like a set; only material, color and decoration change.`);
  add('ui/levelup_star.png', `${STYLE.fx} A burst of golden light with a big shining five-pointed star in the center and small stars flying outward (power-up effect).`);
};
