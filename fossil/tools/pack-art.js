#!/usr/bin/env node
// ゲームが 読む 軽い 絵を 作る：art/*.png → w/*.webp（無劣化＝見た目は 1点も かわらない）。一覧（なかま・図鑑）用の 小さい 絵は w/t/ に。
//   node tools/pack-art.js   → w/ と w/v.json（絵ごとの 番号。中身が かわった 絵だけ 読みなおす）
// art/ に 絵を 入れたら かならず 動かして、w/ も 本番に 送る
const fs = require('fs'), path = require('path'), crypto = require('crypto'), sharp = require('sharp');
const ROOT = path.join(__dirname, '..'), ART = path.join(ROOT, 'art'), OUT = path.join(ROOT, 'w');
const list = JSON.parse(fs.readFileSync(path.join(ART, 'list.json'), 'utf8')).filter(k => k !== 'icon/app');
let old = {}; try { old = JSON.parse(fs.readFileSync(path.join(OUT, 'v.json'), 'utf8')); } catch (e) {}
const put = (f, b) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, b); };
(async () => {
  const v = {}, q = list.slice(); let made = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let k; (k = q.shift());) {
      const src = fs.readFileSync(path.join(ART, k + '.png')), h = crypto.createHash('md5').update(src).update('lossless1').digest('hex').slice(0, 8), out = path.join(OUT, k + '.webp'), th = /^creature/.test(k) && path.join(OUT, 't', k + '.webp');
      v[k] = h; if (old[k] === h && fs.existsSync(out) && (!th || fs.existsSync(th))) continue;
      put(out, await sharp(src).webp({ lossless: true, effort: 6 }).toBuffer());
      if (th) put(th, await sharp(src).resize(384, 384, { kernel: 'lanczos3' }).webp({ quality: 95, alphaQuality: 100, smartSubsample: true, effort: 5 }).toBuffer());
      made++;
    }
  }));
  put(path.join(OUT, 'v.json'), JSON.stringify(Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]]))));
  console.log(`軽い絵: ${made}枚 つくった（ぜんぶで ${list.length}枚）`);
})();
