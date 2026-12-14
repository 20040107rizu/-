// 大技の カットインと 当たった ときの 大きな 爆発（属性ごと＋ガチャ限定の 金）
module.exports = (add, STYLE) => {
  const EL = {
    fire: 'FIRE: roaring orange-red flames, embers and heat shimmer, colors from deep red to bright yellow-orange',
    leaf: 'NATURE: swirling bright green leaves, glowing vines and light green energy, colors from deep green to lime',
    water: 'WATER: crashing waves, splashes and bubbles with blue energy light, colors from deep blue to aqua',
    none: 'EARTH/POWER: flying rock chunks, dust clouds and cream-white shock energy, colors from warm brown to cream',
    gold: 'LEGENDARY GOLD: radiant golden light, sparkling stars, golden rays and tiny diamond glints, colors from amber to white-gold, the most luxurious and special version',
  };
  for (const [k, look] of Object.entries(EL)) {
    add(`fx/cutin_${k}.png`, `Game visual effect background for a kids' fossil-digging adventure RPG, bright cel-shaded anime style with bold clean shapes. A dramatic "special move cut-in" BACKGROUND BAND: strong diagonal speed lines rushing from left to right, energy streaks and a bright glow in the middle, themed ${look}. It is only the background behind a creature (the game puts the creature and the move name on top), so NO creatures, NO characters, NO text, NO letters. Keep the left third and the right half a little calmer and brighter so a creature and big letters stay readable. Wide image 1536x1024, fills the whole image edge to edge (no transparency).`);
    add(`fx/ult_${k}.png`, `${STYLE.fx} A HUGE special-move impact explosion seen from the front: a round burst with a bright white core, strong radiating rays and flying particles, themed ${look}. Powerful and exciting but not scary, no smoke skull shapes. The burst fills about 80% of the image.`);
  }
};
