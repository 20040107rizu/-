// Plays the rules with hands of different quality. node bots.mjs [n] [pudding]
import { Sim, STEP, laneX, LANE } from '../src/sim.js'; import { PUDDINGS } from '../src/data.js';
const N = +process.argv[2] || 120, pk = process.argv[3] || 'purin';
const B = { 初見: { see: 26, react: .55, vmax: 40, q: .62, calm: .95, err: .1 }, ふつう: { see: 36, react: .36, vmax: 50, q: .45, calm: .62, err: .05 }, うまい: { see: 52, react: .25, vmax: 60, q: .28, calm: .45, err: .02 }, 達人: { see: 66, react: .18, vmax: 67, q: .2, calm: .36, err: .005 } };
export function play(seed, b, opt = {}) {
  const S = new Sim({ seed, ...opt }), R = S.r; let next = 0, hold = true; const C = {};
  while (!S.over && S.t < 600) {
    if (S.t >= next) {
      next = S.t + b.react * (.7 + Math.random() * .6); const look = Math.max(18, S.v * b.see / 40), cost = [0, 1, 2].map((l) => { let c = Math.abs(l - S.lane) * .6; for (const k of S.cars) { const d = k.s - S.s, tl = k.merge?.on ? k.lane + k.merge.d : k.lane; if (d > -5 && d < look && (tl === l || k.lane === l)) c += 30 * (1 - d / look) + 6; } for (const q of S.things) { const d = q.s - S.s; if (d > -2 && d < look && q.lane === l && (!q.tele || q.warn)) c += q.good ? -2 : 18 * (1 - d / look) + 5; } if (S.chase && (S.chase.st === 'wind') && S.chase.side === (l > 1 ? 1 : -1) ) c += 9; return c; });
      if (S.chase?.st === 'wind') { const away = S.lane - S.chase.side; if (away >= 0 && away <= 2) cost[away] -= 9; cost[S.lane] += 4; }
      let best = S.lane; for (const l of [0, 1, 2]) if (cost[l] < cost[best] - .5) best = l; if (Math.random() < b.err) best = Math.random() * 3 | 0;
      const d = Math.sign(best - S.lane); if (d && !(S.r0 > b.calm && cost[S.lane] < 14)) S.steer(d, b.q * (cost[S.lane] > 24 ? 1.5 : 1));
      hold = S.v < b.vmax && S.r0 < b.calm && cost[S.lane] < 22 && Math.abs(S.curv(S.s + S.v * .8)) * S.v * S.v < 9 * (b.calm < .5 ? 1.15 : .8);
      if (S.edge > 0 && Math.random() < .7) { const w = Math.sign(S.L.x); if (Math.abs(S.L.x) > .5 && S.lane + w >= 0 && S.lane + w <= 2) S.steer(w, .5); }
    }
    S.step(STEP, hold); for (const e of S.ev) C[e.k] = (C[e.k] || 0) + 1;
  }
  return { t: S.t, s: S.s, p: S.score, c: S.over?.cause || 'time', near: S.near, saves: S.saves, C, form: S.form };
}
if (process.argv[1].endsWith('bots.mjs')) for (const [n, b] of Object.entries(B)) { const A = Array.from({ length: N }, (_, i) => play(i * 77 + 5, b, { pud: pk })), q = (k, f) => A.map((a) => a[k]).sort((x, y) => x - y)[Math.floor(f * (N - 1))]; const c = {}; A.forEach((a) => (c[a.c] = (c[a.c] || 0) + 1)); console.log(n, '秒', q('t', .1).toFixed(0), q('t', .5).toFixed(0), q('t', .9).toFixed(0), 'm', q('s', .5) | 0, q('s', .9) | 0, '点', q('p', .5) | 0, q('p', .9) | 0, '回避', q('near', .5), '復帰/瀬戸際', A.reduce((x, a) => x + a.saves, 0) + '/' + A.reduce((x, a) => x + (a.C.edge || 0), 0), JSON.stringify(c)); }
