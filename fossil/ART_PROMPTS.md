# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 412 枚。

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

## 1. まず最初に（絵の感じを決める4枚）

### `chara/player.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The hero: a cheerful 11-year-old kid fossil hunter with an orange explorer vest with many pockets, a yellow mining helmet with a lamp, a small pickaxe on the belt, short brown hair, big energetic smile. Gender-neutral look.
```

### `creature/flarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tyrannosaurus-like theropod with crimson scales, glowing orange cracks like magma along its body, small flames at the tips of its teeth. Element feel: fire (warm reds and oranges).
```

### `fossil/flarex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tyrannosaurus-like theropod. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `ui/btn_main.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A big main button: a wide rounded-rectangle plate, bright orange-amber with a lighter top edge and a darker bottom lip that looks pressable. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

## 2. キャラ（ふっかつした生き物）

### `creature/emberstego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a stegosaurus-like dinosaur with burnt-orange skin and back plates that glow like hot coals, spiked tail with small sparks. Element feel: fire (warm reds and oranges).
```

### `creature/magmaspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a spinosaurus-like dinosaur with a huge sail on its back that looks like flowing lava, dark obsidian scales and golden eyes. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/leafraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a small raptor dinosaur with leaf-green feathers, a sickle claw on each foot, and leaf-shaped feather crest. Element feel: nature (greens).
```

### `creature/greenceratops.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a triceratops-like dinosaur with three horns and a large frill covered with moss and tiny flowers, olive green skin. Element feel: nature (greens).
```

### `creature/clubankylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ankylosaurus-like armored dinosaur with bark-like armor plates, mushrooms growing on its back, and a heavy club tail. Element feel: nature (greens).
```

### `creature/tallbrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a brachiosaurus-like long-necked dinosaur with gentle eyes, vines and leaves wrapped around its long neck, pale green skin. Element feel: nature (greens).
```

### `creature/aquaptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pteranodon-like flying reptile with sea-blue wings, a long head crest shaped like a wave, and water droplets on its wing tips. Element feel: water (blues).
```

### `creature/spiralmonite.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ammonite with a pearly spiral shell in turquoise and white, small tentacles, big friendly eyes. Element feel: water (blues).
```

### `creature/wavemosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mosasaur-like marine reptile with deep navy scales, white belly, flipper limbs and a shark-like tail fin with wave patterns. Element feel: water (blues).
```

### `creature/tundramammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a woolly mammoth with shaggy chestnut fur, huge curved tusks with frost on them, and small ice crystals in its fur. Element feel: earthy natural colors.
```

### `creature/kibasmilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a saber-toothed cat with sandy fur and dark stripes, two very long fangs, strong front legs. Element feel: earthy natural colors.
```

### `creature/trilobee.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a small round trilobite with a segmented shell in sandy brown, many tiny legs, big round eyes. Element feel: earthy natural colors.
```

### `creature/cinderaptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a small quick raptor dinosaur with ember-red feathers whose tips glow like sparks. Element feel: fire (warm reds and oranges).
```

### `creature/blazeceratops.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a triceratops-like dinosaur with a frill shaped like a ring of flames and dark red scales. Element feel: fire (warm reds and oranges).
```

### `creature/ashpachy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pachycephalosaurus with a smoldering dome-shaped head covered in gray ash and orange cracks. Element feel: fire (warm reds and oranges).
```

### `creature/lavallo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an allosaurus-like predator with black scales and bright lava-orange stripes. Element feel: fire (warm reds and oranges).
```

### `creature/coalankylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ankylosaurus with armor plates like glowing lumps of coal and a tail club that smolders. Element feel: fire (warm reds and oranges).
```

### `creature/sunptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pterosaur with wide orange wings that glow like a sunset and a short pointed crest. Element feel: fire (warm reds and oranges).
```

### `creature/flarecarno.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a carnotaurus with two short horns that burn like torches and tiny arms, crimson skin. Element feel: fire (warm reds and oranges).
```

### `creature/smokedimetro.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a dimetrodon with a tall sail on its back that lets out soft gray smoke, rusty brown skin. Element feel: fire (warm reds and oranges).
```

### `creature/heatgorgo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gorgonopsid (ancient saber-toothed reptile-like predator) with red-hot fangs and reddish hide. Element feel: fire (warm reds and oranges).
```

### `creature/emberelephant.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mammoth with fiery orange-red fur like flickering flames and tusks glowing at the tips. Element feel: fire (warm reds and oranges).
```

### `creature/hotbaryonyx.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a baryonyx with a long crocodile-like snout and huge hooked thumb claws that glow red-hot. Element feel: fire (warm reds and oranges).
```

### `creature/infernoquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic quetzalcoatlus-like pterosaur with vast wings trailing flames like a phoenix. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/sparkcompy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tiny compsognathus with yellow-orange scales that crackle with little sparks. Element feel: fire (warm reds and oranges).
```

### `creature/flamenura.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a giant prehistoric dragonfly (meganeura) with four flame-patterned wings and a red body. Element feel: fire (warm reds and oranges).
```

### `creature/volcanosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a huge long-necked sauropod whose back has small rocky cones that puff steam like tiny volcanoes. Element feel: fire (warm reds and oranges).
```

### `creature/torchtrilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a trilobite with a shell that glows orange like a lantern from inside. Element feel: fire (warm reds and oranges).
```

### `creature/magmanite.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ammonite with a dark spiral shell lined with glowing magma-orange ridges. Element feel: fire (warm reds and oranges).
```

### `creature/flarebird.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an archaeopteryx-like early bird with flame-red feathers, toothy beak and clawed wings. Element feel: fire (warm reds and oranges).
```

### `creature/hellpig.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an entelodont (huge prehistoric pig-like mammal) with a big bony jaw, coarse black-red bristles that smolder. Element feel: fire (warm reds and oranges).
```

### `creature/blazeterror.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a terror bird (giant flightless predatory bird) with a huge hooked beak and fiery orange plumage. Element feel: fire (warm reds and oranges).
```

### `creature/solrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic tyrannosaurus with golden scales and a radiant sun-like halo of flame around its neck. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/emberiguano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an iguanodon with thumb spikes that glow like hot iron and warm brown skin with orange speckles. Element feel: fire (warm reds and oranges).
```

### `creature/bubbleplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a plesiosaur with a long neck, four flippers and a pale blue body dotted with shiny bubble patterns. Element feel: water (blues).
```

### `creature/tideichthyo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a dolphin-shaped ichthyosaur with huge round eyes, a crescent tail and teal skin. Element feel: water (blues).
```

### `creature/deepmegalo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a megalodon, a gigantic shark with rows of big triangular teeth and dark navy skin. Element feel: water (blues).
```

### `creature/armorfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a dunkleosteus, an armored prehistoric fish with a heavy bony head plate and blade-like jaw plates. Element feel: water (blues).
```

### `creature/rainanomalo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an anomalocaris with flowing side flaps, two spiky grabbing arms and big stalked eyes, blue-purple body. Element feel: water (blues).
```

### `creature/pearlnauti.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an orthocone nautiloid with a long straight cone-shaped pearly shell and soft tentacles. Element feel: water (blues).
```

### `creature/frostlio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a liopleurodon with a big crocodile-like head, four strong flippers and icy-blue skin with frost patterns. Element feel: water (blues).
```

### `creature/mistelasmo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an elasmosaurus with an extremely long neck and a misty white-blue body. Element feel: water (blues).
```

### `creature/seaturtle.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an archelon, a giant prehistoric sea turtle with a leathery ridged shell and big front flippers. Element feel: water (blues).
```

### `creature/coralcrino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a crinoid (sea lily) with a long segmented stalk and feathery arms like a flower, coral pink and white. Element feel: water (blues).
```

### `creature/inkbelem.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a belemnite, a squid-like creature with a bullet-shaped inner shell, ten arms and dark blue ink spots. Element feel: water (blues).
```

### `creature/longneckty.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tanystropheus with an absurdly long stiff neck, a small head and a lizard body, sea-green skin. Element feel: water (blues).
```

### `creature/glacierbasilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a basilosaurus, a long serpent-like ancient whale with small flippers and sharp teeth, ice-blue and white. Element feel: water (blues).
```

### `creature/dropdiplo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a diplocaulus, an amphibian with a wide boomerang-shaped head and a flat body, aqua blue. Element feel: water (blues).
```

### `creature/sawhelico.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a helicoprion, a shark-like fish with a spiral whorl of teeth in its lower jaw, steel blue. Element feel: water (blues).
```

### `creature/kronoking.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic kronosaurus with an enormous head, four powerful flippers and deep blue scales with glowing wave patterns. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/seascorpion.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a eurypterid (sea scorpion) with paddle legs, big pincers and a segmented teal body. Element feel: water (blues).
```

### `creature/shellcrusher.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a placodus, a stocky marine reptile with flat crushing teeth, a bumpy back and short flippers. Element feel: water (blues).
```

### `creature/devilfrog.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a beelzebufo, a huge round prehistoric frog with a wide mouth and green-blue skin with warty spots. Element feel: water (blues).
```

### `creature/finwalker.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tiktaalik, a fish with sturdy leg-like front fins, a flat head and scaly olive-blue body. Element feel: water (blues).
```

### `creature/sievptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pterodaustro, a pink-tinted pterosaur with a long upward-curved jaw full of fine bristle teeth. Element feel: water (blues).
```

### `creature/leviathan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a livyatan, a giant prehistoric sperm whale with enormous teeth on both jaws, dark blue-gray with white scars. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/mossiguano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an iguanodon covered in soft moss with tiny ferns growing on its back, thumb spikes. Element feel: nature (greens).
```

### `creature/fernpara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a parasaurolophus with a long backward head crest shaped like a fern leaf, green and cream stripes. Element feel: nature (greens).
```

### `creature/vineamarga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an amargasaurus with two rows of tall neck spines wrapped in green vines and small leaves. Element feel: nature (greens).
```

### `creature/thornstyraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a styracosaurus with a frill of long spikes like rose thorns and a big nose horn, dark green. Element feel: nature (greens).
```

### `creature/bloommaia.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a maiasaura with a gentle face and flowers blooming along its back, soft green skin. Element feel: nature (greens).
```

### `creature/scythetheri.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a therizinosaurus with enormous scythe-like claws, a pot belly and leafy green feathers. Element feel: nature (greens).
```

### `creature/sproutpsitta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a psittacosaurus with a parrot-like beak, quill bristles on its tail like new sprouts. Element feel: nature (greens).
```

### `creature/treediplo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a diplodocus with a small tree growing on its back and a very long whip tail, bark-brown and green. Element feel: nature (greens).
```

### `creature/galegalli.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gallimimus, an ostrich-like dinosaur with long legs and leaf-green feathers. Element feel: nature (greens).
```

### `creature/eggovi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an oviraptor with a rounded head crest, a toothless beak and green-yellow feathers, holding a leaf. Element feel: nature (greens).
```

### `creature/forestdeino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a deinonychus with a big sickle claw on each foot and moss-green feathers with dark stripes. Element feel: nature (greens).
```

### `creature/leaftailrham.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a rhamphorhynchus with a long tail ending in a leaf-shaped vane and green wings. Element feel: nature (greens).
```

### `creature/mossmega.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a megatherium, a giant ground sloth standing tall with long claws and shaggy fur with moss growing in it. Element feel: nature (greens).
```

### `creature/seedglypto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a glyptodon, an armadillo-like mammal with a big dome shell where small plants and seeds sprout. Element feel: nature (greens).
```

### `creature/bellcrest.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a lambeosaurus with a hatchet-shaped head crest decorated with bell-like white flowers. Element feel: nature (greens).
```

### `creature/ferndmonto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an edmontosaurus with a wide duck-like bill and fern-patterned green skin. Element feel: nature (greens).
```

### `creature/rosekentro.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a kentrosaurus with back plates turning into long spikes like rose stems, with a few red rose buds. Element feel: nature (greens).
```

### `creature/twinhornarsi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an arsinoitherium, a rhino-like mammal with two huge horns side by side on its nose, olive-green skin. Element feel: nature (greens).
```

### `creature/clawchalico.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a chalicothere, a horse-like mammal with long front legs, knuckle-walking claws and leafy mane. Element feel: nature (greens).
```

### `creature/jungletitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic titanosaur whose back is a whole little forest with tall trees, vines hanging from its neck. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/verdantgiga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic giganotosaurus with emerald scales, leaf-shaped crystal spikes along its spine and golden eyes. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/stonepachy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pachycephalosaurus with a thick stone-gray dome skull ringed with little knobs. Element feel: earthy natural colors.
```

### `creature/woollyrhino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a woolly rhinoceros with long shaggy brown fur and a huge flat front horn. Element feel: earthy natural colors.
```

### `creature/direwolfy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a dire wolf, a big sturdy prehistoric wolf with gray fur and strong jaws. Element feel: earthy natural colors.
```

### `creature/bigantler.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a megaloceros (giant deer) with enormous wide palm-shaped antlers and reddish-brown coat. Element feel: earthy natural colors.
```

### `creature/cavebear.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a cave bear with a huge domed head, thick dark brown fur and big claws. Element feel: earthy natural colors.
```

### `creature/bigbird.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gastornis, a huge flightless bird with a massive parrot-like beak and gray-brown feathers. Element feel: earthy natural colors.
```

### `creature/bigjaw.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an andrewsarchus, a big hoofed predator mammal with a very long massive skull and dark fur. Element feel: earthy natural colors.
```

### `creature/giantrhino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a paraceratherium, a gigantic hornless rhino with a long neck and long legs, gray skin. Element feel: earthy natural colors.
```

### `creature/clubglypto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a doedicurus, a glyptodont with a dome shell and a spiked club tail, sandy brown. Element feel: earthy natural colors.
```

### `creature/scimitarcat.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a homotherium (scimitar-toothed cat) with flat curved fangs, long front legs and pale tawny fur. Element feel: earthy natural colors.
```

### `creature/downtusk.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a deinotherium, an elephant-like giant with tusks curving downward from its lower jaw. Element feel: earthy natural colors.
```

### `creature/stubbornmoscho.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a moschops, a stocky barrel-chested synapsid with a thick skull and short legs, tan colored. Element feel: earthy natural colors.
```

### `creature/bigheaddimor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a dimorphodon, a small pterosaur with a huge puffin-like head and colorful beak. Element feel: earthy natural colors.
```

### `creature/fourwing.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a microraptor, a crow-sized feathered dinosaur with four wings (feathers on arms and legs), iridescent black. Element feel: earthy natural colors.
```

### `creature/megapede.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an arthropleura, a giant millipede with many segmented plates and lots of legs, brown and cream. Element feel: earthy natural colors.
```

### `creature/giantmonitor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a megalania, a giant monitor lizard with a long forked tongue, spotted gray-brown scales. Element feel: earthy natural colors.
```

### `creature/titanoboa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a titanoboa, a gigantic prehistoric snake with thick coils and olive-brown diamond patterns. Element feel: earthy natural colors.
```

### `creature/supercroc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a sarcosuchus, a giant crocodile with a long snout ending in a bulb and armored back scutes. Element feel: earthy natural colors.
```

### `creature/hornnose.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a ceratosaurus with a blade-like nose horn, small brow horns and a row of bony bumps on its back. Element feel: earthy natural colors.
```

### `creature/stegodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a stegodon, an elephant-like animal with very long straight tusks close together and a domed head. Element feel: earthy natural colors.
```

### `creature/terratitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a colossal titanosaur with a body like a rocky mountain, stone plates on its back and a calm wise face. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/mysterysaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mysterious dinosaur whose skin shows a glowing white skeleton pattern, with question-mark-shaped crest and starry eyes. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

