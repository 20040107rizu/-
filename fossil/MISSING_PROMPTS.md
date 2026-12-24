# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 34 枚。

## たのみ方
1. ChatGPT の新しいチャットで、最初にこれを送る：
   > これから子ども向けの化石発掘RPGの絵をたくさん作ってもらいます。全部同じ絵柄でそろえてください。1回に1枚ずつ、指示文どおりに作ってください。背景透明と書いてあるものは必ず透明なPNGにしてください。
2. 「1. まず最初に」の4枚を作ってもらって、絵の感じを決める（気に入らなければここで直してもらう）。
3. あとは同じチャットで、1つずつ指示文をコピーして送る。チャットが長くなって絵柄がずれてきたら、新しいチャットに今までの絵を2〜3枚見本として貼ってから続ける。
4. できた絵は **見出しのファイル名のとおり** に保存して、GitHub の `art-upload` ブランチの `incoming-fossil/` フォルダに、フォルダ分けのまま入れる（例: `incoming-fossil/creature/flarex.png`）。
5. 全部でなくても、できた分だけ入れて「入れた」と言ってくれればゲームに取りこみます。入っていない絵は、今の仮の絵のままで動きます。

## 気をつけること
- 背景透明の絵（キャラ・化石・人・アイコン）は **必ず透明** に。白い背景だと化石の形がわからなくなります。
- 生き物は全部 **右向き**（敵はゲームの中で左右反転します）。
- 化石は「岩から取り出した骨だけ」。岩や地面はゲームが描くので入れない。
- 化石は **1体につき1枚**。左上=頭・右上=胴・左下=しっぽ・右下=足 の4つを、2×2 にならべた絵にしてもらう（ゲームが4つに切り分ける）。4つがくっついたり、まん中の線をまたいだりしていたら作り直してもらう。区切りの線や文字は入れない。
- ボタンと枠は、ゲームが横や縦に **のばして** 使う。飾りは四すみとふちだけにして、まん中は無地にしてもらう。文字は入れない（文字はゲームが上に書く）。
- 枠（`ui/tray`・`ui/map_frame`）はまん中が透明。まん中が埋まっていたら作り直してもらう。
- 既存のゲームやアニメのキャラに似せない。作品名は書かない。

## 21. 週がわりチャレンジと 展示室（支配人・闘技場・アイコン → 部屋の 背景7枚 → かざり22こ）

