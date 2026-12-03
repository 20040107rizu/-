#!/usr/bin/env node
// js/data.js を読んで、ChatGPT に送る絵の指示文を ART_PROMPTS.md に書き出す
//   node tools/art-prompts.js
const fs = require('fs');
const path = require('path');
const DATA = require('../js/data.js');

const STYLE = {
  creature: 'Game character illustration for a kids\' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame.',
  fossil: 'Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text.',
  person: 'Game character illustration for a kids\' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text.',
  tile: 'Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency).',
  bg: 'Background illustration for a kids\' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top.',
  icon: 'Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text.',
};

// 骨のない生き物は部位の説明を変える
const PART_LOOK = {
  default: {
    head: 'the fossil SKULL with the lower jaw and teeth (eye socket holes visible)',
    body: 'a fossil RIB CAGE section attached to a piece of the backbone',
    tail: 'a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip',
    legs: 'a fossil LEG: thigh bone, shin bone and foot bones with claws, connected',
  },
  aquaptera: { legs: 'a fossil WING bone: the long arm and finger bones of a pterosaur wing, connected' },
  wavemosa: { legs: 'a fossil FLIPPER: the paddle-shaped bones of a marine reptile flipper' },
  tundramammo: { head: 'the fossil SKULL with two long curved TUSKS', body: 'a fossil RIB CAGE section attached to a piece of the backbone of a big mammal' },
  kibasmilo: { head: 'the fossil SKULL of a saber-toothed cat with its two very long fangs' },
  greenceratops: { head: 'the fossil SKULL with three horns and the big bony frill' },
  clubankylo: { tail: 'a fossil TAIL ending in a big round bony club' },
  emberstego: { body: 'a fossil backbone section with two big diamond-shaped back plates' },
  magmaspino: { body: 'a fossil backbone section with very tall sail spines' },
  spiralmonite: {
    head: 'the fossilized OPENING (front) part of a spiral ammonite shell, with ridges',
    body: 'the fossilized MIDDLE spiral of an ammonite shell, pearly with ridges',
    tail: 'the small fossilized CENTER COIL of an ammonite shell',
    legs: 'a fossil slab piece showing small TENTACLE imprints, cut out along its outline',
  },
  trilobee: {
    head: 'the fossilized HEAD SHIELD of a trilobite with two eye bumps',
    body: 'the fossilized THORAX of a trilobite: a row of segmented shell plates',
    tail: 'the fossilized round TAIL SHIELD of a trilobite',
    legs: 'a set of tiny fossilized trilobite LEGS lined up',
  },
};

const BOSS_LOOK = {
  forest: 'a tall young man, leader of a gang of fossil thieves, green bandana, vest with bone-shaped buttons, holding a big shovel over his shoulder, confident grin',
  coast: 'a cool young woman, leader of a gang of fossil thieves, sailor-style coat in navy with bone-shaped buttons, goggles on her head, holding a harpoon-shaped digging tool, smug smile',
  volcano: 'a big muscular man, leader of a gang of fossil thieves, heat-proof red armor, a giant pickaxe, a bone-shaped mask pushed up on his forehead, loud laughing face',
  glacier: 'the boss of a gang of fossil thieves, a tall mysterious man in a long purple coat with a fur collar, a cane topped with a fake crystal skull, a monocle, theatrical villain pose (not scary, kid-friendly)',
};

const out = [];
const add = (file, prompt) => out.push({ file, prompt });

add('chara/player.png', `${STYLE.person} The hero: a cheerful 11-year-old kid fossil hunter with an orange explorer vest with many pockets, a yellow mining helmet with a lamp, a small pickaxe on the belt, short brown hair, big energetic smile. Gender-neutral look.`);
add('chara/professor.png', `${STYLE.person} The museum director: a kind old scientist with a big white mustache, round glasses, a long white lab coat over a brown sweater, holding a big magnifying glass, happy expression.`);
add('chara/rival.png', `${STYLE.person} A grunt of a comical gang of fossil thieves: dark purple jumpsuit, a cloth mask with a white bone pattern, a sack on the back, holding a small shovel, sneaky but funny pose (kid-friendly, not scary).`);
for (const a of DATA.AREAS) add(`chara/boss_${a.id}.png`, `${STYLE.person} ${BOSS_LOOK[a.id]}.`);

for (const s of DATA.SPECIES) {
  add(`creature/${s.id}.png`, `${STYLE.creature} The creature: ${s.look}. Element feel: ${{ fire: 'fire (warm reds and oranges)', leaf: 'nature (greens)', water: 'water (blues)', none: 'earthy natural colors' }[s.el]}. ${s.rare >= 4 ? 'This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.' : ''}`.trim());
}
for (const s of DATA.SPECIES) for (const p of DATA.PART_ORDER) {
  const look = (PART_LOOK[s.id] || {})[p] || PART_LOOK.default[p];
  add(`fossil/${s.id}_${p}.png`, `${STYLE.fossil} The fossil: ${look}, from ${s.look.replace(/ with .*/, '')}. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.`);
}

