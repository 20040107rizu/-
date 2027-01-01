// node shared/quality.test.mjs : runs the controller against made-up phones. cost = ms for one picture at 3 pixels per point.
import { Quality } from './quality.js';
globalThis.innerWidth = 390; globalThis.document = { hidden: false };
let bad = 0; const ok = (n, c, x) => { console.log(c ? 'ok  ' : 'FAIL', n, x ?? ''); if (!c) bad++; };
function phone({ d = 3, px, cpu = 3, vs = 16.667, save = {}, secs = 25, later, jank }) {
  globalThis.devicePixelRatio = d; const P = { samples: 4, render() {}, resize() {} }; let pr = 0, low = 0, t = 1000, n = 0; const seen = []; const to = []; globalThis.setTimeout = (f) => to.push(f);
  const q = new Quality({ save, persist() {}, post: P, apply: (p, l) => { pr = p; low = l; seen.push(+p.toFixed(2) + (l ? 'L' : '')); } }); q.set('auto');
  const T0 = t; while (t - T0 < secs * 1000) { const s = (t - T0) / 1000, k = later ? later(s) : {}; const v = k.vs ?? vs, c = (k.px ?? px) * (pr / 3) ** 2 * (low ? .8 : 1) + cpu + (jank && s < 1.2 ? 60 : 0) + Math.random() * 1.5; t += Math.max(1, Math.ceil(c / v)) * v; q.tick(t); while (to.length) to.shift()(); n++; }
  return { pr, low, seen, save, fps: Math.round(n / secs) };
}
let r = phone({ px: 9 }); ok('fast phone keeps every pixel', r.pr === 3 && r.seen.length === 1, r.seen.join());
r = phone({ px: 9, vs: 33.333 }); ok('power saving (30 a second) keeps every pixel', r.pr === 3, r.seen.join());
r = phone({ px: 26 }); ok('middle phone: smooth and as sharp as it can', r.pr >= 1.9 && r.pr < 3, r.seen.join() + ' -> ' + r.pr);
r = phone({ px: 44 }); ok('slow phone: 60 a second at 1.6', r.pr === 1.6, r.seen.join() + ' -> ' + r.pr);
r = phone({ px: 50, vs: 33.333 }); ok('slow phone in power saving finds the sharpest that holds 30', r.pr >= 2.2, r.seen.join() + ' -> ' + r.pr);
r = phone({ px: 9, cpu: 22 }); ok('slow for other reasons: pixels stay', r.pr === 3, r.seen.join());
r = phone({ px: 9, jank: 1 }); ok('a rough start is not held against it', r.pr === 3, r.seen.join());
const s = phone({ px: 26 }).save; r = phone({ px: 26, save: s, secs: 6 }); ok('next time it starts where it ended', r.seen.length === 1 && r.pr < 3, r.seen.join());
r = phone({ px: 9, secs: 120, later: (s) => ({ px: s > 60 ? 30 : 9 }) }); ok('hot phone later on: steps down', r.pr < 3 && r.pr >= 1.6, r.seen.join() + ' -> ' + r.pr);
r = phone({ px: 9, d: 2 }); ok('a 2x screen', r.pr === 2, r.seen.join());
process.exit(bad ? 1 : 0);
