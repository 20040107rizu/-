#!/usr/bin/env node
// 進化した すがたの 色ちがいを 自動で 作る：creature（もと）→ creature_shiny（色ちがい）の 色の かわり方を おぼえて、creature_evo に ぬる
//   node tools/evo-shiny.js [id,id…]   → art/creature_evo_shiny/<id>.png
const fs = require('fs'), path = require('path'), sharp = require('sharp');
const ART = path.join(__dirname, '..', 'art');
const raw = (f, n) => { let s = sharp(f).ensureAlpha(); if (n) s = s.resize(n, n); return s.raw().toBuffer({ resolveWithObject: true }); };
const box = (d, W, H) => { let a = W, b = H, c = 0, e = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 60) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; } return [a, b, Math.max(1, c - a), Math.max(1, e - b)]; };

const RAINBOW = 30;
async function make(id) {
  const f = k => path.join(ART, k, id + '.png');
  if (!['creature', 'creature_shiny', 'creature_evo'].every(k => fs.existsSync(f(k)))) return false;
  const N = 96, A = (await raw(f('creature'), N)).data, B = (await raw(f('creature_shiny'), N)).data, [ax, ay, aw, ah] = box(A, N, N);
  // 虹色の 色ちがい（同じ 色の ところが 場所で ちがう 色に なる）は、色より 場所を だいじに する
  const bins = new Map();
  for (let i = 0; i < A.length; i += 4) { if (A[i + 3] < 250 || B[i + 3] < 250) continue; const k = (A[i] >> 5) * 64 + (A[i + 1] >> 5) * 8 + (A[i + 2] >> 5), u = B[i] - B[i + 1], v = B[i + 1] - B[i + 2], o = bins.get(k) || [0, 0, 0, 0, 0]; o[0]++; o[1] += u; o[2] += v; o[3] += u * u; o[4] += v * v; bins.set(k, o); }
  let sn = 0, sv = 0; for (const o of bins.values()) if (o[0] > 5) { sn += o[0]; sv += o[3] - o[1] * o[1] / o[0] + o[4] - o[2] * o[2] / o[0]; }
  const spread = Math.sqrt(sv / sn), rainbow = spread > RAINBOW;
  if (process.env.SHOW) console.log(id, 'ばらつき', spread.toFixed(1), rainbow ? '虹色' : '');
  const S = []; // もとの 色・場所 → 色の さ
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4; if (A[i + 3] < 250 || B[i + 3] < 250) continue;
    S.push(A[i], A[i + 1], A[i + 2], (x - ax) / aw, (y - ay) / ah, B[i] - A[i], B[i + 1] - A[i + 1], B[i + 2] - A[i + 2]);
  }
  const { data: E, info } = await raw(f('creature_evo')), W = info.width, H = info.height, [ex, ey, ew, eh] = box(E, W, H), memo = new Map();
  const PW = rainbow ? 420 : 70, S2 = 2 * 16 * 16, G = rainbow ? 40 : 12; // 場所の 重み・色の はば・場所の きざみ
  const delta = (r, g, b, gx, gy) => {
    const key = ((((r >> 3) * 32 + (g >> 3)) * 32 + (b >> 3)) * 64 + gx) * 64 + gy; let o = memo.get(key); if (o) return o;
    r = (r & ~7) + 4; g = (g & ~7) + 4; b = (b & ~7) + 4; const px = (gx + .5) / G, py = (gy + .5) / G;
    let best = 1e9, s = 0, dr = 0, dg = 0, db = 0; const D = [];
    for (let i = 0; i < S.length; i += 8) { const a = S[i] - r, c = S[i + 1] - g, e = S[i + 2] - b, u = (S[i + 3] - px) * PW, v = (S[i + 4] - py) * PW, q = a * a + c * c + e * e + u * u + v * v; D.push(q); if (q < best) best = q; }
    for (let j = 0, i = 0; j < D.length; j++, i += 8) { const w = Math.exp(-(D[j] - best) / S2); if (w < .01) continue; s += w; dr += w * S[i + 5]; dg += w * S[i + 6]; db += w * S[i + 7]; }
    const k = Math.min(1, Math.exp(-(best - (rainbow ? 4000 : 1500)) / (rainbow ? 9000 : 5000))) / s; // もとの 絵に ない 色（新しい かざり）は あまり かえない
    memo.set(key, o = [dr * k, dg * k, db * k]); return o;
  };
  const cl = v => v < 0 ? 0 : v > 255 ? 255 : v, out = Buffer.from(E);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4; if (!E[i + 3]) continue;
    // となりの きざみと なめらかに まぜる
    const fx = Math.min(G - 1, Math.max(0, (x - ex) / ew * G - .5)), fy = Math.min(G - 1, Math.max(0, (y - ey) / eh * G - .5)), x0 = fx | 0, y0 = fy | 0, x1 = Math.min(G - 1, x0 + 1), y1 = Math.min(G - 1, y0 + 1), tx = fx - x0, ty = fy - y0;
    let r = 0, g = 0, b = 0;
    for (const [gx, gy, w] of [[x0, y0, (1 - tx) * (1 - ty)], [x1, y0, tx * (1 - ty)], [x0, y1, (1 - tx) * ty], [x1, y1, tx * ty]]) if (w > .02) { const d = delta(E[i], E[i + 1], E[i + 2], gx, gy); r += d[0] * w; g += d[1] * w; b += d[2] * w; }
    out[i] = cl(E[i] + r); out[i + 1] = cl(E[i + 1] + g); out[i + 2] = cl(E[i + 2] + b);
  }
  fs.mkdirSync(path.join(ART, 'creature_evo_shiny'), { recursive: true });
  await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 }).toFile(f('creature_evo_shiny'));
  return true;
}
module.exports = make;
if (require.main === module) (async () => { const ids = process.argv[2] ? process.argv[2].split(',') : fs.readdirSync(path.join(ART, 'creature_evo')).map(f => f.slice(0, -4)); let n = 0; for (const id of ids) if (await make(id)) n++; console.log('進化の 色ちがい', n + '枚'); })();
