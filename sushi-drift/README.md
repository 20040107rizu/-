# 寿司、曲がれ。

深夜の回転寿司で、マグロがドリフトする。スマホ縦持ち・指1本・1プレイ30秒〜2分のブラウザゲーム（PWA）。

- **左右にスライド → その方向へ曲がる / 離す → 皿になる**（PCは ← →）（ドリフトした分だけ色のいい皿＝お会計になる）
- レーンの端ギリギリほど高い。落ちかけたらスローになり、立て直せば「生還」
- 鮮度が切れたら乾いて終わり。皿・ニアミス・いくらで鮮度が戻る（戻った量はバーの上に「赤皿で 鮮度 +8」と出る）
- ゲージが満ちると「炙り」。曲のサビの頭（小節線）ちょうどで始まり、8小節のあいだ落ちない・3倍

## 動かす
```
npm install
npm run dev     # http://127.0.0.1:5173
npm run build   # dist/ ができる（そのまま静的ホスティングに置ける）
npm test        # ルールのテスト
node test/balance.mjs 24   # 腕前別の自動プレイで難易度を測る
```
`?debug` を付けると `window.G` から状態を触れる。`?seed=数字` でコースを固定できる。

## 中身
| 場所 | 役割 |
|---|---|
| `src/sim.js` `src/track.js` | ルールとコース生成（描画なし・同じシードなら同じ結果） |
| `src/world.js` `src/post.js` `src/zones.js` | three.js の絵作り（濡れたレーンの反射・HDRブルーム・粒子） |
| `src/audio.js` | 音（楽器別の曲を小節単位で切りかえ・効果音の変化・声・残響） |
| `src/main.js` | 画面の流れ、入力、出来事→絵・音・振動の割り当て |
| `src/ui.js` `src/receipt.js` | のれん・木札・伝票のUI、シェア画像 |
| `src/data.js` `src/progress.js` `src/save.js` | ネタ・称号・実績・死因・日替わり・保存 |
| `tools/models.py` `tools/textures.py` | 3Dモデル・テクスチャの生成 |
| `tools/sfx.py` `tools/music.py` `tools/voices.py` `tools/audio.sh` | 効果音の合成、曲の切り出し、声の仕上げ、まとめ |

素材の出どころとライセンスは [CREDITS.md](CREDITS.md)。
