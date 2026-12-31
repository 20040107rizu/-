// The conveyor lane. Centre line sampled every 1 unit.
// Heading h: forward = (sin h, -cos h) in (x, z). Curvature k > 0 turns right. d > 0 is right of centre.
import { rng, clamp, lerp, smooth } from './rng.js';

export const ZONE_LEN = 430;
export const ZONES = ['akari', 'yunomi', 'wasabi', 'shoyu', 'ginshari'];

export class Track {
  constructor(seed, mod = {}) {
    this.r = rng(seed);
    this.mod = mod;
    this.x = []; this.z = []; this.h = []; this.k = []; this.w = [];
    this.n = 0;
    this.cx = 0; this.cz = 0; this.ch = 0; this.cw = 5.2;
    this.curves = [];   // {s0,s1,dir,k,ang}
    this.items = [];    // {type,s,d,...} sorted by s
    this.lastDir = this.r.chance(0.5) ? 1 : -1;
    this.sinceHazard = 0;
    this.zoneOrder = [];
    this.straight(74);
    this.curve(this.lastDir, 52, 1.25);
    this.straight(16);
    this.curve(-this.lastDir, 44, 1.3);
    this.straight(20);
  }
  diff(s) { return clamp((s - 150) / 1900, 0, 1); }
  zoneAt(s) {
    const i = Math.max(0, Math.floor(s / ZONE_LEN));
    while (this.zoneOrder.length <= i) {
      const last = this.zoneOrder[this.zoneOrder.length - 1];
      if (this.zoneOrder.length === 0) this.zoneOrder.push('akari');
      else {
        const recent = this.zoneOrder.slice(-3);
        this.zoneOrder.push(this.r.pick(ZONES.filter((z) => z !== last && !recent.includes(z))));
      }
    }
    return this.zoneOrder[i];
  }
  ensure(s) {
    let guard = 0;
    while (this.n < s && guard++ < 40) this.addPattern();
  }
  // ---- low level -------------------------------------------------------
  emit(len, kf, wTo) {
    const w0 = this.cw, w1 = wTo ?? this.cw;
    for (let i = 0; i < len; i++) {
      const k = kf(i / len);
      this.x.push(this.cx); this.z.push(this.cz); this.h.push(this.ch); this.k.push(k);
      this.w.push(lerp(w0, w1, smooth((i + 1) / Math.min(len, 24))));
      this.ch += k;
      this.cx += Math.sin(this.ch); this.cz -= Math.cos(this.ch);
      this.n++;
    }
    this.cw = w1;
  }
  straight(len, w) { const s0 = this.n; this.emit(Math.round(len), () => 0, w); return s0; }
  curve(dir, R, ang, w) {
    // Eased entry and exit; the plateau is stretched so that the total turn equals `ang`.
    const kMax = 1 / R, e = 0.22;
    const len = Math.max(10, Math.round(ang / (kMax * (1 - e))));
    const shape = (t) => smooth(t / e) * smooth((1 - t) / e);
    let area = 0; for (let i = 0; i < len; i++) area += shape(i / len);
    const kk = (dir * ang) / area;
    const s0 = this.n;
    this.emit(len, (t) => kk * shape(t), w);
    const c = { s0, s1: this.n, dir, k: Math.abs(kk), ang };
    this.curves.push(c);
    this.ikuraLine(c);
    this.lastDir = dir;
    return c;
  }
  // ---- queries ---------------------------------------------------------
  idx(s) { return clamp(s, 0, this.n - 1.001); }
  sample(arr, s) { s = this.idx(s); const i = s | 0, f = s - i; return arr[i] + (arr[i + 1] - arr[i]) * f; }
  K(s) { return this.sample(this.k, s); }
  W(s) { return this.sample(this.w, s); }
  H(s) { return this.sample(this.h, s); }
  pos(s, d = 0, out = {}) {
    const h = this.H(s);
    out.x = this.sample(this.x, s) + Math.cos(h) * d;
    out.z = this.sample(this.z, s) + Math.sin(h) * d;
    out.h = h;
    return out;
  }
  // Curve that is active at s, or the next one.
  curveAt(s, from = 0) {
    for (let i = from; i < this.curves.length; i++) if (this.curves[i].s1 > s) return i;
    return this.curves.length - 1;
  }
  // ---- patterns --------------------------------------------------------
  fits(plan) {
    // Dry run: heading stays in range and the lane never comes back over itself.
    let x = this.cx, z = this.cz, h = this.ch;
    for (const p of plan) {
      const len = p.R ? Math.round(p.ang / ((1 / p.R) * 0.78)) : p.len;
      const k = p.R ? (p.dir * p.ang) / len : 0;
      for (let i = 0; i < len; i++) {
        h += k; x += Math.sin(h); z -= Math.cos(h);
        if (i % 6 === 0) {
          for (let j = this.n - 34; j > this.n - 420 && j > 0; j -= 6) {
            const dx = this.x[j] - x, dz = this.z[j] - z;
            if (dx * dx + dz * dz < 24 * 24) return false;
          }
        }
      }
      if (Math.abs(h) > 1.95) return false;
    }
    return true;
  }
  play(plan) {
    for (const p of plan) {
      if (p.R) this.curve(p.dir, p.R, p.ang, p.w);
      else { const s0 = this.straight(p.len, p.w); p.after?.(s0, this.n); }
    }
  }
  addPattern() {
    const r = this.r, D = this.diff(this.n), tight = this.mod.narrow ? 0.72 : 1;
    const w = lerp(5.0, 4.0, D) * tight;
    const j = (a, b) => r.range(a, b);
    const build = {
      sweeper: (d) => [{ R: j(44, 62), ang: j(1.1, 1.9), dir: d, w }, { len: j(8, 22) }],
      ninety: (d) => [{ R: j(28, 36) - 4 * D, ang: j(1.35, 1.75), dir: d, w }, { len: j(8, 20) }],
      hairpin: (d) => [{ len: 10 }, { R: j(21, 25) - 2 * D, ang: j(2.5, 3.1), dir: d, w: w + 0.4 }, { len: j(16, 26) }],
      snake: (d) => {
        const n = 2 + Math.floor(j(0, 2.2 + D)), out = [];
        for (let i = 0; i < n; i++) out.push({ R: j(26, 34) - 3 * D, ang: j(0.95, 1.45), dir: i % 2 ? -d : d, w }, { len: j(2, 5) });
        out.push({ len: j(10, 18) });
        return out;
      },
      chicane: (d) => [
        { R: 24, ang: j(0.6, 0.8), dir: d, w }, { len: 3 }, { R: 22, ang: j(0.9, 1.2), dir: -d, w }, { len: 3 },
        { R: 24, ang: j(0.6, 0.8), dir: d, w }, { len: j(10, 20) }],
      tighten: (d) => [{ R: 48, ang: 0.8, dir: d, w }, { R: 25 - 2 * D, ang: j(0.9, 1.3), dir: d, w: w * 0.9 }, { len: j(12, 20), w }],
      hashi: () => [{ len: j(52, 78), w: w + 0.4, after: (a, b) => this.hashi(a, b, D) }],
      traffic: () => [{ len: j(46, 70), w: w + 0.4, after: (a, b) => this.traffic(a, b, D) }],
      narrow: (d) => [{ len: 14, w: 2.9 * tight }, { R: 46, ang: j(0.7, 1.0), dir: d, w: 2.9 * tight }, { len: 12, w: 2.9 * tight }, { len: 14, w }],
      wasabi: () => [{ len: j(40, 56), after: (a) => this.wasabi(a) }],
    };
    const hz = this.sinceHazard > 1 ? 1 : 0;
    const table = [
      ['sweeper', lerp(3, 1.2, D)], ['ninety', 2.6], ['hairpin', lerp(0.7, 2, D)], ['snake', lerp(1.4, 3, D)],
      ['chicane', lerp(0.2, 1.5, D)], ['tighten', lerp(0.3, 1.5, D)], ['narrow', lerp(0, 1.1, D)],
      ['hashi', hz * lerp(1.7, 2.6, D) * (this.mod.hashi ? 3 : 1)], ['traffic', hz * lerp(1.7, 2.2, D)],
      ['wasabi', hz * 0.9 * (this.mod.wasabi ? 4 : 1)],
    ];
    for (let t = 0; t < 14; t++) {
      const name = r.weighted(table);
      let d = r.chance(0.68) ? -this.lastDir : this.lastDir;
      if (Math.abs(this.ch) > 0.9 && r.chance(0.85)) d = -Math.sign(this.ch);
      for (const dir of [d, -d]) {
        const plan = build[name](dir).map((p) => (p.len ? { ...p, len: Math.round(p.len) } : p));
        if (!this.fits(plan)) continue;
        this.sinceHazard = ['hashi', 'traffic', 'wasabi'].includes(name) ? 0 : this.sinceHazard + 1;
        this.play(plan);
        return;
      }
    }
    // Nothing fits: unwind towards straight ahead.
    const dir = this.ch > 0 ? -1 : 1;
    this.play([{ R: 40, ang: Math.max(0.35, Math.min(1, Math.abs(this.ch))), dir, w }, { len: 20 }]);
  }
  // ---- things on the lane ------------------------------------------------
  put(it) { it.id = this.items.length; this.items.push(it); return it; }
  ikuraLine(c) {
    // Racing line: out, in, out. It teaches the timing without words.
    const len = c.s1 - c.s0, step = 4.2;
    if (this.r.chance(0.12) && this.n > 300) return;
    for (let s = c.s0 + len * 0.1; s < c.s1 - len * 0.05; s += step) {
      const t = (s - c.s0) / len, w = this.w[Math.min(this.n - 1, s | 0)];
      const d = c.dir * w * (-0.42 + 0.98 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.04)));
      this.put({ type: 'ikura', s, d });
    }
  }
  hashi(a, b, D) {
    const n = D > 0.35 && this.r.chance(0.5) ? 2 : 1;
    for (let i = 0; i < n; i++) this.put({ type: 'hashi', s: a + 34 + i * 24, d: 0, aimed: true });
  }
  traffic(a, b, D) {
    // The next curve decides which way "hold" slides, so leave that side open.
    const n = D > 0.3 && this.r.chance(0.6) ? 2 : 1;
    for (let i = 0; i < n; i++) this.put({ type: 'traffic', s: a + 26 + i * 26, d: null, kind: this.r.pick(['tamago', 'pudding', 'yunomi']) });
  }
  wasabi(a) {
    this.put({ type: 'wasabi', s: a + 22, d: this.r.range(-1.5, 1.5) });
  }
}
