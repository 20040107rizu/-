// ショップの 絵（道具の アイコン・技伝授本）の 指示文。art-prompts.js から よぶ
const DATA = require('../js/data.js');
module.exports = (add, STYLE) => {
  // ---------- 道具 ----------
  const TOOL = {
    drill: 'A chunky handheld fossil-cleaning power drill: orange-and-brass body, a short sharp silver drill bit, a small glowing blue power light, a few dust specks flying from the tip.',
    hammer: 'A sturdy paleontologist rock hammer: polished steel head with one flat face and one pointed pick end, a wooden handle wrapped with brown leather grip tape.',
    time: 'A brass pocket stopwatch with a big clear face and a bright green "+" sparkle next to it (more cleaning time), a small bone-shaped charm hanging from its chain. No numbers on the face, just simple tick marks.',
    radar: 'A handheld fossil radar device: a round green glowing screen with circular wave rings and one bright blip, a short antenna on top, sturdy orange casing with brass bolts.',
  };
  for (const [k, v] of Object.entries(TOOL)) add(`icon/tool_${k}.png`, `${STYLE.icon} Shop item icon for a digging tool. ${v}`);

  // ---------- 技伝授本（1つの 技に 1冊）----------
  // 表紙の 色＝属性、かざり＝強さ。表紙の まん中の マーク＝技の 中身
  const COVER = {
    fire: 'deep crimson-red leather cover with orange flame-pattern embossing',
    leaf: 'forest-green leather cover with leafy vine embossing',
    water: 'ocean-blue leather cover with wave-pattern embossing',
    none: 'warm brown leather cover with stone-and-bone pattern embossing',
  };
  const TIER = [
    'Common book: simple, a little worn, plain metal corner caps.',
    'Uncommon book: clean, silver corner caps and a silver clasp.',
    'Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem.',
    'Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop.',
  ];
  const tier = m => { const v = m.kind === 'atk' || m.kind === 'heal' ? m.pow * (m.all ? 1.6 : 1) : 30; return v >= 80 ? 3 : v >= 58 ? 2 : v >= 38 ? 1 : 0; };
  // 表紙の まん中の マーク（技ごと）
  const EMB = {
    bite: 'a pair of sharp white fangs', tackle: 'a dinosaur shoulder slamming forward with impact lines', peck: 'a pointed beak tapping with small impact marks',
    flameFang: 'fangs wrapped in orange flames', lavaRoar: 'a roaring dinosaur head breathing a wide wave of magma', infernoRex: 'a giant blazing explosion of fire in the shape of a T-rex head',
    emberPlates: 'glowing hot back plates throwing sparks', heatGuard: 'a round shield made of shimmering heat', meteorTail: 'a tail swinging a flaming meteor',
    vineWhip: 'a curling green vine whip', hornRush: 'three sharp horns charging forward', leafStorm: 'a swirling tornado of sharp leaves',
    forestHeal: 'a glowing tree with soft green healing light and plus marks', clawSlash: 'three green claw-slash marks', shellGuard: 'a sturdy hexagon-plated turtle shell',
    clubTail: 'a heavy bone tail club with dizzy stars', longNeck: 'a long-necked dinosaur striking forward', aquaJet: 'a fast jet of water shooting forward',
    tidalWave: 'a huge curling tidal wave', deepBite: 'giant deep-sea jaws rising from dark water', spiralHeal: 'a glowing blue spiral spring of healing water',
    inkCloud: 'a dark ink cloud with dizzy swirl marks', skyDive: 'a winged reptile diving down from the sky', iceTusk: 'two frosty ice tusks',
    stomp: 'a giant footprint cracking the ground', saberFang: 'two long curved saber teeth gleaming', pounce: 'a leaping predator silhouette with speed lines',
    curlUp: 'a creature curled up into a ball', tinyCheer: 'small cheering hands with hearts and sparkles', greatForest: 'an angry giant ancient tree with glowing eyes and swinging branches',
    emberShot: 'a few small fiery embers flying forward', blazeCharge: 'a dinosaur charging forward wrapped in flames', flameWall: 'a tall wall of protective flames',
    scorchBreath: 'a puff of searing orange breath with heat waves', heatWave: 'wide waves of scorching heat spreading out', volcanoBurst: 'an erupting volcano blasting a huge column of lava and fire',
    seedShot: 'a rapid stream of seeds shooting forward', thornCharge: 'a charging silhouette covered in sharp thorns', pollenSleep: 'a drowsy flower releasing glowing pollen and "zzz"-like swirls (no letters)',
    bloomHeal: 'a blooming pink flower with soft healing light and plus marks', verdantStorm: 'a giant green cyclone full of leaves and petals', worldTree: 'a colossal world tree with roots smashing down and golden light',
    bubbleShot: 'a shower of shiny bubbles', torrent: 'a raging river torrent crashing forward', frostBreath: 'an icy blue breath with snowflakes and frozen crystals',
    tideHeal: 'a gentle glowing tide with seashells and plus marks', maelstrom: 'a huge swirling whirlpool', abyssCrush: 'a gigantic dark wave from the abyss with glowing deep-sea eyes',
    headbutt: 'a hard dome head with a big impact star', ironGuard: 'a heavy iron shield with rivets', roar: 'a roaring mouth with big shock-wave rings',
    blazeRush: 'a fiery body slam with flame trails', warmLight: 'a warm sun-like glow with soft rays and plus marks', sunBurst: 'a blazing miniature sun exploding with solar flares',
    waterGun: 'a strong squirt of water', hydroTail: 'a tail swinging a big splash of water', bubbleHeal: 'healing bubbles with plus marks floating up',
    abyssWave: 'a dark spiraling vortex from the deep sea', thornSpear: 'a sharp spear made of twisted thorny vines', pollenMist: 'a yellow cloud of pollen with dizzy swirls',
    leafGuard: 'a big leaf held up like a shield', gaiaForce: 'the earth erupting with roots and green energy', rockThrow: 'a boulder flying forward',
    sandCloud: 'a thick cloud of sand with dizzy swirls', thickFur: 'a fluffy thick fur coat shield', boneCrush: 'a giant bone smashing down with a shockwave',
        boneBoomerang: 'a spinning bone boomerang with motion arcs', quake: 'the ground splitting apart with a big earthquake crack', ancientPower: 'a glowing ancient fossil sigil radiating golden primal energy',
  };
  // 恐竜の 限定技（sig_・1体だけの 技）は 本に しない
  const users = {}; for (const sp of DATA.SPECIES) for (const k of sp.moves) users[k] = (users[k] || 0) + 1;
  for (const [id, m] of Object.entries(DATA.MOVES)) {
    if (/^(evo_|combo_)/.test(id)) continue;
    if (id.startsWith('sig_') || users[id] === 1) continue;
    const e = EMB[id];
    if (!e) throw new Error('本の マークが ない: ' + id);
    add(`book/${id}.png`, `${STYLE.icon} A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ${COVER[m.el || 'none']}. On the front cover, a large embossed emblem showing ${e}. ${TIER[tier(m)]} All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.`);
  }
};
