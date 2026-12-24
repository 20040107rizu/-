# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 1083 枚。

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

## 0. 作り直し：着せかえ（カッコイイ系に。できた絵は 同じファイル名で 入れれば 上書きされる）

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

## 10. 新しい機能（ホーム画面アイコン・オープニング・着せかえ・称号・ランキング・ミッション・アジト・イベント）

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
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A tough female fossil hunter: a rugged burnt-orange explorer jacket with rolled sleeves and many tool pockets, a dented yellow mining helmet with a bright lamp, ponytail, fingerless gloves, a heavy pickaxe resting on her shoulder, a bold fearless grin. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_ranger.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A forest ranger commando: dark olive tactical jacket with a camo leaf-pattern scarf pulled down, a ranger hat with a sharp leaf emblem, binoculars and a long survival knife-shaped digging tool on a chest harness, crouched ready stance. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_diver.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A deep-sea combat diver: a sleek black-and-teal wetsuit with armored shoulder plates, a high-tech mask pushed up on the forehead, twin air tanks with glowing blue lights, holding a harpoon-shaped excavation spear. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_fire.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A volcano assault specialist: a heavy heat-proof suit in charcoal and molten orange with reinforced armor plates, a visor helmet with a glowing orange slit (face visible), a big hydraulic hammer with heat vents, sparks and embers around. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_snow.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A glacier strike explorer: a white-and-steel-blue armored parka with a fur hood, frost-covered goggles on the forehead, ice-climbing gear, twin sharp ice axes, cold breath mist, a stoic cool look. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_doctor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A cool genius scientist: a long white lab coat worn open over a black tech suit, sleek glasses with a glowing HUD lens, a high-tech scanner gauntlet on one arm projecting a holographic fossil, a smug clever smile. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_ninja.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A digging ninja assassin: a dark navy-black ninja outfit with armored sleeves, a long flowing scarf, a bone-pattern headband, a pickaxe used like a kunai with a chain, a dynamic action pose with speed lines. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_knight.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A bone knight: heavy dark-silver armor reinforced with real fossil bone plates, a tattered dark red cape, a shield made from a dinosaur skull, a great sword with a bone hilt, a fierce battle-ready stance. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_king.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A fossil warlord king: a black-and-crimson royal coat with gold trim over armor, a jagged golden crown set with amber and fang shapes, a fur-lined mantle, holding a massive scepter-axe topped with an ammonite, commanding pose. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_legend.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A legendary expedition commander: a long dark navy greatcoat with gold trim and epaulettes flowing in the wind, a captain hat with a golden fossil emblem, a glowing amber pendant, one hand on a sheathed sword, golden aura, the most epic and heroic look. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_desert.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A desert ruin raider: a sand-and-black wrap outfit with a hooded scarf over the mouth, sharp tinted goggles, leather armor bracers, a curved digging blade on the back, holding a glowing golden relic, sand swirling. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_cave.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A cave recon specialist: a matte dark-blue armored caving suit, a helmet with twin bright headlamps, a climbing rope and carabiners across the chest, holding a glowing crystal lantern like a weapon, mysterious blue light. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_sky.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An ace sky pilot: a battered brown leather bomber jacket with a fur collar and squadron patches, aviator cap with goggles, a long white scarf whipping in the wind, a small jet-propeller backpack with exhaust flames, cocky salute. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/av_tower.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A tower raider: a black-and-gold infiltration outfit with armored shoulders, a torn purple thieves banner worn as a war cape, a giant iron key slung across the back like a weapon, a smirking victorious pose. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_winter.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A winter festival guardian: a black-and-crimson armored winter coat with white fur trim and sharp snowflake emblems, a fur-lined hood, holding an ice lantern on a chain like a flail, frosty glow. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_ruby.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. Ruby dress-armor reimagined as ruby battle armor: crimson ruby plates on the shoulders and chest, a long flowing red battle coat, a ruby-crested helmet-crown, holding a ruby-tipped war pickaxe trailing fire-red light. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_sapphire.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A sapphire knight: royal blue full armor inlaid with big sapphires, a steel-blue cape, a tall kite shield with a sapphire core, a long sword glowing blue. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_emerald.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An emerald ranger: a dark green long coat studded with emeralds, emerald shoulder guards, a hood with an emerald clasp, twin emerald daggers, green wind swirling. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_topaz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A topaz rock star: a black leather stage jacket with blazing yellow-orange topaz studs and spikes, a lightning-bolt topaz pin, playing a topaz-studded electric guitar with sparks flying, wild hair, stage-lighting glow. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_amethyst.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An amethyst battle mage: a dark purple armored robe with sharp amethyst crystals growing from the shoulders, a high collar, a staff topped with a huge glowing amethyst cluster crackling with purple energy. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_garnet.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A garnet phantom thief: a dark red tailcoat with garnet buttons over a black suit, a sharp top hat, a sleek mask, a cape lined with deep red, a cane-sword with a garnet pommel, slick cool pose. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_pearl.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A pearl prince-paladin (also fine for a princess): white-and-silver armor trimmed with shining pearls, a tall pearl-set crown helm, a white cape, a shell-shaped pearl lance, noble and powerful (not frilly). The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_aquamarine.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An aquamarine pirate captain: a sea-blue captain greatcoat with aquamarine buttons and epaulettes, a tricorn hat with an aquamarine badge, a cutlass and a brass telescope, ocean spray around. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_opal.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An opal spirit warrior: shimmering armor that flashes pink, blue and green like opal, sharp crystalline energy wings made of light (not fairy wings), an opal-bladed glaive, mysterious powerful aura. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_moonstone.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A moonstone envoy of the moon: a silver-blue armored robe with glowing moonstones, a crescent-moon helm, a crescent-moon scythe, a cold blue-white glow and night-sky particles. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_amber.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An ancient amber emperor: golden-orange armor and robes, a jagged crown and a heavy scepter made of amber with tiny ancient insects and fossil shapes inside, warm golden aura, imposing pose. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_diamond.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A diamond king: brilliant white-silver royal armor covered in clear diamonds, a huge diamond crown, a long white cape bursting with diamond sparkles, a diamond greatsword, the most dazzling and overwhelming of all. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_crystal.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A crystal guardian: clear quartz crystal armor with prism-like rainbow reflections, jagged crystal shoulder spikes, a crystal greatsword, a defensive stance with a crystal barrier glow. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_rose.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A rose-quartz star: a rose-gold and black stage outfit with sharp rose-quartz crystal shoulder pieces, a long coat, holding a microphone-stand like a spear, spotlights and star sparks, a rock-star idol vibe (cool, not girly). The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_obsidian.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An obsidian dark knight: glossy black obsidian armor with sharp edges and purple gem accents, a dark purple cape, glowing violet eyes slit in the helmet visor, a jagged black sword. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_gold.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A golden tycoon: a sharp gold suit with gold-nugget buttons, a golden top hat, gold rings, holding a gold cane, gold coins and golden gems raining around, smug rich pose. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_star.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A shooting-star hero made of star sapphires: deep blue armor with gems that show a six-ray star, a comet-tail scarf of light, star sparks trailing behind a flying kick pose. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/gem_rainbow.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A legendary seven-gem monarch: magnificent armor set with ruby, topaz, emerald, sapphire, amethyst and diamond in rainbow order, a rainbow gem crown, a rainbow cape, a radiant rainbow aura and a giant gem sword. The most special and epic costume. The costume is forged from sparkling gemstones: big faceted jewels set into armor and weapons, sharp crystal edges, bright highlights and star-shaped glints, glowing energy lines, a few sparkles floating around. Flashy, powerful and epic like a top-rarity gacha character. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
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

### `card/bg_desert.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: Golden desert dunes with ancient stone ruins and a bright sun.
```

### `card/bg_cave.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A mysterious cave full of glowing purple and blue crystals.
```

### `card/bg_sky.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: Floating islands in a bright blue sky with clouds and waterfalls.
```

### `card/bg_ev_winter.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A snowy winter festival night: snowflakes, ice lanterns, a big decorated ice tree with lights, soft aurora.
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

### `icon/tt_shiny.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a rainbow sparkle star.
```

### `icon/tt_tower.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a small stone tower with a purple flag.
```

### `icon/tt_mission.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a clipboard with a check mark.
```

### `icon/tt_friend.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: two small dinosaur heads facing each other.
```

### `icon/tt_event.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A small round emblem badge for a title category: a festival lantern with confetti.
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

