#!/usr/bin/env node
// ChatGPT で作った絵（art-upload ブランチの incoming-fossil/）を、ゲーム用の大きさにして art/ に入れる
//   node tools/import-art.js <incoming-fossil のフォルダ> [--only=creature/,fossil/]
// ・creature / chara: 透明なふちを切り、足もとを下から8%にそろえて正方形に
// ・fossil / icon: 透明なふちを切ってまん中に
// ・tile / rock: そのまま縮小（つなぎ目が合うように）
// ・bg / ui: 大きいものだけ縮める
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SRC = process.argv[2];
if (!SRC || !fs.existsSync(SRC)) { console.error('使い方: node tools/import-art.js <incoming-fossil のフォルダ>'); process.exit(1); }
const only = ((process.argv.find(a => a.startsWith('--only=')) || '').slice(7)).split(',').filter(Boolean);
const ART = path.join(__dirname, '..', 'art');

const DATA = require('../js/data.js');
// デザイン部品は種類で決める（ui-art.css の切る位置と合わせる）
const UI_KIND = Object.fromEntries(DATA.UI_ART.map(([k, kind]) => [k, kind]));
const KIND_RULE = { button: [[384, 144], 'stretch'], panel: [[512, 512], 'stretch'], frame: [[512, 512], 'stretch'], icon: [128, 'center'], bg: [1080, 'keep'], text: [768, 'center'], fx: [256, 'center'] };
const CENTER_SIZE = { 'ui/btn_dig': 256, 'ui/dpad_arrow': 128, 'ui/result_rays': 512, 'ui/badge': 128, 'ui/omikuji': 512, 'ui/otoshidama': 512, 'ui/loupe': 256, 'ui/timer_plate': 256, 'fx/revive_lines': 1024 };
const RULES = {
  creature: [512, 'feet'], creature_shiny: [512, 'feet'], creature_evo: [512, 'feet'], chara: [256, 'feet'], fossil: [384, 'center'], icon: [128, 'center'],
  deco: [320, 'feet'], tile: [128, 'tile'], rock: [512, 'tile'], bg: [1080, 'keep'], ui: [800, 'keep'],
};
// 新しい機能（プロフィール・ランキング・オープニング）の絵
const META_RULE = key =>
  key === 'icon/app' ? [1024, 'keep'] :
  /^ui\/tplate_[45]$/.test(key) ? [900, 'crop'] : // 神話の 札：炎・冠が あるので 形を かえない
  /^ui\/tplate_\d$/.test(key) ? [[768, 192], 'stretch'] :
  key === 'ui/title_get' ? [768, 'center'] :
  /^ui\/(rank_\d|tut_hand|lock)$/.test(key) ? [256, 'center'] :
  /^card\//.test(key) ? [768, 'keep'] :
  /^scene\//.test(key) ? [1080, 'keep'] :
  /^icon\/gstar_\d$/.test(key) ? [96, 'center'] :
  /^book\//.test(key) ? [192, 'center'] :
  key === 'ui/vs' ? [512, 'center'] :
  key === 'fx/raid_aura' ? [768, 'center'] :
  /^fx\/cutin_/.test(key) ? [1280, 'keep'] :
  /^fx\/ult_/.test(key) ? [512, 'center'] :
  key === 'bg/online' ? [1080, 'keep'] :
  /^icon\/tool_/.test(key) ? [192, 'center'] :
  /^gacha\/bg(_|$)/.test(key) ? [1080, 'keep'] :
  /^gacha\/kuji_[a-z]+$/.test(key) ? [560, 'crop'] :
  /^gacha\/logo_[a-z]+$/.test(key) ? [900, 'crop'] : // 余白を 切って 横長の まま
  /^gacha\/(logo|rays)$/.test(key) ? [768, 'center'] :
  /^gacha\/enter_/.test(key) ? [640, 'center'] :
  /^gacha\/machine/.test(key) ? [512, 'center'] :
  /^gacha\/stone_\d$/.test(key) ? [256, 'center'] : null;

async function trim(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (data[(y * info.width + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return { buf, w: info.width, h: info.height, opaque: false };
  const opaque = x0 === 0 && y0 === 0 && x1 === info.width - 1 && y1 === info.height - 1 && data[3] > 250;
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  return { buf: await sharp(buf).extract({ left: x0, top: y0, width: w, height: h }).png().toBuffer(), w, h, opaque };
}

async function place(buf, size, mode, rel) {
  const t = await trim(buf);
  if (t.opaque) console.log('！ 背景が透明になっていないかも:', rel);
  const maxW = size * (mode === 'feet' ? 0.96 : 0.9), maxH = size * (mode === 'feet' ? 0.88 : 0.9);
  const k = Math.min(maxW / t.w, maxH / t.h);
  const w = Math.max(1, Math.round(t.w * k)), h = Math.max(1, Math.round(t.h * k));
  const inner = await sharp(t.buf).resize(w, h, { kernel: 'lanczos3' }).png().toBuffer();
  const left = Math.round((size - w) / 2);
  const top = mode === 'feet' ? Math.round(size * 0.92 - h) : Math.round((size - h) / 2);
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: inner, left, top }]).png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 }).toBuffer();
}

