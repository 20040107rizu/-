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

## 28. 神話ハード（ボス せんようの 神話の恐竜 → 見出し → 背景）

### `creature/m_silvanodon.png`
```
Splash-art quality game creature illustration for a prehistoric fossil RPG: the absolute top-tier "ultimate" creature that players dream of pulling. Awe-inspiring, heroic and majestic: long powerful legs, broad chest, SMALL fierce head in realistic proportion (not chibi, not cute), sharp intimidating eyes, a strong instantly readable silhouette, dynamic battle-ready stance with weight and tension. Extremely detailed layered armor, metal and crystal materials with crisp highlights, dramatic rim lighting, glowing energy that lights up the body, rich deep shadows, a limited palette of two main colors plus one accent. Keep bold clean dark outlines and polished cel shading so it fits next to the other creatures of the game. Kid-safe: no blood, no gore. Completely original design, do not imitate any existing franchise. Full body, side view (slight 3/4) facing RIGHT, everything including wings, tail and effects fits inside the image with a small margin and nothing is cut off; keep the effects close to the body so the creature itself stays large and fills most of the image. Square 1024x1024, fully transparent background (real alpha, no glow haze or gradient filling the empty area), only this one creature, no text, no ground, no cast shadow, no frame. This is a MYTHIC BOSS GOD that players can only fight and never own: it must look clearly above every other creature, overwhelming, divine and frightening, twice as massive as a normal dinosaur, with a large ornate radiant halo close behind the body and ancient god-gold ornaments (not gory). The creature: a colossal quadruped dinosaur forest-god, its body grown from an ancient world tree, living dark bark plates edged with gold, an enormous crown of branching antlers with glowing emerald leaves and hanging golden fruit, roots coiling around its powerful legs, a radiant green heart-crystal in the chest, tiny spirits of light around it. Element and palette feel: nature and wind: emerald, dark wood tones and gold.
```

### `creature/m_nereusdon.png`
```
Splash-art quality game creature illustration for a prehistoric fossil RPG: the absolute top-tier "ultimate" creature that players dream of pulling. Awe-inspiring, heroic and majestic: long powerful legs, broad chest, SMALL fierce head in realistic proportion (not chibi, not cute), sharp intimidating eyes, a strong instantly readable silhouette, dynamic battle-ready stance with weight and tension. Extremely detailed layered armor, metal and crystal materials with crisp highlights, dramatic rim lighting, glowing energy that lights up the body, rich deep shadows, a limited palette of two main colors plus one accent. Keep bold clean dark outlines and polished cel shading so it fits next to the other creatures of the game. Kid-safe: no blood, no gore. Completely original design, do not imitate any existing franchise. Full body, side view (slight 3/4) facing RIGHT, everything including wings, tail and effects fits inside the image with a small margin and nothing is cut off; keep the effects close to the body so the creature itself stays large and fills most of the image. Square 1024x1024, fully transparent background (real alpha, no glow haze or gradient filling the empty area), only this one creature, no text, no ground, no cast shadow, no frame. This is a MYTHIC BOSS GOD that players can only fight and never own: it must look clearly above every other creature, overwhelming, divine and frightening, twice as massive as a normal dinosaur, with a large ornate radiant halo close behind the body and ancient god-gold ornaments (not gory). The creature: a towering spinosaurus-like ocean-god standing on strong legs, deep navy abyssal scales, a gigantic translucent sail shaped like a breaking wave with star-like lights inside, silver and pearl divine armor, a crown of coral and trident-shaped horns, swirling rings of water around the body, glowing cyan eyes. Element and palette feel: water and ice: deep navy, cyan and silver.
```

### `creature/m_muspelgia.png`
```
Splash-art quality game creature illustration for a prehistoric fossil RPG: the absolute top-tier "ultimate" creature that players dream of pulling. Awe-inspiring, heroic and majestic: long powerful legs, broad chest, SMALL fierce head in realistic proportion (not chibi, not cute), sharp intimidating eyes, a strong instantly readable silhouette, dynamic battle-ready stance with weight and tension. Extremely detailed layered armor, metal and crystal materials with crisp highlights, dramatic rim lighting, glowing energy that lights up the body, rich deep shadows, a limited palette of two main colors plus one accent. Keep bold clean dark outlines and polished cel shading so it fits next to the other creatures of the game. Kid-safe: no blood, no gore. Completely original design, do not imitate any existing franchise. Full body, side view (slight 3/4) facing RIGHT, everything including wings, tail and effects fits inside the image with a small margin and nothing is cut off; keep the effects close to the body so the creature itself stays large and fills most of the image. Square 1024x1024, fully transparent background (real alpha, no glow haze or gradient filling the empty area), only this one creature, no text, no ground, no cast shadow, no frame. This is a MYTHIC BOSS GOD that players can only fight and never own: it must look clearly above every other creature, overwhelming, divine and frightening, twice as massive as a normal dinosaur, with a large ornate radiant halo close behind the body and ancient god-gold ornaments (not gory). The creature: a fearsome two-legged tyrannosaur fire-god, cracked black volcanic armor with blinding white-gold magma inside, six burning sword-like horns forming a crown, a huge mane and cape of crimson flame, arms in golden gauntlets with claws of molten metal, a broken sun-shaped halo of fire behind the back. Element and palette feel: fire: crimson, black and molten gold.
```

