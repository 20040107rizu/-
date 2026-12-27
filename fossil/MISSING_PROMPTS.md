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

## 13. 季節イベント（限定の恐竜・化石・衣装・特別衣装・カードの背景・バナー）。イベントが 近いものから たのめばOK

### `fossil/kadomatsukylo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The bones themselves must be fully opaque and completely painted (cream-colored bone with thick outlines); only the empty area around them is transparent. The creature: an ankylosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mokohitsuji.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The bones themselves must be fully opaque and completely painted (cream-colored bone with thick outlines); only the empty area around them is transparent. The creature: a sturdy pachyrhinosaurus-like dinosaur covered in thick fluffy cream-white sheep wool. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hinodestyraco.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The bones themselves must be fully opaque and completely painted (cream-colored bone with thick outlines); only the empty area around them is transparent. The creature: a majestic styracosaurus whose frill spikes radiate like the rays of the first sunrise of the New Year. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

