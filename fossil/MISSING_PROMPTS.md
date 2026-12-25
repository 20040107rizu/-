# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 15 枚。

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

## 24. 属性ピックアップガチャ（ロゴ5・背景5・ガチャの 機械1・登場の 演出4）

### `gacha/logo_fire.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「炎の化石ガチャ」 in big fiery red-orange metallic letters with molten gold edges, with roaring flames and a red dinosaur claw behind the letters, light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Same layout style as the 「化石ガチャ」 logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/bg_fire.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a volcano temple cavern with lava falls and glowing red crystals, embers floating up, and a round stone altar in the lower center. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area calm and slightly dark, because big dinosaurs, text and buttons are placed over it.
```

### `gacha/logo_water.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「海の化石ガチャ」 in big shining deep-blue and aqua metallic letters with silver edges, with a splashing wave and an ammonite shell behind the letters, light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Same layout style as the 「化石ガチャ」 logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/bg_water.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: an underwater temple cavern with blue crystals, light rays from the surface above and rising bubbles, and a round stone altar in the lower center. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area calm and slightly dark, because big dinosaurs, text and buttons are placed over it.
```

### `gacha/logo_leaf.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「森の化石ガチャ」 in big emerald-green metallic letters with gold edges, with giant fern leaves, vines and an amber gem behind the letters, light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Same layout style as the 「化石ガチャ」 logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/bg_leaf.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a giant ancient jungle temple with glowing green crystals, huge ferns, vines and floating fireflies, and a round stone altar in the lower center. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area calm and slightly dark, because big dinosaurs, text and buttons are placed over it.
```

### `gacha/logo_none.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「大地の化石ガチャ」 in big heavy golden-brown stone and gold letters, with cracked rocks and a dinosaur skull behind the letters, light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Same layout style as the 「化石ガチャ」 logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/bg_none.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a grand desert canyon temple with golden sandstone pillars, glowing amber crystals and floating dust in golden light, and a round stone altar in the lower center. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area calm and slightly dark, because big dinosaurs, text and buttons are placed over it.
```

### `gacha/logo_all.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The main TITLE LOGO of the gacha screen: the Japanese words 「化石ガチャ」 in huge heavy metallic gold letters with a dark purple outline, slightly arched, a roaring T-rex skull rising behind the letters, four big gems (red, blue, green, amber) set below, golden light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Clearly more luxurious than an ordinary logo. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/machine_all.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background. A gigantic luxurious ancient gacha machine: a glowing crystal dome held in the jaws of a golden dinosaur skull, full of shining fossil rocks in white, blue, gold, magenta and rainbow light, a stone-and-gold base with a big lever and four elemental gems (red, blue, green, amber). Front view, tall and symmetrical. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. No text.
```

### `gacha/bg_all.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a majestic round fossil shrine floating in a starry violet sky, four tall crystal pillars (red fire, blue water, green leaf, amber earth) around a glowing golden altar in the lower center, giant fossil carvings in the background, streams of light in four colors meeting above the altar. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area calm and slightly dark, because text and buttons are placed over it.
```

### `gacha/enter_fire.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. Gacha entrance effect: a burning meteor fire trail: huge flames streaming from the LOWER LEFT head of the meteor up to the UPPER RIGHT, the head itself is an empty bright hot glow. Only the effect, no stone, no creature. Square, fully transparent background. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.
```

### `gacha/enter_water.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. Gacha entrance effect: a tall powerful water column bursting straight upward with splashes, spiral ribbons of water and bubbles, brighter and emptier in the middle. Only the effect, no stone, no creature. Square, fully transparent background. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.
```

### `gacha/enter_leaf.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. Gacha entrance effect: a round tornado of green leaves, petals and glowing green wind seen from the front, a spiral ring with an empty glowing center. Only the effect, no stone, no creature. Square, fully transparent background. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.
```

### `gacha/enter_none.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. Gacha entrance effect: an earth eruption: cracked ground plates pushed up in a ring, flying rocks and golden dust, golden light shining from the crack in the center, low camera angle. Only the effect, no stone, no creature. Square, fully transparent background. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.
```

