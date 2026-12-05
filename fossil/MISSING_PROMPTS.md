# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 355 枚。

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

## 10. 新しい機能（ホーム画面アイコン・オープニング・着せかえ・称号・ランキング・ミッション・アジト・イベント）

### `chara/av_desert.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid desert ruins explorer: a sand-colored explorer outfit with a scarf over the mouth pulled down, a wide-brim hat, goggles, holding a brush and a small golden relic. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_cave.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid cave explorer: a dark blue caving suit with a bright headlamp helmet, a coil of rope, holding a glowing crystal lantern. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_sky.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid sky pilot: a brown leather flight jacket with a fur collar, aviator cap with goggles, a long white scarf blowing in the wind, a small propeller backpack. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_tower.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid tower raider: a purple-and-gold adventurer outfit with a captured thieves banner as a cape, a big key on the belt, confident pose. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_winter.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a cozy winter festival outfit: a fluffy white-and-red coat with snowflake patterns, a pom-pom hat, mittens, holding a small ice lantern, rosy cheeks. Same body proportions and art style as the hero (chara/player).
```

### `chara/gem_ruby.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a ruby dress-armor: deep red shining ruby plates on the shoulders and chest, a short flowing red cape, a small ruby tiara-helmet, holding a ruby-tipped explorer pickaxe. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_sapphire.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid sapphire knight: royal blue armor inlaid with big sapphires, a silver-blue cape, a small shield with a sapphire in the center. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_emerald.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in an emerald explorer outfit: a green explorer jacket studded with emeralds, an emerald-trimmed safari hat, a green gem pendant. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_topaz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid topaz idol: a bright yellow-orange stage outfit decorated with topaz gems, a star-shaped topaz hair clip, holding a sparkly microphone. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_amethyst.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid amethyst wizard: a purple robe and pointy hat decorated with amethyst crystals, holding a staff topped with a big glowing amethyst cluster. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_garnet.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid garnet phantom thief: a dark red tailcoat and top hat with garnet buttons, a small domino mask, a white cape lined with deep red, a garnet brooch (cool and playful, kid-friendly). The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_pearl.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid pearl princess / prince: a white and soft pink outfit covered with strings of shining pearls, a pearl crown, a seashell-shaped pearl scepter. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_aquamarine.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid aquamarine sea captain: a light sea-blue captain coat with aquamarine buttons and epaulettes, a captain hat with an aquamarine badge, a small telescope. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_opal.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid opal fairy: a shimmering outfit that changes color like opal (pink, blue, green flashes), small translucent fairy wings, an opal flower crown. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_moonstone.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid moon messenger in a moonstone outfit: a pale silver-blue flowing robe with glowing moonstones, a crescent-moon headpiece, soft blue glow. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_amber.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid ancient king of amber: golden-orange robes, a crown and scepter made of amber with tiny ancient insects and fossil shapes visible inside, warm golden glow. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_diamond.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid diamond king / queen: a brilliant white-silver royal outfit covered in clear diamonds, a big diamond crown, a long white cape with diamond sparkles, the most dazzling of all. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_crystal.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid crystal guardian: clear quartz crystal armor with prism-like rainbow reflections, crystal shoulder spikes, a crystal sword. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_rose.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid rose-quartz star: a soft pink stage costume with heart-shaped rose quartz gems, a pink ribbon, a sparkly star wand. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_obsidian.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid obsidian dark knight: glossy black obsidian armor with purple gem accents and a dark purple cape, cool and mysterious (kid-friendly, not scary). The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_gold.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid golden tycoon: a shining gold suit with gold nugget buttons, a golden top hat, gold coins and golden gems sparkling around. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_star.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid shooting-star costume made of star sapphires: deep blue outfit with gems that show a six-ray star, a comet-tail scarf, star sparkles trailing behind. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_rainbow.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A legendary kid seven-color gem monarch: a magnificent outfit decorated with ruby, topaz, emerald, sapphire, amethyst and diamond in rainbow order, a rainbow gem crown, a rainbow cape, glowing aura. The most special costume. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `card/sparkle.png`
```
Game visual effect overlay for a player card: many small bright sparkles, star-shaped glints and soft glowing light dots scattered around the edges and the middle of the image (leave the very center a little emptier), white, pale gold and light pink-blue colors, bright cel-shaded style. Square 1024x1024, fully transparent background, no text, no characters.
```

