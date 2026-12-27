# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 6 枚。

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

### `gacha/kuji_daikichi.png`
```
A single Japanese New Year fortune slip (omikuji) for a premium mobile RPG, seen straight from the front: a tall vertical ornate paper slip with a decorated top edge, a small gold ammonite crest at the top and layered gold trim. The Japanese word 「大吉」 is written VERTICALLY (top to bottom) in the center in huge bold brush calligraphy, perfectly centered inside the frame, filling most of the width. This slip is the best luck, the most luxurious of the set: a gold-leaf paper slip shining with rainbow light, a huge red rising sun behind the letters, a majestic gold tyrannosaurus head at the bottom, two white cranes, pine, bamboo and plum blossoms, gold flakes and sparkles; bright vermilion letters with a thick gold outline. Bright polished cel-shaded style with thick clean outlines, rich detail, expensive-looking. All five slips of the set share the same outer shape and size. The letters must be EXACTLY as written, correct kanji, no other text anywhere. Tall image 1024x1536, the whole slip visible with a small margin. Only the slip (and the few small sparkles around it) is painted, the slip itself is fully opaque, and the background outside is fully transparent.
```

### `gacha/kuji_chukichi.png`
```
A single Japanese New Year fortune slip (omikuji) for a premium mobile RPG, seen straight from the front: a tall vertical ornate paper slip with a decorated top edge, a small gold ammonite crest at the top and layered gold trim. The Japanese word 「中吉」 is written VERTICALLY (top to bottom) in the center in huge bold brush calligraphy, perfectly centered inside the frame, filling most of the width. This slip is great luck: a cream washi paper slip with a vermilion and gold frame, a proud triceratops at the bottom, red and white plum blossoms and gold clouds; vermilion letters with a gold outline. Bright polished cel-shaded style with thick clean outlines, rich detail, expensive-looking. All five slips of the set share the same outer shape and size. The letters must be EXACTLY as written, correct kanji, no other text anywhere. Tall image 1024x1536, the whole slip visible with a small margin. Only the slip (and the few small sparkles around it) is painted, the slip itself is fully opaque, and the background outside is fully transparent.
```

### `gacha/kuji_shokichi.png`
```
A single Japanese New Year fortune slip (omikuji) for a premium mobile RPG, seen straight from the front: a tall vertical ornate paper slip with a decorated top edge, a small gold ammonite crest at the top and layered gold trim. The Japanese word 「小吉」 is written VERTICALLY (top to bottom) in the center in huge bold brush calligraphy, perfectly centered inside the frame, filling most of the width. This slip is good luck: a cream washi paper slip with a deep green and gold frame, a cheerful ankylosaurus at the bottom, bamboo and pine branches; deep green letters with a gold outline. Bright polished cel-shaded style with thick clean outlines, rich detail, expensive-looking. All five slips of the set share the same outer shape and size. The letters must be EXACTLY as written, correct kanji, no other text anywhere. Tall image 1024x1536, the whole slip visible with a small margin. Only the slip (and the few small sparkles around it) is painted, the slip itself is fully opaque, and the background outside is fully transparent.
```

### `gacha/kuji_kichi.png`
```
A single Japanese New Year fortune slip (omikuji) for a premium mobile RPG, seen straight from the front: a tall vertical ornate paper slip with a decorated top edge, a small gold ammonite crest at the top and layered gold trim. The Japanese word 「吉」 is written VERTICALLY (top to bottom) in the center in huge bold brush calligraphy, perfectly centered inside the frame, filling most of the width. This slip is steady luck: a cream washi paper slip with a deep blue and gold frame, a gentle plesiosaur swimming through traditional wave patterns at the bottom; one single huge deep blue letter with a gold outline. Bright polished cel-shaded style with thick clean outlines, rich detail, expensive-looking. All five slips of the set share the same outer shape and size. The letters must be EXACTLY as written, correct kanji, no other text anywhere. Tall image 1024x1536, the whole slip visible with a small margin. Only the slip (and the few small sparkles around it) is painted, the slip itself is fully opaque, and the background outside is fully transparent.
```

### `gacha/kuji_suekichi.png`
```
A single Japanese New Year fortune slip (omikuji) for a premium mobile RPG, seen straight from the front: a tall vertical ornate paper slip with a decorated top edge, a small gold ammonite crest at the top and layered gold trim. The Japanese word 「末吉」 is written VERTICALLY (top to bottom) in the center in huge bold brush calligraphy, perfectly centered inside the frame, filling most of the width. This slip is luck that grows later: a cream washi paper slip with a purple and gold frame, a cute baby dinosaur hatching from an egg at the bottom, wisteria flowers; purple letters with a gold outline. Bright polished cel-shaded style with thick clean outlines, rich detail, expensive-looking. All five slips of the set share the same outer shape and size. The letters must be EXACTLY as written, correct kanji, no other text anywhere. Tall image 1024x1536, the whole slip visible with a small margin. Only the slip (and the few small sparkles around it) is painted, the slip itself is fully opaque, and the background outside is fully transparent.
```

### `bg/omikuji.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a magical Japanese shrine courtyard at the first sunrise of the New Year: a grand vermilion torii gate with a thick shimenawa rope, stone lanterns glowing warmly, giant dinosaur fossils and golden ammonites worked into the shrine stones, plum blossoms, pine trees, gold flakes and petals drifting in the golden light. Keep the center area calm, open and a little darker, because a big fortune slip, text and a button are placed there.
```

