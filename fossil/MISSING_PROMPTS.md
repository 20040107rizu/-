# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 2 枚。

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

## 5. 地面・岩・背景

### `bg/myth.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: the gate to the realm of dinosaur gods, a gigantic ruined golden temple floating in a dark crimson storm sky, two colossal dinosaur-god statues standing symmetrically left and right, a blazing golden halo in the far distance exactly in the horizontal center, black clouds with red and gold lightning, floating broken stone islands. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the whole image fairly dark and calm in the center, because many buttons and text are placed over it. Vertical image 1024x1536.
```

## 9. アイコン

### `ui/myth_logo.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The logo of the hardest game mode: the Japanese words 「神話ハード」 in huge heavy ancient gold letters with glowing crimson cracks like lava and a thick black-red outline. Behind the letters: a roaring golden dinosaur-god skull with a radiant halo, black and red flames, divine golden lightning. Overwhelming, divine and dangerous, but not gory. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. One single line of big letters, readable at small size. Wide image 1536x1024, transparent background.
```

