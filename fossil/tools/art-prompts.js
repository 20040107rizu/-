#!/usr/bin/env node
// js/data.js を読んで、ChatGPT に送る絵の指示文を ART_PROMPTS.md に書き出す
//   node tools/art-prompts.js
const fs = require('fs');
const path = require('path');
const DATA = require('../js/data.js');

const STYLE = {
  creature: 'Game character illustration for a kids\' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame.',
  fossil: 'Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow.',
  person: 'Game character illustration for a kids\' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text.',
  tile: 'Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency).',
  bg: 'Background illustration for a kids\' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top.',
  ui: 'Game UI part for a kids\' fossil-digging adventure RPG. Theme: an explorer\'s excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters.',
  fx: 'Game visual effect sprite for a kids\' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters.',
  text: 'Game text logo for a kids\' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again.',
  icon: 'Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text.',
};

// 化石の4つの部位の説明。体のつくり(kind)で変えて、キャラごとに上書きもできる
const KIND_PARTS = {
  dino: { head: 'the SKULL with the lower jaw and teeth (eye socket holes visible)', body: 'a RIB CAGE section attached to a piece of the backbone', tail: 'a TAIL: a curved chain of tail vertebrae getting smaller toward the tip', legs: 'a LEG: thigh bone, shin bone and foot bones with claws, connected' },
  croc: { head: 'the long-snouted SKULL with many teeth', body: 'a backbone section with ribs and a few bony back scutes', tail: 'a long TAIL: chain of vertebrae', legs: 'a short sturdy LEG with clawed toes' },
  flyer: { head: 'the SKULL with its long beak-like jaws and head crest', body: 'the light RIB CAGE with shoulder bones', tail: 'the HIP bones with a short tail', legs: 'a WING: the long arm and extra-long finger bones of a pterosaur wing, connected' },
  bird: { head: 'the SKULL with its beak', body: 'the RIB CAGE with a wishbone', tail: 'the HIP bones with a short bony tail', legs: 'a LEG with long shin bone and taloned toes' },
  marine: { head: 'the SKULL with sharp teeth', body: 'a RIB CAGE section with backbone', tail: 'a TAIL: chain of vertebrae', legs: 'a FLIPPER: the paddle-shaped bones of a flipper' },
  fish: { head: 'the bony HEAD / JAW with teeth', body: 'a section of SPINE with rib-like rays', tail: 'the TAIL FIN bones', legs: 'a FIN with its fin rays' },
  mammal: { head: 'the SKULL with teeth', body: 'a RIB CAGE section attached to a piece of the backbone', tail: 'the HIP bone with a few tail bones', legs: 'a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected' },
  snake: { head: 'the SKULL with curved fangs', body: 'a long curved section of SPINE with many thin ribs', tail: 'the thin TAIL TIP vertebrae', legs: 'another coiled section of SPINE with ribs' },
  shell: { head: 'the fossilized OPENING (front) part of the shell, with ridges', body: 'the fossilized MIDDLE part of the shell, pearly with ridges', tail: 'the small fossilized TIP / CENTER of the shell', legs: 'a slab piece showing small TENTACLE imprints, cut out along its outline' },
  bug: { head: 'the fossilized HEAD SHIELD with eye bumps', body: 'the fossilized BODY: a row of segmented shell plates', tail: 'the fossilized TAIL segment', legs: 'a set of fossilized jointed LEGS (and claws if it has them) lined up' },
  lily: { head: 'the fossilized CROWN with feathery arms', body: 'a segment of the fossilized STALK made of disc-shaped pieces', tail: 'the fossilized ROOT holdfast', legs: 'a few fossilized ARM pieces' },
};
const SPECIAL_PARTS = {
  tundramammo: { head: 'the SKULL with two long curved TUSKS' },
  emberelephant: { head: 'the SKULL with two long curved TUSKS' },
  stegodon: { head: 'the SKULL with two very long straight TUSKS' },
  downtusk: { head: 'the SKULL with lower jaw tusks curving DOWNWARD' },
  kibasmilo: { head: 'the SKULL of a saber-toothed cat with two very long fangs' },
  scimitarcat: { head: 'the SKULL of a cat with flat curved fangs' },
  greenceratops: { head: 'the SKULL with three horns and the big bony frill' },
  blazeceratops: { head: 'the SKULL with three horns and the big bony frill' },
  thornstyraco: { head: 'the SKULL with a nose horn and a frill of long spikes' },
  clubankylo: { tail: 'a TAIL ending in a big round bony club' },
  coalankylo: { tail: 'a TAIL ending in a big round bony club' },
  clubglypto: { body: 'the DOME SHELL made of many small bony plates', tail: 'the TAIL with a spiked bony club' },
  seedglypto: { body: 'the DOME SHELL made of many small bony plates' },
  emberstego: { body: 'a backbone section with two big diamond-shaped back plates' },
  rosekentro: { body: 'a backbone section with plates and long spikes' },
  magmaspino: { body: 'a backbone section with very tall sail spines' },
  smokedimetro: { body: 'a backbone section with very tall sail spines' },
  vineamarga: { body: 'a NECK section with two rows of tall spines' },
  ashpachy: { head: 'the thick DOME-shaped skull' },
  stonepachy: { head: 'the thick DOME-shaped skull ringed with knobs' },
  fernpara: { head: 'the SKULL with a long tube-like crest' },
  bellcrest: { head: 'the SKULL with a hatchet-shaped crest' },
  scythetheri: { legs: 'an ARM with three enormous scythe-like claws' },
  helicoprion: {}, sawhelico: { head: 'the lower JAW with a spiral whorl of teeth' },
  armorfish: { head: 'the armored HEAD plates with blade-like jaw plates' },
  deepmegalo: { head: 'a set of big triangular shark TEETH with part of the jaw' },
  dropdiplo: { head: 'the wide boomerang-shaped SKULL' },
  twinhornarsi: { head: 'the SKULL with two huge horns side by side' },
  woollyrhino: { head: 'the long SKULL with a big horn base' },
  bigantler: { head: 'the SKULL with enormous palm-shaped antlers' },
  bigjaw: { head: 'the very long massive SKULL' },
  hornnose: { head: 'the SKULL with a blade-like nose horn' },
  flarecarno: { head: 'the short SKULL with two horns' },
  mysterysaur: { head: 'the SKULL with a crest shaped like a question mark' },
};
// 新しい ガチャ限定の 化石：その恐竜らしい 部位
const W2P = (h, b, t, l) => Object.assign({}, h && { head: h }, b && { body: b }, t && { tail: t }, l && { legs: l });
Object.assign(SPECIAL_PARTS, {
  g_crimsongiga: W2P('the huge SKULL with jaws full of teeth and four long horns swept back'), g_volcarno: W2P('the short deep SKULL with two enormous spiral horns'), g_homuramusha: W2P('the SKULL with teeth and a crescent-shaped bony crest', 0, 0, 'an ARM with long curved blade-like claws'),
  g_blastvelo: W2P(0, 0, 0, 'a LEG with a huge raised sickle claw'), g_volcastyraco: W2P('the SKULL with one huge nose horn and a frill of long thick spikes'), g_lavagorgon: W2P('the SKULL with two very long saber fangs'), g_hououarchae: W2P(0, 0, 'a long feather-shaped TAIL: a chain of thin tail bones', 'a WING: arm bones with three small claws'), g_infernocerbero: W2P('a long-jawed SKULL with a horned forehead'),
  g_absoluterex: W2P('the huge SKULL with jaws full of teeth and a crown of spikes'), g_abyssmegalo: W2P('a giant shark JAW with rows of big triangular teeth'), g_ryujinspino: W2P('the long SKULL with crocodile-like teeth and branching antlers', 'a backbone section with very tall sail spines'), g_tsunamibaryo: W2P('the long crocodile-like SKULL with a curling crest', 0, 0, 'an ARM with one giant hooked claw'), g_aquablade: W2P('the SKULL with a very long sword-like snout and a big eye ring'), g_poseidonarche: W2P('the SKULL with a hooked beak', 'the big round SHELL bones (ribs joined like a wheel)'), g_icebergkera: W2P('the SKULL with three giant horns and a big jagged bony frill'),
  g_yggdratyrant: W2P('the huge SKULL with jaws full of teeth and antler-like horns'), g_jadescythe: W2P(0, 0, 0, 'an ARM with three enormous scythe-like claws'), g_ryokuryu: W2P('the SKULL with sharp teeth and two swept-back horns', 'a backbone section with tall sail spines'), g_yoroikamagi: W2P('the fossilized triangular HEAD with big eyes and a horn', 0, 0, 'one huge fossilized scythe-shaped FRONT LEG'), g_shinobideino: W2P(0, 0, 0, 'a LEG with a huge raised sickle claw'), g_shippugrif: W2P(0, 0, 0, 'a WING: arm bones with three small claws'), g_castlestego: W2P('the small narrow SKULL with a beak', 'a backbone section with two tall tower-shaped back plates', 'a TAIL ending in four long spikes'), g_fairypara: W2P('the SKULL with a very long curved tube-like crest'),
  g_darkknightallo: W2P('the SKULL with sharp teeth and two horns above the eyes', 0, 'a TAIL ending in a sword-shaped bone blade'), g_raijingigas: W2P('the huge SKULL with sharp teeth and lightning-shaped horns'), g_diamondankylo: W2P('the wide flat armored SKULL with small horns', 'a section of the back covered with rows of bony armor plates', 'a TAIL ending in a giant round bony club'), g_oricalmammoth: W2P('the SKULL with four gigantic curved TUSKS'), g_holymonokero: W2P('the SKULL with one very long spiral horn'), g_dimensiondraco: W2P('the SKULL with many crystal-shaped horns and spikes'),
});
const partLook = (s, p) => (SPECIAL_PARTS[s.id] || {})[p] || KIND_PARTS[s.kind || 'dino'][p];

