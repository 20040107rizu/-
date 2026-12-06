# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 12 枚。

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

## 14. 化石ガチャ（ダイヤ・石・演出）

### `gacha/bg.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a dramatic underground gacha vault: a dark purple-and-navy crystal cavern, glowing gem veins in the walls, golden light pouring down from above onto a round stone altar in the center, floating sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area clear for the effects.
```

### `gacha/logo.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「化石ガチャ」 in big heavy metallic gold letters with a dark outline, a sharp diamond gem and a fossil bone behind the letters, light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/machine.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background. A massive ancient gacha machine: a heavy stone-and-brass pedestal with a huge glass dome full of glowing fossil-filled rocks in white, blue, gold, magenta and rainbow light, a big brass lever, gem lights around the base. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. No text.
```

### `gacha/stone_1.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a plain gray-brown rock with thin faint white light leaking from a few cracks (common). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_2.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a dark rock with bright BLUE light leaking from glowing cracks, a few blue sparks (uncommon). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_3.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a dark rock with brilliant GOLD light bursting from deep cracks, gold sparks and a small glow halo (rare). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_4.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a black obsidian-like rock with intense MAGENTA-PURPLE light blasting out of jagged cracks, purple lightning arcs and a strong aura (legendary). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_5.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a black rock wrapped in a golden ornament, with blinding RAINBOW light exploding out of every crack, rainbow lightning, star sparkles and a huge halo (mythic, the rarest). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/rays.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A huge radial burst of light rays spreading out from the exact center to all edges, white-gold core, alternating thick and thin rays, sparkles. Square, fully transparent background (only the light). Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.
```

### `icon/diamond.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A brilliant cut cyan-blue diamond gem with sharp facets, white highlights and a small star glint (premium currency).
```

### `icon/menu_gacha.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A glowing rock cracked open with rainbow light bursting out and a small cyan diamond in front (gacha button).
```

### `icon/menu_bag.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A rugged leather explorer backpack with buckles, a glowing gold-cracked fossil rock peeking out of the top (inventory).
```

