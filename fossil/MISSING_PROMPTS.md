# 化石発掘隊 — 絵の指示文（ChatGPT用）

このファイルは `node tools/art-prompts.js` で作っています（キャラを増やしたら作り直す）。全部で 15 枚。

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

### `ui/omikuji.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A Japanese shrine fortune box (omikuji): a hexagonal red-lacquered wooden shaker box with gold metal corners and a gold ammonite emblem, one thin wooden fortune stick popping out of the hole on top, gold sparkles. No letters.
```

### `ui/otoshidama.png`
```
Game UI icon, bold clean dark-brown outline, bright cel shading, chunky and easy to read at small size, centered. Square 1024x1024, fully transparent background, no text. A Japanese New Year money envelope (otoshidama): a small luxurious red envelope with gold wave patterns, tied with a red-and-white mizuhiki cord knot and a gold ammonite charm, blue diamonds and gold coins spilling out around it. No letters.
```

## 13. 季節イベント（限定の恐竜・化石・衣装・特別衣装・カードの背景・バナー）。イベントが 近いものから たのめばOK

### `creature/kadomatsukylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: an ankylosaurus with a grand Japanese New Year kadomatsu (three diagonally cut green bamboo stalks, pine branches and red-and-gold ribbons) growing from its armored back, jade-green armor plates with gold trim, a tail club wrapped in a thick twisted straw shimenawa rope. Element feel: nature (greens).
```

### `creature/mokohitsuji.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a sturdy pachyrhinosaurus-like dinosaur covered in thick fluffy cream-white sheep wool, big curled golden ram horns, a small red-and-gold Japanese festival cord with a bell around its neck, gentle eyes. Element feel: earthy natural colors.
```

### `creature/hinodestyraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. The creature: a majestic styracosaurus whose frill spikes radiate like the rays of the first sunrise of the New Year, a glowing crimson sun disc in the center of the frill, black-and-red lacquer armor with gold wave and cloud patterns, golden light and tiny gold flakes around it. Element feel: fire (warm reds and oranges). This is a legendary rare creature, so make it look majestic and powerful while keeping the same style.
```

### `fossil/kadomatsukylo.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: an ankylosaurus. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/mokohitsuji.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a sturdy pachyrhinosaurus-like dinosaur covered in thick fluffy cream-white sheep wool. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `fossil/hinodestyraco.png`
```
Game item sprite sheet: FOUR separate fossil pieces of the same prehistoric creature, arranged in a 2x2 grid. Each piece sits fully inside its own quarter of the image with clear empty space around it: pieces must not touch each other and must not cross the vertical or horizontal center lines. Every piece fills most of its quarter, laid flat and seen from above, ivory/cream bone color with light brown aging, small cracks and pores, bold clean dark-brown outline, soft cel shading. Square 1024x1024, fully transparent background, no grid lines, no labels, no text, no rock, no dirt, no shadow. The creature: a majestic styracosaurus whose frill spikes radiate like the rays of the first sunrise of the New Year. Top-left: the SKULL with the lower jaw and teeth (eye socket holes visible). Top-right: a RIB CAGE section attached to a piece of the backbone. Bottom-left: a TAIL: a curved chain of tail vertebrae getting smaller toward the tip. Bottom-right: a LEG: thigh bone, shin bone and foot bones with claws, connected. Make every silhouette clear and fairly chunky (not too thin), so it reads well when partly covered by rock.
```