const BOSS_LOOK = {
  forest: 'a tall young man, leader of a gang of fossil thieves, green bandana, vest with bone-shaped buttons, holding a big shovel over his shoulder, confident grin',
  coast: 'a cool young woman, leader of a gang of fossil thieves, sailor-style coat in navy with bone-shaped buttons, goggles on her head, holding a harpoon-shaped digging tool, smug smile',
  volcano: 'a big muscular man, leader of a gang of fossil thieves, heat-proof red armor, a giant pickaxe, a bone-shaped mask pushed up on his forehead, loud laughing face',
  glacier: 'the boss of a gang of fossil thieves, a tall mysterious man in a long purple coat with a fur collar, a cane topped with a fake crystal skull, a monocle, theatrical villain pose (not scary, kid-friendly)',
  desert: 'an executive of a gang of fossil thieves, a sly young woman in a sand-colored desert explorer outfit with a purple scarf and bone-shaped earrings, holding a golden digging staff, playful villain smile',
  cave: 'an executive of a gang of fossil thieves, a quiet tall young man in a dark hooded cloak with a glowing purple crystal lantern and a bone-shaped mask pushed up, cool pose (kid-friendly)',
  sky: 'the supreme leader of a gang of fossil thieves, a dramatic older man with a long white beard, a flying-captain coat in purple and gold, aviator goggles, a cape blowing in the wind, a staff topped with a fake golden dinosaur skull, theatrical villain laugh (not scary, kid-friendly)',
  swamp: 'a shadow executive of a gang of fossil thieves, a gloomy-cool young man in a moss-green hooded raincoat and tall rubber boots, a bone-shaped mask hanging around his neck, holding a long reed-like digging pole, a small frog sitting on his shoulder, sly smirk (kid-friendly, not scary)',
  crater: 'the true mastermind of a gang of fossil thieves, an elegant mysterious woman in a long dark-purple coat with a starry lining and a silver meteor-shaped brooch, silver hair, holding a staff topped with a glowing meteorite fragment, confident fearless smile (kid-friendly, not scary)',
};

const out = [];
const add = (file, prompt) => out.push({ file, prompt });

add('chara/player.png', `${STYLE.person} The hero: a cheerful 11-year-old kid fossil hunter with an orange explorer vest with many pockets, a yellow mining helmet with a lamp, a small pickaxe on the belt, short brown hair, big energetic smile. Gender-neutral look.`);
add('chara/professor.png', `${STYLE.person} The museum director: a kind old scientist with a big white mustache, round glasses, a long white lab coat over a brown sweater, holding a big magnifying glass, happy expression.`);
add('chara/helper.png', `${STYLE.person} The cleaning helper mascot that sits next to the player and comments: a tiny round flying creature shaped like a fluffy cream-colored bone with small wings, big sparkly eyes, a little brush tucked on its back, cheerful face. Upper body / whole small body, front view.`);
add('chara/rival2.png', `${STYLE.person} Another grunt of the same comical gang of fossil thieves (same dark purple jumpsuit and bone-pattern cloth mask), but tall and skinny with a pickaxe and a big magnifying glass, goofy pose (kid-friendly, not scary).`);
add('chara/shopkeeper.png', `${STYLE.person} The digging-tools shopkeeper: a friendly middle-aged woman with rolled-up sleeves, a canvas apron full of tools, a bandana, goggles on her forehead, holding a small drill, warm smile.`);
add('chara/rival.png', `${STYLE.person} A grunt of a comical gang of fossil thieves: dark purple jumpsuit, a cloth mask with a white bone pattern, a sack on the back, holding a small shovel, sneaky but funny pose (kid-friendly, not scary).`);
for (const a of DATA.AREAS) add(`chara/boss_${a.id}.png`, `${STYLE.person} ${BOSS_LOOK[a.id]}.`);

