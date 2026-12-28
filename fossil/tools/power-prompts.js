// 進化した すがた・まぼろしの地層・合体技の 絵の 指示文。art-prompts.js から よぶ
module.exports = (add, STYLE, DATA) => {
  add('icon/evo_stone.png', `${STYLE.icon} "Ancient stone", an evolution item: a palm-sized polished oval stone, deep violet with a golden spiral ammonite glowing inside, thin gold cracks of light and a few tiny sparkles.`);
  add('icon/combo.png', `${STYLE.icon} Team-up attack icon: two dinosaur claws (one red-orange, one green) crossing in an X with a bright golden star burst in the center.`);
  add('bg/under.png', `${STYLE.bg} Scene: a mysterious huge underground cavern, a lost layer of the earth: violet and deep blue rock walls with glowing purple crystals, giant dinosaur skeletons half buried in the walls, old stone stairs coming down from a small light far above. Mysterious and exciting, not scary.`);
  add('tile/under_ground.png', `${STYLE.tile} Underground cavern floor: flat dark violet-grey stone with small faint cracks and a few tiny fossil shells. Medium brightness, low contrast, so that characters on top stay readable.`);
  add('tile/under_block.png', `${STYLE.tile} Impassable underground rock block: a chunky dark purple rock with two or three glowing violet crystals, clearly brighter edges so it reads as a wall next to a flat dark violet floor.`);
  add('tile/under_dug.png', `${STYLE.tile} The same flat dark violet-grey stone floor as the underground cavern floor, with a shallow round dug-out hole and a little loose dirt in the center.`);
  add('tile/stairs.png', `${STYLE.tile} One single tile (does not need to repeat): a square stone hole in the ground with old stone stairs going down into darkness, soft violet light shining from below, a carved stone frame with small ammonite patterns.`);
  add('bg/evolve.png', `${STYLE.bg} Scene for an evolution ceremony: an ancient round stone altar surrounded by tall stone pillars with glowing golden fossil carvings, swirling violet and gold energy and tiny stars rising into a dark purple sky. Keep the CENTER empty and softly glowing, because a creature is placed there by the game.`);
  // 進化：もとの絵を いっしょに 見せて たのむ
  const EVO = {
    flarex: 'a crown of real flames on the head, a mane of fire along the spine and tail, black volcanic armor plates with bright molten cracks',
    magmaspino: 'a gigantic sail made of flowing lava with golden bone frames, obsidian shoulder armor, lava dripping from the claws',
    meteorex: 'burning meteor rocks floating around the body, a chest core shining like a small star, a long comet tail of golden and violet light',
    wavemosa: 'ocean waves flowing along the back like a cape, pearl-white armor scales with gold edges, two extra long glowing fins',
    kronoking: 'a golden sea-king crown crest, massive armored jaws, swirling water rings around the flippers',
    leviathan: 'ancient coral and gold armor growing on the head and back, glowing blue rune-like stripes, small whirlpools under the fins',
    scythetheri: 'enormous crystal-green scythe claws, a cape of giant leaves and golden feathers, a flower crown',
    verdantgiga: 'huge emerald crystal spikes on the back and tail, golden vines wrapped around the limbs like armor, bright glowing eyes',
    skyargent: 'large leaf wings spreading from the shoulders, small floating islands with trees around the neck, a golden halo of clouds',
    kibasmilo: 'extremely long ice-crystal saber fangs, a big white-and-gold mane, frost armor on the front legs',
    terratitan: 'a whole mountain range with golden peaks on its back, ancient stone temple pillars growing from the shoulders, glowing amber cracks',
    mysterysaur: 'a big glowing golden question-mark-shaped crest, galaxy patterns between the shining skeleton markings, floating puzzle-like star symbols around it',
  };
  // ほかの みんな：属性ごとの かざりを、恐竜ごとに ずらして えらぶ
  const MORE = {
    fire: ['a mane of real flames along the spine and tail', 'volcanic rock armor with glowing molten cracks', 'a golden sun-shaped crest and floating embers', 'glowing lava stripes and larger blazing horns, spikes or claws'],
    water: ['flowing water ribbons swirling around the body', 'pearl-white armor scales with gold edges', 'an ancient coral crown and glowing blue stripes', 'larger shining translucent fins or frills and floating water drops'],
    leaf: ['a cape of giant leaves and golden vines', 'emerald crystal spikes on the back and tail', 'a crown of glowing flowers and floating petals', 'ancient tree-bark armor with softly glowing green cracks'],
    none: ['golden ancient stone armor with ammonite carvings', 'glowing amber crystals growing on the back', 'shining fossil-pattern markings and a larger golden crest', 'floating carved stones and warm golden light around the body'],
  };
  DATA.SPECIES.forEach((s, i) => { if (!EVO[s.id] && !s.wave) { const m = MORE[s.el] || MORE.none; EVO[s.id] = `${m[i % 4]}, and ${m[(i + 1 + (i >> 2) % 3) % 4]}`; } });
  for (const [id, more] of Object.entries(EVO)) {
    const s = DATA.species(id);
    add(`creature_evo/${id}.png`, `${STYLE.creature} This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/${id}.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: ${s.look}. New evolved features: ${more}. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.`);
  }
};
