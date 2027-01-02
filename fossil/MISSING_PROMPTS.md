# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 3 枚。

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

## 28. 神話ハード（ボス せんようの 神話の恐竜 → 称号の札2枚・マーク1枚）

### `ui/tplate_4.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title nameplate (a long horizontal plaque where the player's title text goes) for the hardest game mode, made of MYTHIC rank: pitch-black obsidian with glowing crimson lava cracks along the edge, a heavy ornate ancient-gold border, two small roaring golden dinosaur-god heads at the left and right ends, tiny golden flames on top. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the whole middle area a smooth flat very DARK empty area, because bright golden text is placed there by the game. No letters.
```

### `ui/tplate_5.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title nameplate (a long horizontal plaque where the player's title text goes) for the hardest game mode, made of the SUPREME mythic rank, above everything else: deep black star-filled crystal, a magnificent radiant white-gold border with two spread golden wings at the left and right ends, a small crown with a large rainbow gem at the top center, a thin aurora of rainbow light running along the border. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the whole middle area a smooth flat very DARK empty area, because bright golden text is placed there by the game. No letters.
```

### `icon/tt_myth.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a golden dinosaur-god skull with a crown of horns and a radiant halo, crimson flames behind it.
```

