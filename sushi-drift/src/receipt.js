// The share picture: the most ridiculous moment of the run with the bill stapled on it. 1080 x 1350.
import { NETA, DEATHS, titleOf } from './data.js';
import { PLATES } from './sim.js';
import { PCOL, kanji, yen } from './ui.js';

export async function shareImage({ sim, r, photo, best, daily }) {
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), D = DEATHS[r.cause];
  await Promise.all(['80px "Yuji Boku"', '40px "DotGothic16"', '60px "Dela Gothic One"'].map((f) => document.fonts.load(f, '寿司')));
  x.fillStyle = '#0b0509'; x.fillRect(0, 0, W, H);
  if (photo) { const k = Math.max(W / photo.width, H / photo.height), w = photo.width * k, h = photo.height * k; x.imageSmoothingQuality = 'high'; x.drawImage(photo, (W - w) / 2, (H - h) * .42, w, h); }
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#07030699'); g.addColorStop(.25, '#07030600'); g.addColorStop(.52, '#07030600'); g.addColorStop(1, '#070306f0'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  g = x.createRadialGradient(W / 2, H * .45, 380, W / 2, H * .5, 960); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // logo, skewed like the car
  x.save(); x.translate(54, 168); x.rotate(-.05); x.shadowColor = '#000'; x.shadowBlur = 24; x.font = '150px "Yuji Boku"'; x.fillStyle = '#fff'; x.fillText('寿司、', 0, 0); x.transform(1, 0, -.23, 1, 0, 0); x.fillStyle = '#ff3b22'; x.fillText('曲がれ。', 66, 146); x.restore();
  // headline: how it died, set vertically like a film poster
  x.save(); x.shadowColor = '#000'; x.shadowBlur = 26; x.fillStyle = '#fff'; const L = D.text.replace(/。$/, '').split('。').join('、').split('、').map((s) => s.trim()).filter(Boolean); const fs = 74; let ty = 1232 - (L.length - 1) * 90; x.font = `${fs}px "Yuji Boku"`; x.fillStyle = '#f0b647'; x.font = '38px "Yuji Boku"'; x.fillText('死因　' + D.name, 58, ty - 86); x.fillStyle = '#fff'; const maxw = 540; for (const [i, s] of L.entries()) { let f = fs; x.font = `${f}px "Yuji Boku"`; while (x.measureText(s).width > maxw) { f -= 2; x.font = `${f}px "Yuji Boku"`; } x.fillText(s, 54, ty); ty += 90; } x.restore();
  // receipt
  const rw = 420, pad = 32, lines = []; const add = (h, fn) => lines.push([h, fn]); let ry = 0; const px = (s) => `${s}px "DotGothic16"`; const row = (a, b, s = 27) => add(s + 13, (y) => { x.font = px(s); x.textAlign = 'left'; x.fillText(a, pad, y + s); x.textAlign = 'right'; x.fillText(b, rw - pad, y + s); x.textAlign = 'left'; }); const dash = () => add(22, (y) => { x.setLineDash([9, 7]); x.lineWidth = 2.5; x.beginPath(); x.moveTo(pad, y + 11); x.lineTo(rw - pad, y + 11); x.stroke(); x.setLineDash([]); });
  const d = new Date(); add(38, (y) => { x.font = px(24); x.textAlign = 'center'; x.fillText(`${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}　${daily ? '日替わり' : NETA[sim.netaKey].name}`, rw / 2, y + 28); x.textAlign = 'left'; }); dash();
  PLATES.forEach((p, i) => { const n = sim.stats.plates[i]; if (!n) return; add(43, (y) => { x.beginPath(); x.arc(pad + 15, y + 20, 14, 0, 7); x.fillStyle = PCOL[i]; x.fill(); x.lineWidth = 2; x.strokeStyle = ['#4a68a8', '#cfe0f6', '#f6cf90', '#d8a850', '#8a5a10'][i]; x.stroke(); x.beginPath(); x.arc(pad + 15, y + 20, 8, 0, 7); x.stroke(); x.fillStyle = x.strokeStyle = '#1c1a1c'; x.font = px(28); x.fillText(p.name, pad + 44, y + 30); x.textAlign = 'right'; x.fillText(n + '枚', rw - pad, y + 30); x.textAlign = 'left'; }); });
  row('走行', r.dist + 'm'); if (sim.maxCombo > 1) row('連続', kanji(sim.maxCombo) + '皿'); if (sim.feverCount) row('炙り', sim.feverCount + '回'); dash();
  add(94, (y) => { x.font = px(24); x.fillText('お会計', pad, y + 26); x.textAlign = 'right'; let f = 62; const s = yen(sim.score); x.font = `${f}px "Dela Gothic One"`; while (x.measureText(s).width > rw - pad * 2) { f -= 2; x.font = `${f}px "Dela Gothic One"`; } x.fillText(s, rw - pad, y + 84); x.textAlign = 'left'; });
  if (r.newBest) add(50, (y) => { x.fillStyle = '#e2331c'; x.fillRect(rw - pad - 190, y + 6, 190, 42); x.fillStyle = '#fff'; x.font = '28px "Yuji Boku"'; x.fillText('自己最高額', rw - pad - 165, y + 37); x.fillStyle = '#1c1a1c'; });
  add(58, (y) => { x.font = px(22); x.fillText('称号', pad, y + 40); x.font = '34px "Yuji Boku"'; x.textAlign = 'right'; x.fillText(titleOf(Math.max(best, sim.score)), rw - pad, y + 42); x.textAlign = 'left'; });
  const rh = lines.reduce((a, l) => a + l[0], 0) + 56; x.save(); x.translate(W - rw - 34, H - rh - 46); x.rotate(.035); x.shadowColor = '#000d'; x.shadowBlur = 44; x.shadowOffsetY = 16; x.fillStyle = '#f7f2e6'; x.beginPath(); x.moveTo(0, 0); x.lineTo(rw, 0); x.lineTo(rw, rh); for (let i = 0; i <= 28; i++) x.lineTo(rw - (i / 28) * rw, rh + (i % 2 ? 0 : 11)); x.closePath(); x.fill(); x.shadowColor = '#0000'; x.fillStyle = x.strokeStyle = '#1c1a1c'; ry = 24; for (const [h, f] of lines) { f(ry); ry += h; }
  x.translate(6, 30); x.rotate(-.24); x.globalCompositeOperation = 'multiply'; x.strokeStyle = x.fillStyle = '#d0281a'; x.lineWidth = 9; x.beginPath(); x.arc(-14, 34, 74, 0, 7); x.fillStyle = '#f7f2e6'; x.globalCompositeOperation = 'source-over'; x.fill(); x.stroke(); x.fillStyle = '#d0281a'; x.font = '92px "Yuji Boku"'; x.textAlign = 'center'; x.fillText(D.stamp, -14, 66); x.restore();
  return new Promise((ok) => c.toBlob((b) => ok(b), 'image/jpeg', .92));
}