// 新しい ガチャ限定 40体（wave 2）だけの 絵柄：とことん かっこよく。大きさや 向きの 決まりは ほかと 同じ
const EPIC = 'Splash-art quality game creature illustration for a prehistoric fossil RPG: the absolute top-tier "ultimate" creature that players dream of pulling. Awe-inspiring, heroic and majestic: long powerful legs, broad chest, SMALL fierce head in realistic proportion (not chibi, not cute), sharp intimidating eyes, a strong instantly readable silhouette, dynamic battle-ready stance with weight and tension. Extremely detailed layered armor, metal and crystal materials with crisp highlights, dramatic rim lighting, glowing energy that lights up the body, rich deep shadows, a limited palette of two main colors plus one accent. Keep bold clean dark outlines and polished cel shading so it fits next to the other creatures of the game. Kid-safe: no blood, no gore. Completely original design, do not imitate any existing franchise.';
const EPIC_FMT = 'Full body, side view (slight 3/4) facing RIGHT, everything including wings, tail and effects fits inside the image with a small margin and nothing is cut off; keep the effects close to the body so the creature itself stays large and fills most of the image. Square 1024x1024, fully transparent background (real alpha, no glow haze or gradient filling the empty area), only this one creature, no text, no ground, no cast shadow, no frame.';
const EPIC_EL = { fire: 'fire: crimson, black and molten gold', water: 'water and ice: deep navy, cyan and silver', leaf: 'nature and wind: emerald, dark wood tones and gold', none: 'cosmic, light and dark: white gold, black and violet' };
for (const s of DATA.MYTH_SP) add(`creature/${s.id}.png`, `${EPIC} ${EPIC_FMT} This is a MYTHIC BOSS GOD that players can only fight and never own: it must look clearly above every other creature, overwhelming, divine and frightening, twice as massive as a normal dinosaur, with a large ornate radiant halo close behind the body and ancient god-gold ornaments (not gory). The creature: ${s.look}. Element and palette feel: ${EPIC_EL[s.el]}.`);
for (const s of DATA.SPECIES) if (s.wave) {
  add(`creature/${s.id}.png`, `${EPIC} ${EPIC_FMT} The creature: ${s.look}. Element and palette feel: ${EPIC_EL[s.el]}.`);
  add(`creature_evo/${s.id}.png`, `${EPIC} ${EPIC_FMT} This is the EVOLVED "ancient god" form of the creature in the attached image (attach the finished picture creature/${s.id}.png). Everyone must recognize the same creature: same species, main colors, face and signature features (${s.look}). Push everything one step further: bigger and more imposing body, the signature horns / blades / armor / wings grow larger and more ornate, white-hot glowing core and eyes, elegant ancient gold ornaments with ammonite and fossil motifs, one large halo-like emblem of light behind the body, a prouder victorious pose. Element and palette feel: ${EPIC_EL[s.el]}.`);
}
for (const s of DATA.SPECIES) {
  if (!s.wave) add(`creature/${s.id}.png`, `${STYLE.creature} The creature: ${s.look}. Element feel: ${{ fire: 'fire (warm reds and oranges)', leaf: 'nature (greens)', water: 'water (blues)', none: 'earthy natural colors' }[s.el]}. ${s.gacha ? 'This is an ULTRA-RARE gacha-exclusive creature (' + (s.grade === 5 ? 'mythic, the very top rarity' : 'legendary') + '): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles' + (s.grade === 5 ? ', a few golden ornaments and a faint halo of light' : '') + '. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.' : s.rare >= 4 ? 'This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.' : ''}`.trim());
}
for (const s of DATA.SPECIES) {
  const animal = s.wave ? s.look.replace(/,.*$/, '').replace(/ (with|in|dressed|grown) .*/, '') + ' (the magnificent bones of a mythical creature: larger and sharper than normal fossils, but plain cream-colored bone, no armor, no metal, no fire, no glow)' : s.look.replace(/ with .*/, '').replace(/,.*$/, '');
  add(`fossil/${s.id}.png`, `${STYLE.fossil} The bones themselves must be fully opaque and completely painted (cream-colored bone with thick outlines); only the empty area around them is transparent. The creature: ${animal}. Top-left: ${partLook(s, 'head')}. Top-right: ${partLook(s, 'body')}. Bottom-left: ${partLook(s, 'tail')}. Bottom-right: ${partLook(s, 'legs')}. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.`);
}

const AREA_LOOK = {
  forest: { ground: 'soft grass with small clovers and a few tiny flowers', block: 'a round dense bush/tree crown seen from above, filling the tile', rock: 'mossy brown sandstone', bg: 'a deep, friendly ancient forest with giant ferns, mossy rocks and sunbeams, a dig site with wooden stakes and rope in the foreground' },
  coast: { ground: 'light beach sand with small shells and pebbles', block: 'a big blue-gray coastal boulder with a little seaweed, filling the tile', rock: 'layered gray-beige coastal sedimentary rock', bg: 'a sunny sea cliff coast with striped rock layers, waves, seagulls far away, a dig site on the sand in the foreground' },
  volcano: { ground: 'dark volcanic ash ground with small glowing cracks', block: 'a black jagged lava rock with faint orange glowing veins, filling the tile', rock: 'dark reddish volcanic rock with tiny glowing specks', bg: 'a volcano area with a smoking volcano in the distance, red sky, cooled lava fields and a dig site with heat-proof equipment in the foreground (bright and adventurous, not scary)' },
  glacier: { ground: 'packed snow with light blue shadows and small ice sparkles', block: 'a big chunk of clear blue ice, filling the tile', rock: 'frozen gray permafrost rock with ice crystals', bg: 'a sparkling glacier valley with blue ice walls, snow, northern lights in the sky and a dig site in the foreground' },
  desert: { ground: 'warm golden desert sand with small ripples and pebbles', block: 'a big sandstone block from ancient ruins with carved patterns, filling the tile', rock: 'orange-tan desert sandstone with thin layers', bg: 'a sunny desert with dunes and ancient stone ruins half buried in sand, a small oasis with palm trees, a dig site with ropes and stakes' },
  cave: { ground: 'dark purple-gray cave floor with small glowing blue mushrooms and pebbles', block: 'a cluster of big glowing purple and blue crystals on dark rock, filling the tile', rock: 'dark slate-purple cave rock with tiny glowing crystal specks', bg: 'a huge mysterious cave with glowing crystals, an underground lake shining blue, stalactites, lanterns at a dig site' },
  sky: { ground: 'soft bright green grass on a floating island with tiny white flowers', block: 'a fluffy white cloud bank sitting on the grass, filling the tile', rock: 'pale cream-white sky-island stone with light green moss streaks', bg: 'floating islands in a bright blue sky with clouds below, waterfalls falling off the edges, an ancient wind-temple, a dig site with flags' },
  swamp: { ground: 'soft damp moss-green ground with small puddles, tiny ferns and a few lily pads', block: 'a clump of tall reeds and a small dark-green swamp pool with lily pads, filling the tile', rock: 'dark olive-green mudstone with thin layers and tiny plant fossil imprints', bg: 'a huge misty green swamp with giant ancient ferns, horsetail plants and big lily pads, fireflies glowing, a wooden boardwalk leading to a dig site (calm and mysterious, not scary)' },
  crater: { ground: 'dark gray-brown crater ground with fine ash, small cracks and a few shiny metal pebbles', block: 'a big black-and-silver meteorite rock with a faint orange glow in its cracks, filling the tile', rock: 'dark brown-gray crater rock with shiny silver meteorite specks and thin orange veins', bg: 'a gigantic meteor crater at dusk, a huge glowing meteorite half buried in the middle, layered crater walls, shooting stars in the purple-orange sky, a dig site with lanterns at the rim (epic and adventurous, not scary)' },
};
for (const a of DATA.AREAS) {
  const L = AREA_LOOK[a.id];
  add(`tile/${a.id}_ground.png`, `${STYLE.tile} Walkable ground of the "${a.id}" area: ${L.ground}.`);
  add(`tile/${a.id}_block.png`, `${STYLE.tile} An obstacle tile of the "${a.id}" area: ${L.block}. Put the same ground as the walkable tile (${L.ground}) around its edges so it fits next to the ground tile.`);
  for (const [n, shape] of [[1, 'a wide, roughly oval lump'], [2, 'a chunky, slightly squarish lump with a few flat faces'], [3, 'a lumpy, uneven boulder with one bulging side']]) add(`rock/${a.id}_${n}.png`, `Game item illustration: ONE big rock that a fossil is buried inside, made of ${L.rock}, seen straight from the front, ${shape}, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.`);
  add(`rock/${a.id}_inner1.png`, `Seamless texture of the SHALLOW inside layer of ${L.rock}: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.`);
  add(`rock/${a.id}_inner2.png`, `Seamless texture of the DEEP inside layer of ${L.rock}, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.`);
  add(`tile/${a.id}_dug.png`, `${STYLE.tile} A freshly dug hole in the "${a.id}" area ground (${L.ground}), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.`);
  add(`bg/${a.id}.png`, `${STYLE.bg} Scene: ${L.bg}.`);
}
// レジェンド（レア4）の化石が入った特別な岩
const LEGEND_ROCK = 'a rare, mysterious rock: dark blue-violet stone with shining golden veins and a few glowing crystal clusters';
for (const [n, shape] of [[1, 'a wide, roughly oval lump'], [2, 'a chunky, lumpy boulder with a few crystal points sticking out of the top']]) add(`rock/legend_${n}.png`, `Game item illustration: ONE big special rock that a legendary fossil is buried inside: ${LEGEND_ROCK}, seen straight from the front, ${shape}, wider than tall (about 4:3), big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading, a faint magical glow around it. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.`);
add('rock/legend_inner1.png', `Seamless texture of the SHALLOW inside layer of ${LEGEND_ROCK}: blue-violet bumpy grains like a honeycomb with tiny gold specks, bright cel-shaded game style, medium-light value. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.`);
add('rock/legend_inner2.png', `Seamless texture of the DEEP inside layer of ${LEGEND_ROCK}: dense dark violet grains with many small glowing crystal bits and gold threads, medium value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.`);
add('bg/title.png', `${STYLE.bg} Title screen: a sunny island seen from a hill, with a museum building with a big dinosaur skeleton silhouette on its roof sign, dig sites, a volcano and a glacier far away, bright blue sky. Leave the upper third simpler for the logo.`);
add('bg/museum.png', `${STYLE.bg} Inside a cozy natural history museum lab: a huge dinosaur skeleton on display in the back, wooden shelves with fossils, a big round revival machine with glowing glass tubes, warm lights.`);
add('ui/logo.png', 'Game title logo that says "化石発掘隊" in big, chunky, rounded Japanese letters, warm ivory and orange colors with a thick dark-brown outline, decorated with a small bone and a pickaxe, playful adventure feel. Wide logo on a fully transparent background, 1536x1024. Only the logo, nothing else. (If the Japanese letters come out wrong, make it again; the letters must be exactly 化石発掘隊.)');
add('icon/hammer.png', `${STYLE.icon} A sturdy geology rock hammer with a wooden handle.`);
add('icon/drill.png', `${STYLE.icon} A small handheld fossil-cleaning drill, yellow and gray, with a thin bit.`);
add('icon/radar.png', `${STYLE.icon} A handheld fossil radar device with a round green screen and a little antenna.`);
add('icon/gold.png', `${STYLE.icon} A shiny gold coin with a small bone mark on it.`);
add('icon/rock.png', `${STYLE.icon} A round brown rock with a hint of a fossil bone sticking out.`);