## 3. 人

### `chara/professor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The museum director: a kind old scientist with a big white mustache, round glasses, a long white lab coat over a brown sweater, holding a big magnifying glass, happy expression.
```

### `chara/helper.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The cleaning helper mascot that sits next to the player and comments: a tiny round flying creature shaped like a fluffy cream-colored bone with small wings, big sparkly eyes, a little brush tucked on its back, cheerful face. Upper body / whole small body, front view.
```

### `chara/rival2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. Another grunt of the same comical gang of fossil thieves (same dark purple jumpsuit and bone-pattern cloth mask), but tall and skinny with a pickaxe and a big magnifying glass, goofy pose (kid-friendly, not scary).
```

### `chara/shopkeeper.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The digging-tools shopkeeper: a friendly middle-aged woman with rolled-up sleeves, a canvas apron full of tools, a bandana, goggles on her forehead, holding a small drill, warm smile.
```

### `chara/rival.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A grunt of a comical gang of fossil thieves: dark purple jumpsuit, a cloth mask with a white bone pattern, a sack on the back, holding a small shovel, sneaky but funny pose (kid-friendly, not scary).
```

### `chara/boss_forest.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. a tall young man, leader of a gang of fossil thieves, green bandana, vest with bone-shaped buttons, holding a big shovel over his shoulder, confident grin.
```

### `chara/boss_coast.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. a cool young woman, leader of a gang of fossil thieves, sailor-style coat in navy with bone-shaped buttons, goggles on her head, holding a harpoon-shaped digging tool, smug smile.
```

### `chara/boss_volcano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. a big muscular man, leader of a gang of fossil thieves, heat-proof red armor, a giant pickaxe, a bone-shaped mask pushed up on his forehead, loud laughing face.
```

### `chara/boss_glacier.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. the boss of a gang of fossil thieves, a tall mysterious man in a long purple coat with a fur collar, a cane topped with a fake crystal skull, a monocle, theatrical villain pose (not scary, kid-friendly).
```

## 4. 化石（1体につき1枚。4つの部位を2×2にならべた絵）

### `fossil/emberstego.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a stegosaurus-like dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a backbone section with two big diamond-shaped back plates. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/magmaspino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a spinosaurus-like dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a backbone section with very tall sail spines. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leafraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a small raptor dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/greenceratops.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a triceratops-like dinosaur. Top-left: the SKULL with three horns and the big bony frill. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clubankylo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ankylosaurus-like armored dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL ending in a big round bony club. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tallbrachio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a brachiosaurus-like long-necked dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/aquaptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pteranodon-like flying reptile. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/spiralmonite.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ammonite. Top-left: the fossilized OPENING (front) part of the shell, with ridges. Top-right: the fossilized MIDDLE part of the shell, pearly with ridges. Bottom-left: the small fossilized TIP / CENTER of the shell. Bottom-right: a slab piece showing small TENTACLE imprints, cut out along its outline. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/wavemosa.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mosasaur-like marine reptile. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tundramammo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a woolly mammoth. Top-left: the SKULL with two long curved TUSKS. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/kibasmilo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a saber-toothed cat. Top-left: the SKULL of a saber-toothed cat with two very long fangs. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/trilobee.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a small round trilobite. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cinderaptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a small quick raptor dinosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/blazeceratops.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a triceratops-like dinosaur. Top-left: the SKULL with three horns and the big bony frill. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ashpachy.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pachycephalosaurus. Top-left: the thick DOME-shaped skull. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/lavallo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an allosaurus-like predator. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/coalankylo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ankylosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL ending in a big round bony club. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sunptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pterosaur. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/flarecarno.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a carnotaurus. Top-left: the short SKULL with two horns. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/smokedimetro.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a dimetrodon. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a backbone section with very tall sail spines. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/heatgorgo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gorgonopsid (ancient saber-toothed reptile-like predator). Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/emberelephant.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mammoth. Top-left: the SKULL with two long curved TUSKS. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hotbaryonyx.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a baryonyx. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/infernoquetz.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic quetzalcoatlus-like pterosaur. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sparkcompy.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tiny compsognathus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/flamenura.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a giant prehistoric dragonfly (meganeura). Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/volcanosaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a huge long-necked sauropod whose back has small rocky cones that puff steam like tiny volcanoes. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/torchtrilo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a trilobite. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/magmanite.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ammonite. Top-left: the fossilized OPENING (front) part of the shell, with ridges. Top-right: the fossilized MIDDLE part of the shell, pearly with ridges. Bottom-left: the small fossilized TIP / CENTER of the shell. Bottom-right: a slab piece showing small TENTACLE imprints, cut out along its outline. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/flarebird.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an archaeopteryx-like early bird. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hellpig.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an entelodont (huge prehistoric pig-like mammal). Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/blazeterror.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a terror bird (giant flightless predatory bird). Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/solrex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic tyrannosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/emberiguano.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an iguanodon. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bubbleplesio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a plesiosaur. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tideichthyo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a dolphin-shaped ichthyosaur. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/deepmegalo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a megalodon. Top-left: a set of big triangular shark TEETH with part of the jaw. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/armorfish.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a dunkleosteus. Top-left: the armored HEAD plates with blade-like jaw plates. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/rainanomalo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an anomalocaris. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pearlnauti.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an orthocone nautiloid. Top-left: the fossilized OPENING (front) part of the shell, with ridges. Top-right: the fossilized MIDDLE part of the shell, pearly with ridges. Bottom-left: the small fossilized TIP / CENTER of the shell. Bottom-right: a slab piece showing small TENTACLE imprints, cut out along its outline. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/frostlio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a liopleurodon. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mistelasmo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an elasmosaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/seaturtle.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an archelon. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/coralcrino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a crinoid (sea lily). Top-left: the fossilized CROWN with feathery arms. Top-right: a segment of the fossilized STALK made of disc-shaped pieces. Bottom-left: the fossilized ROOT holdfast. Bottom-right: a few fossilized ARM pieces. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/inkbelem.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a belemnite. Top-left: the fossilized OPENING (front) part of the shell, with ridges. Top-right: the fossilized MIDDLE part of the shell, pearly with ridges. Bottom-left: the small fossilized TIP / CENTER of the shell. Bottom-right: a slab piece showing small TENTACLE imprints, cut out along its outline. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/longneckty.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tanystropheus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/glacierbasilo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a basilosaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/dropdiplo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a diplocaulus. Top-left: the wide boomerang-shaped SKULL. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sawhelico.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a helicoprion. Top-left: the lower JAW with a spiral whorl of teeth. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/kronoking.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic kronosaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/seascorpion.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a eurypterid (sea scorpion). Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/shellcrusher.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a placodus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/devilfrog.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a beelzebufo. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/finwalker.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tiktaalik. Top-left: the bony HEAD / JAW with teeth. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sievptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pterodaustro. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leviathan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a livyatan. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mossiguano.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an iguanodon covered in soft moss. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/fernpara.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a parasaurolophus. Top-left: the SKULL with a long tube-like crest. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/vineamarga.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an amargasaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a NECK section with two rows of tall spines. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/thornstyraco.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a styracosaurus. Top-left: the SKULL with a nose horn and a frill of long spikes. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bloommaia.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a maiasaura. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/scythetheri.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a therizinosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: an ARM with three enormous scythe-like claws. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sproutpsitta.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a psittacosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/treediplo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a diplodocus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/galegalli.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gallimimus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/eggovi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an oviraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/forestdeino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a deinonychus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leaftailrham.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a rhamphorhynchus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mossmega.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a megatherium. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/seedglypto.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a glyptodon. Top-left: the SKULL with teeth. Top-right: the DOME SHELL made of many small bony plates. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bellcrest.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a lambeosaurus. Top-left: the SKULL with a hatchet-shaped crest. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ferndmonto.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an edmontosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/rosekentro.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a kentrosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a backbone section with plates and long spikes. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/twinhornarsi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an arsinoitherium. Top-left: the SKULL with two huge horns side by side. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clawchalico.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a chalicothere. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/jungletitan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic titanosaur whose back is a whole little forest. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/verdantgiga.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic giganotosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/stonepachy.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pachycephalosaurus. Top-left: the thick DOME-shaped skull ringed with knobs. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/woollyrhino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a woolly rhinoceros. Top-left: the long SKULL with a big horn base. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/direwolfy.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a dire wolf. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bigantler.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a megaloceros (giant deer). Top-left: the SKULL with enormous palm-shaped antlers. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cavebear.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a cave bear. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bigbird.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gastornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bigjaw.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an andrewsarchus. Top-left: the very long massive SKULL. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/giantrhino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a paraceratherium. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clubglypto.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a doedicurus. Top-left: the SKULL with teeth. Top-right: the DOME SHELL made of many small bony plates. Bottom-left: the TAIL with a spiked bony club. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/scimitarcat.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a homotherium (scimitar-toothed cat). Top-left: the SKULL of a cat with flat curved fangs. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/downtusk.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a deinotherium. Top-left: the SKULL with lower jaw tusks curving DOWNWARD. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/stubbornmoscho.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a moschops. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/bigheaddimor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a dimorphodon. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/fourwing.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a microraptor. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/megapede.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an arthropleura. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/giantmonitor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a megalania. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/titanoboa.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a titanoboa. Top-left: the SKULL with curved fangs. Top-right: a long curved section of SPINE with many thin ribs. Bottom-left: the thin TAIL TIP vertebrae. Bottom-right: another coiled section of SPINE with ribs. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/supercroc.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a sarcosuchus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hornnose.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a ceratosaurus. Top-left: the SKULL with a blade-like nose horn. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/stegodon.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a stegodon. Top-left: the SKULL with two very long straight TUSKS. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/terratitan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a colossal titanosaur. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mysterysaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mysterious dinosaur whose skin shows a glowing white skeleton pattern. Top-left: the SKULL with a crest shaped like a question mark. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