### `chara/ev_newyear.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A Japanese New Year excavation leader: a formal black montsuki haori jacket with gold ammonite family crests over dark grey hakama trousers, a red-and-white cord, a haori flying open in the wind, a gold-trimmed pickaxe resting on the shoulder, a folded fan at the waist, golden sunrise light behind, confident smile. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `chara/ev_newyear2.png`
```
Game character illustration for a kids' fossil-digging adventure RPG, same art style as the creatures: bold clean dark-brown outlines, bright cel shading, chibi proportions (about 2.5 heads tall). Full body, front-facing 3/4 view, standing. Square 1024x1024, fully transparent background, only this one character, no text. A lion-dance (shishimai) warrior: crimson-and-gold lacquered samurai armor, a fierce red Japanese lion-dance head worn as a helmet pushed up so the face is clearly visible, a flowing white mane, a dark green cloak with white swirl patterns, a huge gold-edged blade, gold flakes and flames swirling, majestic and powerful. DESIGN DIRECTION: cool, heroic and stylish, the kind of outfit young adult male gamers find awesome and hype. Sharp angular silhouette, layered battle-ready gear with straps, plates and metal parts, a dramatic coat or cape with motion, glowing accent lines, a fearless confident pose and a determined smirk. NOT cute: no hearts, no ribbons, no bows, no frills, no pastel colors, no dresses, no fairy wings, no plush or mascot look. Same body proportions, head size and art style as the hero (chara/player), so it fits the game; only the outfit, gear, hair and expression change.
```

### `card/bg_ev_newyear.png`
```
Background art for a player profile card in a kids' fossil-digging adventure RPG, bright cel-shaded painterly style. Portrait 1024x1536, fills the whole image (no transparency), no text, no characters. Keep the center calm and a little darker at the bottom because a character, a name and numbers are placed on top. Theme: The first sunrise of the New Year: a huge glowing red-gold sun rising behind a snow-capped mountain above a sea of clouds, golden light rays, flying white cranes, pine branches at the edges, gold flakes.
```

### `ui/ev_newyear.png`
```
Event banner for a kids' fossil-digging adventure RPG: the Japanese words 「新春！お正月化石まつり」 in big chunky rounded red letters with a thick gold outline and a dark outer outline, next to a styracosaurus whose frill spikes shine like the rising sun, an ankylosaurus with a bamboo-and-pine kadomatsu on its back and a fluffy cream-white woolly dinosaur with curled ram horns, a big red sunrise, white cranes and gold flakes. Bright cel-shaded style. Wide image 1536x512 (3:1). Background fully transparent outside the banner shape. The letters must be EXACTLY as written.
```

## 23. ほかの みんなの 進化した すがた（192体。すきな 恐竜から すこしずつで OK。元の絵を いっしょに 見せて）

### `creature_evo/kadomatsukylo.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/kadomatsukylo.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: an ankylosaurus with a grand Japanese New Year kadomatsu (three diagonally cut green bamboo stalks, pine branches and red-and-gold ribbons) growing from its armored back, jade-green armor plates with gold trim, a tail club wrapped in a thick twisted straw shimenawa rope. New evolved features: a crown of glowing flowers and floating petals, and a cape of giant leaves and golden vines. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/mokohitsuji.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/mokohitsuji.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a sturdy pachyrhinosaurus-like dinosaur covered in thick fluffy cream-white sheep wool, big curled golden ram horns, a small red-and-gold Japanese festival cord with a bell around its neck, gentle eyes. New evolved features: floating carved stones and warm golden light around the body, and glowing amber crystals growing on the back. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

### `creature_evo/hinodestyraco.png`
```
Game character illustration for a kids' fossil-digging adventure RPG. Cute-but-cool style: bold clean dark-brown outlines, bright cel shading with soft highlights, chunky friendly proportions (slightly big head, sturdy short legs), expressive eyes. Full body, side view facing RIGHT, standing pose, the whole body fits inside the image with a small margin. Square 1024x1024, fully transparent background, only this one creature, no text, no ground, no cast shadow, no frame. This is the EVOLVED "ancient" form of the creature in the attached image (attach the original picture creature/hinodestyraco.png). Keep the same species, main colors, face and art style so everyone can see it is the same creature, but make it clearly bigger, prouder and more majestic, in a powerful pose. Original look: a majestic styracosaurus whose frill spikes radiate like the rays of the first sunrise of the New Year, a glowing crimson sun disc in the center of the frill, black-and-red lacquer armor with gold wave and cloud patterns, golden light and tiny gold flakes around it. New evolved features: a mane of real flames along the spine and tail, and glowing lava stripes and larger blazing horns, spikes or claws. Add a few elegant gold ornaments. Cool and legendary, still friendly for kids, no text.
```