### `icon/menu_mission.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A clipboard with a checklist and a small red check mark (daily missions).
```

### `icon/menu_tower.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A spooky-but-cute tall stone tower with a purple flag showing a bone mark (the thieves' hideout tower).
```

### `icon/menu_comp.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A golden trophy standing on an open encyclopedia book.
```

### `icon/frag.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A glowing amber-orange puzzle piece made of fossil bone (a fossil fragment used to power up).
```

### `icon/charm.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A cute lucky charm: a small pink-and-gold pouch amulet with a sparkling star gem and a little bell.
```

### `icon/shiny.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A rainbow sparkle mark: one big four-pointed star with two small stars, shining.
```

### `icon/star_on.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A bright shining gold five-pointed star (a power-up level star).
```

### `icon/star_off.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. The same five-pointed star but empty: dull dark gray, no shine.
```

### `icon/friend_battle.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Two small dinosaur heads facing each other with a lightning spark between them (friendly battle).
```

### `bg/tower.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: inside the hideout tower of a comical gang of fossil thieves: a stone hall with purple banners showing a bone mark, torches, stolen fossils on shelves, a big spiral staircase going up. Mysterious but kid-friendly, not scary.
```

### `bg/mission.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: an explorers' mission board room in the museum: a cork board with maps, photos and checklist notes, a desk with a compass and binoculars, warm light.
```

### `chara/tower_guard.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A guard of the comical gang of fossil thieves: dark purple jumpsuit, a cloth mask with a white bone pattern, a helmet with a bone crest, holding a big wooden shield shaped like a bone, funny proud pose (kid-friendly).
```

### `chara/tower_keeper.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The tower keeper of the gang of fossil thieves: a big strong person in purple armor decorated with fossil bones, a dinosaur-skull-shaped helmet, holding a giant key and a club, dramatic pose (cool, kid-friendly, not scary).
```

### `ui/login_bonus.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, playful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「ログインボーナス」 with a small gift box and sparkles. Wide image 1536x1024.
```

### `ui/ev_winter2026.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「冬の氷河まつり」 in big chunky rounded icy-blue letters with a thick dark-navy outline and snow on top, next to a fluffy white feathered T-rex wearing a red scarf, snowflakes, ice crystals and festival lanterns. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/levelup_star.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A burst of golden light with a big shining five-pointed star in the center and small stars flying outward (power-up effect).
```

## 11. 新しいエリア（さばくの遺跡・やみの大洞くつ・天空の島）とイベント限定キャラ

### `chara/boss_desert.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. an executive of a gang of fossil thieves, a sly young woman in a sand-colored desert explorer outfit with a purple scarf and bone-shaped earrings, holding a golden digging staff, playful villain smile.
```

### `chara/boss_cave.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. an executive of a gang of fossil thieves, a quiet tall young man in a dark hooded cloak with a glowing purple crystal lantern and a bone-shaped mask pushed up, cool pose (kid-friendly).
```

### `chara/boss_sky.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. the supreme leader of a gang of fossil thieves, a dramatic older man with a long white beard, a flying-captain coat in purple and gold, aviator goggles, a cape blowing in the wind, a staff topped with a fake golden dinosaur skull, theatrical villain laugh (not scary, kid-friendly).
```

### `creature/sandproto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a protoceratops, a small sheep-sized horned dinosaur with a parrot-like beak and a short bony frill, sandy tan skin with darker spots. Element feel: earthy natural colors.
```

### `creature/dunevelo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a velociraptor, a turkey-sized feathered raptor with a big sickle claw, sand-orange feathers with heat-red tips. Element feel: fire (warm reds and oranges).
```

### `creature/monony.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mononykus, a tiny long-legged feathered dinosaur with one big claw on each short arm, pale sand feathers. Element feel: earthy natural colors.
```

### `creature/desertscorp.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pulmonoscorpius, a giant prehistoric scorpion with an amber-orange shell and a glowing red stinger tip. Element feel: fire (warm reds and oranges).
```

### `creature/sailourano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ouranosaurus, a duck-billed iguanodont with a tall sail on its back colored like a desert sunset (orange to purple). Element feel: fire (warm reds and oranges).
```

### `creature/mirageptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tupandactylus, a pterosaur with a huge sail-like head crest striped in sand and orange, shimmering like a heat mirage. Element feel: fire (warm reds and oranges).
```

### `creature/suchomi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a suchomimus, a long-snouted crocodile-faced spinosaurid with big thumb claws and a low ridge on its back, sandy brown. Element feel: earthy natural colors.
```

### `creature/cactusnodo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a nodosaurus, a low armored dinosaur whose back spikes look like green cactus spines with tiny pink cactus flowers. Element feel: nature (greens).
```

### `creature/sandcamel.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a titanotylopus, a giant prehistoric camel with long legs, one big hump and shaggy tan fur. Element feel: earthy natural colors.
```

### `creature/carcharo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a carcharodontosaurus, a huge predator with shark-like serrated teeth, sand-red scales and dark stripes. Element feel: fire (warm reds and oranges).
```

### `creature/pharaotitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic aegyptosaurus (long-necked sauropod) with golden markings like ancient royal ornaments and a calm noble face. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/sandstormdelta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a deltadromeus, a slender long-legged theropod wrapped in a swirling golden sandstorm, with glowing amber eyes. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/cavesalam.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an eryops, a big flat-headed prehistoric amphibian with a wide mouth, pale blue-gray skin with glowing cyan dots. Element feel: water (blues).
```

### `creature/icaronyc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an onychonycteris, an early prehistoric bat with clawed wing fingers, dusky purple fur and big ears. Element feel: earthy natural colors.
```

### `creature/mixosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mixosaurus, a small dolphin-shaped ichthyosaur with big eyes and a softly glowing blue stripe. Element feel: water (blues).
```

### `creature/blindfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a coelacanth, a chunky lobe-finned fish with thick fleshy fins and gentle glowing white spots on deep blue scales. Element feel: water (blues).
```

### `creature/minmi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a minmi, a small armored dinosaur whose back plates are clear purple crystals. Element feel: earthy natural colors.
```

### `creature/troodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a troodon, a slim feathered dinosaur with very big shining golden eyes and dark gray feathers. Element feel: earthy natural colors.
```

### `creature/xenacanth.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a xenacanthus, an eel-like prehistoric freshwater shark with a long spine on its head, dark teal with glowing edges. Element feel: water (blues).
```

### `creature/cavehyena.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a cave hyena with spotted gray-brown fur, strong jaws and a sneaky grin. Element feel: earthy natural colors.
```

### `creature/koolasuchus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a koolasuchus, a giant salamander-like amphibian with a huge wide head, dark green-blue skin and glowing cave-moss patches. Element feel: water (blues).
```

### `creature/gigantopith.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantopithecus, a huge gentle prehistoric ape with shaggy dark orange fur, holding a glowing crystal. Element feel: earthy natural colors.
```

### `creature/shonisaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic shonisaurus (ichthyosaur) with long flippers covered in shining blue crystals, softly glowing. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/utahraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a large utahraptor with jet-black feathers and huge glowing violet crystal claws, mysterious and cool. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/cloudptero.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pterodactylus, a small pterosaur with a short crest and soft white-gray wings like little clouds. Element feel: earthy natural colors.
```

### `creature/windconfu.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a confuciusornis, a crow-sized early bird with a beak, two long ribbon tail feathers and green-white plumage. Element feel: nature (greens).
```

### `creature/fluffysino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a sinosauropteryx, a small fluffy feathered dinosaur with a ginger-and-white striped tail. Element feel: nature (greens).
```

### `creature/anchiornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an anchiornis, a small four-winged feathered dinosaur with black and white wing feathers and a red crown. Element feel: nature (greens).
```

### `creature/nyctosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a nyctosaurus, a pterosaur with a huge antler-like head crest and leafy green wing patterns. Element feel: nature (greens).
```

### `creature/tapejara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tapejara, a pterosaur with a tall colorful head crest decorated like flower petals in pink and green. Element feel: nature (greens).
```

### `creature/argentavis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an argentavis, a giant prehistoric eagle-like bird with huge wings and brown-gold feathers. Element feel: earthy natural colors.
```

### `creature/mamenchi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mamenchisaurus, a sauropod with an extremely long neck reaching up into the clouds, soft green skin with leafy patterns. Element feel: nature (greens).
```

### `creature/yutyrannus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a yutyrannus, a large feathered tyrannosaur with fluffy green-and-white feathers and a small crest. Element feel: nature (greens).
```

### `creature/hatzego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a hatzegopteryx, a giant pterosaur with a massive heavy beak and broad gray-blue wings. Element feel: earthy natural colors.
```

### `creature/skyargent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a colossal argentinosaurus floating among clouds, with leafy wing-like frills along its neck and a glowing green aura. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/pelagornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pelagornis, a giant seabird with bony tooth-like spikes on its beak, storm-gray feathers crackling with small lightning sparks. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/snowrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a fluffy white feathered tyrannosaurus with ice-blue crystal spikes on its back, frosty breath and a cozy red winter scarf. Element feel: water (blues).
```

### `fossil/sandproto.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a protoceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/dunevelo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a velociraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/monony.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mononykus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/desertscorp.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pulmonoscorpius. Top-left: the fossilized HEAD SHIELD with eye bumps. Top-right: the fossilized BODY: a row of segmented shell plates. Bottom-left: the fossilized TAIL segment. Bottom-right: a set of fossilized jointed LEGS (and claws if it has them) lined up. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sailourano.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ouranosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mirageptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tupandactylus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/suchomi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a suchomimus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cactusnodo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a nodosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sandcamel.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a titanotylopus. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/carcharo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a carcharodontosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pharaotitan.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic aegyptosaurus (long-necked sauropod). Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sandstormdelta.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a deltadromeus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cavesalam.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an eryops. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/icaronyc.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an onychonycteris. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mixosaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mixosaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/blindfish.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a coelacanth. Top-left: the bony HEAD / JAW with teeth. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/minmi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a minmi. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/troodon.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a troodon. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/xenacanth.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a xenacanthus. Top-left: the bony HEAD / JAW with teeth. Top-right: a section of SPINE with rib-like rays. Bottom-left: the TAIL FIN bones. Bottom-right: a FIN with its fin rays. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cavehyena.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a cave hyena. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/koolasuchus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a koolasuchus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/gigantopith.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantopithecus. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/shonisaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic shonisaurus (ichthyosaur). Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/utahraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a large utahraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/cloudptero.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pterodactylus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/windconfu.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a confuciusornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/fluffysino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a sinosauropteryx. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/anchiornis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an anchiornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/nyctosaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a nyctosaurus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tapejara.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tapejara. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/argentavis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an argentavis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mamenchi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mamenchisaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/yutyrannus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a yutyrannus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hatzego.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a hatzegopteryx. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/skyargent.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a colossal argentinosaurus floating among clouds. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pelagornis.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pelagornis. Top-left: the SKULL with its beak. Top-right: the RIB CAGE with a wishbone. Bottom-left: the HIP bones with a short bony tail. Bottom-right: a LEG with long shin bone and taloned toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/snowrex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a fluffy white feathered tyrannosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `tile/desert_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "desert" area: warm golden desert sand with small ripples and pebbles.
```

### `tile/desert_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "desert" area: a big sandstone block from ancient ruins with carved patterns, filling the tile. Put the same ground as the walkable tile (warm golden desert sand with small ripples and pebbles) around its edges so it fits next to the ground tile.
```

### `rock/desert_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of orange-tan desert sandstone with thin layers, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/desert_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of orange-tan desert sandstone with thin layers, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/desert_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of orange-tan desert sandstone with thin layers, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/desert_inner1.png`
```
Seamless texture of the SHALLOW inside layer of orange-tan desert sandstone with thin layers: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/desert_inner2.png`
```
Seamless texture of the DEEP inside layer of orange-tan desert sandstone with thin layers, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/desert_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "desert" area ground (warm golden desert sand with small ripples and pebbles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/desert.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a sunny desert with dunes and ancient stone ruins half buried in sand, a small oasis with palm trees, a dig site with ropes and stakes.
```

### `tile/cave_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "cave" area: dark purple-gray cave floor with small glowing blue mushrooms and pebbles.
```

### `tile/cave_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "cave" area: a cluster of big glowing purple and blue crystals on dark rock, filling the tile. Put the same ground as the walkable tile (dark purple-gray cave floor with small glowing blue mushrooms and pebbles) around its edges so it fits next to the ground tile.
```

### `rock/cave_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark slate-purple cave rock with tiny glowing crystal specks, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/cave_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark slate-purple cave rock with tiny glowing crystal specks, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/cave_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark slate-purple cave rock with tiny glowing crystal specks, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/cave_inner1.png`
```
Seamless texture of the SHALLOW inside layer of dark slate-purple cave rock with tiny glowing crystal specks: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/cave_inner2.png`
```
Seamless texture of the DEEP inside layer of dark slate-purple cave rock with tiny glowing crystal specks, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/cave_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "cave" area ground (dark purple-gray cave floor with small glowing blue mushrooms and pebbles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/cave.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a huge mysterious cave with glowing crystals, an underground lake shining blue, stalactites, lanterns at a dig site.
```

### `tile/sky_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "sky" area: soft bright green grass on a floating island with tiny white flowers.
```

### `tile/sky_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "sky" area: a fluffy white cloud bank sitting on the grass, filling the tile. Put the same ground as the walkable tile (soft bright green grass on a floating island with tiny white flowers) around its edges so it fits next to the ground tile.
```

### `rock/sky_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of pale cream-white sky-island stone with light green moss streaks, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/sky_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of pale cream-white sky-island stone with light green moss streaks, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/sky_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of pale cream-white sky-island stone with light green moss streaks, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/sky_inner1.png`
```
Seamless texture of the SHALLOW inside layer of pale cream-white sky-island stone with light green moss streaks: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/sky_inner2.png`
```
Seamless texture of the DEEP inside layer of pale cream-white sky-island stone with light green moss streaks, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/sky_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "sky" area ground (soft bright green grass on a floating island with tiny white flowers), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/sky.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: floating islands in a bright blue sky with clouds below, waterfalls falling off the edges, an ancient wind-temple, a dig site with flags.
```

## 12. 色ちがい（元の絵を いっしょに見せて たのむ。少しずつでOK。ない分は ゲームが 仮の色で出す）

### `creature_shiny/flarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flarex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/emberstego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/emberstego.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/magmaspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/magmaspino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/leafraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/leafraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/greenceratops.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/greenceratops.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/clubankylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/clubankylo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tallbrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tallbrachio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/aquaptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/aquaptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/spiralmonite.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/spiralmonite.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/wavemosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/wavemosa.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tundramammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tundramammo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/kibasmilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/kibasmilo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/trilobee.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/trilobee.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cinderaptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cinderaptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/blazeceratops.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/blazeceratops.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ashpachy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ashpachy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/lavallo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/lavallo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/coalankylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/coalankylo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sunptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sunptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/flarecarno.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flarecarno.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/smokedimetro.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/smokedimetro.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/heatgorgo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/heatgorgo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/emberelephant.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/emberelephant.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hotbaryonyx.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hotbaryonyx.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/infernoquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/infernoquetz.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sparkcompy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sparkcompy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/flamenura.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flamenura.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/volcanosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/volcanosaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/torchtrilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/torchtrilo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/magmanite.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/magmanite.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/flarebird.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/flarebird.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hellpig.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hellpig.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/blazeterror.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/blazeterror.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/solrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/solrex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/emberiguano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/emberiguano.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bubbleplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bubbleplesio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tideichthyo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tideichthyo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/deepmegalo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/deepmegalo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/armorfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/armorfish.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/rainanomalo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/rainanomalo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pearlnauti.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pearlnauti.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/frostlio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/frostlio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mistelasmo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mistelasmo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/seaturtle.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/seaturtle.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/coralcrino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/coralcrino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/inkbelem.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/inkbelem.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/longneckty.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/longneckty.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/glacierbasilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/glacierbasilo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/dropdiplo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/dropdiplo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sawhelico.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sawhelico.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/kronoking.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/kronoking.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/seascorpion.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/seascorpion.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/shellcrusher.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/shellcrusher.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/devilfrog.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/devilfrog.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/finwalker.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/finwalker.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sievptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sievptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/leviathan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/leviathan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mossiguano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mossiguano.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/fernpara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/fernpara.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/vineamarga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/vineamarga.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/thornstyraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/thornstyraco.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bloommaia.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bloommaia.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/scythetheri.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/scythetheri.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sproutpsitta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sproutpsitta.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/treediplo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/treediplo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/galegalli.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/galegalli.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/eggovi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/eggovi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/forestdeino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/forestdeino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/leaftailrham.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/leaftailrham.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mossmega.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mossmega.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/seedglypto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/seedglypto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bellcrest.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bellcrest.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ferndmonto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ferndmonto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/rosekentro.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/rosekentro.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/twinhornarsi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/twinhornarsi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/clawchalico.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/clawchalico.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/jungletitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/jungletitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/verdantgiga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/verdantgiga.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/stonepachy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/stonepachy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/woollyrhino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/woollyrhino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/direwolfy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/direwolfy.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigantler.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigantler.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cavebear.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cavebear.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigbird.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigbird.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigjaw.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigjaw.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/giantrhino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/giantrhino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/clubglypto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/clubglypto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/scimitarcat.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/scimitarcat.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/downtusk.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/downtusk.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/stubbornmoscho.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/stubbornmoscho.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/bigheaddimor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/bigheaddimor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/fourwing.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/fourwing.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/megapede.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/megapede.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/giantmonitor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/giantmonitor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/titanoboa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/titanoboa.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/supercroc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/supercroc.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hornnose.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hornnose.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/stegodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/stegodon.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/terratitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/terratitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mysterysaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mysterysaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sandproto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sandproto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/dunevelo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/dunevelo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/monony.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/monony.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/desertscorp.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/desertscorp.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sailourano.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sailourano.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mirageptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mirageptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/suchomi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/suchomi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cactusnodo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cactusnodo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sandcamel.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sandcamel.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/carcharo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/carcharo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pharaotitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pharaotitan.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sandstormdelta.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sandstormdelta.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cavesalam.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cavesalam.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/icaronyc.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/icaronyc.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mixosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mixosaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/blindfish.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/blindfish.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/minmi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/minmi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/troodon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/troodon.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/xenacanth.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/xenacanth.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cavehyena.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cavehyena.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/koolasuchus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/koolasuchus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/gigantopith.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/gigantopith.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/shonisaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/shonisaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/utahraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/utahraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/cloudptero.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/cloudptero.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/windconfu.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/windconfu.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/fluffysino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/fluffysino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/anchiornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/anchiornis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/nyctosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/nyctosaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tapejara.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tapejara.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/argentavis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/argentavis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mamenchi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mamenchi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/yutyrannus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/yutyrannus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hatzego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hatzego.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/skyargent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/skyargent.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pelagornis.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pelagornis.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/snowrex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/snowrex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/auroraquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/auroraquetz.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/chocoraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/chocoraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/heartcera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/heartcera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/sakurasaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/sakurasaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hanamibrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hanamibrachio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ajisaistego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ajisaistego.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/amagumosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/amagumosa.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/natsuplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/natsuplesio.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/hanabirex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/hanabirex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tsukimiptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tsukimiptera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/moonmammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/moonmammo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pumpkylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pumpkylo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ghostspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ghostspino.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/tenonto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/tenonto.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/champso.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/champso.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/gerrothorax.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/gerrothorax.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/proganochelys.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/proganochelys.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/deinosuchus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/deinosuchus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/nothosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/nothosaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/muttaburra.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/muttaburra.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/scutosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/scutosaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/ichthyovenator.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/ichthyovenator.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to soft coral pink and pearl white instead of the blue colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/pentacera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/pentacera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/lotusnushi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/lotusnushi.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/mistserpent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/mistserpent.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/didelpho.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/didelpho.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/thescelo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/thescelo.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to shining gold and warm autumn orange instead of the green colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/acheroraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/acheroraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/basilemys.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/basilemys.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/torosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/torosaurus.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/dakotaraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/dakotaraptor.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/alamosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/alamosaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/denversaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/denversaur.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/nanotyranno.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/nanotyranno.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to cool icy blue and silver instead of the red/orange colors, with glowing cyan highlights. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/zuul.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/zuul.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to glossy obsidian black with bright gold accents instead of the brown/gray colors. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/meteorex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/meteorex.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

### `creature_shiny/starfallcera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the rare "shiny" color version of the creature in the attached image creature/starfallcera.png (attach it). Keep EXACTLY the same creature, pose, shape, size and design; change only the colors to a shimmering rainbow-iridescent pearl palette. Add 3 or 4 tiny sparkles near the body.
```

## 13. 季節イベント（限定の恐竜・化石・衣装・特別衣装・カードの背景・バナー）。イベントが 近いものから たのめばOK

### `creature/auroraquetz.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic quetzalcoatlus, a giant pterosaur whose huge wings shimmer with flowing green-pink-blue aurora light, ice crystals on its crest. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/chocoraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a velociraptor with glossy chocolate-brown feathers, a pink heart-shaped crest and a little ribbon on its tail. Element feel: fire (warm reds and oranges).
```

### `creature/heartcera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a triceratops with a big pink heart-shaped frill decorated with small flowers, gentle eyes and soft rosy-green skin. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/sakurasaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a parasaurolophus whose long head crest blooms with pink cherry blossoms, petals drifting around it, light green and pink skin. Element feel: nature (greens).
```

### `creature/hanamibrachio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gentle giant brachiosaurus with a whole blooming cherry tree growing on its back, pink petals falling, soft green skin. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/ajisaistego.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a stegosaurus whose back plates are round clusters of blue and purple hydrangea flowers, raindrops shining on them. Element feel: water (blues).
```

### `creature/amagumosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mighty mosasaurus with a small dark raincloud above its head, fins glowing with a rainbow edge, splashing raindrops. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/natsuplesio.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a cheerful plesiosaur with a striped summer float ring around its long neck, sunny turquoise skin and sparkling splashes. Element feel: water (blues).
```

### `creature/hanabirex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a powerful tyrannosaurus with colorful fireworks bursting from the spikes on its back, glowing orange-gold scales. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/tsukimiptera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pteranodon with a silver crescent-moon-shaped crest, pale lavender wings with tiny star patterns. Element feel: earthy natural colors.
```

### `creature/moonmammo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a big fluffy white mammoth with softly glowing moonlight tusks, a crescent moon mark on its forehead and silver fur. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/pumpkylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ankylosaurus with a cute carved jack-o-lantern pumpkin as its tail club, orange glow, dark green armor. Element feel: fire (warm reds and oranges).
```

### `creature/ghostspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a spinosaurus that is softly see-through and glowing pale purple like a friendly ghost, wisps of light floating from its sail. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `fossil/auroraquetz.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic quetzalcoatlus. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/chocoraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a velociraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/heartcera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a triceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/sakurasaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a parasaurolophus whose long head crest blooms. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hanamibrachio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gentle giant brachiosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ajisaistego.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a stegosaurus whose back plates are round clusters of blue and purple hydrangea flowers. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/amagumosa.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mighty mosasaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/natsuplesio.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a cheerful plesiosaur. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hanabirex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a powerful tyrannosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tsukimiptera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pteranodon. Top-left: the SKULL with its long beak-like jaws and head crest. Top-right: the light RIB CAGE with shoulder bones. Bottom-left: the HIP bones with a short tail. Bottom-right: a WING: the long arm and extra-long finger bones of a pterosaur wing, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/moonmammo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a big fluffy white mammoth. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pumpkylo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ankylosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ghostspino.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a spinosaurus that is softly see-through and glowing pale purple like a friendly ghost. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `chara/ev_winter2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. An aurora envoy: dark armor under a long flowing cape that shimmers green-violet-blue like the northern lights, sharp ice-crystal shoulder pieces, an ice-crystal crown-helm, a spear with a glowing snowflake blade. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_valentine.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A dark chocolatier: a sharp black-and-dark-brown chef coat with gold buttons, a bandana instead of a chef hat, rolled sleeves, holding a big whisk and a chocolate-dipped cleaver like weapons, cool confident smirk. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_valentine2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A crimson heart king (also fine for a queen): black-and-deep-red royal armor with sharp gold ornaments, a dark red cape, a jagged crown with a ruby, a scepter-sword, majestic and dangerous (no cute hearts; at most one sharp ruby emblem). DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_spring.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A cherry-blossom samurai: a dark navy hakama-style outfit with a pink petal pattern on the haori jacket, a katana-shaped pickaxe at the waist, petals blowing in the wind, calm cool stance. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_spring2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A cherry-blossom spirit swordsman: flowing white-and-crimson armored robes, a mask with petal patterns pushed to the side, a long blade trailing a storm of glowing petals, mystic and powerful. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_rainy.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A rain trooper: a dark green tactical raincoat with a frog-shaped helmet visor (cool, armored, not cute), heavy black boots, holding a black umbrella with a steel tip like a sword, rain splashing. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_rainy2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A rainbow storm mage: a deep blue-purple armored robe with raindrop gems, a hood with glowing runes, a staff that splits lightning into a rainbow, storm clouds swirling. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_summer.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A summer beach surfer: an open tropical shirt over a black rash guard, board shorts, sunglasses, a surfboard with a fossil decal under one arm, a cool laid-back grin, splashing waves. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_summer2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A festival yukata warrior: a dark navy yukata with an orange firework pattern worn loosely, a tasuki sash, a fox mask on the side of the head, a paper fan held like a blade, fireworks exploding behind. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_moon.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A moon-viewing ranger: a dark navy hooded outfit with silver star patterns and rabbit-ear-shaped hood tips styled like a ninja, a telescope on the back, a moonlit cool pose. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_moon2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A moon emperor: silver-white armored robes with crescent-moon ornaments, a crescent moon crown, a glowing pale gold aura, a moon-blade glaive, elegant and powerful. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_halloween.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A Halloween dark warlock: a black-and-orange hooded coat, a tall pointed hat with a jack-o-lantern badge, a scythe-shaped broom, ghostly green flames floating around (cool, not scary, no gore). DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_halloween2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A ghost-dino phantom: a hooded dark-purple cloak that looks like a ghostly dinosaur with a spiky sail and glowing eyes on the hood, the face visible inside, purple spirit flames around (cool, not scary). DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `card/bg_ev_valentine.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A sweet chocolate shop: shelves of heart-shaped chocolates, pink ribbons, floating hearts and soft warm light.
```

### `card/bg_ev_spring.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A road lined with cherry trees in full bloom, pink petals falling, blue spring sky.
```

### `card/bg_ev_rainy.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A rainy garden full of blue and purple hydrangeas, raindrops, a rainbow appearing in the sky.
```

### `card/bg_ev_summer.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A summer night beach with big colorful fireworks in the sky reflecting on the sea.
```

### `card/bg_ev_moon.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A huge golden full moon over quiet grass fields at night, with pampas grass and stars.
```

### `card/bg_ev_halloween.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: A cute Halloween night: glowing jack-o-lanterns, purple sky, friendly ghosts and a big moon. Kid-friendly, not scary.
```

### `ui/ev_valentine.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「チョコっと化石フェア」 in big chunky rounded chocolate-brown letters with a pink outline and small hearts, next to a velociraptor with chocolate-brown feathers and a pink heart crest, heart-shaped chocolates and ribbons. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_spring.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「春の花ふぶき祭」 in big chunky rounded pink letters with a white outline and cherry petals on them, next to a parasaurolophus with a cherry-blossom crest, falling petals. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_rainy.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「あじさい雨まつり」 in big chunky rounded blue-purple letters with a navy outline and raindrops, next to a stegosaurus with hydrangea-flower plates, raindrops and a rainbow. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_summer.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「夏の海と花火まつり」 in big chunky rounded bright orange-yellow letters with a navy outline, next to a plesiosaur with a striped float ring, fireworks and sea splashes. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_moon.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「お月見まつり」 in big chunky rounded pale gold letters with a dark-navy outline, next to a pteranodon with a crescent-moon crest flying in front of a big full moon, pampas grass. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

### `ui/ev_halloween.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「ハロウィン化石ナイト」 in big chunky rounded orange letters with a purple outline, next to an ankylosaurus with a jack-o-lantern tail club, cute friendly ghosts and bats. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

## 14. 化石ガチャ（ダイヤ・石・演出）

### `gacha/bg.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a dramatic underground gacha vault: a dark purple-and-navy crystal cavern, glowing gem veins in the walls, golden light pouring down from above onto a round stone altar in the center, floating sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Keep the center area clear for the effects.
```

### `gacha/logo.png`
```
Game text logo for a kids' fossil-digging adventure RPG: big chunky rounded Japanese letters with a thick dark-brown outline, bright cel shading and a soft highlight, bold, powerful and easy to read. Only the letters (and the small decoration if asked), on a fully transparent background. The letters must be EXACTLY as written; if they come out wrong, make it again. The Japanese words 「化石ガチャ」 in big heavy metallic gold letters with a dark outline, a sharp diamond gem and a fossil bone behind the letters, light rays and sparkles. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. Wide image 1536x1024, transparent background. The letters must be EXACTLY as written.
```

### `gacha/machine.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background. A massive ancient gacha machine: a heavy stone-and-brass pedestal with a huge glass dome full of glowing fossil-filled rocks in white, blue, gold, magenta and rainbow light, a big brass lever, gem lights around the base. Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares. No text.
```

### `gacha/stone_1.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a plain gray-brown rock with thin faint white light leaking from a few cracks (common). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_2.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a dark rock with bright BLUE light leaking from glowing cracks, a few blue sparks (uncommon). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_3.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a dark rock with brilliant GOLD light bursting from deep cracks, gold sparks and a small glow halo (rare). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_4.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a black obsidian-like rock with intense MAGENTA-PURPLE light blasting out of jagged cracks, purple lightning arcs and a strong aura (legendary). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/stone_5.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A round fist-sized rock with a fossil sealed inside (only a hint of a bone shape visible through the cracks): a black rock wrapped in a golden ornament, with blinding RAINBOW light exploding out of every crack, rainbow lightning, star sparkles and a huge halo (mythic, the rarest). Same rock shape for every rarity so they look like a set; only the light and decoration change.
```

### `gacha/rays.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A huge radial burst of light rays spreading out from the exact center to all edges, white-gold core, alternating thick and thin rays, sparkles. Square, fully transparent background (only the light). Super flashy and exciting like a top mobile gacha game: strong glow, light bursts, sparkles and lens flares.
```

### `icon/diamond.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A brilliant cut cyan-blue diamond gem with sharp facets, white highlights and a small star glint (premium currency).
```

### `icon/menu_gacha.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A glowing rock cracked open with rainbow light bursting out and a small cyan diamond in front (gacha button).
```

### `icon/menu_bag.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A rugged leather explorer backpack with buckles, a glowing gold-cracked fossil rock peeking out of the top (inventory).
```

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

## 20. 大技の 演出（カットインの 背景5枚・当たった ときの 大爆発5枚。火・草・水・無・ガチャ限定の 金）

### `fx/cutin_fire.png`
```
Game visual effect background for a kids' fossil-digging adventure RPG, bright cel-shaded anime style with bold clean shapes. A dramatic "special move cut-in" BACKGROUND BAND: strong diagonal speed lines rushing from left to right, energy streaks and a bright glow in the middle, themed FIRE: roaring orange-red flames, embers and heat shimmer, colors from deep red to bright yellow-orange. It is only the background behind a creature (the game puts the creature and the move name on top), so NO creatures, NO characters, NO text, NO letters. Keep the left third and the right half a little calmer and brighter so a creature and big letters stay readable. Wide image 1536x1024, fills the whole image edge to edge (no transparency).
```

### `fx/ult_fire.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A HUGE special-move impact explosion seen from the front: a round burst with a bright white core, strong radiating rays and flying particles, themed FIRE: roaring orange-red flames, embers and heat shimmer, colors from deep red to bright yellow-orange. Powerful and exciting but not scary, no smoke skull shapes. The burst fills about 80% of the image.
```

### `fx/cutin_leaf.png`
```
Game visual effect background for a kids' fossil-digging adventure RPG, bright cel-shaded anime style with bold clean shapes. A dramatic "special move cut-in" BACKGROUND BAND: strong diagonal speed lines rushing from left to right, energy streaks and a bright glow in the middle, themed NATURE: swirling bright green leaves, glowing vines and light green energy, colors from deep green to lime. It is only the background behind a creature (the game puts the creature and the move name on top), so NO creatures, NO characters, NO text, NO letters. Keep the left third and the right half a little calmer and brighter so a creature and big letters stay readable. Wide image 1536x1024, fills the whole image edge to edge (no transparency).
```

### `fx/ult_leaf.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A HUGE special-move impact explosion seen from the front: a round burst with a bright white core, strong radiating rays and flying particles, themed NATURE: swirling bright green leaves, glowing vines and light green energy, colors from deep green to lime. Powerful and exciting but not scary, no smoke skull shapes. The burst fills about 80% of the image.
```

### `fx/cutin_water.png`
```
Game visual effect background for a kids' fossil-digging adventure RPG, bright cel-shaded anime style with bold clean shapes. A dramatic "special move cut-in" BACKGROUND BAND: strong diagonal speed lines rushing from left to right, energy streaks and a bright glow in the middle, themed WATER: crashing waves, splashes and bubbles with blue energy light, colors from deep blue to aqua. It is only the background behind a creature (the game puts the creature and the move name on top), so NO creatures, NO characters, NO text, NO letters. Keep the left third and the right half a little calmer and brighter so a creature and big letters stay readable. Wide image 1536x1024, fills the whole image edge to edge (no transparency).
```

### `fx/ult_water.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A HUGE special-move impact explosion seen from the front: a round burst with a bright white core, strong radiating rays and flying particles, themed WATER: crashing waves, splashes and bubbles with blue energy light, colors from deep blue to aqua. Powerful and exciting but not scary, no smoke skull shapes. The burst fills about 80% of the image.
```

### `fx/cutin_none.png`
```
Game visual effect background for a kids' fossil-digging adventure RPG, bright cel-shaded anime style with bold clean shapes. A dramatic "special move cut-in" BACKGROUND BAND: strong diagonal speed lines rushing from left to right, energy streaks and a bright glow in the middle, themed EARTH/POWER: flying rock chunks, dust clouds and cream-white shock energy, colors from warm brown to cream. It is only the background behind a creature (the game puts the creature and the move name on top), so NO creatures, NO characters, NO text, NO letters. Keep the left third and the right half a little calmer and brighter so a creature and big letters stay readable. Wide image 1536x1024, fills the whole image edge to edge (no transparency).
```

### `fx/ult_none.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A HUGE special-move impact explosion seen from the front: a round burst with a bright white core, strong radiating rays and flying particles, themed EARTH/POWER: flying rock chunks, dust clouds and cream-white shock energy, colors from warm brown to cream. Powerful and exciting but not scary, no smoke skull shapes. The burst fills about 80% of the image.
```

### `fx/cutin_gold.png`
```
Game visual effect background for a kids' fossil-digging adventure RPG, bright cel-shaded anime style with bold clean shapes. A dramatic "special move cut-in" BACKGROUND BAND: strong diagonal speed lines rushing from left to right, energy streaks and a bright glow in the middle, themed LEGENDARY GOLD: radiant golden light, sparkling stars, golden rays and tiny diamond glints, colors from amber to white-gold, the most luxurious and special version. It is only the background behind a creature (the game puts the creature and the move name on top), so NO creatures, NO characters, NO text, NO letters. Keep the left third and the right half a little calmer and brighter so a creature and big letters stay readable. Wide image 1536x1024, fills the whole image edge to edge (no transparency).
```

### `fx/ult_gold.png`
```
Game visual effect sprite for a kids' fossil-digging adventure RPG, bright cel-shaded style with clean bold shapes, centered, the effect fits inside the image with a margin. Square 1024x1024, fully transparent background, no text, no characters. A HUGE special-move impact explosion seen from the front: a round burst with a bright white core, strong radiating rays and flying particles, themed LEGENDARY GOLD: radiant golden light, sparkling stars, golden rays and tiny diamond glints, colors from amber to white-gold, the most luxurious and special version. Powerful and exciting but not scary, no smoke skull shapes. The burst fills about 80% of the image.
```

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

## 22. 進化・まぼろしの地層・合体技（アイコン2・背景2・地面4 → 進化した すがた12体。進化は 元の絵を いっしょに 見せて）

### `icon/evo_stone.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. "Ancient stone", an evolution item: a palm-sized polished oval stone, deep violet with a golden spiral ammonite glowing inside, thin gold cracks of light and a few tiny sparkles.
```

### `icon/combo.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Team-up attack icon: two dinosaur claws (one red-orange, one green) crossing in an X with a bright golden star burst in the center.
```

### `bg/under.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a mysterious huge underground cavern, a lost layer of the earth: violet and deep blue rock walls with glowing purple crystals, giant dinosaur skeletons half buried in the walls, old stone stairs coming down from a small light far above. Mysterious and exciting, not scary.
```

### `tile/under_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Underground cavern floor: flat dark violet-grey stone with small faint cracks and a few tiny fossil shells. Medium brightness, low contrast, so that characters on top stay readable.
```

### `tile/under_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Impassable underground rock block: a chunky dark purple rock with two or three glowing violet crystals, clearly brighter edges so it reads as a wall next to a flat dark violet floor.
```

### `tile/under_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). The same flat dark violet-grey stone floor as the underground cavern floor, with a shallow round dug-out hole and a little loose dirt in the center.
```

### `tile/stairs.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). One single tile (does not need to repeat): a square stone hole in the ground with old stone stairs going down into darkness, soft violet light shining from below, a carved stone frame with small ammonite patterns.
```

### `bg/evolve.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene for an evolution ceremony: an ancient round stone altar surrounded by tall stone pillars with glowing golden fossil carvings, swirling violet and gold energy and tiny stars rising into a dark purple sky. Keep the CENTER empty and softly glowing, because a creature is placed there by the game.
```

### `creature_evo/flarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/flarex.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a tyrannosaurus-like theropod with crimson scales, glowing orange cracks like magma along its body, small flames at the tips of its teeth. New evolved features: a crown of real flames on the head, a mane of fire along the spine and tail, black volcanic armor plates with bright molten cracks. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/magmaspino.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/magmaspino.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a spinosaurus-like dinosaur with a huge sail on its back that looks like flowing lava, dark obsidian scales and golden eyes. New evolved features: a gigantic sail made of flowing lava with golden bone frames, obsidian shoulder armor, lava dripping from the claws. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/meteorex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/meteorex.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a mighty tyrannosaurus whose back glows with burning meteor-like rocks, scales like cooled crater stone with glowing orange cracks, a trail of shooting stars. New evolved features: burning meteor rocks floating around the body, a chest core shining like a small star, a long comet tail of golden and violet light. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/wavemosa.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/wavemosa.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a mosasaur-like marine reptile with deep navy scales, white belly, flipper limbs and a shark-like tail fin with wave patterns. New evolved features: ocean waves flowing along the back like a cape, pearl-white armor scales with gold edges, two extra long glowing fins. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/kronoking.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/kronoking.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a gigantic kronosaurus with an enormous head, four powerful flippers and deep blue scales with glowing wave patterns. New evolved features: a golden sea-king crown crest, massive armored jaws, swirling water rings around the flippers. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/leviathan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/leviathan.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a livyatan, a giant prehistoric sperm whale with enormous teeth on both jaws, dark blue-gray with white scars. New evolved features: ancient coral and gold armor growing on the head and back, glowing blue rune-like stripes, small whirlpools under the fins. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/scythetheri.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/scythetheri.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a therizinosaurus with enormous scythe-like claws, a pot belly and leafy green feathers. New evolved features: enormous crystal-green scythe claws, a cape of giant leaves and golden feathers, a flower crown. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/verdantgiga.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/verdantgiga.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a majestic giganotosaurus with emerald scales, leaf-shaped crystal spikes along its spine and golden eyes. New evolved features: huge emerald crystal spikes on the back and tail, golden vines wrapped around the limbs like armor, bright glowing eyes. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/skyargent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/skyargent.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a colossal argentinosaurus floating among clouds, with leafy wing-like frills along its neck and a glowing green aura. New evolved features: large leaf wings spreading from the shoulders, small floating islands with trees around the neck, a golden halo of clouds. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/kibasmilo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/kibasmilo.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a saber-toothed cat with sandy fur and dark stripes, two very long fangs, strong front legs. New evolved features: extremely long ice-crystal saber fangs, a big white-and-gold mane, frost armor on the front legs. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/terratitan.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/terratitan.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a colossal titanosaur with a body like a rocky mountain, stone plates on its back and a calm wise face. New evolved features: a whole mountain range with golden peaks on its back, ancient stone temple pillars growing from the shoulders, glowing amber cracks. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/mysterysaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/mysterysaur.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a mysterious dinosaur whose skin shows a glowing white skeleton pattern, with question-mark-shaped crest and starry eyes. New evolved features: a big glowing golden question-mark-shaped crest, galaxy patterns between the shining skeleton markings, floating puzzle-like star symbols around it. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

## 21. 週がわりチャレンジと 展示室（支配人・闘技場・アイコン → 部屋の 背景7枚 → かざり22こ）

### `chara/arena_master.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The cheerful owner of a dinosaur challenge arena: a sturdy middle-aged person with a big curled orange moustache, a tall ringmaster hat decorated with a small ammonite fossil, a red-and-gold ringmaster coat over explorer clothes, white gloves, one arm raised high as if announcing a match, the other hand holding a rolled paper with rules. Confident friendly grin.
```

### `bg/weekly.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: inside a round stone challenge arena for dinosaurs at sunset, seen from the arena floor: curved spectator stands with colorful plain banners and lanterns, big fossil bones built into the stone gate at the back, warm orange light, sand floor. No people, no letters on the banners.
```

### `icon/menu_weekly.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Menu button icon for a weekly challenge: a round wooden shield with a dinosaur claw mark, two crossed bone clubs behind it, and a small golden star on top.
```

### `icon/menu_room.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. Menu button icon for a personal exhibition room: a small museum building front with columns, with a cute dinosaur peeking out of the entrance between two red ropes.
```

### `icon/medal_challenge.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A challenge medal: a round shiny gold medal with a dinosaur footprint embossed in the middle, hanging from a short red-and-orange ribbon.
```

### `bg/room_jungle.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: a jungle greenhouse museum: a tall curved glass wall with sunbeams, giant ferns, hanging vines and tropical flowers, a small waterfall in the back wall; floor of mossy flat stone tiles.
```

### `bg/room_aqua.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: an undersea aquarium tunnel museum: a huge curved glass wall showing blue ocean, coral, light rays and small simple fish far away; floor of smooth pale blue tiles with soft water-light ripples.
```

### `bg/room_lava.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: a museum hall inside a volcano cave: dark red-brown rock walls with glowing orange lava falls behind thick safety glass, metal lamps; floor of flat dark basalt slabs with a faint warm glow. Exciting but not scary.
```

### `bg/room_ice.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: an ice palace museum: sparkling light-blue ice columns and arched windows, an aurora outside, hanging crystal icicle lamps; floor of smooth snowy white-blue ice tiles.
```

### `bg/room_night.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: the island museum at night: tall dark wooden walls, arched windows with a full moon and stars, warm small wall lamps, a big fossil ammonite relief on the wall; floor of polished dark wood with soft moonlight.
```

### `bg/room_space.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: a starry planetarium dome museum: a huge dome wall showing a colorful galaxy, planets and shooting stars, brass astronomy machines at the edges; floor of deep navy tiles with thin gold constellation lines.
```

### `bg/room_palace.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. This is a ROOM the player decorates with dinosaurs and furniture. Composition is very important: seen from the front at a slightly high eye level, the back wall fills only the TOP 40% of the image and a wide, EMPTY, flat floor fills the BOTTOM 60%. The floor must have no objects on it, because the game places dinosaurs and furniture there. Decorations only on the back wall and at the far left and right edges. Scene: the most luxurious royal golden hall: white marble and gold walls with large dinosaur relief carvings, red velvet curtains, a giant crystal chandelier; floor of shiny cream marble with a gold border.
```

### `deco/rope.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a museum rope barrier: two short brass posts with round tops, joined by one thick curved red velvet rope.
```

### `deco/plant.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a large prehistoric leafy plant with big glossy green leaves in a round clay pot decorated with a footprint.
```

### `deco/ammonite.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a large spiral ammonite fossil displayed on a small dark-wood museum stand.
```

### `deco/bench.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a sturdy wooden museum bench with legs shaped like dinosaur feet.
```

### `deco/lamp.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a tall standing museum spotlight with a brass pole and a warm glowing lamp head pointing down to the side.
```

### `deco/sign.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a wooden information board on a post, with a blank cream-colored paper and a small dinosaur footprint picture, no writing.
```

### `deco/globe.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a large antique globe on a carved wooden stand with a brass ring, showing ancient continents.
```

### `deco/telescope.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a brass telescope on a wooden tripod, pointing up to the right.
```

### `deco/books.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a wide low bookshelf filled with colorful old books, a small fossil and a magnifying glass on top.
```

### `deco/rug.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a wide oval rug lying flat on the floor in perspective (much wider than tall), warm red with a golden border and one big dinosaur footprint in the center.
```

### `deco/nest.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a round nest of straw and twigs with three big spotted dinosaur eggs, one egg with a tiny crack.
```

### `deco/skull.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a big friendly tyrannosaurus skull fossil on a museum pedestal, ivory bone color, not scary.
```

### `deco/amber.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a small table lamp made of a glowing orange amber stone with a tiny prehistoric leaf inside, on a brass base.
```

### `deco/crystal.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a cluster of tall glowing blue and purple crystals growing from a grey rock.
```

### `deco/aquarium.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a rectangular aquarium on a wooden stand, clear blue water, with a small cute armored ancient fish, water plants and bubbles.
```

### `deco/volcano.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a tabletop volcano model on a round wooden base, a little orange lava on the slopes and a small puff of white smoke.
```

### `deco/fountain.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a round white stone fountain with a cute long-necked dinosaur statue in the center spraying water from its mouth.
```

### `deco/chest.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: an open wooden treasure chest with brass corners, full of glowing gems, gold coins and small fossils.
```

### `deco/meteor.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a mysterious meteorite chunk with glowing violet cracks, floating slightly above a round metal display base with a soft purple light.
```

### `deco/flag.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a champion flag: a tall golden pole with a dinosaur-head top and a waving red banner with a gold star and a gold fringe.
```

### `deco/trophy.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a big shining gold trophy cup with two handles shaped like dinosaur tails and a red gem in the center, on a black base.
```

### `deco/goldrex.png`
```
Game furniture sprite for decorating a dinosaur museum in a kids' fossil-digging adventure RPG, same art style as the characters: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky cute shapes. One single object only, seen from the front at a slightly high angle, standing on an invisible floor, the whole object fits inside the image with a small margin. Square 1024x1024, fully transparent background, no floor, no cast shadow, no text, no letters. Object: a majestic solid-gold tyrannosaurus statue, full body, facing right, mouth open in a proud roar, on a black marble pedestal with gold trim, shiny highlights.
```

## 19. 新しいエリア2つ（みどりの大湿原・いんせきクレーター）：ボス2人 → 景色（背景・地面・岩）→ 恐竜 → 化石。色ちがいは あとで

### `chara/boss_swamp.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. a shadow executive of a gang of fossil thieves, a gloomy-cool young man in a moss-green hooded raincoat and tall rubber boots, a bone-shaped mask hanging around his neck, holding a long reed-like digging pole, a small frog sitting on his shoulder, sly smirk (kid-friendly, not scary).
```

### `chara/boss_crater.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. the true mastermind of a gang of fossil thieves, an elegant mysterious woman in a long dark-purple coat with a starry lining and a silver meteor-shaped brooch, silver hair, holding a staff topped with a glowing meteorite fragment, confident fearless smile (kid-friendly, not scary).
```

### `creature/tenonto.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tenontosaurus, a medium plant-eating dinosaur with a very long thick tail, moss-green skin with soft mossy patches on its back. Element feel: nature (greens).
```

### `creature/champso.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a champsosaurus, a slim gharial-like reptile with a very long thin snout, olive-green skin with dark bands. Element feel: water (blues).
```

### `creature/gerrothorax.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gerrothorax, a flat wide-headed amphibian with frilly pink external gills and eyes on top of its head, mud-green skin. Element feel: water (blues).
```

### `creature/proganochelys.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a proganochelys, an early turtle with a spiky-edged shell, a small spiked tail club and a lily pad stuck on top of its shell. Element feel: nature (greens).
```

### `creature/deinosuchus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a deinosuchus, a huge alligator-like crocodile with a broad snout, dark green armored back with bumpy scutes. Element feel: water (blues).
```

### `creature/nothosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a nothosaurus, a slim long-necked swimming reptile with webbed feet and needle-like teeth, swamp-teal skin. Element feel: water (blues).
```

### `creature/muttaburra.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a muttaburrasaurus, a plant-eater with a big round hollow bump on its nose, green skin with reed-like stripes. Element feel: nature (greens).
```

### `creature/scutosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a scutosaurus, a stocky armored plant-eating reptile with a bony knobby head and bumpy plates, mossy green-brown. Element feel: earthy natural colors.
```

### `creature/ichthyovenator.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ichthyovenator, a spinosaurid with a wavy two-part sail on its back, a long crocodile-like snout, aqua-blue and green scales. Element feel: water (blues).
```

### `creature/pentacera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a pentaceratops, a horned dinosaur with five horns and a huge tall frill decorated with moss and little swamp flowers. Element feel: nature (greens).
```

### `creature/lotusnushi.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a colossal sauropod wading through a swamp with a whole lotus pond and reeds growing on its back, fireflies glowing around it, wise calm eyes. Element feel: nature (greens). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/mistserpent.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a gigantic ancient water snake whose long body fades into glowing white mist, pale jade scales with silver patterns and glowing eyes. Element feel: water (blues). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/didelpho.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a didelphodon, a small opossum-like early mammal with strong jaws, gray-brown fur and a long tail. Element feel: earthy natural colors.
```

### `creature/thescelo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a thescelosaurus, a small plant-eating dinosaur with a long tail and a beak, ash-gray skin with leafy green stripes. Element feel: nature (greens).
```

### `creature/acheroraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an acheroraptor, a small feathered raptor with dark ash-gray feathers tipped with ember orange. Element feel: fire (warm reds and oranges).
```

### `creature/basilemys.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a basilemys, a big low prehistoric turtle with a heavy domed shell covered in small rocks and pebbles. Element feel: earthy natural colors.
```

### `creature/torosaurus.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a torosaurus, a horned dinosaur with an enormous frill with two big holes, ember-red frill edge and gray skin. Element feel: earthy natural colors.
```

### `creature/dakotaraptor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a dakotaraptor, a large feathered raptor with big sickle claws, charcoal feathers with glowing orange edges. Element feel: fire (warm reds and oranges).
```

### `creature/alamosaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an alamosaurus, a long-necked sauropod dusted with gray volcanic ash, pale blue-gray skin. Element feel: earthy natural colors.
```

### `creature/denversaur.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a denversaurus, a wide armored nodosaur with big shoulder spikes, ash-gray armor with glowing ember cracks. Element feel: fire (warm reds and oranges).
```

### `creature/nanotyranno.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a nanotyrannus, a slim fast young tyrannosaur with dark scales speckled with tiny glowing star-like dots. Element feel: fire (warm reds and oranges).
```

### `creature/zuul.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a zuul, an armored ankylosaur with a long spiked tail club and a horned face, dark rocky armor speckled with shiny meteorite metal. Element feel: earthy natural colors.
```

### `creature/meteorex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a mighty tyrannosaurus whose back glows with burning meteor-like rocks, scales like cooled crater stone with glowing orange cracks, a trail of shooting stars. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `creature/starfallcera.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic triceratops with a frill made of shining star-metal like a meteorite, silver-blue skin with tiny starry sparkles, calm brave eyes. Element feel: earthy natural colors. This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `fossil/tenonto.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a tenontosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/champso.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a champsosaurus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/gerrothorax.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gerrothorax. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/proganochelys.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a proganochelys. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/deinosuchus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a deinosuchus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/nothosaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a nothosaurus. Top-left: the SKULL with sharp teeth. Top-right: a RIB CAGE section with backbone. Bottom-left: a TAIL: chain of vertebrae. Bottom-right: a FLIPPER: the paddle-shaped bones of a flipper. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/muttaburra.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a muttaburrasaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/scutosaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a scutosaurus. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/ichthyovenator.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ichthyovenator. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/pentacera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a pentaceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/lotusnushi.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a colossal sauropod wading through a swamp. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mistserpent.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a gigantic ancient water snake whose long body fades into glowing white mist. Top-left: the SKULL with curved fangs. Top-right: a long curved section of SPINE with many thin ribs. Bottom-left: the thin TAIL TIP vertebrae. Bottom-right: another coiled section of SPINE with ribs. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/didelpho.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a didelphodon. Top-left: the SKULL with teeth. Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: the HIP bone with a few tail bones. Bottom-right: a LEG: upper leg, lower leg and foot (paw or hoof) bones, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/thescelo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a thescelosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/acheroraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an acheroraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/basilemys.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a basilemys. Top-left: the long-snouted SKULL with many teeth. Top-right: a backbone section with ribs and a few bony back scutes. Bottom-left: a long TAIL: chain of vertebrae. Bottom-right: a short sturdy LEG with clawed toes. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/torosaurus.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a torosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/dakotaraptor.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a dakotaraptor. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/alamosaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an alamosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/denversaur.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a denversaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/nanotyranno.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a nanotyrannus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/zuul.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a zuul. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/meteorex.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a mighty tyrannosaurus whose back glows. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/starfallcera.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic triceratops. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `tile/swamp_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "swamp" area: soft damp moss-green ground with small puddles, tiny ferns and a few lily pads.
```

### `tile/swamp_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "swamp" area: a clump of tall reeds and a small dark-green swamp pool with lily pads, filling the tile. Put the same ground as the walkable tile (soft damp moss-green ground with small puddles, tiny ferns and a few lily pads) around its edges so it fits next to the ground tile.
```

### `rock/swamp_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark olive-green mudstone with thin layers and tiny plant fossil imprints, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/swamp_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark olive-green mudstone with thin layers and tiny plant fossil imprints, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/swamp_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark olive-green mudstone with thin layers and tiny plant fossil imprints, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/swamp_inner1.png`
```
Seamless texture of the SHALLOW inside layer of dark olive-green mudstone with thin layers and tiny plant fossil imprints: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/swamp_inner2.png`
```
Seamless texture of the DEEP inside layer of dark olive-green mudstone with thin layers and tiny plant fossil imprints, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/swamp_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "swamp" area ground (soft damp moss-green ground with small puddles, tiny ferns and a few lily pads), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/swamp.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a huge misty green swamp with giant ancient ferns, horsetail plants and big lily pads, fireflies glowing, a wooden boardwalk leading to a dig site (calm and mysterious, not scary).
```

### `tile/crater_ground.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). Walkable ground of the "crater" area: dark gray-brown crater ground with fine ash, small cracks and a few shiny metal pebbles.
```

### `tile/crater_block.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). An obstacle tile of the "crater" area: a big black-and-silver meteorite rock with a faint orange glow in its cracks, filling the tile. Put the same ground as the walkable tile (dark gray-brown crater ground with fine ash, small cracks and a few shiny metal pebbles) around its edges so it fits next to the ground tile.
```

### `rock/crater_1.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark brown-gray crater rock with shiny silver meteorite specks and thin orange veins, seen straight from the front, a wide, roughly oval lump, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/crater_2.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark brown-gray crater rock with shiny silver meteorite specks and thin orange veins, seen straight from the front, a chunky, slightly squarish lump with a few flat faces, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/crater_3.png`
```
Game item illustration: ONE big rock that a fossil is buried inside, made of dark brown-gray crater rock with shiny silver meteorite specks and thin orange veins, seen straight from the front, a lumpy, uneven boulder with one bulging side, wider than tall (about 4:3), with big flat cracked faces, soft highlights on the upper left and darker edges, bold clean dark-brown outline, bright cel shading. NO fossil or bones visible. Fill most of the image. Wide image 1536x1024, fully transparent background, no text, no ground, no shadow.
```

### `rock/crater_inner1.png`
```
Seamless texture of the SHALLOW inside layer of dark brown-gray crater rock with shiny silver meteorite specks and thin orange veins: small round bumpy grains like a honeycomb, a little rougher than the rock surface, medium-light value, bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `rock/crater_inner2.png`
```
Seamless texture of the DEEP inside layer of dark brown-gray crater rock with shiny silver meteorite specks and thin orange veins, right next to a buried fossil: denser, finer packed grains with a few tiny mineral crystals and thin cracks, a slightly different color tone from the shallow layer, medium value (the game darkens it more), bright cel-shaded game style. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `tile/crater_dug.png`
```
Top-down game map tile, seen straight from above, seamless and tileable on all four edges, bright cel-shaded painterly style with clean shapes, no characters, no text, no perspective. Square 1024x1024, fills the whole image (no transparency). A freshly dug hole in the "crater" area ground (dark gray-brown crater ground with fine ash, small cracks and a few shiny metal pebbles), seen from above: a round hole with loose dirt piled around it, in the middle of the tile, with the same ground as the walkable tile around it.
```

### `bg/crater.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a gigantic meteor crater at dusk, a huge glowing meteorite half buried in the middle, layered crater walls, shooting stars in the purple-orange sky, a dig site with lanterns at the rim (epic and adventurous, not scary).
```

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

