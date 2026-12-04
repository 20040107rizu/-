// ホーム画面のアイコン（icon-192.png・icon-512.png・apple-touch-icon.png）を作る
// art/icon/app.png（ChatGPT が描いたアプリアイコン）があればそれを使う。なければ 今ある絵で 仮のアイコンを作る
const path = require('path'), fs = require('fs'), sharp = require('sharp');
const ROOT = path.join(__dirname, '..'), A = p => path.join(ROOT, 'art', p);
(async () => {
  let base;
  if (fs.existsSync(A('icon/app.png'))) {
    base = await sharp(A('icon/app.png')).resize(1024, 1024, { fit: 'cover' }).flatten({ background: '#2a1a0e' }).png().toBuffer();
    console.log('art/icon/app.png から作った');
  } else {
    // 仮: タイトルの背景の上に フレアックス
    const bg = await sharp(A('bg/title.png')).resize(1024, 1024, { fit: 'cover', position: 'centre' }).modulate({ brightness: 0.8 }).toBuffer();
    const cr = await sharp(A('creature/flarex.png')).resize(860, 860).toBuffer();
    base = await sharp(bg).composite([{ input: cr, left: 82, top: 110 }]).flatten({ background: '#2a1a0e' }).png().toBuffer();
    console.log('仮のアイコンを作った（art/icon/app.png を入れたら もう一度 動かす）');
  }
  for (const [name, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180]])
    await sharp(base).resize(size, size).png({ compressionLevel: 9 }).toFile(path.join(ROOT, name));
})();