(async () => {
  const files = [];
  const walk = dir => { for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(png|webp|jpe?g)$/i.test(f)) files.push(path.relative(SRC, p).split(path.sep).join('/')); } };
  walk(SRC);
  let n = 0; const evoIds = new Set();
  for (const rel of files.sort()) {
    if (only.length && !only.some(o => rel.startsWith(o))) continue;
    const top = rel.split('/')[0], key = rel.replace(/\.(png|webp|jpe?g)$/i, '');
    const kind = UI_KIND[key];
    // 岩のかたまり（rock/<エリア>_1〜3）は形を使うので、まん中に置く。rock/<エリア>_inner1・inner2 は中の層（浅い・深い）の模様
    const rule = META_RULE(key) || (/^rock\/[a-z]+_\d$/.test(key) ? [768, 'center'] : CENTER_SIZE[key] ? [CENTER_SIZE[key], 'center'] : kind ? KIND_RULE[kind === 'center' ? 'icon' : kind] : RULES[top]);
    if (!rule) { console.log('? しらないフォルダ', rel); continue; }
    const [size, mode] = rule;
    const src = fs.readFileSync(path.join(SRC, rel));
    // 化石の 2×2 シート（fossil/<id>.png）は 4つに切り分ける: 左上=頭・右上=胴・左下=しっぽ・右下=足
    const sheet = rel.match(/^fossil\/([a-z0-9_]+)\.(png|webp|jpe?g)$/i);
    if (sheet && DATA.species(sheet[1])) {
      // 線で切ると、まん中の線に少しかかった骨が欠けるので、つながった骨のかたまりごとに「中心がどの4分の1にあるか」で分ける
      const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const W = info.width, H = info.height, lab = new Int32Array(W * H).fill(-1), comps = [];
      for (let s = 0; s < W * H; s++) {
        if (lab[s] !== -1 || data[s * 4 + 3] <= 24) continue;
        const id = comps.length, stack = [s]; lab[s] = id; let n = 0, sx = 0, sy = 0;
        while (stack.length) {
          const p = stack.pop(), x = p % W, y = (p - x) / W; n++; sx += x; sy += y;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
            const q = Y * W + X; if (lab[q] === -1 && data[q * 4 + 3] > 24) { lab[q] = id; stack.push(q); }
          }
        }
        comps.push(((sx / n) >= W / 2 ? 1 : 0) + ((sy / n) >= H / 2 ? 2 : 0));
      }
      // 4つを 384×384 ずつ、768×768 の1枚にならべなおす（左上=頭・右上=胴・左下=しっぽ・右下=足）。ゲームが切って使う
      const quads = { head: 0, body: 1, tail: 2, legs: 3 }, cellsOut = [];
      for (const [part, qi] of Object.entries(quads)) {
        const buf = Buffer.from(data);
        for (let s = 0; s < W * H; s++) if (lab[s] === -1 || comps[lab[s]] !== qi) buf[s * 4 + 3] = 0;
        const piece = await sharp(buf, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
        cellsOut.push({ input: await place(piece, 384, 'center', rel + ' ' + part), left: (qi % 2) * 384, top: (qi >> 1) * 384 });
      }
      const dest = path.join(ART, 'fossil', `${sheet[1]}.png`);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, await sharp({ create: { width: 768, height: 768, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(cellsOut).png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 }).toBuffer());
      for (const part of Object.keys(quads)) { const old = path.join(ART, 'fossil', `${sheet[1]}_${part}.png`); if (fs.existsSync(old)) fs.unlinkSync(old); } // 前の形式の絵
      n++;
      continue;
    }
    let out;
    if (mode === 'stretch') { // のびる部品: 透明なふちを切って、決まった大きさにぴったり合わせる
      const t = await trim(src);
      if (t.opaque && kind !== 'panel') console.log('！ 背景が透明になっていないかも:', rel);
      out = await sharp(t.buf).resize(size[0], size[1], { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 9, palette: true, quality: 92 }).toBuffer();
    } else if (mode === 'feet' || mode === 'center') out = await place(src, size, mode, rel);
    else if (mode === 'crop') { const t = await trim(src); out = await sharp(t.buf).resize({ width: Math.min(t.w, size) }).png({ compressionLevel: 9, palette: true, quality: 95, effort: 8 }).toBuffer(); }
    else if (mode === 'tile') out = await sharp(src).resize(size, size, { fit: 'cover', kernel: 'lanczos3' }).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
    else { const m = await sharp(src).metadata(); out = await sharp(src).resize({ width: Math.min(m.width, size), withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer(); }
    const dest = path.join(ART, rel.replace(/\.(webp|jpe?g)$/i, '.png'));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, out);
    n++;
    const ev = rel.match(/^creature_(?:evo|shiny)\/([a-z0-9_]+)\./i); if (ev) evoIds.add(ev[1]);
  }
  // 進化した すがたの 色ちがいは 自動で 作る
  let es = 0; for (const id of evoIds) if (await require('./evo-shiny.js')(id)) es++;
  if (es) console.log(`進化の 色ちがい: ${es}枚 つくった`);
  if (process.env.PART) { console.log(`取りこみ: ${n}枚`); return; } // 分けて 同時に 動かす とき（さいごに PART なしで 空の フォルダを 1回）
  // ゲームが読む絵の一覧（ない絵を読みに行かないように）
  const list = [];
  const walkArt = dir => { for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) walkArt(p); else if (f.endsWith('.png')) list.push(path.relative(ART, p).split(path.sep).join('/').replace(/\.png$/, '')); } };
  walkArt(ART);
  fs.writeFileSync(path.join(ART, 'list.json'), JSON.stringify(list.sort(), null, 1) + '\n');
  console.log(`取りこみ: ${n}枚（art/ にある絵: ${list.length}枚）`);
  require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'pack-art.js')], { stdio: 'inherit' }); // ゲームが 読む 軽い 絵（w/）も 作る
})();
