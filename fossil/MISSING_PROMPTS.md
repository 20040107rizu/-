# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 95 枚。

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

## 15. ガチャ限定の恐竜 30体（まず creature の絵 → 化石 → 色ちがいは 元の絵を いっしょに 見せて）

### `creature/g_infernokaiser.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a colossal tyrannosaurus emperor clad in black volcanic armor plates split by molten-gold cracks, a crown of blazing horns, magma dripping from its jaws, burning golden eyes. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_blazewyvern.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a sleek giant pterosaur whose wings are roaring sheets of fire edged with white-hot light, jet-like flames streaming behind it, sharp armored crest. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_solarspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a massive spinosaurus whose huge back sail blazes like the corona of the sun, golden armored scales, solar flares arcing around it. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_magmatitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a huge ankylosaurus in jagged obsidian armor with rivers of lava between the plates, a tail club like a burning meteor. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_hellraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a lean utahraptor with dark crimson feathers and sickle claws that burn like red-hot blades, ember trails following each slash. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_pyrocerato.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an armored triceratops with three horns burning with intense blue flame, a frill like a volcanic war shield, charcoal-black hide with glowing cracks. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_phoenixornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a giant prehistoric terror bird reborn from flames, with phoenix-like fiery feathers, a long flowing burning tail and a golden beak. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_cinderdrake.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a giant armored prehistoric crocodile with smoldering ember scales, smoke pouring from its back ridges and glowing orange eyes. Element feel: fire (warm reds and oranges). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_abyssleviathan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an enormous leviathan-like mosasaurus with abyss-black scales and glowing blue bioluminescent rune patterns, armored jaw and a whirlpool around it. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_tidalkaiser.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic liopleurodon with an armored trident-shaped jaw, deep navy and silver scales, crashing tidal waves curling around its body. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_stormptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pteranodon wrapped in a raging hurricane, storm-gray wings crackling with blue lightning, rain swirling around it. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_frostfang.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a saber-toothed cat armored in jagged ice crystals, two huge frozen fangs, freezing mist flowing from its mouth. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_glacierhorn.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a massive elasmotherium with one gigantic ice-crystal horn, frost-white fur and armored ice plates on its shoulders. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_hydraplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a long-necked plesiosaur with spectral serpent heads made of swirling water rising around its neck, glowing aqua eyes. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_coralguard.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a giant ammonite knight with a spiral shell armored in red coral and pearl plates, glowing tentacles holding a coral shield. Element feel: water (blues). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_gaiarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a towering tyrannosaurus covered in ancient bark armor with glowing emerald veins, a crown of thorns, roots and vines bursting from the ground around it. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_yggdrabrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a colossal sauropod carrying a giant glowing world-tree on its back, roots wrapped around its legs like armor, floating golden leaves. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_thornblade.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a velociraptor with razor-sharp leaf blades along its arms and tail, dark green armored feathers, a storm of cut leaves around it. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_venomspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a spinosaurus with a sail of poisonous jungle flowers in deep purple and green, toxic mist drifting around, sharp vine whips. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_jungletitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic prehistoric ape armored with thick vines and mossy stone plates, huge fists, glowing green eyes. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_emeraldquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a huge quetzalcoatlus with wings of translucent emerald crystal leaves, a sharp crystal crest and a green wind spiral. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_meganeura.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a giant prehistoric dragonfly with four razor-edged wings that shine like green steel blades, armored body and glowing compound eyes. Element feel: nature (greens). This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_shadowrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a black obsidian-armored tyrannosaurus wreathed in violet shadow flames, glowing red eyes, spectral claws of darkness. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_thunderhorn.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gold-armored triceratops crackling with lightning, three horns charged with electricity, a frill shaped like a thunder shield. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_ragnaraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a sleek silver-armored raptor with blades of white light on its arms, starlight trails and a glowing visor-like crest. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_celestialptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic pterosaur with wings full of stars and galaxies, a glowing halo above its crest, soft cosmic light. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_chronodraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mysterious dinosaur with golden clock-like rings orbiting its body and crystal plates on its back showing swirling galaxies. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (mythic, the very top rarity): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles, a few golden ornaments and a faint halo of light. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_ironmammoth.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mammoth in heavy iron-plated war armor with huge steel-capped tusks, battle scars and a fierce glare. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_skullking.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a carnotaurus wearing armor made of giant bone skulls, sharp bone horns, dark gray hide with glowing white eyes. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `creature/g_pharaosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a golden-armored ouranosaurus like an ancient desert pharaoh, with a sun-disk sail, blue and gold royal patterns and swirling sand. Element feel: earthy natural colors. This is an ULTRA-RARE gacha-exclusive creature (legendary): make it look EXTREMELY cool and powerful, the kind of creature young adult gamers would scream about when they pull it. Sharp armored silhouette, glowing energy lines, dramatic heroic pose, strong aura and particles. Proportions can be more heroic and sleek than the friendly base style (less chubby, longer legs, fiercer face), but keep the same art style (bold clean outlines, bright cel shading), full body, facing right.
```

### `fossil/g_infernokaiser.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a colossal tyrannosaurus emperor clad in black volcanic armor plates split by molten-gold cracks. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_blazewyvern.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a sleek giant pterosaur whose wings are roaring sheets of fire edged. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_solarspino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a massive spinosaurus whose huge back sail blazes like the corona of the sun. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_magmatitan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a huge ankylosaurus in jagged obsidian armor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_hellraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a lean utahraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_pyrocerato.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an armored triceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_phoenixornis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a giant prehistoric terror bird reborn from flames. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_cinderdrake.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a giant armored prehistoric crocodile. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_abyssleviathan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an enormous leviathan-like mosasaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_tidalkaiser.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic liopleurodon. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_stormptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pteranodon wrapped in a raging hurricane. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_frostfang.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a saber-toothed cat armored in jagged ice crystals. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_glacierhorn.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a massive elasmotherium. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_hydraplesio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a long-necked plesiosaur. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_coralguard.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a giant ammonite knight. Top-left: the fossilized OPENING (front) part of the shell, with ridges. Top-right: the fossilized MIDDLE part of the shell, pearly with ridges. Bottom-left: the small fossilized TIP / CENTER of the shell. Bottom-right: a slab piece showing small TENTACLE imprints, cut out along its outline. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_gaiarex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a towering tyrannosaurus covered in ancient bark armor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_yggdrabrachio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a colossal sauropod carrying a giant glowing world-tree on its back. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_thornblade.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a velociraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_venomspino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a spinosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_jungletitan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic prehistoric ape armored. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_emeraldquetz.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a huge quetzalcoatlus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_meganeura.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a giant prehistoric dragonfly. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_shadowrex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a black obsidian-armored tyrannosaurus wreathed in violet shadow flames. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_thunderhorn.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gold-armored triceratops crackling. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_ragnaraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a sleek silver-armored raptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_celestialptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic pterosaur. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_chronodraco.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mysterious dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_ironmammoth.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mammoth in heavy iron-plated war armor. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_skullking.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a carnotaurus wearing armor made of giant bone skulls. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/g_pharaosaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a golden-armored ouranosaurus like an ancient desert pharaoh. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `creature_shiny/g_infernokaiser.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_infernokaiser.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_blazewyvern.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_blazewyvern.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_solarspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_solarspino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_magmatitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_magmatitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_hellraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_hellraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_pyrocerato.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_pyrocerato.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_phoenixornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_phoenixornis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_cinderdrake.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_cinderdrake.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_abyssleviathan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_abyssleviathan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_tidalkaiser.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_tidalkaiser.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_stormptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_stormptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_frostfang.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_frostfang.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_glacierhorn.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_glacierhorn.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_hydraplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_hydraplesio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_coralguard.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_coralguard.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_gaiarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_gaiarex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_yggdrabrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_yggdrabrachio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_thornblade.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_thornblade.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_venomspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_venomspino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_jungletitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_jungletitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_emeraldquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_emeraldquetz.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_meganeura.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_meganeura.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_shadowrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_shadowrex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_thunderhorn.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_thunderhorn.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_ragnaraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_ragnaraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_celestialptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_celestialptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_chronodraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_chronodraco.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_ironmammoth.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_ironmammoth.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_skullking.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_skullking.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/g_pharaosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/g_pharaosaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

