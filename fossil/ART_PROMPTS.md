# ホネホネ発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 96 枚。

## たのみ方
1. ChatGPT の新しいチャットで、最初にこれを送る：
   > これから子ども向けの化石発掘RPGの絵をたくさん作ってもらいます。全部同じ絵柄でそろえてください。1回に1枚ずつ、指示文どおりに作ってください。背景透明と書いてあるものは必ず透明なPNGにしてください。
2. 「1. まず最初に」の3枚を作ってもらって、絵の感じを決める（気に入らなければここで直してもらう）。
3. あとは同じチャットで、1つずつ指示文をコピーして送る。チャットが長くなって絵柄がずれてきたら、新しいチャットに今までの絵を2〜3枚見本として貼ってから続ける。
4. できた絵は **見出しのファイル名のとおり** に保存して、GitHub の `art-upload` ブランチの `incoming-fossil/` フォルダに、フォルダ分けのまま入れる（例: `incoming-fossil/creature/flarex.png`）。
5. 全部でなくても、できた分だけ入れて「入れた」と言ってくれればゲームに取りこみます。入っていない絵は、今の仮の絵のままで動きます。

## 気をつけること
- 背景透明の絵（キャラ・化石・人・アイコン）は **必ず透明** に。白い背景だと化石の形がわからなくなります。
- 生き物は全部 **右向き**（敵はゲームの中で左右反転します）。
- 化石は「岩から取り出した骨だけ」。岩や地面はゲームが描くので入れない。
- 既存のゲームやアニメのキャラに似せない。作品名は書かない。

## 1. まず最初に（絵の感じを決める3枚）

### `chara/player.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The hero: a cheerful 11-year-old kid fossil hunter with an orange explorer vest with many pockets, a yellow mining helmet with a lamp, a small pickaxe on the belt, short brown hair, big energetic smile. Gender-neutral look.
```

### `creature/flarex.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a tyrannosaurus-like theropod with crimson scales, glowing orange cracks like magma along its body, small flames at the tips of its teeth. Element feel: fire (warm reds and oranges).
```

### `fossil/flarex_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a tyrannosaurus-like theropod. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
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

## 3. 人

### `chara/professor.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, cute chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. The museum director: a kind old scientist with a big white mustache, round glasses, a long white lab coat over a brown sweater, holding a big magnifying glass, happy expression.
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

## 4. 化石（クリーニングで出てくる絵）