// ---------- 画面のデザイン部品 ----------
const STRETCH = 'IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent.';
const UI_PROMPT = {
  'ui/btn_main': `${STYLE.ui} A big main button: a wide rounded-rectangle plate, bright orange-amber with a lighter top edge and a darker bottom lip that looks pressable. ${STRETCH} Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).`,
  'ui/btn_sub': `${STYLE.ui} A normal button: a wide rounded-rectangle plate of warm brown wood with a lighter top edge, a darker bottom lip and small brass rivets in the corners. ${STRETCH} Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).`,
  'ui/btn_ok': `${STYLE.ui} A confirm button: a wide rounded-rectangle plate, fresh leaf green with a lighter top edge and a darker bottom lip. ${STRETCH} Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).`,
  'ui/btn_move': `${STYLE.ui} A battle move button: a wide rounded-rectangle plate of light sandstone with a thin brass border and a darker bottom lip. ${STRETCH} Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).`,
  'ui/btn_tool': `${STYLE.ui} A tool select button (not selected): a rounded-rectangle plate of muted dark wood. ${STRETCH} Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).`,
  'ui/btn_tool_on': `${STYLE.ui} The same tool select button but SELECTED: golden-yellow plate with a soft glowing rim. ${STRETCH} Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).`,
  'ui/btn_dig': `${STYLE.ui} A big round action button for digging: a thick red-orange round button like an arcade button set in a brass ring, with a small crossed shovel-and-pickaxe emblem in the middle. Square 1024x1024, fully transparent background.`,
  'ui/dpad_arrow': `${STYLE.ui} One direction-pad key: a rounded square brown-wood key with a big cream arrow pointing straight UP engraved on it. Square 1024x1024, fully transparent background.`,
  'ui/panel': `${STYLE.ui} A message window: a rounded rectangle of light cream parchment paper, with a thin wooden border and small brass corner pieces. The inside must be light so dark text is easy to read. ${STRETCH} Square 1024x1024.`,
  'ui/card': `${STYLE.ui} A card / info panel: a rounded rectangle of dark brown wood with a lighter wood border and small brass corner rivets. The inside must be dark and plain so light text is easy to read. ${STRETCH} Square 1024x1024.`,
  'ui/unit_frame': `${STYLE.ui} A frame for a monster card in battle: a rounded rectangle with a sandstone border, small bone-shaped corner ornaments, and a dark semi-plain inside. ${STRETCH} Square 1024x1024.`,
  'ui/title_plate': `${STYLE.ui} A title sign plate: a wooden signboard rounded rectangle with a cream inner area and rope details on the left and right edges. The cream inner area MUST BE COMPLETELY SOLID AND OPAQUE: one flat even cream color (like old paper), with no transparency, no hole, no see-through spot, no blur, no dark shadow, no vignette and no gradient in the middle. Only the area outside the rounded outer corners is transparent. ${STRETCH} Square 1024x1024.`,
  'ui/tray': `${STYLE.ui} A square frame for a fossil-cleaning work tray: a thick wooden tray rim with brass corners and a few tools-scratches, seen from the front. The CENTER MUST BE FULLY TRANSPARENT (it is only a frame). ${STRETCH} Square 1024x1024.`,
  'ui/map_frame': `${STYLE.ui} A frame for an exploration map: a thick rim like an old treasure map border made of wood and rope, with small compass ornaments in the corners. The CENTER MUST BE FULLY TRANSPARENT (it is only a frame). ${STRETCH} Square 1024x1024.`,
  'ui/result_rays': `${STYLE.ui} A celebration burst: warm golden light rays radiating from the center with a few sparkles, soft and bright, for behind a revived creature. Square 1024x1024, fully transparent background.`,
  'ui/burst': `${STYLE.ui} A celebration banner shape: a big wide starburst with many sharp points, cream-to-gold gradient inside with a thick dark-brown outline, a little sparkle; the center is plain because big result text is written on it by the game. Wide image 1536x1024, fully transparent background.`,
  'ui/badge': `${STYLE.ui} A round medal badge with a ribbon-free gold rim and a plain flat center (a letter will be written on it by the game). Square 1024x1024, fully transparent background.`,
};
const WIDE_BTN = 'Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).';
Object.assign(UI_PROMPT, {
  'ui/btn_back': `${STYLE.ui} A back button: a wide rounded-rectangle plate of light sandstone with a lighter top edge, a darker bottom lip and a small rope detail on the left edge. ${STRETCH} ${WIDE_BTN}`,
  'ui/btn_danger': `${STYLE.ui} A warning button (run away / quit): a wide rounded-rectangle plate, brick red with a lighter top edge, a darker bottom lip and small dark iron rivets. ${STRETCH} ${WIDE_BTN}`,
  'ui/hp_frame': `${STYLE.ui} An empty HP bar holder: a long thin rounded bar frame of dark wood with brass ends, the inside dark and empty. ${STRETCH} Wide image 1536x1024 with a long thin bar (about 8:1) centered, transparent around it.`,
  'ui/hp_fill': `${STYLE.ui} The filling of an HP bar: a long thin rounded bar of bright fresh green with a light glossy stripe on top. ${STRETCH} Wide image 1536x1024 with a long thin bar (about 8:1) centered, transparent around it.`,
  'ui/loupe': `${STYLE.ui} A round magnifying-glass frame seen from the front: a thick brass ring with a small handle pointing to the lower right. The INSIDE OF THE RING MUST BE FULLY TRANSPARENT (no glass color). The ring fills about 80% of the image. Square 1024x1024, fully transparent background.`,
  'ui/timer_plate': `${STYLE.ui} A small plate for a countdown timer: a rounded rectangle of light sandstone with brass rivets and a small stopwatch ornament on top; the center is plain because the game writes the numbers on it. Wide image 1536x1024, the plate centered, transparent around it.`,
  'ui/clean_board': `${STYLE.ui} A fossil cleaning work board seen straight from the front, filling the whole image: a flat slate-blue work mat with a faint measuring grid and ruler marks along the edges, a few small brushes and chisel marks at the borders. The middle must be calm and plain because a rock is placed there. Wide image 1536x1024, fills the whole image (no transparency).`,
  'ui/clean_info': `${STYLE.ui} The background board of a status screen for fossil cleaning, filling the whole image: a light cream-gray panel inside a wooden frame with brass corners. Leave a plain margin about 1/8 of the height all around inside the frame (a timer bar runs there) and a plain light window in the middle (a gauge is drawn there). Wide image 1536x768 (2:1), fills the whole image.`,
});
const TEXT_PROMPT = {
  'ui/count_3': 'The number "3", red-orange.', 'ui/count_2': 'The number "2", yellow.', 'ui/count_1': 'The number "1", green.',
  'ui/result_great': 'The Japanese words "大成功!!" in shining gold-orange letters, with small sparkles. Wide image 1536x1024.',
  'ui/result_good': 'The Japanese words "成功!" in warm orange letters. Wide image 1536x1024.',
  'ui/result_ok': 'The Japanese word "まあまあ" in calm sky-blue letters. Wide image 1536x1024.',
  'ui/result_bad': 'The Japanese word "しっぱい…" in gray-purple letters, a little droopy. Wide image 1536x1024.',
  'ui/revive_banner': 'The Japanese word "ふっかつ！" in bold red-orange letters slanting forward with speed, white inner outline, a few sparkles. Wide image 1536x1024.',
};
const FX_PROMPT = {
  'fx/hammer_hit': 'A hammer impact: a white-and-pale-yellow round shock ring with short sharp spikes and a few small rock chips flying outward; the center is empty.',
  'fx/dust': 'ONE small rock chip / dust grain, tan-orange, chunky with a tiny highlight.',
  'fx/drill_cursor': 'A targeting mark for a drill: a thin red crosshair through a thin white circle with small tick marks; the center is clear.',
  'fx/crack': 'A small crack mark on bone: a dark-brown jagged crack line with a few tiny chips, no background.',
  'fx/revive_lines': 'Anime speed lines for a dramatic appearance: white sharp rays radiating from the center toward the edges on a transparent background; the center area is empty.',
  'fx/sparkle': 'ONE shiny golden four-point sparkle star.',
  'fx/radar_wave': 'A radar pulse: a thin glowing light-blue ring with a soft glow; the inside is empty.',
  'fx/hit': 'A hit effect: a white-yellow comic impact star burst with sharp points.',
  'fx/hit_fire': 'A fire attack hit effect: an orange-red burst of flames.',
  'fx/hit_leaf': 'A nature attack hit effect: a burst of sharp green leaves and vines.',
  'fx/hit_water': 'A water attack hit effect: a splash burst of blue water drops.',
  'fx/heal': 'A healing effect: soft green light with small plus marks and sparkles rising.',
  'fx/guard': 'A defense effect: a glowing translucent amber hexagon shield.',
};
const ICON_PROMPT = {
  'icon/menu_dig': 'A pickaxe and a small shovel crossed over a pile of dirt.',
  'icon/menu_team': 'A happy little green dinosaur head with a small bone.',
  'icon/menu_dex': 'An open field notebook / encyclopedia with a dinosaur footprint on the page.',
  'icon/menu_shop': 'A small market shop bag with a wrench and a coin.',
  'icon/back': 'A chunky curved arrow pointing left.',
  'icon/dig': 'A shovel digging into the ground with dirt flying.',
  'icon/swap': 'Two curved arrows chasing each other in a circle (swap).',
  'icon/run': 'A running shoe with speed lines.',
  'icon/xray': 'A small X-ray scanner: a glowing light-blue screen panel showing a white bone silhouette.',
  'icon/st_on': 'A glowing round amber energy gem (full).',
  'icon/st_off': 'The same round gem but empty: dull, dark gray-brown, no glow.',
  'icon/el_fire': 'A round element badge with a red-orange flame symbol.',
  'icon/el_leaf': 'A round element badge with a green leaf symbol.',
  'icon/el_water': 'A round element badge with a blue water drop symbol.',
  'icon/el_none': 'A round element badge with a beige stone/rock symbol.',
};
const ICON_EXTRA = { 'icon/bone_on': 'A small bright cream-white bone, healthy and shiny.', 'icon/bone_off': 'The same small bone but broken in the middle, dull gray, cracked.' };
const BG_EXTRA = { 'bg/revive': 'A dramatic golden-yellow radiant background for a creature reveal: soft sunburst rays from the center, glowing light, a few sparkles; plain enough that a creature can stand in the middle.' };
const BG_PROMPT = {
  'bg/areas': 'An illustrated treasure-style island map seen from above: a forest, a sea coast, a volcano and a glacier, dotted paths between them, a museum by the harbor.',
  'bg/clean': 'A fossil cleaning workbench in a museum lab seen from the front: wooden table, brushes, small hammers, lamps, a magnifier, shelves blurred in the back. Keep the center of the image plain because the rock is placed there.',
  'bg/team': 'A cozy room in the museum where revived creatures rest: soft hay beds, warm lights, wooden walls with photos and maps.',
  'bg/dex': 'A museum archive room: tall bookshelves full of field notebooks, fossil drawers, a globe, warm lamp light.',
  'bg/shop': 'A small digging-tools shop: hammers, drills, helmets and radars on wooden shelves, a counter, warm and welcoming.',
};
for (const [k, kind] of DATA.UI_ART) {
  if (UI_PROMPT[k]) add(k + '.png', UI_PROMPT[k]);
  else if (ICON_PROMPT[k]) add(k + '.png', `${STYLE.icon} ${ICON_PROMPT[k]}`);
  else if (BG_PROMPT[k]) add(k + '.png', `${STYLE.bg} Scene: ${BG_PROMPT[k]}`);
  else if (BG_EXTRA[k]) add(k + '.png', `${STYLE.bg} ${BG_EXTRA[k]}`);
  else if (TEXT_PROMPT[k]) add(k + '.png', `${STYLE.text} ${TEXT_PROMPT[k]}${/Wide image/.test(TEXT_PROMPT[k]) ? '' : ' Square 1024x1024.'}`);
  else if (FX_PROMPT[k]) add(k + '.png', `${STYLE.fx} ${FX_PROMPT[k]}`);
  else if (ICON_EXTRA[k]) add(k + '.png', `${STYLE.icon} ${ICON_EXTRA[k]}`);
  else throw new Error('指示文がない: ' + k);
}

