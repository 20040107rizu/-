# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 66 枚。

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

## 17. ショップ（道具の アイコン 4枚・技伝授本。本は 1つの 技に 1冊。まず 1冊 作って 形を きめてから、のこりは その本を 見せて 表紙だけ かえてもらう）

### `icon/tool_drill.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Shop item icon for a digging tool. A chunky handheld fossil-cleaning power drill: orange-and-brass body, a short sharp silver drill bit, a small glowing blue power light, a few dust specks flying from the tip.
```

### `icon/tool_hammer.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Shop item icon for a digging tool. A sturdy paleontologist rock hammer: polished steel head with one flat face and one pointed pick end, a wooden handle wrapped with brown leather grip tape.
```

### `icon/tool_time.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Shop item icon for a digging tool. A brass pocket stopwatch with a big clear face and a bright green "+" sparkle next to it (more cleaning time), a small bone-shaped charm hanging from its chain. No numbers on the face, just simple tick marks.
```

### `icon/tool_radar.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Shop item icon for a digging tool. A handheld fossil radar device: a round green glowing screen with circular wave rings and one bright blip, a short antenna on top, sturdy orange casing with brass bolts.
```

### `book/bite.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a pair of sharp white fangs. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/tackle.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a dinosaur shoulder slamming forward with impact lines. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/peck.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a pointed beak tapping with small impact marks. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/flameFang.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing fangs wrapped in orange flames. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/lavaRoar.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a roaring dinosaur head breathing a wide wave of magma. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/infernoRex.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a giant blazing explosion of fire in the shape of a T-rex head. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/emberPlates.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing glowing hot back plates throwing sparks. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/heatGuard.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a round shield made of shimmering heat. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/vineWhip.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a curling green vine whip. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/hornRush.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing three sharp horns charging forward. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/leafStorm.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a swirling tornado of sharp leaves. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/forestHeal.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a glowing tree with soft green healing light and plus marks. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/shellGuard.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a sturdy hexagon-plated turtle shell. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/aquaJet.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a fast jet of water shooting forward. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/tidalWave.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a huge curling tidal wave. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/deepBite.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing giant deep-sea jaws rising from dark water. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/inkCloud.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a dark ink cloud with dizzy swirl marks. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/iceTusk.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing two frosty ice tusks. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/stomp.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a giant footprint cracking the ground. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/saberFang.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing two long curved saber teeth gleaming. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/pounce.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a leaping predator silhouette with speed lines. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/tinyCheer.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing small cheering hands with hearts and sparkles. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/greatForest.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing an angry giant ancient tree with glowing eyes and swinging branches. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/blazeCharge.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a dinosaur charging forward wrapped in flames. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/flameWall.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a tall wall of protective flames. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/scorchBreath.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a puff of searing orange breath with heat waves. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/volcanoBurst.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing an erupting volcano blasting a huge column of lava and fire. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/thornCharge.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a charging silhouette covered in sharp thorns. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/pollenSleep.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a drowsy flower releasing glowing pollen and "zzz"-like swirls (no letters). Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/bloomHeal.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a blooming pink flower with soft healing light and plus marks. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/verdantStorm.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a giant green cyclone full of leaves and petals. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/worldTree.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a colossal world tree with roots smashing down and golden light. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/bubbleShot.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a shower of shiny bubbles. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/torrent.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a raging river torrent crashing forward. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/frostBreath.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing an icy blue breath with snowflakes and frozen crystals. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/tideHeal.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a gentle glowing tide with seashells and plus marks. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/maelstrom.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a huge swirling whirlpool. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/abyssCrush.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a gigantic dark wave from the abyss with glowing deep-sea eyes. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/ironGuard.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a heavy iron shield with rivets. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/roar.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a roaring mouth with big shock-wave rings. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/boneBoomerang.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a spinning bone boomerang with motion arcs. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/quake.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing the ground splitting apart with a big earthquake crack. Rare book: polished, gold corner caps, a gold clasp and a small gem on the spine, a soft glow around the emblem. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/ancientPower.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a glowing ancient fossil sigil radiating golden primal energy. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/emberShot.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a few small fiery embers flying forward. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/blazeRush.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a fiery body slam with flame trails. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/heatWave.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing wide waves of scorching heat spreading out. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/warmLight.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a warm sun-like glow with soft rays and plus marks. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/sunBurst.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. deep crimson-red leather cover with orange flame-pattern embossing. On the front cover, a large embossed emblem showing a blazing miniature sun exploding with solar flares. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/waterGun.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a strong squirt of water. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/hydroTail.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a tail swinging a big splash of water. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/bubbleHeal.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing healing bubbles with plus marks floating up. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/abyssWave.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. ocean-blue leather cover with wave-pattern embossing. On the front cover, a large embossed emblem showing a dark spiraling vortex from the deep sea. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/seedShot.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a rapid stream of seeds shooting forward. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/thornSpear.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing a sharp spear made of twisted thorny vines. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/pollenMist.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a yellow cloud of pollen with dizzy swirls. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/leafGuard.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a big leaf held up like a shield. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/gaiaForce.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. forest-green leather cover with leafy vine embossing. On the front cover, a large embossed emblem showing the earth erupting with roots and green energy. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/rockThrow.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a boulder flying forward. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/headbutt.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a hard dome head with a big impact star. Uncommon book: clean, silver corner caps and a silver clasp. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/sandCloud.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a thick cloud of sand with dizzy swirls. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/thickFur.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a fluffy thick fur coat shield. Common book: simple, a little worn, plain metal corner caps. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

### `book/boneCrush.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A thick magic technique book (a skill book in a creature-battle RPG shop), standing slightly angled so the front cover and spine both show. warm brown leather cover with stone-and-bone pattern embossing. On the front cover, a large embossed emblem showing a giant bone smashing down with a shockwave. Legendary book: very ornate and expensive-looking, heavy gold filigree corners, glowing gems, a bright magical aura and floating sparkles; it should look like the most precious book in the shop. All skill books share the same book shape and size so they look like one series; only cover color, emblem and decoration change. No title text, no letters.
```