const AREA_LOOK = {
  forest: { ground: 'soft grass with small clovers and a few tiny flowers', block: 'a round dense bush/tree crown seen from above, filling the tile', rock: 'mossy brown sandstone', bg: 'a deep, friendly ancient forest with giant ferns, mossy rocks and sunbeams, a dig site with wooden stakes and rope in the foreground' },
  coast: { ground: 'light beach sand with small shells and pebbles', block: 'a big blue-gray coastal boulder with a little seaweed, filling the tile', rock: 'layered gray-beige coastal sedimentary rock', bg: 'a sunny sea cliff coast with striped rock layers, waves, seagulls far away, a dig site on the sand in the foreground' },
  volcano: { ground: 'dark volcanic ash ground with small glowing cracks', block: 'a black jagged lava rock with faint orange glowing veins, filling the tile', rock: 'dark reddish volcanic rock with tiny glowing specks', bg: 'a volcano area with a smoking volcano in the distance, red sky, cooled lava fields and a dig site with heat-proof equipment in the foreground (bright and adventurous, not scary)' },
  glacier: { ground: 'packed snow with light blue shadows and small ice sparkles', block: 'a big chunk of clear blue ice, filling the tile', rock: 'frozen gray permafrost rock with ice crystals', bg: 'a sparkling glacier valley with blue ice walls, snow, northern lights in the sky and a dig site in the foreground' },
};
for (const a of DATA.AREAS) {
  const L = AREA_LOOK[a.id];
  add(`tile/${a.id}_ground.png`, `${STYLE.tile} Walkable ground of the "${a.id}" area: ${L.ground}.`);
  add(`tile/${a.id}_block.png`, `${STYLE.tile} An obstacle tile of the "${a.id}" area: ${L.block}. Put the same ground as the walkable tile (${L.ground}) around its edges so it fits next to the ground tile.`);
  add(`rock/${a.id}.png`, `Seamless texture of ${L.rock}, as a solid block of rock that a fossil is buried in, seen straight from the front, bright cel-shaded game style, medium-light value so the game can darken it. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.`);
  add(`bg/${a.id}.png`, `${STYLE.bg} Scene: ${L.bg}.`);
}
add('bg/title.png', `${STYLE.bg} Title screen: a sunny island seen from a hill, with a museum building with a big dinosaur skeleton silhouette on its roof sign, dig sites, a volcano and a glacier far away, bright blue sky. Leave the upper third simpler for the logo.`);
add('bg/museum.png', `${STYLE.bg} Inside a cozy natural history museum lab: a huge dinosaur skeleton on display in the back, wooden shelves with fossils, a big round revival machine with glowing glass tubes, warm lights.`);
add('ui/logo.png', 'Game title logo that says "ホネホネ発掘隊" in big, chunky, rounded Japanese letters, warm ivory and orange colors with a thick dark-brown outline, decorated with a small bone and a pickaxe, playful adventure feel. Wide logo on a fully transparent background, 1536x1024. Only the logo, nothing else. (If the Japanese letters come out wrong, make it again; the letters must be exactly ホネホネ発掘隊.)');
add('icon/hammer.png', `${STYLE.icon} A sturdy geology rock hammer with a wooden handle.`);
add('icon/drill.png', `${STYLE.icon} A small handheld fossil-cleaning drill, yellow and gray, with a thin bit.`);
add('icon/radar.png', `${STYLE.icon} A handheld fossil radar device with a round green screen and a little antenna.`);
add('icon/gold.png', `${STYLE.icon} A shiny gold coin with a small bone mark on it.`);
add('icon/rock.png', `${STYLE.icon} A round brown rock with a hint of a fossil bone sticking out.`);

const order = [
  ['1. まず最初に（絵の感じを決める3枚）', f => ['creature/flarex.png', 'fossil/flarex_head.png', 'chara/player.png'].includes(f)],
  ['2. キャラ（ふっかつした生き物）', f => f.startsWith('creature/')],
  ['3. 人', f => f.startsWith('chara/')],
  ['4. 化石（クリーニングで出てくる絵）', f => f.startsWith('fossil/')],
  ['5. 地面・岩・背景', f => /^(tile|rock|bg)\//.test(f)],
  ['6. タイトル・アイコン', f => /^(ui|icon)\//.test(f)],
];
const used = new Set();
let md = `# ホネホネ発掘隊 — 絵の指示文（ChatGPT用）

このファイルは \`node tools/art-prompts.js\` で作っています（キャラを増やしたら作り直す）。全部で ${out.length} 枚。

## たのみ方
1. ChatGPT の新しいチャットで、最初にこれを送る：
   > これから子ども向けの化石発掘RPGの絵をたくさん作ってもらいます。全部同じ絵柄でそろえてください。1回に1枚ずつ、指示文どおりに作ってください。背景透明と書いてあるものは必ず透明なPNGにしてください。
2. 「1. まず最初に」の3枚を作ってもらって、絵の感じを決める（気に入らなければここで直してもらう）。
3. あとは同じチャットで、1つずつ指示文をコピーして送る。チャットが長くなって絵柄がずれてきたら、新しいチャットに今までの絵を2〜3枚見本として貼ってから続ける。
4. できた絵は **見出しのファイル名のとおり** に保存して、GitHub の \`art-upload\` ブランチの \`incoming-fossil/\` フォルダに、フォルダ分けのまま入れる（例: \`incoming-fossil/creature/flarex.png\`）。
5. 全部でなくても、できた分だけ入れて「入れた」と言ってくれればゲームに取りこみます。入っていない絵は、今の仮の絵のままで動きます。

## 気をつけること
- 背景透明の絵（キャラ・化石・人・アイコン）は **必ず透明** に。白い背景だと化石の形がわからなくなります。
- 生き物は全部 **右向き**（敵はゲームの中で左右反転します）。
- 化石は「岩から取り出した骨だけ」。岩や地面はゲームが描くので入れない。
- 既存のゲームやアニメのキャラに似せない。作品名は書かない。

`;
for (const [title, test] of order) {
  md += `## ${title}\n\n`;
  for (const o of out) if (!used.has(o.file) && test(o.file)) { used.add(o.file); md += `### \`${o.file}\`\n\`\`\`\n${o.prompt}\n\`\`\`\n\n`; }
}
fs.writeFileSync(path.join(__dirname, '..', 'ART_PROMPTS.md'), md);
console.log(`ART_PROMPTS.md: ${out.length}枚`);