### `card/bg_desert.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: Golden desert dunes with ancient stone ruins and a bright sun.
```

### `card/bg_cave.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A mysterious cave full of glowing purple and blue crystals.
```

### `card/bg_sky.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: Floating islands in a bright blue sky with clouds and waterfalls.
```

### `card/bg_ev_winter.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A snowy winter festival night: snowflakes, ice lanterns, a big decorated ice tree with lights, soft aurora.
```

### `icon/tt_gem.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a big shining faceted gemstone with star glints.
```

### `icon/tt_shiny.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a rainbow sparkle star.
```

### `icon/tt_tower.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a small stone tower with a purple flag.
```

### `icon/tt_mission.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a clipboard with a check mark.
```

### `icon/tt_friend.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: two small dinosaur heads facing each other.
```

### `icon/tt_event.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a festival lantern with confetti.
```

### `icon/menu_mission.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A clipboard with a checklist and a small red check mark (daily missions).
```

### `icon/menu_tower.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A spooky-but-cute tall stone tower with a purple flag showing a bone mark (the thieves' hideout tower).
```

### `icon/menu_comp.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A golden trophy standing on an open encyclopedia book.
```

### `icon/frag.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A glowing amber-orange puzzle piece made of fossil bone (a fossil fragment used to power up).
```

### `icon/charm.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A cute lucky charm: a small pink-and-gold pouch amulet with a sparkling star gem and a little bell.
```

### `icon/shiny.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A rainbow sparkle mark: one big four-pointed star with two small stars, shining.
```

### `icon/star_on.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A bright shining gold five-pointed star (a power-up level star).
```

### `icon/star_off.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. The same five-pointed star but empty: dull dark gray, no shine.
```

### `icon/friend_battle.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Two small dinosaur heads facing each other with a lightning spark between them (friendly battle).
```

### `bg/tower.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: inside the hideout tower of a comical gang of fossil thieves: a stone hall with purple banners showing a bone mark, torches, stolen fossils on shelves, a big spiral staircase going up. Mysterious but kid-friendly, not scary.
```

### `bg/mission.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: an explorers' mission board room in the museum: a cork board with maps, photos and checklist notes, a desk with a compass and binoculars, warm light.
```

### `chara/tower_guard.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A guard of the comical gang of fossil thieves: dark purple jumpsuit, a cloth mask with a white bone pattern, a helmet with a bone crest, holding a big wooden shield shaped like a bone, funny proud pose (kid-friendly).
```

### `chara/tower_keeper.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The tower keeper of the gang of fossil thieves: a big strong person in purple armor decorated with fossil bones, a dinosaur-skull-shaped helmet, holding a giant key and a club, dramatic pose (cool, kid-friendly, not scary).
```

### `ui/login_bonus.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「ログインボーナス」 with a small gift box and sparkles. Wide image 1536x1024.
```

### `ui/ev_winter2026.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「冬の氷河まつり」 in big chunky rounded icy-blue letters with a thick dark-navy outline and snow on top, next to a fluffy white feathered T-rex wearing a red scarf, snowflakes, ice crystals and festival lanterns. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/levelup_star.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A burst of golden light with a big shining five-pointed star in the center and small stars flying outward (power-up effect).
```

## 11. 新しいエリア（さばくの遺跡・やみの大洞くつ・天空の島）とイベント限定キャラ

### `chara/boss_desert.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. an executive of a gang of fossil thieves, a sly young woman in a sand-colored desert explorer outfit with a purple scarf and bone-shaped earrings, holding a golden digging staff, playful villain smile.
```

### `chara/boss_cave.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. an executive of a gang of fossil thieves, a quiet tall young man in a dark hooded cloak with a glowing purple crystal lantern and a bone-shaped mask pushed up, cool pose (kid-friendly).
```

### `chara/boss_sky.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. the supreme leader of a gang of fossil thieves, a dramatic older man with a long white beard, a flying-captain coat in purple and gold, aviator goggles, a cape blowing in the wind, a staff topped with a fake golden dinosaur skull, theatrical villain laugh (not scary, kid-friendly).
```

### `creature/sandproto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a protoceratops, a small sheep-sized horned dinosaur with a parrot-like beak and a short bony frill, sandy tan skin with darker spots. Element feel: earthy natural colors.
```

### `creature/dunevelo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a velociraptor, a turkey-sized feathered raptor with a big sickle claw, sand-orange feathers with heat-red tips. Element feel: fire (warm reds and oranges).
```

### `creature/monony.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mononykus, a tiny long-legged feathered dinosaur with one big claw on each short arm, pale sand feathers. Element feel: earthy natural colors.
```

### `creature/desertscorp.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pulmonoscorpius, a giant prehistoric scorpion with an amber-orange shell and a glowing red stinger tip. Element feel: fire (warm reds and oranges).
```

### `creature/sailourano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ouranosaurus, a duck-billed iguanodont with a tall sail on its back colored like a desert sunset (orange to purple). Element feel: fire (warm reds and oranges).
```

### `creature/mirageptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tupandactylus, a pterosaur with a huge sail-like head crest striped in sand and orange, shimmering like a heat mirage. Element feel: fire (warm reds and oranges).
```

### `creature/suchomi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a suchomimus, a long-snouted crocodile-faced spinosaurid with big thumb claws and a low ridge on its back, sandy brown. Element feel: earthy natural colors.
```

### `creature/cactusnodo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a nodosaurus, a low armored dinosaur whose back spikes look like green cactus spines with tiny pink cactus flowers. Element feel: nature (greens).
```

### `creature/sandcamel.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a titanotylopus, a giant prehistoric camel with long legs, one big hump and shaggy tan fur. Element feel: earthy natural colors.
```

### `creature/carcharo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a carcharodontosaurus, a huge predator with shark-like serrated teeth, sand-red scales and dark stripes. Element feel: fire (warm reds and oranges).
```

### `creature/pharaotitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic aegyptosaurus (long-necked sauropod) with golden markings like ancient royal ornaments and a calm noble face. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/sandstormdelta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a deltadromeus, a slender long-legged theropod wrapped in a swirling golden sandstorm, with glowing amber eyes. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/cavesalam.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an eryops, a big flat-headed prehistoric amphibian with a wide mouth, pale blue-gray skin with glowing cyan dots. Element feel: water (blues).
```

### `creature/icaronyc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an onychonycteris, an early prehistoric bat with clawed wing fingers, dusky purple fur and big ears. Element feel: earthy natural colors.
```

### `creature/mixosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mixosaurus, a small dolphin-shaped ichthyosaur with big eyes and a softly glowing blue stripe. Element feel: water (blues).
```

### `creature/blindfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a coelacanth, a chunky lobe-finned fish with thick fleshy fins and gentle glowing white spots on deep blue scales. Element feel: water (blues).
```

### `creature/minmi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a minmi, a small armored dinosaur whose back plates are clear purple crystals. Element feel: earthy natural colors.
```

### `creature/troodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a troodon, a slim feathered dinosaur with very big shining golden eyes and dark gray feathers. Element feel: earthy natural colors.
```

### `creature/xenacanth.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a xenacanthus, an eel-like prehistoric freshwater shark with a long spine on its head, dark teal with glowing edges. Element feel: water (blues).
```

### `creature/cavehyena.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a cave hyena with spotted gray-brown fur, strong jaws and a sneaky grin. Element feel: earthy natural colors.
```

### `creature/koolasuchus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a koolasuchus, a giant salamander-like amphibian with a huge wide head, dark green-blue skin and glowing cave-moss patches. Element feel: water (blues).
```

### `creature/gigantopith.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantopithecus, a huge gentle prehistoric ape with shaggy dark orange fur, holding a glowing crystal. Element feel: earthy natural colors.
```

### `creature/shonisaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic shonisaurus (ichthyosaur) with long flippers covered in shining blue crystals, softly glowing. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/utahraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a large utahraptor with jet-black feathers and huge glowing violet crystal claws, mysterious and cool. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/cloudptero.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pterodactylus, a small pterosaur with a short crest and soft white-gray wings like little clouds. Element feel: earthy natural colors.
```

### `creature/windconfu.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a confuciusornis, a crow-sized early bird with a beak, two long ribbon tail feathers and green-white plumage. Element feel: nature (greens).
```

### `creature/fluffysino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a sinosauropteryx, a small fluffy feathered dinosaur with a ginger-and-white striped tail. Element feel: nature (greens).
```

### `creature/anchiornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an anchiornis, a small four-winged feathered dinosaur with black and white wing feathers and a red crown. Element feel: nature (greens).
```

### `creature/nyctosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a nyctosaurus, a pterosaur with a huge antler-like head crest and leafy green wing patterns. Element feel: nature (greens).
```

### `creature/tapejara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tapejara, a pterosaur with a tall colorful head crest decorated like flower petals in pink and green. Element feel: nature (greens).
```

### `creature/argentavis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an argentavis, a giant prehistoric eagle-like bird with huge wings and brown-gold feathers. Element feel: earthy natural colors.
```

### `creature/mamenchi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mamenchisaurus, a sauropod with an extremely long neck reaching up into the clouds, soft green skin with leafy patterns. Element feel: nature (greens).
```

### `creature/yutyrannus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a yutyrannus, a large feathered tyrannosaur with fluffy green-and-white feathers and a small crest. Element feel: nature (greens).
```

### `creature/hatzego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a hatzegopteryx, a giant pterosaur with a massive heavy beak and broad gray-blue wings. Element feel: earthy natural colors.
```

### `creature/skyargent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a colossal argentinosaurus floating among clouds, with leafy wing-like frills along its neck and a glowing green aura. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/pelagornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pelagornis, a giant seabird with bony tooth-like spikes on its beak, storm-gray feathers crackling with small lightning sparks. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/snowrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a fluffy white feathered tyrannosaurus with ice-blue crystal spikes on its back, frosty breath and a cozy red winter scarf. Element feel: water (blues).
```

### `fossil/sandproto.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a protoceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/dunevelo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a velociraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/monony.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mononykus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/desertscorp.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pulmonoscorpius. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sailourano.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ouranosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mirageptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tupandactylus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/suchomi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a suchomimus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cactusnodo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a nodosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sandcamel.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a titanotylopus. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/carcharo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a carcharodontosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pharaotitan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic aegyptosaurus (long-necked sauropod). Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sandstormdelta.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a deltadromeus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cavesalam.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an eryops. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/icaronyc.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an onychonycteris. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mixosaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mixosaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/blindfish.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a coelacanth. Top-left: the bony HEAD / JAW with teeth. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/minmi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a minmi. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/troodon.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a troodon. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/xenacanth.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a xenacanthus. Top-left: the bony HEAD / JAW with teeth. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cavehyena.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a cave hyena. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/koolasuchus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a koolasuchus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/gigantopith.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantopithecus. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/shonisaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic shonisaurus (ichthyosaur). Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/utahraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a large utahraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cloudptero.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pterodactylus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/windconfu.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a confuciusornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/fluffysino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a sinosauropteryx. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/anchiornis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an anchiornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/nyctosaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a nyctosaurus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tapejara.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tapejara. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/argentavis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an argentavis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mamenchi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mamenchisaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/yutyrannus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a yutyrannus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hatzego.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a hatzegopteryx. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/skyargent.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a colossal argentinosaurus floating among clouds. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pelagornis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pelagornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/snowrex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a fluffy white feathered tyrannosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `tile/desert_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "desert" area: warm golden desert sand with small ripples and pebbles.
```

### `tile/desert_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "desert" area: a big sandstone block from ancient ruins with carved patterns, filling the tile. Put the same ground as the walkable tile (warm golden desert sand with small ripples and pebbles) around its edges so it fits next to the ground tile.
```

### `rock/desert_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of orange-tan desert sandstone with thin layers, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/desert_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of orange-tan desert sandstone with thin layers, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/desert_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of orange-tan desert sandstone with thin layers, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/desert_inner1.png`
```
Seamless texture of the SHALLOW inside layer of orange-tan desert sandstone with thin layers: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/desert_inner2.png`
```
Seamless texture of the DEEP inside layer of orange-tan desert sandstone with thin layers, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/desert_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "desert" area ground (warm golden desert sand with small ripples and pebbles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/desert.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a sunny desert with dunes and ancient stone ruins half buried in sand, a small oasis with palm trees, a dig site with ropes and stakes.
```

### `tile/cave_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "cave" area: dark purple-gray cave floor with small glowing blue mushrooms and pebbles.
```

### `tile/cave_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "cave" area: a cluster of big glowing purple and blue crystals on dark rock, filling the tile. Put the same ground as the walkable tile (dark purple-gray cave floor with small glowing blue mushrooms and pebbles) around its edges so it fits next to the ground tile.
```

### `rock/cave_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark slate-purple cave rock with tiny glowing crystal specks, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/cave_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark slate-purple cave rock with tiny glowing crystal specks, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/cave_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark slate-purple cave rock with tiny glowing crystal specks, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/cave_inner1.png`
```
Seamless texture of the SHALLOW inside layer of dark slate-purple cave rock with tiny glowing crystal specks: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/cave_inner2.png`
```
Seamless texture of the DEEP inside layer of dark slate-purple cave rock with tiny glowing crystal specks, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/cave_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "cave" area ground (dark purple-gray cave floor with small glowing blue mushrooms and pebbles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/cave.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a huge mysterious cave with glowing crystals, an underground lake shining blue, stalactites, lanterns at a dig site.
```

### `tile/sky_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "sky" area: soft bright green grass on a floating island with tiny white flowers.
```

### `tile/sky_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "sky" area: a fluffy white cloud bank sitting on the grass, filling the tile. Put the same ground as the walkable tile (soft bright green grass on a floating island with tiny white flowers) around its edges so it fits next to the ground tile.
```

### `rock/sky_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of pale cream-white sky-island stone with light green moss streaks, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/sky_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of pale cream-white sky-island stone with light green moss streaks, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/sky_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of pale cream-white sky-island stone with light green moss streaks, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/sky_inner1.png`
```
Seamless texture of the SHALLOW inside layer of pale cream-white sky-island stone with light green moss streaks: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/sky_inner2.png`
```
Seamless texture of the DEEP inside layer of pale cream-white sky-island stone with light green moss streaks, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/sky_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "sky" area ground (soft bright green grass on a floating island with tiny white flowers), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/sky.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: floating islands in a bright blue sky with clouds below, waterfalls falling off the edges, an ancient wind-temple, a dig site with flags.
```

## 12. 色ちがい（元の絵を いっしょに見せて たのむ。少しずつでOK。ない分は ゲームが 仮の色で出す）

### `creature_shiny/flarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flarex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/emberstego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/emberstego.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/magmaspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/magmaspino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/leafraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/leafraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/greenceratops.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/greenceratops.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/clubankylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/clubankylo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tallbrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tallbrachio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/aquaptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/aquaptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/spiralmonite.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/spiralmonite.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/wavemosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/wavemosa.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tundramammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tundramammo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/kibasmilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/kibasmilo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/trilobee.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/trilobee.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cinderaptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cinderaptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/blazeceratops.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/blazeceratops.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ashpachy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ashpachy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/lavallo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/lavallo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/coalankylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/coalankylo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sunptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sunptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/flarecarno.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flarecarno.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/smokedimetro.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/smokedimetro.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/heatgorgo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/heatgorgo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/emberelephant.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/emberelephant.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hotbaryonyx.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hotbaryonyx.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/infernoquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/infernoquetz.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sparkcompy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sparkcompy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/flamenura.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flamenura.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/volcanosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/volcanosaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/torchtrilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/torchtrilo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/magmanite.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/magmanite.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/flarebird.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flarebird.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hellpig.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hellpig.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/blazeterror.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/blazeterror.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/solrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/solrex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/emberiguano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/emberiguano.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bubbleplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bubbleplesio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tideichthyo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tideichthyo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/deepmegalo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/deepmegalo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/armorfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/armorfish.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/rainanomalo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/rainanomalo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pearlnauti.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pearlnauti.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/frostlio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/frostlio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mistelasmo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mistelasmo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/seaturtle.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/seaturtle.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/coralcrino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/coralcrino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/inkbelem.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/inkbelem.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/longneckty.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/longneckty.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/glacierbasilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/glacierbasilo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/dropdiplo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/dropdiplo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sawhelico.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sawhelico.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/kronoking.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/kronoking.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/seascorpion.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/seascorpion.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/shellcrusher.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/shellcrusher.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/devilfrog.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/devilfrog.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/finwalker.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/finwalker.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sievptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sievptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/leviathan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/leviathan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mossiguano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mossiguano.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/fernpara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/fernpara.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/vineamarga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/vineamarga.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/thornstyraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/thornstyraco.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bloommaia.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bloommaia.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/scythetheri.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/scythetheri.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sproutpsitta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sproutpsitta.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/treediplo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/treediplo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/galegalli.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/galegalli.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/eggovi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/eggovi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/forestdeino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/forestdeino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/leaftailrham.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/leaftailrham.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mossmega.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mossmega.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/seedglypto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/seedglypto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bellcrest.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bellcrest.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ferndmonto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ferndmonto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/rosekentro.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/rosekentro.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/twinhornarsi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/twinhornarsi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/clawchalico.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/clawchalico.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/jungletitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/jungletitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/verdantgiga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/verdantgiga.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/stonepachy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/stonepachy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/woollyrhino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/woollyrhino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/direwolfy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/direwolfy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigantler.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigantler.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cavebear.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cavebear.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigbird.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigbird.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigjaw.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigjaw.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/giantrhino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/giantrhino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/clubglypto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/clubglypto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/scimitarcat.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/scimitarcat.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/downtusk.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/downtusk.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/stubbornmoscho.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/stubbornmoscho.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigheaddimor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigheaddimor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/fourwing.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/fourwing.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/megapede.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/megapede.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/giantmonitor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/giantmonitor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/titanoboa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/titanoboa.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/supercroc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/supercroc.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hornnose.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hornnose.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/stegodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/stegodon.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/terratitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/terratitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mysterysaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mysterysaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sandproto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sandproto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/dunevelo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/dunevelo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/monony.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/monony.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/desertscorp.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/desertscorp.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sailourano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sailourano.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mirageptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mirageptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/suchomi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/suchomi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cactusnodo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cactusnodo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sandcamel.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sandcamel.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/carcharo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/carcharo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pharaotitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pharaotitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sandstormdelta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sandstormdelta.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cavesalam.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cavesalam.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/icaronyc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/icaronyc.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mixosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mixosaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/blindfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/blindfish.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/minmi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/minmi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/troodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/troodon.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/xenacanth.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/xenacanth.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cavehyena.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cavehyena.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/koolasuchus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/koolasuchus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/gigantopith.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/gigantopith.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/shonisaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/shonisaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/utahraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/utahraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cloudptero.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cloudptero.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/windconfu.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/windconfu.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/fluffysino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/fluffysino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/anchiornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/anchiornis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/nyctosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/nyctosaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tapejara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tapejara.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/argentavis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/argentavis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mamenchi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mamenchi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/yutyrannus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/yutyrannus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hatzego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hatzego.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/skyargent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/skyargent.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pelagornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pelagornis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/snowrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/snowrex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/auroraquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/auroraquetz.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/chocoraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/chocoraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/heartcera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/heartcera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sakurasaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sakurasaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hanamibrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hanamibrachio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ajisaistego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ajisaistego.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/amagumosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/amagumosa.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/natsuplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/natsuplesio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hanabirex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hanabirex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tsukimiptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tsukimiptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/moonmammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/moonmammo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pumpkylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pumpkylo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ghostspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ghostspino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

## 13. 季節イベント（限定の恐竜・化石・衣装・特別衣装・カードの背景・バナー）。イベントが 近いものから たのめばOK

### `creature/auroraquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic quetzalcoatlus, a giant pterosaur whose huge wings shimmer with flowing green-pink-blue aurora light, ice crystals on its crest. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/chocoraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a velociraptor with glossy chocolate-brown feathers, a pink heart-shaped crest and a little ribbon on its tail. Element feel: fire (warm reds and oranges).
```

### `creature/heartcera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a triceratops with a big pink heart-shaped frill decorated with small flowers, gentle eyes and soft rosy-green skin. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/sakurasaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a parasaurolophus whose long head crest blooms with pink cherry blossoms, petals drifting around it, light green and pink skin. Element feel: nature (greens).
```

### `creature/hanamibrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gentle giant brachiosaurus with a whole blooming cherry tree growing on its back, pink petals falling, soft green skin. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/ajisaistego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a stegosaurus whose back plates are round clusters of blue and purple hydrangea flowers, raindrops shining on them. Element feel: water (blues).
```

### `creature/amagumosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mighty mosasaurus with a small dark raincloud above its head, fins glowing with a rainbow edge, splashing raindrops. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/natsuplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a cheerful plesiosaur with a striped summer float ring around its long neck, sunny turquoise skin and sparkling splashes. Element feel: water (blues).
```

### `creature/hanabirex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a powerful tyrannosaurus with colorful fireworks bursting from the spikes on its back, glowing orange-gold scales. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/tsukimiptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pteranodon with a silver crescent-moon-shaped crest, pale lavender wings with tiny star patterns. Element feel: earthy natural colors.
```

### `creature/moonmammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a big fluffy white mammoth with softly glowing moonlight tusks, a crescent moon mark on its forehead and silver fur. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/pumpkylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ankylosaurus with a cute carved jack-o-lantern pumpkin as its tail club, orange glow, dark green armor. Element feel: fire (warm reds and oranges).
```

### `creature/ghostspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a spinosaurus that is softly see-through and glowing pale purple like a friendly ghost, wisps of light floating from its sail. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `fossil/auroraquetz.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic quetzalcoatlus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/chocoraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a velociraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/heartcera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a triceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sakurasaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a parasaurolophus whose long head crest blooms. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hanamibrachio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gentle giant brachiosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ajisaistego.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a stegosaurus whose back plates are round clusters of blue and purple hydrangea flowers. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/amagumosa.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mighty mosasaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/natsuplesio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a cheerful plesiosaur. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hanabirex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a powerful tyrannosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tsukimiptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pteranodon. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/moonmammo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a big fluffy white mammoth. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pumpkylo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ankylosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ghostspino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a spinosaurus that is softly see-through and glowing pale purple like a friendly ghost. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `chara/ev_winter2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a dazzling aurora costume: a flowing cape that shimmers green-pink-blue like the northern lights, a white fur-trimmed outfit with ice-crystal ornaments, a small crown of ice crystals, holding a staff with a glowing snowflake. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_valentine.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid chocolatier: a cute brown-and-pink pastry chef outfit with a heart-pattern apron, a puffy chef hat with a small heart, holding a whisk and a heart-shaped chocolate box. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_valentine2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a royal heart costume: a pink-and-red outfit with golden heart ornaments, a short cape with heart patterns, a small heart tiara-crown, holding a heart-topped scepter (can suit a prince or a princess). Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_spring.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid on a cherry-blossom picnic: a light pink spring jacket with petal patterns, a straw hat with a cherry blossom, a picnic basket, petals floating around. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_spring2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid cherry-blossom spirit: a flowing pink-and-white outfit made of petals, cherry-blossom hair ornaments, light floating petals and soft sparkles around, gentle magical pose. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_rainy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a frog-style raincoat: a bright green raincoat with a cute frog-face hood, yellow rain boots, holding a blue umbrella with raindrops. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_rainy2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid rainbow wizard: a purple-blue robe decorated with hydrangea flowers and raindrop gems, a pointy hat with a small rainbow arching over it, holding a staff that sprinkles rainbow light. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_summer.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid on a summer beach: a colorful tropical shirt over swim shorts, sunglasses on the head, a striped float ring around the waist, holding a shovel and a starfish. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_summer2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a festival yukata (a light summer kimono) with a firework pattern in navy blue and orange, a fan in one hand and a small paper lantern in the other, a few fireworks sparkles behind. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_moon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid moon-viewing explorer: a navy outfit with silver star patterns, a rabbit-ear hood, holding a small telescope and a plate of round white rice dumplings. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_moon2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid moon royal: a flowing silver-white robe with crescent-moon ornaments, a small crescent moon crown, glowing pale gold light, elegant pose (can suit a prince or a princess). Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_halloween.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a Halloween witch costume: a purple-and-orange outfit, a big pointy hat with a pumpkin badge, a small broom, a jack-o-lantern candy bucket. Cute, not scary. Same body proportions and art style as the hero (chara/player).
```

### `chara/ev_halloween2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid wearing a full-body cute ghost-dinosaur onesie costume: pale purple, softly see-through looking fabric, a spiky sail on the back, the kid's face visible in the hood. Funny and cute, not scary. Same body proportions and art style as the hero (chara/player).
```

### `card/bg_ev_valentine.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A sweet chocolate shop: shelves of heart-shaped chocolates, pink ribbons, floating hearts and soft warm light.
```

### `card/bg_ev_spring.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A road lined with cherry trees in full bloom, pink petals falling, blue spring sky.
```

### `card/bg_ev_rainy.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A rainy garden full of blue and purple hydrangeas, raindrops, a rainbow appearing in the sky.
```

### `card/bg_ev_summer.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A summer night beach with big colorful fireworks in the sky reflecting on the sea.
```

### `card/bg_ev_moon.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A huge golden full moon over quiet grass fields at night, with pampas grass and stars.
```

### `card/bg_ev_halloween.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A cute Halloween night: glowing jack-o-lanterns, purple sky, friendly ghosts and a big moon. Kid-friendly, not scary.
```

### `ui/ev_valentine.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「チョコっと化石フェア」 in big chunky rounded chocolate-brown letters with a pink outline and small hearts, next to a velociraptor with chocolate-brown feathers and a pink heart crest, heart-shaped chocolates and ribbons. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_spring.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「春の花ふぶき祭」 in big chunky rounded pink letters with a white outline and cherry petals on them, next to a parasaurolophus with a cherry-blossom crest, falling petals. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_rainy.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「あじさい雨まつり」 in big chunky rounded blue-purple letters with a navy outline and raindrops, next to a stegosaurus with hydrangea-flower plates, raindrops and a rainbow. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_summer.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「夏の海と花火まつり」 in big chunky rounded bright orange-yellow letters with a navy outline, next to a plesiosaur with a striped float ring, fireworks and sea splashes. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_moon.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「お月見まつり」 in big chunky rounded pale gold letters with a dark-navy outline, next to a pteranodon with a crescent-moon crest flying in front of a big full moon, pampas grass. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_halloween.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「ハロウィン化石ナイト」 in big chunky rounded orange letters with a purple outline, next to an ankylosaurus with a jack-o-lantern tail club, cute friendly ghosts and bats. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