### `fossil/flarex_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a tyrannosaurus-like theropod. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/flarex_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a tyrannosaurus-like theropod. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/flarex_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a tyrannosaurus-like theropod. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/emberstego_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a stegosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/emberstego_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil backbone section with two big diamond-shaped back plates, from a stegosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/emberstego_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a stegosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/emberstego_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a stegosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/magmaspino_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a spinosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/magmaspino_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil backbone section with very tall sail spines, from a spinosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/magmaspino_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a spinosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/magmaspino_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a spinosaurus-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leafraptor_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a small raptor dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leafraptor_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a small raptor dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leafraptor_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a small raptor dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/leafraptor_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a small raptor dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/greenceratops_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with three horns and the big bony frill, from a triceratops-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/greenceratops_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a triceratops-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/greenceratops_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a triceratops-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/greenceratops_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a triceratops-like dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clubankylo_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from an ankylosaurus-like armored dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clubankylo_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from an ankylosaurus-like armored dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clubankylo_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL ending in a big round bony club, from an ankylosaurus-like armored dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/clubankylo_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from an ankylosaurus-like armored dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tallbrachio_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a brachiosaurus-like long-necked dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tallbrachio_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a brachiosaurus-like long-necked dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tallbrachio_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a brachiosaurus-like long-necked dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tallbrachio_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a brachiosaurus-like long-necked dinosaur. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/aquaptera_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a pteranodon-like flying reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/aquaptera_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a pteranodon-like flying reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/aquaptera_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a pteranodon-like flying reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/aquaptera_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil WING bone: the long arm and finger bones of a pterosaur wing, connected, from a pteranodon-like flying reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/spiralmonite_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossilized OPENING (front) part of a spiral ammonite shell, with ridges, from an ammonite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/spiralmonite_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossilized MIDDLE spiral of an ammonite shell, pearly with ridges, from an ammonite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/spiralmonite_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the small fossilized CENTER COIL of an ammonite shell, from an ammonite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/spiralmonite_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil slab piece showing small TENTACLE imprints, cut out along its outline, from an ammonite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/wavemosa_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with the lower jaw and teeth (eye socket holes visible), from a mosasaur-like marine reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/wavemosa_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a mosasaur-like marine reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/wavemosa_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a mosasaur-like marine reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/wavemosa_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil FLIPPER: the paddle-shaped bones of a marine reptile flipper, from a mosasaur-like marine reptile. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tundramammo_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL with two long curved TUSKS, from a woolly mammoth. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tundramammo_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone of a big mammal, from a woolly mammoth. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tundramammo_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a woolly mammoth. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/tundramammo_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a woolly mammoth. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/kibasmilo_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossil SKULL of a saber-toothed cat with its two very long fangs, from a saber-toothed cat. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/kibasmilo_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil RIB CAGE section attached to a piece of the backbone, from a saber-toothed cat. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/kibasmilo_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil TAIL: a curved chain of tail vertebrae getting smaller toward the tip, from a saber-toothed cat. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/kibasmilo_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a fossil LEG: thigh bone, shin bone and foot bones with claws, connected, from a saber-toothed cat. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/trilobee_head.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossilized HEAD SHIELD of a trilobite with two eye bumps, from a small round trilobite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/trilobee_body.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossilized THORAX of a trilobite: a row of segmented shell plates, from a small round trilobite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/trilobee_tail.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: the fossilized round TAIL SHIELD of a trilobite, from a small round trilobite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
```

### `fossil/trilobee_legs.png`
```
Game item illustration: one fossil piece, as it would look after being dug out and cleaned. Ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading, laid flat and seen from above, centered, filling about 80% of the image. Square 1024x1024, fully transparent background (no rock, no dirt, no ground, no shadow), no text. The fossil: a set of tiny fossilized trilobite LEGS lined up, from a small round trilobite. Make the silhouette clear and fairly compact (not too thin), so it reads well when partly covered by rock.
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

### `rock/forest.png`
```
Seamless texture of mossy brown sandstone, as a solid block of rock that a fossil is buried in, seen straight from the front, bright cel-shaded game style, medium-light value so the game can darken it. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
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

### `rock/coast.png`
```
Seamless texture of layered gray-beige coastal sedimentary rock, as a solid block of rock that a fossil is buried in, seen straight from the front, bright cel-shaded game style, medium-light value so the game can darken it. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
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

### `rock/volcano.png`
```
Seamless texture of dark reddish volcanic rock with tiny glowing specks, as a solid block of rock that a fossil is buried in, seen straight from the front, bright cel-shaded game style, medium-light value so the game can darken it. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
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

### `rock/glacier.png`
```
Seamless texture of frozen gray permafrost rock with ice crystals, as a solid block of rock that a fossil is buried in, seen straight from the front, bright cel-shaded game style, medium-light value so the game can darken it. Seamless and tileable, no objects, no fossils, no text. Square 1024x1024, fills the whole image.
```

### `bg/glacier.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Scene: a sparkling glacier valley with blue ice walls, snow, northern lights in the sky and a dig site in the foreground.
```

### `bg/title.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Title screen: a sunny island seen from a hill, with a museum building with a big dinosaur skeleton silhouette on its roof sign, dig sites, a volcano and a glacier far away, bright blue sky. Leave the upper third simpler for the logo.
```

### `bg/museum.png`
```
Background illustration for a kids' fossil-digging adventure RPG, bright cel-shaded painterly style with clean shapes, no characters, no creatures, no text. Portrait 1024x1536, fills the whole image. Keep the middle and lower parts calm and not too busy because game UI will be placed on top. Inside a cozy natural history museum lab: a huge dinosaur skeleton on display in the back, wooden shelves with fossils, a big round revival machine with glowing glass tubes, warm lights.
```

## 6. タイトル・アイコン

### `ui/logo.png`
```
Game title logo that says "ホネホネ発掘隊" in big, chunky, rounded Japanese letters, warm ivory and orange colors with a thick dark-brown outline, decorated with a small bone and a pickaxe, playful adventure feel. Wide logo on a fully transparent background, 1536x1024. Only the logo, nothing else. (If the Japanese letters come out wrong, make it again; the letters must be exactly ホネホネ発掘隊.)
```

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

