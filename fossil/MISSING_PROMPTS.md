# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 5 枚。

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

## 16. 強さの★（★1〜★5。1つの★を ゲームが 数だけ ならべる。5枚とも 同じ形で）

### `icon/gstar_1.png`
```
A single five-pointed star icon that shows a creature's rarity in a mobile RPG, seen straight from the front. Premium, cool and expensive-looking like top gacha games: thick beveled 3D edges, faceted gem or metal surfaces, sharp bright highlights, a bold dark outline so it reads on any background. It must look good tiny (shown at about 20px, five in a row), so keep the shape clean and bold. Square 512x512, the star fills about 85% of the image, centered, fully transparent background, no text, no numbers, no other objects. Rarity 1 (common): a polished brushed-steel / silver star with a simple bevel, cool gray tones, a small white glint. Plain but solid and clean. All five rarity stars must share the exact same star shape and size so they look like a set; only material, color and decoration change.
```

### `icon/gstar_2.png`
```
A single five-pointed star icon that shows a creature's rarity in a mobile RPG, seen straight from the front. Premium, cool and expensive-looking like top gacha games: thick beveled 3D edges, faceted gem or metal surfaces, sharp bright highlights, a bold dark outline so it reads on any background. It must look good tiny (shown at about 20px, five in a row), so keep the shape clean and bold. Square 512x512, the star fills about 85% of the image, centered, fully transparent background, no text, no numbers, no other objects. Rarity 2 (uncommon): a faceted emerald-green gem star set in a thin silver rim, green inner glow, one sharp sparkle. All five rarity stars must share the exact same star shape and size so they look like a set; only material, color and decoration change.
```

### `icon/gstar_3.png`
```
A single five-pointed star icon that shows a creature's rarity in a mobile RPG, seen straight from the front. Premium, cool and expensive-looking like top gacha games: thick beveled 3D edges, faceted gem or metal surfaces, sharp bright highlights, a bold dark outline so it reads on any background. It must look good tiny (shown at about 20px, five in a row), so keep the shape clean and bold. Square 512x512, the star fills about 85% of the image, centered, fully transparent background, no text, no numbers, no other objects. Rarity 3 (rare): a faceted sapphire-blue crystal star set in a gold rim, bright blue inner glow, two sharp sparkles. All five rarity stars must share the exact same star shape and size so they look like a set; only material, color and decoration change.
```

### `icon/gstar_4.png`
```
A single five-pointed star icon that shows a creature's rarity in a mobile RPG, seen straight from the front. Premium, cool and expensive-looking like top gacha games: thick beveled 3D edges, faceted gem or metal surfaces, sharp bright highlights, a bold dark outline so it reads on any background. It must look good tiny (shown at about 20px, five in a row), so keep the shape clean and bold. Square 512x512, the star fills about 85% of the image, centered, fully transparent background, no text, no numbers, no other objects. Rarity 4 (legendary): a heavy shining gold star with deep engraved bevels and a glowing ruby-red gem in the center, warm golden aura, strong sparkles. All five rarity stars must share the exact same star shape and size so they look like a set; only material, color and decoration change.
```

### `icon/gstar_5.png`
```
A single five-pointed star icon that shows a creature's rarity in a mobile RPG, seen straight from the front. Premium, cool and expensive-looking like top gacha games: thick beveled 3D edges, faceted gem or metal surfaces, sharp bright highlights, a bold dark outline so it reads on any background. It must look good tiny (shown at about 20px, five in a row), so keep the shape clean and bold. Square 512x512, the star fills about 85% of the image, centered, fully transparent background, no text, no numbers, no other objects. Rarity 5 (mythic, the top rarity): a prism crystal star that shines with a full rainbow gradient (red, gold, green, cyan, violet) inside, set in an ornate gold rim with tiny wing-like points, a radiant white-gold glow and star sparkles around it. The most dazzling of the five. All five rarity stars must share the exact same star shape and size so they look like a set; only material, color and decoration change.
```