// 色ちがい（creature_shiny/<id>）。元の絵を いっしょに 見せて 色だけ かえてもらう
const SHINY_PAL = { fire: 'cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights', leaf: 'shining gold and warm autumn orange instead of the green colors', water: 'soft coral pink and pearl white instead of the blue colors', none: 'glossy obsidian black with bright gold accents instead of the brown/gray colors' };
for (const s of DATA.SPECIES) if (!s.wave) add(`creature_shiny/${s.id}.png`, `${STYLE.creature} This is the rare "shiny" color version of the creature in the attached image creature/${s.id}.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to ${s.rare >= 4 ? 'a shimmering rainbow-iridescent pearl palette' : SHINY_PAL[s.el]}. Add 3 or 4 tiny sparkles near the body.`);
// 新しい機能の絵
const META = require('../js/titles.js');
const MP = require('./meta-prompts.js'); MP(add, STYLE, STRETCH);
require('./shop-prompts.js')(add, STYLE);
require('./online-prompts.js')(add, STYLE);
require('./battle-prompts.js')(add, STYLE);
require('./room-prompts.js')(add, STYLE);
require('./power-prompts.js')(add, STYLE, DATA);
const REDO = MP.REDO || new Set();
const GSTARF = f => /^icon\/gstar_\d\.png$/.test(f);
const GACHA = f => f.startsWith('gacha/') || ['icon/diamond.png', 'icon/menu_gacha.png', 'icon/menu_bag.png'].includes(f);
for (const k of META.META_ART) if (!out.some(o => o.file === k + '.png')) throw new Error('指示文がない: ' + k);
const META_SET = new Set(META.META_ART.map(k => k + '.png'));
const order0 = [
  ['1. まず最初に（絵の感じを決める4枚）', f => ['creature/flarex.png', 'fossil/flarex.png', 'chara/player.png', 'ui/btn_main.png'].includes(f)],
  ['2. キャラ（ふっかつした生き物）', f => f.startsWith('creature/')],
  ['3. 人', f => f.startsWith('chara/')],
  ['4. 化石（1体につき1枚。4つの部位を2×2にならべた絵）', f => f.startsWith('fossil/')],
  ['5. 地面・岩・背景', f => /^(tile|rock|bg)\//.test(f)],
  ['6. ボタン・枠・バー（画面のデザイン）', f => /^ui\/(btn|dpad|panel|card|unit|title_plate|tray|map|hp_|loupe|timer|clean_|badge|burst|result_rays)/.test(f)],
  ['7. 文字（タイトル・カウント・結果・ふっかつ）', f => /^ui\/(logo|count|result_|revive)/.test(f)],
  ['8. エフェクト', f => /^fx\//.test(f)],
  ['9. アイコン', f => /^(ui|icon)\//.test(f)],
];
// MISSING=1 のときは まだ ゲームに入っていない絵だけ（MISSING_PROMPTS.md / .html）
const MISSING = !!process.env.MISSING;
if (MISSING) { let have = []; try { have = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'art', 'list.json'), 'utf8')); } catch (e) {} const H = new Set(have.map(k => k + '.png')); const keep = out.filter(o => (!H.has(o.file) || REDO.has(o.file)) && !(o.file.startsWith('creature_shiny/') && !H.has(o.file.replace('creature_shiny/', 'creature/')))); out.length = 0; out.push(...keep); }
const OUT_MD = MISSING ? 'MISSING_PROMPTS.md' : 'ART_PROMPTS.md', OUT_HTML = MISSING ? 'MISSING_PROMPTS.html' : 'PROMPTS.html';
const NEW_AREAS = ['desert', 'cave', 'sky'], NEW_SP = new Set(DATA.SPECIES.filter(x => NEW_AREAS.includes(x.home) || x.home === 'event').map(x => x.id));
const isNew = f => { const m = f.match(/^(creature|fossil)\/([a-z0-9]+)\.png$/); if (m) return NEW_SP.has(m[2]); return NEW_AREAS.some(a => f.includes(`/${a}_`) || f === `bg/${a}.png` || f === `chara/boss_${a}.png`); };
// 13. 季節イベント（冬の氷河まつりの はじめの分は 10・11 に入っている）
const EV_SP = new Set(DATA.SPECIES.filter(x => x.home === 'event' && x.id !== 'snowrex').map(x => x.id));
const isEv = f => { const m = f.match(/^(creature|fossil)\/([a-z0-9]+)\.png$/); if (m) return EV_SP.has(m[2]); return /^(chara\/ev_|card\/bg_ev_|ui\/ev_)/.test(f) && !['chara/ev_winter.png', 'card/bg_ev_winter.png', 'ui/ev_winter2026.png'].includes(f); };
const order = [['0. 作り直し（いま ゲームに 入っているのは 仮の絵。できた絵は 同じファイル名で 入れれば 上書きされる）', f => MISSING && REDO.has(f)], ...order0.map(([t, f]) => [t, x => !META_SET.has(x) && !GACHA(x) && !isNew(x) && !x.startsWith('creature_shiny/') && f(x)]), ['10. 新しい機能（ホーム画面アイコン・オープニング・着せかえ・称号・ランキング・ミッション・アジト・イベント）', f => META_SET.has(f) && !isEv(f)],
  ['11. 新しいエリア（さばくの遺跡・やみの大洞くつ・天空の島）とイベント限定キャラ', f => isNew(f) && !isEv(f)],
  ['12. 色ちがい（元の絵を いっしょに見せて たのむ。少しずつでOK。ない分は ゲームが 仮の色で出す）', f => f.startsWith('creature_shiny/')],
  ['13. 季節イベント（限定の恐竜・化石・衣装・特別衣装・カードの背景・バナー）。イベントが 近いものから たのめばOK', f => isEv(f)],
  ['14. 化石ガチャ（ダイヤ・石・演出）', f => GACHA(f)]];
