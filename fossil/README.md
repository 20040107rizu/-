# 化石発掘隊（試作）

化石を掘る → 岩をけずって取り出す → ふっかつさせる → 3体チームでバトル、のブラウザゲーム。
サーバーなし（HTML と JS だけ）。スマホのブラウザで縦持ちで遊ぶ。

## 動かし方
```
cd fossil
npm start            # http://localhost:8080 を開く（python3 の簡単なサーバー）
```

## ゲームの仕組み
| 場所 | ファイル | 中身 |
|---|---|---|
| データ | `js/data.js` | キャラ100体（レア1〜4・役割5種から強さと技を自動で決める）・技・属性（火>草>水>火、無）・エリア4つ・ショップ |
| 探索 | `js/explore.js` | 9×13マスのマップ。レーダーの反応（よわい/ふつう/つよい/ここだ）で化石を探して掘る。ホネドロ団とバトル、上にいるボスをたおすと次のエリア |
| クリーニング | `js/clean.js` | 岩は六角形のマスが2〜5層。ハンマー＝円の中を1層わる（出ている化石に当たると傷）、ドリル＝おさえた所を少しずつ（粉・赤い十字線）、X線＝1.8秒すける（8秒待ち）。90秒。上の画面に残り秒数・時間の輪・水がたまる岩のシルエット・化石の状態。相棒がひとこと。最後に星形バナー＋点数、頭ならふっかつ演出 |
| バトル | `js/battle.js` | 3体ずつ。まん中=前（与ダメ・被ダメ100%）、左右=後ろ（与ダメ60%・被ダメ70%）。スタミナはチーム共通で毎ターン+3（最大12）。やけど・まひ・ぼうぎょ・回復 |
| 成長 | `js/game.js` | 頭の化石でふっかつ。胴・しっぽ・足で技がふえて強くなる。クリーニングの点数が強さに入る（0.8〜1.2倍）。セーブは localStorage |

## 絵を入れる
1. `PROMPTS.html`（コピーボタンつき）か `ART_PROMPTS.md` の指示文を ChatGPT に送って絵を作る（キャラ100・化石100・人10・岩のかたまり14・岩の中の層10・地面・背景・ボタン・枠・文字・エフェクト・アイコンまで全327枚。`npm run prompts` で作り直せる）。
   化石は1体1枚の 2×2（左上=頭・右上=胴・左下=しっぽ・右下=足）。取りこむときに骨のかたまりごとに4つに分けて、768×768 の1枚（art/fossil/<id>.png）にならべなおす。ゲームはクリーニングの時にその1枚だけ読む。
   ボタンと枠は `ui-art.css` が border-image（9分割）でのばして使う。部品の一覧は `js/data.js` の `UI_ART`。
2. できた絵を `art-upload` ブランチの `incoming-fossil/` にフォルダ分けのまま入れる。
3. 取りこみ:
   ```
   git fetch origin art-upload
   git archive origin/art-upload incoming-fossil | tar -x -C <作業用フォルダ>
   cd fossil && npm install
   node tools/import-art.js <作業用フォルダ>/incoming-fossil
   ```
   大きさをそろえて `art/` に入れ、`art/list.json` を作り直す。ない絵はプログラムの仮の絵で動く。

## 公開（誰でも開けるURL）
https://kaseki-hakkututai.github.io/ （リポジトリ `kaseki-hakkututai/kaseki-hakkututai.github.io` の GitHub Pages）。
直したら、このフォルダのうち `tools/`・`package*`・`ART_PROMPTS.md`・`PROMPTS.html`・`README.md` 以外を、そのリポジトリに同じ形でコピーして push する。

## ホーム画面・ランキング
- ホーム画面のアイコン: `node tools/make-icons.js`（`art/icon/app.png` があればそれから、なければ仮のアイコンを作る）
- ランキング: `docs/ranking-setup.md` のとおりに Google スプレッドシートで作り、URL を `js/config.js` の `RANKING_URL` に入れる
- 称号（100こ）・アバター・カードの背景と枠・オープニングは `js/titles.js`
