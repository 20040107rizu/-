// The soft body: 9 storeys of 14 particles around a core. Every particle has its own momentum and is pulled towards
// the leaning, squashed shape that the rules ask for, and towards its neighbours, so the surface keeps rippling
// after the body has stopped. The visible mesh is far finer and rides on a smooth surface through the particles.
import { clamp, lerp } from './rng.js';
export const NL = 9, NR = 14;
export class Soft {
  constructor(P) { this.set(P); }
  set(P) { this.P = P; const n = NL * NR; this.d = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(NL * 3); this.cv = new Float32Array(NL * 3); this.my = new Float32Array(NL); this.lx = 0; this.lz = 0; this.sq = 0; this.tw = 0; this.twv = 0; }
  reset() { this.d.fill(0); this.v.fill(0); this.c.fill(0); this.cv.fill(0); this.tw = this.twv = 0; this.my.fill(0); }
  // the shape the body would settle in: bends like a cantilever, bulges when squashed, slides nowhere
  goal(h, out) { const H = this.P.H, lean = Math.min(1.35, Math.hypot(this.lx, this.lz)), b = Math.pow(h, 1.7) * H * .5; out[0] = this.lx * b; out[2] = this.lz * b; out[1] = -lean * lean * b * .3 + this.sq * h * H * .62; }
  // f: acceleration felt by the load. shake: extra surface excitement
  step(dt, lx, lz, sq, shake = 0, t = 0) {
    this.lx = lx; this.lz = lz; this.sq = clamp(sq, -.42, .22); const P = this.P, w = P.w * 2 * Math.PI, g = [0, 0, 0], sub = 3, h = dt / sub;
    const kC = w * w * 11, dC = w * P.z * 6.5, kS = w * w * 5.2, dS = w * P.z * 2.1, kN = w * w * 7;
    for (let q = 0; q < sub; q++) {
      this.twv += (-this.tw * w * w * 1.5 - this.twv * w * P.z * 2) * h; this.tw += this.twv * h;
      for (let l = 0; l < NL; l++) {
        const hh = l / (NL - 1); this.goal(hh, g); const o = l * 3; for (let k = 0; k < 3; k++) { this.cv[o + k] += ((g[k] - this.c[o + k]) * kC - this.cv[o + k] * dC) * h; this.c[o + k] += this.cv[o + k] * h; } if (l === 0) { this.c[0] = this.c[1] = this.c[2] = 0; }
        const free = Math.pow(hh, .55), bulge = -this.sq * .5 * (.35 + Math.sin(Math.PI * Math.min(1, hh * .8 + .12)) * .9);
        const sl = Math.min(NL - 1, l + 1), sx = (this.c[sl * 3] - this.c[Math.max(0, l - 1) * 3]) / ((sl - Math.max(0, l - 1)) * P.H / (NL - 1)), sz = (this.c[sl * 3 + 2] - this.c[Math.max(0, l - 1) * 3 + 2]) / ((sl - Math.max(0, l - 1)) * P.H / (NL - 1));
        for (let i = 0; i < NR; i++) {
          const a = i / NR * 6.28318, ca = Math.cos(a), sa = Math.sin(a), j = (l * NR + i) * 3, n1 = (l * NR + (i + 1) % NR) * 3, n2 = (l * NR + (i + NR - 1) % NR) * 3, up = Math.min(NL - 1, l + 1) * NR + i, dn = Math.max(0, l - 1) * NR + i, R = P.R, tx = -sa * this.tw * hh * R, tz = ca * this.tw * hh * R;
          const lift = -(sx * ca + sz * sa) * R * .82, press = (sx * ca + sz * sa), belly = clamp(press, -1, 1) * .16 * Math.sin(Math.PI * hh) * R; // layers tilt with the bend, and the compressed side swells
          const gx = this.c[l * 3] + ca * (bulge * R + belly) + tx, gy = this.c[l * 3 + 1] + lift * free, gz = this.c[l * 3 + 2] + sa * (bulge * R + belly) + tz;
          for (let k = 0; k < 3; k++) { const G = k === 0 ? gx : k === 1 ? gy : gz, d = this.d, av = (d[n1 + k] + d[n2 + k] + d[up * 3 + k] + d[dn * 3 + k]) * .25; const sh = shake ? shake * Math.sin(t * (47 + k * 13) + i * 1.9 + l * 1.3) * w * w * .02 * free : 0; this.v[j + k] += ((G - d[j + k]) * kS + (av - d[j + k]) * kN * .35 - this.v[j + k] * dS + sh) * h; }
        }
      }
      for (let j = 0; j < this.d.length; j++) { this.d[j] += this.v[j] * h; } for (let i = 0; i < NR * 3; i++) { this.d[i] *= .82; this.v[i] *= .82; }
    }
    this.mean();
  }
  mean() { for (let l = 0; l < NL; l++) { let m = 0; for (let i = 0; i < NR; i++) m += this.d[(l * NR + i) * 3 + 1]; this.my[l] = lerp(this.c[l * 3 + 1], m / NR, .88); } } // the middle of a storey sinks with its rim, or the lid would fold into a tent
  poke(x, y, z, r, f) { const P = this.P; for (let l = 1; l < NL; l++) for (let i = 0; i < NR; i++) { const a = i / NR * 6.28318, px = Math.cos(a) * P.R, py = l / (NL - 1) * P.H, pz = Math.sin(a) * P.R, D = Math.hypot(px - x, py - y, pz - z), k = Math.exp(-((D / r) ** 2)) * f, j = (l * NR + i) * 3, n = Math.max(D, .1); this.v[j] += (px - x) / n * k; this.v[j + 1] += (py - y) / n * k; this.v[j + 2] += (pz - z) / n * k; } }
  ripple(f) { for (let l = 1; l < NL; l++) for (let i = 0; i < NR; i++) { const j = (l * NR + i) * 3, a = i / NR * 6.28318, k = f * Math.sin(l * 1.5) * l / NL; this.v[j] += Math.cos(a) * k; this.v[j + 2] += Math.sin(a) * k; this.v[j + 1] += f * .6 * Math.cos(a * 2 + l); } }
  // displacement of the rest point (angle a, height h 0..1, how far out rho 0..1), cubic in both directions
  at(a, h, rho, out) {
    const y = clamp(h, 0, 1) * (NL - 1), l = Math.min(NL - 2, y | 0), f = y - l, x = ((a / 6.28318) % 1 + 1) % 1 * NR, i = x | 0, e = x - i; const w = this._w ||= new Float64Array(8); cub(f, w, 0); cub(e, w, 4); let ox = 0, oy = 0, oz = 0, cx = 0, cy = 0, cz = 0;
    for (let m = 0; m < 4; m++) { const L = clamp(l + m - 1, 0, NL - 1), wm = w[m]; cx += this.c[L * 3] * wm; cy += this.my[L] * wm; cz += this.c[L * 3 + 2] * wm; if (rho > 0) for (let n = 0; n < 4; n++) { const j = (L * NR + (i + n - 1 + NR) % NR) * 3, k = wm * w[4 + n]; ox += this.d[j] * k; oy += this.d[j + 1] * k; oz += this.d[j + 2] * k; } }
    out[0] = lerp(cx, ox, rho); out[1] = lerp(cy, oy, rho); out[2] = lerp(cz, oz, rho); return out;
  }
  snap() { const s = new Float32Array(this.d.length + this.c.length); s.set(this.d); s.set(this.c, this.d.length); return s; }
  load(a, b, t) { const n = this.d.length; for (let i = 0; i < n; i++) this.d[i] = b ? lerp(a[i], b[i], t) : a[i]; for (let i = 0; i < this.c.length; i++) this.c[i] = b ? lerp(a[n + i], b[n + i], t) : a[n + i]; this.mean(); }
}
function cub(t, w, o) { const t2 = t * t, t3 = t2 * t; w[o] = -.5 * t3 + t2 - .5 * t; w[o + 1] = 1.5 * t3 - 2.5 * t2 + 1; w[o + 2] = -1.5 * t3 + 2 * t2 + .5 * t; w[o + 3] = .5 * t3 - .5 * t2; }