// まだの絵のページでは 季節イベント（13）を 色ちがい（12）より先に（色ちがいは 元の絵が いるので）
// 15. ガチャ限定の恐竜（絵・化石・色ちがい）。ほかの グループには 入れない
const GSP = new Set(DATA.SPECIES.filter(x => x.gacha).map(x => x.id));
const isGsp = f => { const m = f.match(/^(creature|fossil|creature_shiny)\/([a-z0-9_]+)\.png$/); return !!(m && GSP.has(m[2])); };
for (const o of order) { const t = o[1]; o[1] = f => !isGsp(f) && t(f); }
order.push(['16. 強さの★（★1〜★5。1つの★を ゲームが 数だけ ならべる。5枚とも 同じ形で）', f => GSTARF(f)]);
for (const o of order.slice(0, -1)) { const t = o[1]; o[1] = f => !GSTARF(f) && t(f); }
const ONLF = f => ['icon/menu_online.png', 'icon/online_raid.png', 'icon/online_vs.png', 'icon/online_trade.png', 'bg/online.png', 'ui/vs.png', 'fx/raid_aura.png'].includes(f);
const SHOPF = f => /^(book\/|icon\/tool_)/.test(f) || ONLF(f);
for (const o of order) { const t = o[1]; o[1] = f => !SHOPF(f) && t(f); }
order.push(['15. ガチャ限定の恐竜 30体（まず creature の絵 → 化石 → 色ちがいは 元の絵を いっしょに 見せて）', f => isGsp(f)]);
const BTLF = f => /^fx\/(cutin|ult)_/.test(f);
for (const o of order) { const t = o[1]; o[1] = f => !BTLF(f) && t(f); }
order.push(['20. 大技の 演出（カットインの 背景5枚・当たった ときの 大爆発5枚。火・草・水・無・ガチャ限定の 金）', f => BTLF(f)]);
order.push(['18. オンライン（入口の アイコン・へやの 背景・VS・巨大ボスの オーラ）', f => ONLF(f)]);
const PWF = f => /^(creature_evo\/|tile\/under_)/.test(f) || ['bg/under.png', 'bg/evolve.png', 'tile/stairs.png', 'icon/evo_stone.png', 'icon/combo.png'].includes(f);
for (const o of order) { const t = o[1]; o[1] = f => !PWF(f) && t(f); }
const SP12 = new Set(DATA.SPECIES.filter(s => DATA.EVO[s.id].special).map(s => `creature_evo/${s.id}.png`)), REST = f => f.startsWith('creature_evo/') && !SP12.has(f);
order.push(['22. 進化・まぼろしの地層・合体技（アイコン2・背景2・地面4 → 進化した すがた12体。進化は 元の絵を いっしょに 見せて）', f => PWF(f) && !REST(f)]);
order.push(['23. ほかの みんなの 進化した すがた（192体。すきな 恐竜から すこしずつで OK。元の絵を いっしょに 見せて）', REST]);
const PICKF = f => /^gacha\/(logo|bg|enter|machine)_/.test(f);
for (const o of order) { const t = o[1]; o[1] = f => !PICKF(f) && t(f); }
order.push(['24. 属性ピックアップガチャ（ロゴ7・背景7・ガチャの 機械1・登場の 演出4）', f => PICKF(f)]);
const ROOMF = f => /^(deco\/|bg\/room_|bg\/weekly)/.test(f) || ['chara/arena_master.png', 'icon/menu_weekly.png', 'icon/menu_room.png', 'icon/medal_challenge.png'].includes(f);
for (const o of order) { const t = o[1]; o[1] = f => !ROOMF(f) && t(f); }
order.push(['21. 週がわりチャレンジと 展示室（支配人・闘技場・アイコン → 部屋の 背景7枚 → かざり22こ）', f => ROOMF(f)]);
const W2S = new Set(DATA.SPECIES.filter(x => x.wave).map(x => x.id)), isW2 = f => { const m = f.match(/^(creature|fossil|creature_evo)\/([a-z0-9_]+)\.png$/); return !!(m && W2S.has(m[2])); };
for (const o of order) { const t = o[1]; o[1] = f => !isW2(f) && t(f); }
const ELN = { fire: '火', water: '水', leaf: '草', none: '無' }, W2 = (d, el) => f => isW2(f) && f.startsWith(d + '/') && (!el || DATA.species(f.split('/')[1].slice(0, -4)).el === el);
for (const el of ['fire', 'water', 'leaf', 'none']) order.push([`25. 新しい ガチャ限定★5【${ELN[el]}】の すがた 10体`, W2('creature', el)]);
for (const el of ['fire', 'water', 'leaf', 'none']) order.push([`26. 新しい ガチャ限定★5【${ELN[el]}】の 化石 10体（すがたと 化石の 両方が そろうと ゲームに 出る）`, W2('fossil', el)]);
for (const el of ['fire', 'water', 'leaf', 'none']) order.push([`27. 新しい ガチャ限定★5【${ELN[el]}】の 進化した すがた 10体（できあがった すがたの 絵を いっしょに 見せて。あとまわしでOK）`, W2('creature_evo', el)]);
const isGod = f => /^(creature\/m_|ui\/myth_|bg\/myth|ui\/tplate_[45]|icon\/tt_myth)/.test(f); for (const o of order) { const t = o[1]; o[1] = f => !isGod(f) && t(f); }
order.push(['28. 神話ハード（ボス せんようの 神話の恐竜 → 称号の札2枚・マーク1枚）', isGod]);
const NEW2 = ['swamp', 'crater'], NEW2_SP = new Set(DATA.SPECIES.filter(x => NEW2.includes(x.home)).map(x => x.id));
const isNew2 = f => { const m = f.match(/^(creature|fossil)\/([a-z0-9_]+)\.png$/); if (m) return NEW2_SP.has(m[2]); return NEW2.some(a => f.includes(`/${a}_`) || f === `bg/${a}.png` || f === `chara/boss_${a}.png`); };
for (const o of order) { const t = o[1]; o[1] = f => !isNew2(f) && t(f); }
order.push(['19. 新しいエリア2つ（みどりの大湿原・いんせきクレーター）：ボス2人 → 景色（背景・地面・岩）→ 恐竜 → 化石。色ちがいは あとで', f => isNew2(f)]);
order.push(['17. ショップ（道具の アイコン 4枚・技伝授本。本は 1つの 技に 1冊。まず 1冊 作って 形を きめてから、のこりは その本を 見せて 表紙だけ かえてもらう）', f => SHOPF(f)]);
if (MISSING) { const i12 = order.findIndex(o => o[0].startsWith('12.')), i13 = order.findIndex(o => o[0].startsWith('13.')); if (i12 >= 0 && i13 > i12) order.splice(i12, 0, order.splice(i13, 1)[0]); }
const used = new Set();
let md = `# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは \`node tools/art-prompts.js\` で作っています（キャラを増やしたら作り直す）。全部で ${out.length} 枚。

## たのみ方
1. ChatGPT の新しいチャットで、最初にこれを送る：
   > これから子ども向けの化石発掘RPGの絵をたくさん作ってもらいます。全部同じ絵柄でそろえてください。1回に1枚ずつ、指示文どおりに作ってください。背景透明と書いてあるものは必ず透明なPNGにしてください。
2. 「1. まず最初に」の4枚を作ってもらって、絵の感じを決める（気に入らなければここで直してもらう）。
3. あとは同じチャットで、1つずつ指示文をコピーして送る。チャットが長くなって絵柄がずれてきたら、新しいチャットに今までの絵を2〜3枚見本として貼ってから続ける。
4. できた絵は **見出しのファイル名のとおり** に保存して、GitHub の \`art-upload\` ブランチの \`incoming-fossil/\` フォルダに、フォルダ分けのまま入れる（例: \`incoming-fossil/creature/flarex.png\`）。
5. 全部でなくても、できた分だけ入れて「入れた」と言ってくれればゲームに取りこみます。入っていない絵は、今の仮の絵のままで動きます。

## 気をつけること
- 背景透明の絵（キャラ・化石・人・アイコン）は **必ず透明** に。白い背景だと化石の形がわからなくなります。
- 生き物は全部 **右向き**（敵はゲームの中で左右反転します）。
- 化石は「岩から取り出した骨だけ」。岩や地面はゲームが描くので入れない。
- 化石は **1体につき1枚**。左上=頭・右上=胴・左下=しっぽ・右下=足 の4つを、2×2 にならべた絵にしてもらう（ゲームが4つに切り分ける）。4つがくっついたり、まん中の線をまたいだりしていたら作り直してもらう。区切りの線や文字は入れない。
- ボタンと枠は、ゲームが横や縦に **のばして** 使う。飾りは四すみとふちだけにして、まん中は無地にしてもらう。文字は入れない（文字はゲームが上に書く）。
- 枠（\`ui/tray\`・\`ui/map_frame\`）はまん中が透明。まん中が埋まっていたら作り直してもらう。
- 既存のゲームやアニメのキャラに似せない。作品名は書かない。

`;
for (const [title, test] of order) {
  if (MISSING && !out.some(o => !used.has(o.file) && test(o.file))) continue;
  md += `## ${title}\n\n`;
  for (const o of out) if (!used.has(o.file) && test(o.file)) { used.add(o.file); md += `### \`${o.file}\`\n\`\`\`\n${o.prompt}\n\`\`\`\n\n`; }
}
fs.writeFileSync(path.join(__dirname, '..', OUT_MD), md);
console.log(`${OUT_MD}: ${out.length}枚`);

