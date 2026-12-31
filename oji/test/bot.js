// Plays the tank without a picture. bot.js <runs> <skill 0..2> [daily index]
import { Sim, HW } from '../src/sim.js'; import { DAILY, RAD } from '../src/data.js';
const N = +process.argv[2] || 6, K = +(process.argv[3] ?? 1), D = process.argv[4]; const rows = []; let ms = 0, steps = 0;
for (let i = 0; i < N; i++) {
  const s = new Sim({ seed: 11 + i * 77, rule: D ? DAILY[+D] : {} }); let wait = 0, natural = 0, miracle = 0, maxB = 0, acts = {}, t0 = performance.now(), rt = {}, haps = {}, legs = 0, wake = 0;
  while (!s.over && s.t < 900) {
    s.step(1 / 60); steps++; maxB = Math.max(maxB, s.B.length); for (const e of s.ev) { if (e.k === 'merge' && e.route) rt[e.route] = (rt[e.route] || 0) + 1; if (e.k === 'act') acts[e.a] = (acts[e.a] || 0) + 1; if (e.k === 'hap') haps[e.a] = 1; if (e.k === 'legend') legs++; } s.ev.length = 0;
    for (const b of s.B) if (!isFinite(b.x + b.y + b.a) || Math.abs(b.x) > s.hw + .5 || b.y < -.5) throw new Error('lost body ' + JSON.stringify(b));
    if ((wait -= 1 / 60) > 0) continue; const q = s.q[0]; let x = (Math.random() - .5) * 9;
    if (K > 0) { const same = s.B.filter((b) => b.t === q.t && !b.leg); let best = null, bv = -1e9; for (let u = -s.hw + .7; u <= s.hw - .7; u += .4) { let top = 0; const r = RAD[q.t] || 1; let hitb = null; for (const b of s.B) { const dx = Math.abs(b.x - u); if (dx < b.r + r) { const y = b.y + Math.sqrt((b.r + r) ** 2 - dx * dx); if (y > top) { top = y; hitb = b; } } } let v = -top * 1.2 - Math.abs(u) * -.05; if (hitb && hitb.t === q.t) v += 14; else if (hitb && K > 1) v -= Math.abs(hitb.t - q.t) * .6; if (K > 1) for (const b of same) v -= Math.abs(b.x - u) * .12; if (v > bv) { bv = v; best = u; } } x = best + (Math.random() - .5) * (K > 1 ? .3 : .9); }
    if (K > 1 && s.pat > 0 && s.danger > .2) { const b = s.B.filter((o) => !o.leg && !o.act).sort((a, b) => a.t - b.t)[0]; b && s.poke(b); }
    s.aim(x); s.drop(); wait = K > 1 ? 1.5 : 1.1;
  }
  ms += performance.now() - t0; rows.push({ t: s.t | 0, score: s.score, drops: s.drops, top: s.top, merges: s.merges, chain: s.best, maxB, kinds: Object.keys(s.kinds).length, legs, rt: Object.entries(rt).map(([k, v]) => k.slice(0, 3) + v).join(' '), haps: Object.keys(haps).length });
}
console.table(rows); console.log('ms/step', (ms / steps).toFixed(3));
