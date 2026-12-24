// 週がわりチャレンジと 展示室の 絵の 指示文。art-prompts.js から よぶ
module.exports = (add, STYLE) => {
  add('chara/arena_master.png', `${STYLE.person} The cheerful owner of a dinosaur challenge arena: a sturdy middle-aged person with a big curled orange moustache, a tall ringmaster hat decorated with a small ammonite fossil, a red-and-gold ringmaster coat over explorer clothes, white gloves, one arm raised high as if announcing a match, the other hand holding a rolled paper with rules. Confident friendly grin.`);
  add('bg/weekly.png', `${STYLE.bg} Scene: inside a round stone challenge arena for dinosaurs at sunset, seen from the arena floor: curved spectator stands with colorful plain banners and lanterns, big fossil bones built into the stone gate at the back, warm orange light, sand floor. No people, no letters on the banners.`);
  add('icon/menu_weekly.png', `${STYLE.icon} Menu button icon for a weekly challenge: a round wooden shield with a dinosaur claw mark, two crossed bone clubs behind it, and a small golden star on top.`);
  add('icon/menu_room.png', `${STYLE.icon} Menu button icon for a personal exhibition room: a small museum building front with columns, with a cute dinosaur peeking out of the entrance between two red ropes.`);
  add('icon/medal_challenge.png', `${STYLE.icon} A challenge medal: a round shiny gold medal with a dinosaur footprint embossed in the middle, hanging from a short red-and-orange ribbon.`);
  const ROOM = `${STYLE.bg} This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene:`;
  add('bg/room_jungle.png', `${ROOM} a jungle greenhouse museum: a tall curved glass wall with sunbeams, giant ferns, hanging vines and tropical flowers, a small waterfall in the back wall; floor of mossy flat stone tiles.`);
  add('bg/room_aqua.png', `${ROOM} an undersea aquarium tunnel museum: a huge curved glass wall showing blue ocean, coral, light rays and small simple fish far away; floor of smooth pale blue tiles with soft water-light ripples.`);
  add('bg/room_lava.png', `${ROOM} a museum hall inside a volcano cave: dark red-brown rock walls with glowing orange lava falls behind thick safety glass, metal lamps; floor of flat dark basalt slabs with a faint warm glow. Exciting but not scary.`);
  add('bg/room_ice.png', `${ROOM} an ice palace museum: sparkling light-blue ice columns and arched windows, an aurora outside, hanging crystal icicle lamps; floor of smooth snowy white-blue ice tiles.`);
  add('bg/room_night.png', `${ROOM} the island museum at night: tall dark wooden walls, arched windows with a full moon and stars, warm small wall lamps, a big fossil ammonite relief on the wall; floor of polished dark wood with soft moonlight.`);
  add('bg/room_space.png', `${ROOM} a starry planetarium dome museum: a huge dome wall showing a colorful galaxy, planets and shooting stars, brass astronomy machines at the edges; floor of deep navy tiles with thin gold constellation lines.`);
  add('bg/room_palace.png', `${ROOM} the most luxurious royal golden hall: white marble and gold walls with large dinosaur relief carvings, red velvet curtains, a giant crystal chandelier; floor of shiny cream marble with a gold border.`);
  const DECO = `Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object:`;
  const D = {
    rope: 'a museum rope barrier: two short brass posts with round tops, joined by one thick curved red velvet rope.',
    plant: 'a large prehistoric leafy plant with big glossy green leaves in a round clay pot decorated with a footprint.',
    ammonite: 'a large spiral ammonite fossil displayed on a small dark-wood museum stand.',
    bench: 'a sturdy wooden museum bench with legs shaped like dinosaur feet.',
    lamp: 'a tall standing museum spotlight with a brass pole and a warm glowing lamp head pointing down to the side.',
    sign: 'a wooden information board on a post, with a blank cream-colored paper and a small dinosaur footprint picture, no writing.',
    globe: 'a large antique globe on a carved wooden stand with a brass ring, showing ancient continents.',
    telescope: 'a brass telescope on a wooden tripod, pointing up to the right.',
    books: 'a wide low bookshelf filled with colorful old books, a small fossil and a magnifying glass on top.',
    rug: 'a wide oval rug lying flat on the floor in perspective (much wider than tall), warm red with a golden border and one big dinosaur footprint in the center.',
    nest: 'a round nest of straw and twigs with three big spotted dinosaur eggs, one egg with a tiny crack.',
    skull: 'a big friendly tyrannosaurus skull fossil on a museum pedestal, ivory bone color, not scary.',
    amber: 'a small table lamp made of a glowing orange amber stone with a tiny prehistoric leaf inside, on a brass base.',
    crystal: 'a cluster of tall glowing blue and purple crystals growing from a grey rock.',
    aquarium: 'a rectangular aquarium on a wooden stand, clear blue water, with a small cute armored ancient fish, water plants and bubbles.',
    volcano: 'a tabletop volcano model on a round wooden base, a little orange lava on the slopes and a small puff of white smoke.',
    fountain: 'a round white stone fountain with a cute long-necked dinosaur statue in the center spraying water from its mouth.',
    chest: 'an open wooden treasure chest with brass corners, full of glowing gems, gold coins and small fossils.',
    meteor: 'a mysterious meteorite chunk with glowing violet cracks, floating slightly above a round metal display base with a soft purple light.',
    flag: 'a champion flag: a tall golden pole with a dinosaur-head top and a waving red banner with a gold star and a gold fringe.',
    trophy: 'a big shining gold trophy cup with two handles shaped like dinosaur tails and a red gem in the center, on a black base.',
    goldrex: 'a majestic solid-gold tyrannosaurus statue, full body, facing right, mouth open in a proud roar, on a black marble pedestal with gold trim, shiny highlights.',
  };
  for (const [k, look] of Object.entries(D)) add(`deco/${k}.png`, `${DECO} ${look}`);
};