## 5. 地面・岩・背景

### `tile/forest_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "forest" area: soft grass with small clovers and a few tiny flowers.
```

### `tile/forest_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "forest" area: a round dense bush/tree crown seen from above, filling the tile. Put the same ground as the walkable tile (soft grass with small clovers and a few tiny flowers) around its edges so it fits next to the ground tile.
```

### `rock/forest_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of mossy brown sandstone, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/forest_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of mossy brown sandstone, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/forest_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of mossy brown sandstone, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/forest_inner1.png`
```
Seamless texture of the SHALLOW inside layer of mossy brown sandstone: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/forest_inner2.png`
```
Seamless texture of the DEEP inside layer of mossy brown sandstone, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/forest_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "forest" area ground (soft grass with small clovers and a few tiny flowers), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/forest.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a deep, friendly ancient forest with giant ferns, mossy rocks and sunbeams, a dig site with wooden stakes and rope in the foreground.
```

### `tile/coast_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "coast" area: light beach sand with small shells and pebbles.
```

### `tile/coast_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "coast" area: a big blue-gray coastal boulder with a little seaweed, filling the tile. Put the same ground as the walkable tile (light beach sand with small shells and pebbles) around its edges so it fits next to the ground tile.
```

### `rock/coast_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of layered gray-beige coastal sedimentary rock, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/coast_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of layered gray-beige coastal sedimentary rock, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/coast_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of layered gray-beige coastal sedimentary rock, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/coast_inner1.png`
```
Seamless texture of the SHALLOW inside layer of layered gray-beige coastal sedimentary rock: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/coast_inner2.png`
```
Seamless texture of the DEEP inside layer of layered gray-beige coastal sedimentary rock, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/coast_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "coast" area ground (light beach sand with small shells and pebbles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/coast.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a sunny sea cliff coast with striped rock layers, waves, seagulls far away, a dig site on the sand in the foreground.
```

### `tile/volcano_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "volcano" area: dark volcanic ash ground with small glowing cracks.
```

### `tile/volcano_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "volcano" area: a black jagged lava rock with faint orange glowing veins, filling the tile. Put the same ground as the walkable tile (dark volcanic ash ground with small glowing cracks) around its edges so it fits next to the ground tile.
```

### `rock/volcano_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark reddish volcanic rock with tiny glowing specks, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/volcano_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark reddish volcanic rock with tiny glowing specks, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/volcano_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark reddish volcanic rock with tiny glowing specks, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/volcano_inner1.png`
```
Seamless texture of the SHALLOW inside layer of dark reddish volcanic rock with tiny glowing specks: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/volcano_inner2.png`
```
Seamless texture of the DEEP inside layer of dark reddish volcanic rock with tiny glowing specks, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/volcano_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "volcano" area ground (dark volcanic ash ground with small glowing cracks), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/volcano.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a volcano area with a smoking volcano in the distance, red sky, cooled lava fields and a dig site with heat-proof equipment in the foreground (bright and adventurous, not scary).
```

### `tile/glacier_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "glacier" area: packed snow with light blue shadows and small ice sparkles.
```

### `tile/glacier_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "glacier" area: a big chunk of clear blue ice, filling the tile. Put the same ground as the walkable tile (packed snow with light blue shadows and small ice sparkles) around its edges so it fits next to the ground tile.
```

### `rock/glacier_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of frozen gray permafrost rock with ice crystals, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/glacier_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of frozen gray permafrost rock with ice crystals, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/glacier_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of frozen gray permafrost rock with ice crystals, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/glacier_inner1.png`
```
Seamless texture of the SHALLOW inside layer of frozen gray permafrost rock with ice crystals: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/glacier_inner2.png`
```
Seamless texture of the DEEP inside layer of frozen gray permafrost rock with ice crystals, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/glacier_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "glacier" area ground (packed snow with light blue shadows and small ice sparkles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/glacier.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a sparkling glacier valley with blue ice walls, snow, northern lights in the sky and a dig site in the foreground.
```

### `rock/legend_1.png`
```
Game item illustration: ONE big special rock that a legendary fossil is buried inside: a rare, mysterious rock: dark blue-violet stone with shining golden veins and a few glowing crystal clusters, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading, a faint magical glow around it. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/legend_2.png`
```
Game item illustration: ONE big special rock that a legendary fossil is buried inside: a rare, mysterious rock: dark blue-violet stone with shining golden veins and a few glowing crystal clusters, seen straight from the front, a chunky, lumpy boulder with a few crystal points sticking out of the top, wider than tall (about 4:3), big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading, a faint magical glow around it. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/legend_inner1.png`
```
Seamless texture of the SHALLOW inside layer of a rare, mysterious rock: dark blue-violet stone with shining golden veins and a few glowing crystal clusters: blue-violet bumpy grains like a honeycomb with tiny gold specks, bright cel-shaded game style, medium-light value. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/legend_inner2.png`
```
Seamless texture of the DEEP inside layer of a rare, mysterious rock: dark blue-violet stone with shining golden veins and a few glowing crystal clusters: dense dark violet grains with many small glowing crystal bits and gold threads, medium value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `bg/title.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Title screen: a sunny island seen from a hill, with a museum building with a big dinosaur skeleton silhouette on its roof sign, dig sites, a volcano and a glacier far away, bright blue sky. Leave the upper third simpler for the logo.
```

### `bg/museum.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Inside a cozy natural history museum lab: a huge dinosaur skeleton on display in the back, wooden shelves with fossils, a big round revival machine with glowing glass tubes, warm lights.
```

### `bg/areas.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: An illustrated treasure-style island map seen from above: a forest, a sea coast, a volcano and a glacier, dotted paths between them, a museum by the harbor.
```

### `bg/clean.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: A fossil cleaning workbench in a museum lab seen from the front: wooden table, brushes, small hammers, lamps, a magnifier, shelves blurred in the back. Keep the center of the image plain because the rock is placed there.
```

### `bg/team.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: A cozy room in the museum where revived creatures rest: soft hay beds, warm lights, wooden walls with photos and maps.
```

### `bg/dex.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: A museum archive room: tall bookshelves full of field notebooks, fossil drawers, a globe, warm lamp light.
```

### `bg/shop.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: A small digging-tools shop: hammers, drills, helmets and radars on wooden shelves, a counter, warm and welcoming.
```

### `bg/revive.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. A dramatic golden-yellow radiant background for a creature reveal: soft sunburst rays from the center, glowing light, a few sparkles; plain enough that a creature can stand in the middle.
```

## 6. ボタン・枠・バー（画面のデザイン）

### `ui/btn_sub.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A normal button: a wide rounded-rectangle plate of warm brown wood with a lighter top edge, a darker bottom lip and small brass rivets in the corners. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/btn_ok.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A confirm button: a wide rounded-rectangle plate, fresh leaf green with a lighter top edge and a darker bottom lip. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/btn_move.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A battle move button: a wide rounded-rectangle plate of light sandstone with a thin brass border and a darker bottom lip. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/btn_tool.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A tool select button (not selected): a rounded-rectangle plate of muted dark wood. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/btn_tool_on.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. The same tool select button but SELECTED: golden-yellow plate with a soft glowing rim. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/btn_dig.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A big round action button for digging: a thick red-orange round button like an arcade button set in a brass ring, with a small crossed shovel-and-pickaxe emblem in the middle. Square 1024x1024, fully transparent background.
```

### `ui/dpad_arrow.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. One direction-pad key: a rounded square brown-wood key with a big cream arrow pointing straight UP engraved on it. Square 1024x1024, fully transparent background.
```

### `ui/panel.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A message window: a rounded rectangle of light cream parchment paper, with a thin wooden border and small brass corner pieces. The inside must be light so dark text is easy to read. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Square 1024x1024.
```

### `ui/card.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A card / info panel: a rounded rectangle of dark brown wood with a lighter wood border and small brass corner rivets. The inside must be dark and plain so light text is easy to read. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Square 1024x1024.
```

### `ui/unit_frame.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A frame for a monster card in battle: a rounded rectangle with a sandstone border, small bone-shaped corner ornaments, and a dark semi-plain inside. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Square 1024x1024.
```

### `ui/title_plate.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title sign plate: a wooden signboard rounded rectangle with a cream inner area and rope details on the left and right edges. The cream inner area MUST BE COMPLETELY SOLID AND OPAQUE: one flat even cream color (like old paper), with no transparency, no hole, no see-through spot, no blur, no dark shadow, no vignette and no gradient in the middle. Only the area outside the rounded outer corners is transparent. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Square 1024x1024.
```

### `ui/tray.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A square frame for a fossil-cleaning work tray: a thick wooden tray rim with brass corners and a few tools-scratches, seen from the front. The CENTER MUST BE FULLY TRANSPARENT (it is only a frame). IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Square 1024x1024.
```

### `ui/map_frame.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A frame for an exploration map: a thick rim like an old treasure map border made of wood and rope, with small compass ornaments in the corners. The CENTER MUST BE FULLY TRANSPARENT (it is only a frame). IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Square 1024x1024.
```

### `ui/result_rays.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A celebration burst: warm golden light rays radiating from the center with a few sparkles, soft and bright, for behind a revived creature. Square 1024x1024, fully transparent background.
```

### `ui/badge.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A round medal badge with a ribbon-free gold rim and a plain flat center (a letter will be written on it by the game). Square 1024x1024, fully transparent background.
```

### `ui/burst.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A celebration banner shape: a big wide starburst with many sharp points, cream-to-gold gradient inside with a thick dark-brown outline, a little sparkle; the center is plain because big result text is written on it by the game. Wide image 1536x1024, fully transparent background.
```

### `ui/btn_back.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A back button: a wide rounded-rectangle plate of light sandstone with a lighter top edge, a darker bottom lip and a small rope detail on the left edge. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/btn_danger.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A warning button (run away / quit): a wide rounded-rectangle plate, brick red with a lighter top edge, a darker bottom lip and small dark iron rivets. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with the button filling it (about 3:1 shape centered, transparent around it).
```

### `ui/clean_board.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A fossil cleaning work board seen straight from the front, filling the whole image: a flat slate-blue work mat with a faint measuring grid and ruler marks along the edges, a few small brushes and chisel marks at the borders. The middle must be calm and plain because a rock is placed there. Wide image 1536x1024, fills the whole image (no transparency).
```

### `ui/clean_info.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. The background board of a status screen for fossil cleaning, filling the whole image: a light cream-gray panel inside a wooden frame with brass corners. Leave a plain margin about 1/8 of the height all around inside the frame (a timer bar runs there) and a plain light window in the middle (a gauge is drawn there). Wide image 1536x768 (2:1), fills the whole image.
```

### `ui/timer_plate.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A small plate for a countdown timer: a rounded rectangle of light sandstone with brass rivets and a small stopwatch ornament on top; the center is plain because the game writes the numbers on it. Wide image 1536x1024, the plate centered, transparent around it.
```

### `ui/loupe.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A round magnifying-glass frame seen from the front: a thick brass ring with a small handle pointing to the lower right. The INSIDE OF THE RING MUST BE FULLY TRANSPARENT (no glass color). The ring fills about 80% of the image. Square 1024x1024, fully transparent background.
```

### `ui/hp_frame.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. An empty HP bar holder: a long thin rounded bar frame of dark wood with brass ends, the inside dark and empty. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with a long thin bar (about 8:1) centered, transparent around it.
```

### `ui/hp_fill.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. The filling of an HP bar: a long thin rounded bar of bright fresh green with a light glossy stripe on top. IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. Wide image 1536x1024 with a long thin bar (about 8:1) centered, transparent around it.
```

## 7. 文字（タイトル・カウント・結果・ふっかつ）

### `ui/logo.png`
```
Game title logo that says "化石発掘隊" in big, chunky, rounded Japanese letters, warm ivory and orange colors with a thick dark-brown outline, decorated with a small bone and a pickaxe, playful adventure feel. Wide logo on a fully transparent background, 1536x1024. Only the logo, nothing else. (If the Japanese letters come out wrong, make it again; the letters must be exactly 化石発掘隊.)
```

### `ui/count_3.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The number "3", red-orange. Square 1024x1024.
```

### `ui/count_2.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The number "2", yellow. Square 1024x1024.
```

### `ui/count_1.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The number "1", green. Square 1024x1024.
```

### `ui/result_great.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words "大成功!!" in shining gold-orange letters, with small sparkles. Wide image 1536x1024.
```

### `ui/result_good.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words "成功!" in warm orange letters. Wide image 1536x1024.
```

### `ui/result_ok.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese word "まあまあ" in calm sky-blue letters. Wide image 1536x1024.
```

### `ui/result_bad.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese word "しっぱい…" in gray-purple letters, a little droopy. Wide image 1536x1024.
```

### `ui/revive_banner.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese word "ふっかつ！" in bold red-orange letters slanting forward with speed, white inner outline, a few sparkles. Wide image 1536x1024.
```

## 8. エフェクト

### `fx/hammer_hit.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A hammer impact: a white-and-pale-yellow round shock ring with short sharp spikes and a few small rock chips flying outward; the center is empty.
```

### `fx/dust.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. ONE small rock chip / dust grain, tan-orange, chunky with a tiny highlight.
```

### `fx/drill_cursor.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A targeting mark for a drill: a thin red crosshair through a thin white circle with small tick marks; the center is clear.
```

### `fx/crack.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A small crack mark on bone: a dark-brown jagged crack line with a few tiny chips, no background.
```

### `fx/revive_lines.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. Anime speed lines for a dramatic appearance: white sharp rays radiating from the center toward the edges on a transparent background; the center area is empty.
```

### `fx/sparkle.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. ONE shiny golden four-point sparkle star.
```

### `fx/radar_wave.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A radar pulse: a thin glowing light-blue ring with a soft glow; the inside is empty.
```

### `fx/hit.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A hit effect: a white-yellow comic impact star burst with sharp points.
```

### `fx/hit_fire.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A fire attack hit effect: an orange-red burst of flames.
```

### `fx/hit_leaf.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A nature attack hit effect: a burst of sharp green leaves and vines.
```

### `fx/hit_water.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A water attack hit effect: a splash burst of blue water drops.
```

### `fx/heal.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A healing effect: soft green light with small plus marks and sparkles rising.
```

### `fx/guard.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A defense effect: a glowing translucent amber hexagon shield.
```

## 9. アイコン

### `icon/hammer.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A sturdy geology rock hammer with a wooden handle.
```

### `icon/drill.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small handheld fossil-cleaning drill, yellow and gray, with a thin bit.
```

### `icon/radar.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A handheld fossil radar device with a round green screen and a little antenna.
```

### `icon/gold.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A shiny gold coin with a small bone mark on it.
```

### `icon/rock.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round brown rock with a hint of a fossil bone sticking out.
```

### `icon/xray.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small X-ray scanner: a glowing light-blue screen panel showing a white bone silhouette.
```

### `icon/menu_dig.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A pickaxe and a small shovel crossed over a pile of dirt.
```

### `icon/menu_team.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A happy little green dinosaur head with a small bone.
```

### `icon/menu_dex.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. An open field notebook / encyclopedia with a dinosaur footprint on the page.
```

### `icon/menu_shop.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small market shop bag with a wrench and a coin.
```

### `icon/back.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A chunky curved arrow pointing left.
```

### `icon/dig.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A shovel digging into the ground with dirt flying.
```

### `icon/swap.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Two curved arrows chasing each other in a circle (swap).
```

### `icon/run.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A running shoe with speed lines.
```

### `icon/st_on.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A glowing round amber energy gem (full).
```

### `icon/st_off.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. The same round gem but empty: dull, dark gray-brown, no glow.
```

### `icon/el_fire.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round element badge with a red-orange flame symbol.
```

### `icon/el_leaf.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round element badge with a green leaf symbol.
```

### `icon/el_water.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round element badge with a blue water drop symbol.
```

### `icon/el_none.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round element badge with a beige stone/rock symbol.
```

### `icon/bone_on.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small bright cream-white bone, healthy and shiny.
```

### `icon/bone_off.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. The same small bone but broken in the middle, dull gray, cracked.
```

## 10. 新しい機能（ホーム画面アイコン・オープニング・着せかえ・称号・ランキング）

### `icon/app.png`
```
App icon for a kids' fossil-digging adventure RPG game, shown on a smartphone home screen. Same art style as the game: bold clean dark-brown outlines, bright cel shading. Design: the red fire T-rex hero creature (Flarex, the same creature as before) bursting happily out of a cracked rock, with a small pickaxe and a white fossil bone in front, warm golden glow behind. Big, simple and readable even when tiny. Square 1024x1024, the picture FILLS THE WHOLE SQUARE edge to edge (NO transparency, NO rounded corners, NO border; the phone rounds the corners itself), keep important parts away from the outer 10%, no text, no letters.
```

### `scene/op1.png`
```
Story illustration for the opening of a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean bold shapes, cinematic. Portrait 1024x1536, fills the whole image (no transparency), no text. Keep the bottom 30% calm and simple because story text is placed there. Scene: Long, long ago: a sunny prehistoric island full of lush jungle, giant ferns and a calm volcano in the distance; several cute prehistoric creatures (a small T-rex, a long-neck, a winged flyer, a sea creature in the water) living peacefully together. Warm, bright and happy.
```

### `scene/op2.png`
```
Story illustration for the opening of a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean bold shapes, cinematic. Portrait 1024x1536, fills the whole image (no transparency), no text. Keep the bottom 30% calm and simple because story text is placed there. Scene: The island volcano erupting dramatically: orange lava, ash clouds and falling rocks; the prehistoric creatures running away; the sky turns dark red. Exciting but kid-friendly, not scary, no injury.
```

### `scene/op3.png`
```
Story illustration for the opening of a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean bold shapes, cinematic. Portrait 1024x1536, fills the whole image (no transparency), no text. Keep the bottom 30% calm and simple because story text is placed there. Scene: The present day: inside a bright island museum lab, a kind old scientist with a big white mustache, round glasses and a white lab coat proudly presents a big brass-and-glass revival machine with glowing tubes; a fossil skeleton lies on its platform.
```

### `scene/op4.png`
```
Story illustration for the opening of a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean bold shapes, cinematic. Portrait 1024x1536, fills the whole image (no transparency), no text. Keep the bottom 30% calm and simple because story text is placed there. Scene: Night on the island: a comical gang of fossil thieves in dark purple jumpsuits and bone-pattern cloth masks sneaking away with sacks full of fossils, under moonlight; funny and sneaky, kid-friendly, not scary.
```

### `scene/op5.png`
```
Story illustration for the opening of a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean bold shapes, cinematic. Portrait 1024x1536, fills the whole image (no transparency), no text. Keep the bottom 30% calm and simple because story text is placed there. Scene: A brave cheerful 11-year-old kid explorer in an orange vest and a yellow mining helmet with a lamp, standing on a hill holding a pickaxe high, the island and the museum below, morning sun rising, a tiny flying bone-shaped mascot beside them. Hopeful and adventurous, the start of a journey.
```

### `chara/av_girl.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A cheerful 11-year-old girl fossil hunter: orange explorer vest with many pockets, yellow mining helmet with a lamp, brown ponytail, a small brush and pickaxe on the belt, big energetic smile. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_ranger.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid forest ranger explorer: green ranger hat with a leaf badge, olive vest, binoculars around the neck, a leaf-pattern scarf. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_diver.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid sea diver explorer: blue-and-yellow diving suit, diving goggles on the forehead, a small air tank on the back, holding a shell. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_fire.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a silver-orange heat-proof volcano suit with a round visor helmet (face visible), thick gloves, holding a heat-proof hammer. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_snow.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a fluffy white-and-sky-blue winter parka with a fur hood, snow goggles on the forehead, mittens, holding an ice pick. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_doctor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid dressed as a mini scientist: an oversized white lab coat with rolled sleeves, round glasses, holding a big magnifying glass and a small fossil. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_ninja.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid "digging ninja": dark blue ninja outfit with a bone-pattern headband, a small pickaxe used like a ninja tool, cool action pose (kid-friendly). Same body proportions and art style as the hero (chara/player).
```

### `chara/av_knight.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid "bone knight": shining armor decorated with fossil bone shapes, a small cape, a shield shaped like a dinosaur skull, proud pose. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_king.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid "fossil king": a royal red cape with white fur trim, a golden crown decorated with amber and small bones, holding a scepter topped with an ammonite. Same body proportions and art style as the hero (chara/player).
```

### `chara/av_legend.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A legendary kid expedition captain: a long dark explorer coat with gold trim, a captain hat with a golden fossil emblem, a glowing amber pendant, confident heroic pose, majestic. Same body proportions and art style as the hero (chara/player).
```

### `chara/gem_ruby.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in a ruby dress-armor: deep red shining ruby plates on the shoulders and chest, a short flowing red cape, a small ruby tiara-helmet, holding a ruby-tipped explorer pickaxe. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_sapphire.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid sapphire knight: royal blue armor inlaid with big sapphires, a silver-blue cape, a small shield with a sapphire in the center. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_emerald.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid in an emerald explorer outfit: a green explorer jacket studded with emeralds, an emerald-trimmed safari hat, a green gem pendant. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_topaz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid topaz idol: a bright yellow-orange stage outfit decorated with topaz gems, a star-shaped topaz hair clip, holding a sparkly microphone. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_amethyst.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid amethyst wizard: a purple robe and pointy hat decorated with amethyst crystals, holding a staff topped with a big glowing amethyst cluster. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_garnet.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid garnet phantom thief: a dark red tailcoat and top hat with garnet buttons, a small domino mask, a white cape lined with deep red, a garnet brooch (cool and playful, kid-friendly). The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_pearl.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid pearl princess / prince: a white and soft pink outfit covered with strings of shining pearls, a pearl crown, a seashell-shaped pearl scepter. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_aquamarine.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid aquamarine sea captain: a light sea-blue captain coat with aquamarine buttons and epaulettes, a captain hat with an aquamarine badge, a small telescope. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_opal.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid opal fairy: a shimmering outfit that changes color like opal (pink, blue, green flashes), small translucent fairy wings, an opal flower crown. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_moonstone.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid moon messenger in a moonstone outfit: a pale silver-blue flowing robe with glowing moonstones, a crescent-moon headpiece, soft blue glow. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_amber.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid ancient king of amber: golden-orange robes, a crown and scepter made of amber with tiny ancient insects and fossil shapes visible inside, warm golden glow. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_diamond.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid diamond king / queen: a brilliant white-silver royal outfit covered in clear diamonds, a big diamond crown, a long white cape with diamond sparkles, the most dazzling of all. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_crystal.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid crystal guardian: clear quartz crystal armor with prism-like rainbow reflections, crystal shoulder spikes, a crystal sword. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_rose.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid rose-quartz star: a soft pink stage costume with heart-shaped rose quartz gems, a pink ribbon, a sparkly star wand. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_obsidian.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid obsidian dark knight: glossy black obsidian armor with purple gem accents and a dark purple cape, cool and mysterious (kid-friendly, not scary). The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_gold.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid golden tycoon: a shining gold suit with gold nugget buttons, a golden top hat, gold coins and golden gems sparkling around. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_star.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A kid shooting-star costume made of star sapphires: deep blue outfit with gems that show a six-ray star, a comet-tail scarf, star sparkles trailing behind. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `chara/gem_rainbow.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A legendary kid seven-color gem monarch: a magnificent outfit decorated with ruby, topaz, emerald, sapphire, amethyst and diamond in rainbow order, a rainbow gem crown, a rainbow cape, glowing aura. The most special costume. The costume is made with sparkling gemstones: faceted jewels that shine with bright highlights and small star-shaped glints, a few tiny sparkles floating around the character. Glamorous and dazzling, but still cute and kid-friendly. Same body proportions and art style as the hero (chara/player), same kid face.
```

### `card/sparkle.png`
```
Game visual effect overlay for a player card: many small bright sparkles, star-shaped glints and soft glowing light dots scattered around the edges and the middle of the image (leave the very center a little emptier), white, pale gold and light pink-blue colors, bright cel-shaded style. Square 1024x1024, fully transparent background, no text, no characters.
```

### `card/bg_basic.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: Warm museum hall: wooden walls, a big dinosaur skeleton silhouette faintly in the back, soft lamp light.
```

### `card/bg_forest.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A deep green fern forest with sunbeams through the leaves.
```

### `card/bg_coast.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A bright sea coast with blue waves, cliffs with fossil layers and seagulls.
```

### `card/bg_volcano.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A dramatic volcano with glowing lava rivers and a red-orange sky.
```

### `card/bg_glacier.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A shining ice glacier with blue ice cliffs, snow and aurora lights.
```

### `card/bg_night.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A beautiful starry night sky over the island with a big moon and shooting stars.
```

### `card/bg_gold.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A gleaming treasure-gold background: golden light rays, gold coins and golden fossils sparkling.
```

### `card/bg_rainbow.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A magical rainbow background: soft pastel rainbow light, sparkles and floating glowing amber.
```

### `card/frame_wood.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A decorative frame for a player profile card, made of warm honey-colored wood with brass corner rivets and tiny bone details (the basic frame). Portrait 1024x1536. The frame is a fairly THIN border (about 6% of the width) running along all four edges, with decorations in the corners and at the top center. The WHOLE INSIDE of the frame is fully TRANSPARENT (empty), and outside the rounded corners is also transparent.
```

### `card/frame_silver.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A decorative frame for a player profile card, made of polished silver metal with engraved fossil patterns and small blue gems in the corners. Portrait 1024x1536. The frame is a fairly THIN border (about 6% of the width) running along all four edges, with decorations in the corners and at the top center. The WHOLE INSIDE of the frame is fully TRANSPARENT (empty), and outside the rounded corners is also transparent.
```

### `card/frame_gold.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A decorative frame for a player profile card, made of shining gold with ornate carvings, small dinosaur skulls at the corners and red gems. Portrait 1024x1536. The frame is a fairly THIN border (about 6% of the width) running along all four edges, with decorations in the corners and at the top center. The WHOLE INSIDE of the frame is fully TRANSPARENT (empty), and outside the rounded corners is also transparent.
```

### `card/frame_rainbow.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A decorative frame for a player profile card, made of a legendary rainbow crystal frame: shimmering rainbow gradient, crystal shards and sparkles at the corners, glowing. Portrait 1024x1536. The frame is a fairly THIN border (about 6% of the width) running along all four edges, with decorations in the corners and at the top center. The WHOLE INSIDE of the frame is fully TRANSPARENT (empty), and outside the rounded corners is also transparent.
```

### `ui/tplate_0.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title nameplate (a long horizontal plaque where the player's title text goes) made of bronze (warm copper-brown metal). IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the middle a smooth flat LIGHT area so dark text is easy to read.
```

### `ui/tplate_1.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title nameplate (a long horizontal plaque where the player's title text goes) made of silver (shiny light gray metal). IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the middle a smooth flat LIGHT area so dark text is easy to read.
```

### `ui/tplate_2.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title nameplate (a long horizontal plaque where the player's title text goes) made of gold (bright shining gold metal with a small gem at each end). IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the middle a smooth flat LIGHT area so dark text is easy to read.
```

### `ui/tplate_3.png`
```
Game UI part for a kids' fossil-digging adventure RPG. Theme: an explorer's excavation kit — warm honey-colored wood, sandstone, brass corner rivets, a little rope and tiny bone details. Bold clean dark-brown outline, bright cel shading, soft highlight on top, chunky and friendly. No text, no letters, no numbers, no characters. A title nameplate (a long horizontal plaque where the player's title text goes) made of rainbow (shimmering rainbow crystal with sparkles, the most special one). IMPORTANT: this part will be stretched by the game (9-slice), so keep all decoration in the four corners and along the edges, keep the edges straight and even, and keep the center plain and flat. The part fills the image edge to edge; outside the rounded corners is fully transparent. The plate is a wide flat plaque about 4:1. Wide image 1536x1024 with the plate filling the width, transparent around it. Keep the middle a smooth flat LIGHT area so dark text is easy to read.
```

### `icon/tt_dig.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a pickaxe stuck in a pile of dirt.
```

### `icon/tt_revive.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a fossil bone glowing with golden revival sparks.
```

### `icon/tt_great.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a big golden star with a check mark.
```

### `icon/tt_perfect.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a golden medal with a laurel wreath, perfectly round and shining.
```

### `icon/tt_streak.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: three small flames in a row.
```

### `icon/tt_fail.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a cracked broken bone with a little sweat drop (funny, not sad).
```

### `icon/tt_special.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a hand brush and a small drill crossed, with a sparkle.
```

### `icon/tt_rare.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a shining purple crystal gem.
```

### `icon/tt_el_fire.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a red-orange flame.
```

### `icon/tt_el_leaf.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a green fern leaf.
```

### `icon/tt_el_water.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a blue water drop with a little wave.
```

### `icon/tt_el_none.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a beige stone with an ammonite.
```

### `icon/tt_parts.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a complete little dinosaur skeleton.
```

### `icon/tt_area.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a folded treasure map with a red X.
```

### `icon/tt_battle.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: two crossed bone swords.
```

### `icon/tt_level.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a green up arrow with a small star.
```

### `icon/tt_team.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: three small dinosaur heads side by side.
```

### `icon/tt_gold.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a stack of gold coins.
```

### `icon/tt_login.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a calendar page with a dinosaur footprint.
```

### `icon/tt_time.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: an hourglass with sand.
```

### `icon/tt_star.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a rainbow star with sparkles.
```

### `icon/tt_gem.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a big shining faceted gemstone with star glints.
```

### `ui/title_get.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「称号ゲット！」, with a little shining star burst and confetti around the letters. Wide image 1536x1024.
```

### `ui/rank_1.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round ranking medal in gold, with a red ribbon and a small crown on top. Show the place only as 1 small star on the medal (no numbers, no text).
```

### `ui/rank_2.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round ranking medal in silver, with a blue ribbon. Show the place only as 2 small stars on the medal (no numbers, no text).
```

### `ui/rank_3.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round ranking medal in bronze, with a green ribbon. Show the place only as 3 small stars on the medal (no numbers, no text).
```

### `ui/tut_hand.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A cute cartoon white-gloved hand pointing up-left with the index finger (a tap gesture), a few small tap lines near the fingertip.
```

### `ui/lock.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A chunky brass padlock, closed.
```

### `bg/profile.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: an explorer's trophy room in the museum: wooden shelves with medals, trophies, framed fossils and certificates, a warm spotlight in the center.
```

### `bg/ranking.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a festive outdoor stage with a big three-step winners' podium, flags and banners, confetti, blue sky.
```

### `icon/menu_profile.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. An explorer ID card with a small helmet portrait and a gold medal.
```

### `icon/menu_rank.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A golden trophy cup with a small bone decoration.
```

### `icon/menu_settings.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A brass gear (settings) with a small wrench.
```

### `icon/share.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A card with an arrow flying out of it (share / send).
```