// コピーしやすいページ（PROMPTS.html）。ボタンで指示文をコピー、作った絵にチェック
const groups = [];
const used2 = new Set();
for (const [title, test] of order) groups.push([title, out.filter(o => !used2.has(o.file) && test(o.file) && used2.add(o.file))]);
if (MISSING) for (let i = groups.length - 1; i >= 0; i--) if (!groups[i][1].length) groups.splice(i, 1);
const intro = 'これから子ども向けの化石発掘RPGの絵をたくさん作ってもらいます。全部同じ絵柄でそろえてください。1回に1枚ずつ、指示文どおりに作ってください。背景透明と書いてあるものは必ず透明なPNGにしてください。';
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let html = `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>化石発掘隊 ${MISSING ? 'まだの絵の指示文' : '絵の指示文'}</title><style>
:root{--bg:#f6f1e7;--card:#fff;--ink:#3a2c1c;--sub:#7a6a55;--acc:#c0702a;--ok:#3f8f4a}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.6 system-ui,sans-serif}
header{position:sticky;top:0;background:var(--ink);color:#fff;padding:10px 14px;z-index:2}
header h1{font-size:17px;margin:0}header .bar{height:6px;background:#ffffff33;border-radius:3px;margin-top:6px}header .bar i{display:block;height:100%;background:#f3b24a;border-radius:3px;width:0}
main{max-width:860px;margin:0 auto;padding:14px}
.how{background:var(--card);border-radius:10px;padding:12px 14px;margin-bottom:14px}.how ol{margin:6px 0;padding-left:20px}
h2{font-size:16px;margin:22px 0 8px;border-left:5px solid var(--acc);padding-left:8px}
.p{background:var(--card);border-radius:10px;padding:10px 12px;margin:8px 0;border:2px solid transparent}
.p.done{border-color:var(--ok);opacity:.6}.p.sent{border-color:#e0a020}.p .st{font-size:12px;font-weight:700;color:#b07800}
.batch{position:sticky;top:58px;z-index:1;background:#fff8e8;border:2px solid var(--acc);border-radius:10px;padding:8px 12px;margin-bottom:12px;font-size:14px}
.batch select{font:inherit;padding:2px 6px}.gb{margin:0 0 8px}.gb button{margin-right:6px}
.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.row code{font-weight:700;font-size:14px;flex:1;word-break:break-all}
.p pre{white-space:pre-wrap;font:13px/1.5 ui-monospace,monospace;background:#f3ede2;border-radius:6px;padding:8px;margin:8px 0 0;max-height:7.5em;overflow:auto}
button{font:inherit;font-weight:700;border:0;border-radius:8px;padding:6px 12px;background:var(--acc);color:#fff;cursor:pointer}
button.c2{background:#6b5a45}button.ok{background:var(--ok)}
label{display:flex;align-items:center;gap:4px;color:var(--sub);font-size:13px}
nav{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}nav a{font-size:13px;color:var(--acc)}
</style></head><body><header><h1>${MISSING ? 'まだの絵' : '絵'}の指示文（全${out.length}枚） <span id="cnt"></span></h1><div class="bar"><i id="bar"></i></div></header><main>
<div class="how"><b>たのみ方</b><ol>
<li>ChatGPT の新しいチャットに、最初にこれを送る <button class="c2" data-copy="${esc(intro)}">コピー</button></li>
<li>「1. まず最初に」の4枚で絵の感じを決める</li>
<li>あとは「まとめてコピー」→ ChatGPT に貼って送る（1つずつの「コピー」でもよい）。まとめてコピーした絵には「送った」がつき、次のまとめてコピーでは飛ばす</li>
<li>絵ができたら「作った」にチェック（ゲームに入った絵は最初からチェック済み）</li>
<li>できた絵は <b>見出しのファイル名のとおり</b> に保存して、GitHub の <code>art-upload</code> ブランチの <code>incoming-fossil/</code> に入れる（例: <code>incoming-fossil/fossil/flarex.png</code>）</li>
<li>化石は1体1枚。左上=頭・右上=胴・左下=しっぽ・右下=足。4つがくっついていたら作り直してもらう</li></ol></div>
<div class="batch">まとめる枚数 <select id="bn"><option>3</option><option selected>5</option><option>10</option><option value="999">グループ全部</option></select>
　<button class="c2" id="unsent">「送った」を全部はずす</button></div>
<nav>${groups.map((g, i) => `<a href="#g${i}">${esc(g[0].replace(/（.*/, ''))}</a>`).join('')}</nav>
`;
groups.forEach(([title, list], i) => {
  html += `<h2 id="g${i}">${esc(title)}（${list.length}枚）</h2>\n<div class="gb"><button data-batch="${i}">まだの絵を まとめてコピー</button></div>\n`;
  for (const o of list) html += `<div class="p" data-f="${o.file}" data-g="${i}"><div class="row"><code>${o.file}</code><span class="st"></span><label><input type="checkbox">作った</label><button data-copy="${esc(o.prompt)}">コピー</button></div><pre>${esc(o.prompt)}</pre></div>\n`;
});
let imported = [];
try { imported = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'art', 'list.json'), 'utf8')).map(k => k + '.png'); } catch (e) {}
imported = [...new Set(imported)];
html += `</main><script>
const IMPORTED=${JSON.stringify(imported)};
const KEY='honehone-prompts-done',SKEY='honehone-prompts-sent';let done={},sent={};try{done=JSON.parse(localStorage.getItem(KEY))||{};sent=JSON.parse(localStorage.getItem(SKEY))||{}}catch(e){}
for(const f of IMPORTED)done[f]=1;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done));localStorage.setItem(SKEY,JSON.stringify(sent))}catch(_){}};
const all=[...document.querySelectorAll('.p')];
function upd(){let n=0;for(const p of all){const d=!!done[p.dataset.f],s=!d&&!!sent[p.dataset.f];p.classList.toggle('done',d);p.classList.toggle('sent',s);p.querySelector('.st').textContent=s?'送った':'';p.querySelector('input').checked=d;if(d)n++}
document.getElementById('cnt').textContent='— 作った '+n+' / '+all.length;document.getElementById('bar').style.width=(n/all.length*100)+'%'}
for(const p of all)p.querySelector('input').addEventListener('change',e=>{if(e.target.checked)done[p.dataset.f]=1;else delete done[p.dataset.f];save();upd()});
// まとめてコピー：共通の書き出し（絵柄の説明）は1回だけ書く
function batchText(ps){
  const txt=ps.map(p=>p.querySelector('pre').textContent);
  const sents=txt.map(t=>t.split(/(?<=\\.) /));
  let k=0;while(sents.every(a=>a.length>k+1&&a[k]===sents[0][k]))k++;
  const common=sents[0].slice(0,k).join(' ');
  let out='次の'+ps.length+'枚を、1枚ずつ順番に作ってください。1枚ごとに別の画像にして、それぞれの画像の前に【番号】とファイル名を書いてください。1回で全部作れなければ、作れたところまでで止めて「つづき」と言われたら続きを作ってください。\\n\\n';
  if(common)out+='【全部に共通】'+common+'\\n\\n';
  ps.forEach((p,i)=>{out+='【'+(i+1)+'】'+p.dataset.f+'\\n'+sents[i].slice(k).join(' ')+'\\n\\n'});
  return out.trim();
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-batch]');if(!b)return;
  const n=+document.getElementById('bn').value;
  const ps=all.filter(p=>p.dataset.g===b.dataset.batch&&!done[p.dataset.f]&&!sent[p.dataset.f]).slice(0,n);
  if(!ps.length){b.textContent='このグループは もうない！';setTimeout(()=>b.textContent='まだの絵を まとめてコピー',1500);return}
  const t=batchText(ps);
  const fin=ok=>{if(ok){for(const p of ps)sent[p.dataset.f]=1;save();upd()}b.textContent=ok?ps.length+'枚コピーした！':'コピーできない…';setTimeout(()=>b.textContent='まだの絵を まとめてコピー',1500)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>fin(true),()=>fin(fallback(t)));else fin(fallback(t));
});
document.getElementById('unsent').onclick=()=>{sent={};save();upd()};
function fallback(t){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-copy]');if(!b)return;const t=b.dataset.copy;
const fin=ok=>{const o=b.textContent;b.textContent=ok?'コピーした！':'コピーできない…';b.classList.add('ok');setTimeout(()=>{b.textContent=o;b.classList.remove('ok')},1200)};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>fin(true),()=>fin(fallback(t)));else fin(fallback(t))});
upd();
</script></body></html>
`;
fs.writeFileSync(path.join(__dirname, '..', OUT_HTML), html);
console.log(OUT_HTML + ' も作った');
