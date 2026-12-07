# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 7 枚。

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

## 18. オンライン（入口の アイコン・へやの 背景・VS・巨大ボスの オーラ）

### `icon/menu_online.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Menu button icon for online play: a small glowing blue globe with a friendly dinosaur head peeking from each side and tiny signal waves, like friends connecting from far away.
```

### `icon/online_raid.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Co-op raid icon: three small brave dinosaurs standing side by side, seen from behind, facing a HUGE dark silhouette of a giant dinosaur with glowing red eyes; a little sparkle of courage above the small ones.
```

### `icon/online_vs.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. One-on-one battle icon: two dinosaur heads facing each other nose to nose (one red-orange, one blue), with a bright yellow lightning spark between them.
```

### `icon/online_trade.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Trade icon: two hands from opposite sides each holding a glowing cracked fossil rock (one blue light, one gold light), with two curved arrows circling between them (exchange).
```

### `bg/online.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: an evening plaza in front of the island museum where explorers meet: a tall brass radio tower with glowing antenna lights, colorful paper lanterns, a big round stone meeting table with a map, stars appearing in a purple-blue sky. Calm and readable so menus and text can sit on top; keep the middle area simple.
```

### `ui/vs.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The letters "VS" only (Latin letters, no Japanese): huge, heavy and slanted, metallic gold-and-red with a thick dark outline, crackling lightning and small sparks around them. Square 1024x1024.
```

### `fx/raid_aura.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A menacing boss aura that sits BEHIND a giant creature: a wide ring of dark red and purple energy flames swirling outward, with small rocks and embers floating, empty and transparent in the center (the creature is drawn there). Fully transparent background, only the aura.
```