### `chara/arena_master.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The cheerful owner of a dinosaur challenge arena: a sturdy middle-aged person with a big curled orange moustache, a tall ringmaster hat decorated with a small ammonite fossil, a red-and-gold ringmaster coat over explorer clothes, white gloves, one arm raised high as if announcing a match, the other hand holding a rolled paper with rules. Confident friendly grin.
```

### `bg/weekly.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: inside a round stone challenge arena for dinosaurs at sunset, seen from the arena floor: curved spectator stands with colorful plain banners and lanterns, big fossil bones built into the stone gate at the back, warm orange light, sand floor. No people, no letters on the banners.
```

### `icon/menu_weekly.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Menu button icon for a weekly challenge: a round wooden shield with a dinosaur claw mark, two crossed bone clubs behind it, and a small golden star on top.
```

### `icon/menu_room.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Menu button icon for a personal exhibition room: a small museum building front with columns, with a cute dinosaur peeking out of the entrance between two red ropes.
```

### `icon/medal_challenge.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A challenge medal: a round shiny gold medal with a dinosaur footprint embossed in the middle, hanging from a short red-and-orange ribbon.
```

### `bg/room_jungle.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: a jungle greenhouse museum: a tall curved glass wall with sunbeams, giant ferns, hanging vines and tropical flowers, a small waterfall in the back wall; floor of mossy flat stone tiles.
```

### `bg/room_aqua.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: an undersea aquarium tunnel museum: a huge curved glass wall showing blue ocean, coral, light rays and small simple fish far away; floor of smooth pale blue tiles with soft water-light ripples.
```

### `bg/room_lava.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: a museum hall inside a volcano cave: dark red-brown rock walls with glowing orange lava falls behind thick safety glass, metal lamps; floor of flat dark basalt slabs with a faint warm glow. Exciting but not scary.
```

### `bg/room_ice.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: an ice palace museum: sparkling light-blue ice columns and arched windows, an aurora outside, hanging crystal icicle lamps; floor of smooth snowy white-blue ice tiles.
```

### `bg/room_night.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: the island museum at night: tall dark wooden walls, arched windows with a full moon and stars, warm small wall lamps, a big fossil ammonite relief on the wall; floor of polished dark wood with soft moonlight.
```

### `bg/room_space.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: a starry planetarium dome museum: a huge dome wall showing a colorful galaxy, planets and shooting stars, brass astronomy machines at the edges; floor of deep navy tiles with thin gold constellation lines.
```

### `bg/room_palace.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: the most luxurious royal golden hall: white marble and gold walls with large dinosaur relief carvings, red velvet curtains, a giant crystal chandelier; floor of shiny cream marble with a gold border.
```

### `deco/rope.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a museum rope barrier: two short brass posts with round tops, joined by one thick curved red velvet rope.
```

### `deco/plant.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a large prehistoric leafy plant with big glossy green leaves in a round clay pot decorated with a footprint.
```

### `deco/ammonite.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a large spiral ammonite fossil displayed on a small dark-wood museum stand.
```

### `deco/bench.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a sturdy wooden museum bench with legs shaped like dinosaur feet.
```

### `deco/lamp.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a tall standing museum spotlight with a brass pole and a warm glowing lamp head pointing down to the side.
```

### `deco/sign.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a wooden information board on a post, with a blank cream-colored paper and a small dinosaur footprint picture, no writing.
```

### `deco/globe.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a large antique globe on a carved wooden stand with a brass ring, showing ancient continents.
```

### `deco/telescope.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a brass telescope on a wooden tripod, pointing up to the right.
```

### `deco/books.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a wide low bookshelf filled with colorful old books, a small fossil and a magnifying glass on top.
```

### `deco/rug.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a wide oval rug lying flat on the floor in perspective (much wider than tall), warm red with a golden border and one big dinosaur footprint in the center.
```

### `deco/nest.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a round nest of straw and twigs with three big spotted dinosaur eggs, one egg with a tiny crack.
```

### `deco/skull.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a big friendly tyrannosaurus skull fossil on a museum pedestal, ivory bone color, not scary.
```

### `deco/amber.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a small table lamp made of a glowing orange amber stone with a tiny prehistoric leaf inside, on a brass base.
```

### `deco/crystal.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a cluster of tall glowing blue and purple crystals growing from a grey rock.
```

### `deco/aquarium.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a rectangular aquarium on a wooden stand, clear blue water, with a small cute armored ancient fish, water plants and bubbles.
```

### `deco/volcano.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a tabletop volcano model on a round wooden base, a little orange lava on the slopes and a small puff of white smoke.
```

### `deco/fountain.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a round white stone fountain with a cute long-necked dinosaur statue in the center spraying water from its mouth.
```

### `deco/chest.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: an open wooden treasure chest with brass corners, full of glowing gems, gold coins and small fossils.
```

### `deco/meteor.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a mysterious meteorite chunk with glowing violet cracks, floating slightly above a round metal display base with a soft purple light.
```

### `deco/flag.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a champion flag: a tall golden pole with a dinosaur-head top and a waving red banner with a gold star and a gold fringe.
```

### `deco/trophy.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a big shining gold trophy cup with two handles shaped like dinosaur tails and a red gem in the center, on a black base.
```

### `deco/goldrex.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a majestic solid-gold tyrannosaurus statue, full body, facing right, mouth open in a proud roar, on a black marble pedestal with gold trim, shiny highlights.
```

