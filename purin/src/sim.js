// The rules. No drawing, no sound: the same code runs in the tests.
// Forward is +s. x > 0 is right. lean is measured in units of the angle at which the pudding gives up.
import { rng, clamp, lerp, smooth } from './rng.js';
import { STAGES, ORDER, PUDDINGS } from './data.js';

export const LANE = 3.4, STEP = 1 / 60, VMIN = 17, VMAX = 67, G = 9.8;
export const laneX = (l) => (l - 1) * LANE;
const KMH = 3.6;
// what it costs to be hit
const TYPES = { taxi: [4.6, 1.8, 19], sedan: [4.7, 1.8, 20], kei: [3.4, 1.5, 17], van: [4.9, 1.9, 18], truck: [8.6, 2.35, 16], tanker: [10, 2.4, 15], bus: [11, 2.45, 16], ufo: [4.2, 3, 21], camel: [2.6, 1.4, 15] };
export const sizeOf = (t) => TYPES[t];
const FLEET = { tokyo: [['taxi', 4], ['sedan', 4], ['kei', 2], ['van', 2], ['truck', 2.4], ['bus', 1]], snow: [['van', 3], ['truck', 3], ['sedan', 3], ['kei', 2]], desert: [['truck', 3], ['tanker', 3], ['sedan', 2], ['camel', 2]], sea: [['sedan', 3], ['truck', 3], ['taxi', 2], ['tanker', 2]], volcano: [['truck', 3], ['tanker', 2], ['sedan', 3], ['van', 2]], space: [['ufo', 5], ['truck', 2], ['taxi', 2]] };

export const BRINK = { on: .84, off: .66, max: 1.2, k: .2 }; // where it starts to go, where it is safe again, where it is lost, and how hard the custard fights in between
export class Sim {
  constructor({ seed = 1, pud = 'purin', mod = {}, first = 'tokyo', tut = false } = {}) {
    this.r = rng(seed); this.pk = pud; this.P = PUDDINGS[pud]; this.mod = mod; this.ev = []; this.t = 0; this.tut = tut;
    this.s = 0; this.v = 24; this.x = 0; this.vx = 0; this.lane = 1; this.lc = null; this.hold = false; this.air = 0; this.y = 0; this.vy = 0;
    this.L = { x: 0, z: 0, vx: 0, vz: 0 }; this.r0 = 0; this.sq = 0; this.sqv = 0; this.form = 100; this.edge = 0; this.edgeT = 0; this.cup = !!this.P.cup;
    this.score = 0; this.mult = 1; this.combo = 0; this.comboT = 0; this.bestCombo = 0; this.near = 0; this.saves = 0; this.jumps = 0; this.bites = []; this.escapes = 0; this.vmax = 0; this.cherry = 0; this.cherryBest = 0; this.cream = 0;
    this.cars = []; this.things = []; this.curves = []; this.ramps = []; this.tunnels = []; this.zones = []; this.wind = 0; this.windT = 0; this.windDir = 1; this.storm = 0; this.chase = null; this.over = null; this.acc = { x: 0, y: 0, z: 0 }; this.id = 0; this.dead = 0;
    const o = ORDER.slice(); while (o[0] !== first) o.push(o.shift()); this.order = o; this.loop = 0; this.stI = -1; this.planned = 0; this.stage = first; this.nextRow = 0; this.lastFree = 1; this.spawnRel = 0; this.pickT = 14; this.stages = {};
    this.plan();
  }
  emit(k, o = {}) { this.ev.push({ k, ...o }); }
  diff() { return clamp(this.s / 6000, 0, 1) + this.loop * .25; }
  stageAt(s) { let z = this.zones[0]; for (const q of this.zones) if (q.s0 <= s) z = q; return z; }
  // one stage: open road, events with a breather between them, and a tunnel that hides the change of scenery
  plan() {
    const R = this.r, i = ++this.stI, key = this.order[i % 6], S = STAGES[key], first = i === 0; if (i && i % 6 === 0) this.loop++;
    let s = this.planned; const z = { key, s0: s, i }; this.zones.push(z); z.ev = [];
    const D = Math.min(1, i / 6); s += first ? (this.tut ? 330 : 190) : 130;
    let ev = S.ev.slice(); for (let k = ev.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [ev[k], ev[j]] = [ev[j], ev[k]]; }
    const N = first ? 3 : 3 + (i > 2 ? 1 : 0); ev = ev.slice(0, N); if (first) ev[0] = 'curve'; if (this.mod.work) ev[0] = 'work'; if (this.mod.wind) ev[1] = 'wind'; const chaseAt = this.mod.chase || (i > 0 && (i % 2 === 1 || R.chance(.3))) ? R() * N | 0 : -1;
    ev.forEach((e, n) => {
      if (n === chaseAt) { z.ev.push({ k: 'chase', s0: s, s1: s + 420 }); s += 440; }
      if (e === 'curve') { const c = R.chance(.45) ? 2 : 1; let d = R.chance(.5) ? 1 : -1; const s0 = s; for (let q = 0; q < c; q++) { const len = R.range(120, 190), k = d * lerp(.0021, .0037, Math.min(1, D + R() * .4)); this.curves.push({ s0: s, s1: s + len, k }); s += len + 24; d = -d; } z.ev.push({ k: 'curve', s0, s1: s, d: -d }); s += 60; }
      else if (e === 'work') { const len = R.range(110, 170), l = R.chance(.5) ? 0 : 2, two = D > .45 && R.chance(.5); const L = two ? [l, 1] : [l]; z.ev.push({ k: 'work', s0: s, s1: s + len + 30, lanes: L }); for (const q of L) for (let p = 0; p < len; p += 9) this.things.push({ id: ++this.id, t: p === 0 ? 'board' : 'cone', lane: q, s: s + 34 + p + (q === 1 ? 26 : 0), fix: 1 }); s += len + 90; }
      else if (e === 'jump') { this.ramps.push({ s, gap: R.range(26, 34 + D * 16), id: ++this.id }); z.ev.push({ k: 'jump', s0: s - 60, s1: s + 90 }); s += 170; }
      else if (e === 'wind') { z.ev.push({ k: 'wind', s0: s, s1: s + 260, d: R.chance(.5) ? 1 : -1 }); s += 290; }
      else if (e === 'storm') { z.ev.push({ k: 'storm', s0: s, s1: s + 260 }); this.strikes(s + 50, s + 260, 'bolt', D); s += 290; }
      else if (e === 'strike') { z.ev.push({ k: 'strike', s0: s, s1: s + 250 }); this.strikes(s + 30, s + 240, S.strike, D); s += 280; }
      if (this.mod.curve) { const d = R.chance(.5) ? 1 : -1; this.curves.push({ s0: s, s1: s + 130, k: d * .0026 }); s += 150; }
      s += lerp(90, 40, D);
    });
    this.tunnels.push({ s0: s, s1: s + 190 }); s += 120; this.planned = s; z.s1 = s;
  }
  strikes(a, b, t, D) { let s = a, last = 1; while (s < b) { let l = this.r() * 3 | 0; if (l === last) l = (l + 1) % 3; this.things.push({ id: ++this.id, t, lane: l, s, fix: 1, tele: 1 }); if (D > .55 && this.r.chance(.45)) this.things.push({ id: ++this.id, t, lane: (l + 1) % 3, s: s + 2, fix: 1, tele: 1 }); last = l; s += lerp(62, 44, D); } }
  curv(s) { let k = 0; for (const c of this.curves) if (s > c.s0 && s < c.s1) { const u = (s - c.s0) / (c.s1 - c.s0); k += c.k * smooth(Math.min(1, Math.min(u, 1 - u) / .28)); } return k; }
  inTunnel(s = this.s) { return this.tunnels.some((t) => s > t.s0 && s < t.s1); }
  busy(s) { for (const z of this.zones) for (const e of z.ev) if (s > e.s0 - 24 && s < e.s1 + 14 && (e.k === 'work' || e.k === 'jump' || e.k === 'strike' || e.k === 'storm')) return e.k; return null; }

  // --- input -------------------------------------------------------------------
  // q: how violent the finger was, 0 (a slow slide) .. 1 (a flick)
  steer(d, q = .5) {
    if (this.over) return false; const from = this.lc ? this.lc.to : this.lane, to = clamp(from + d, 0, 2); if (to === from) { this.emit('wall', { d }); return false; }
    const grip = STAGES[this.stage].grip, T = lerp(.82, .42, q) / Math.sqrt(grip) * (this.air > 0 ? 1.25 : 1); this.fromLane = from; this.lcT = this.t;
    this.lc = { x0: this.x, v0: this.vx, to, x1: laneX(to), t: 0, T, q }; this.lane = to; this.emit('steer', { d, q }); return true;
  }

  step(dt, hold) {
    this.ev.length = 0; this.t += dt; if (this.over) { this.dead += dt; return this.coast(dt); }
    const S = STAGES[this.stage], P = this.P, M = this.mod, L = this.L; this.hold = hold;
    // --- the car
    const slow = this.slowK = this.edge > 0 ? .5 : 1; dt *= slow; const vm = VMAX * (M.fast || 1), v0 = this.v;
    if (this.air > 0) this.v += (hold ? .6 : -.8) * dt; else if (hold) this.v += (vm - this.v) * .24 * P.acc * dt + 1.2 * dt; else this.v -= (4.5 + this.v * .19) * dt;
    this.v = clamp(this.v, VMIN, vm); let az = (this.v - v0) / dt; this.s += this.v * dt; this.vmax = Math.max(this.vmax, this.v * KMH);
    let ax = 0; if (this.lc) { const c = this.lc; c.t += dt; const u = Math.min(1, c.t / c.T), h = (u) => { const u3 = u * u * u; return u3 * (u * (u * 6 - 15) + 10); }, b = (u) => u * (1 - u) ** 3 * (1 + 3 * u) ; const nx = c.x0 + (c.x1 - c.x0) * h(u) + c.v0 * c.T * b(u), nv = (nx - this.x) / dt; ax = (nv - this.vx) / dt; this.vx = nv; this.x = nx; if (u >= 1) { this.lc = null; ax = 0; this.vx = 0; this.x = c.x1; } }
    const K = this.curv(this.s), cen = K * this.v * this.v;              // a right-hand bend throws the pudding left
    // wind
    let wx = 0; if (this.windOn) { this.windT += dt; const g = Math.max(0, Math.sin(this.windT * 1.9)) ** 2; this.wind = this.windDir * g * (M.wind || 1); wx = this.wind * 6.2; } else this.wind *= Math.exp(-dt * 3);
    // up and down
    let fy = 0; if (this.air > 0) { this.air += dt; const g = G * (S.g === 1 ? 1.25 : .8) * (M.grav || 1); this.vy -= g * dt; this.y += this.vy * dt; fy = -g * .8; if (this.y <= 0 && this.vy < 0) this.land(); }
    // --- the pudding: a heavy, softening spring in two directions
    const fx = -ax * .108 - cen * .52 + wx, fz = -az * .3, w = P.w * 2 * Math.PI * Math.sqrt(lerp(1, S.g * (M.grav || 1), .45)), k = w * w, F = P.c * 2.95 * w / 7.41; this.acc.x = fx; this.acc.z = fz; this.acc.y = fy;
    const n = 2, h = dt / n; for (let i = 0; i < n; i++) { const r2 = L.x * L.x + L.z * L.z, rest = k * (1 - .72 * Math.min(r2, 1.5) + (this.edge > 0 ? BRINK.k : 0)); const d = 2 * P.z * w; L.vx += (-rest * L.x - d * L.vx + fx * F) * h; L.vz += (-rest * L.z * 1.15 - d * L.vz + fz * F) * h; L.x += L.vx * h; L.z += L.vz * h; }
    this.sqv += (-this.sq * 210 - this.sqv * 6.5 + fy * 3.4) * dt; this.sq += this.sqv * dt; const r = this.r0 = Math.hypot(L.x, L.z);
    if (r > .62) this.hurt((r - .62) * dt * 26 / P.hard); else if (r < .22 && this.form < 100) this.form = Math.min(100, this.form + 2.2 * dt);
    // the brink
    if (this.edge <= 0 && r > BRINK.on) { this.edge = 1; this.edgeT = 0; this.emit('edge', { x: L.x, z: L.z }); }
    else if (this.edge > 0) { this.edgeT += dt; if (r < BRINK.off) { this.edge = 0; this.saves++; const p = this.pts(600); this.emit('save', { p }); } else if (r > BRINK.max || this.edgeT > 2.6) return this.fail('topple'); }
    // --- distance pays, speed multiplies
    const u = clamp((this.v - VMIN) / (VMAX - VMIN), 0, 1); this.mult = Math.round((1 + 4 * Math.pow(u, 1.35)) * 10) / 10 * (this.cherry ? 1.5 : 1); this.score += this.v * dt * this.mult * P.mul; if (this.comboT > 0 && (this.comboT -= dt) <= 0) { this.emit('comboEnd', { n: this.combo }); this.combo = 0; }
    if (this.cherry) { this.cherry += this.v * dt; this.cherryBest = Math.max(this.cherryBest, this.cherry); if (r > .86) { this.cherry = 0; this.emit('cherryLost'); } }
    // --- the road ahead
    const z = this.stageAt(this.s); if (z !== this.zone) { this.zone = z; this.stage = z.key; this.stages[z.key] = 1; this.emit('stage', { key: z.key, i: z.i }); } while (this.planned < this.s + 900) this.plan();
    this.events(z); this.jumping(); this.traffic(dt); this.pickups(dt); if (this.over) return; this.chaser(dt); if (!this.over && this.form <= 0) this.fail('form');
  }
  pts(n) { const p = Math.round(n * this.P.mul * (1 + this.combo * .15) / 10) * 10; this.score += p; return p; }
  hurt(d, big) { this.form -= d; if (big) this.emit('hurt', { d }); }
  kick(x, z) { this.L.vx += x; this.L.vz += z; }
  fail(cause, o = {}) {
    if (this.over) return; if (this.cup) { this.cup = false; this.edge = 0; this.L.x *= .3; this.L.z *= .3; this.L.vx = this.L.vz = 0; this.sqv -= 9; this.form = 100; this.safe = this.t + 1.6; this.emit('puchin', { cause }); return; }
    this.over = { cause, ...o, L: { ...this.L }, v: this.v }; this.emit('over', this.over);
  }
  coast(dt) { if (this.over.cause === 'crash') this.v *= Math.exp(-dt * 3.4); else this.v *= Math.exp(-dt * 1.1); this.s += this.v * dt; for (const c of this.cars) c.s += c.v * dt * (c.hit ? .4 : 1); if (this.over.cause === 'fall') { this.vy -= G * dt; this.y += this.vy * dt; } }
  events(z) {
    let wind = false, storm = false; for (const e of z.ev) { const d = e.s0 - this.s, lead = Math.max(70, this.v * 1.9); if (!e.warn && d < lead) { e.warn = 1; if (!(e.k === 'strike')) this.emit('warn', { e: e.k, d: e.d }); else this.emit('warn', { e: 'strike', t: STAGES[z.key].strike }); } if (this.s > e.s0 && this.s < e.s1) { if (e.k === 'wind') { wind = true; this.windDir = e.d; } if (e.k === 'storm') storm = true; if (e.k === 'chase' && !e.on) { e.on = 1; this.chase = { st: 'come', t: 0, side: this.lane === 0 ? 1 : this.lane === 2 ? -1 : this.r.chance(.5) ? 1 : -1, x: 0, z: 16, n: 0, y: 0, vy: 0, max: this.mod.chase ? 4 : 3 }; this.chase.x = laneX(1) + this.chase.side * 5; this.emit('chase'); } } }
    if (wind && !this.windOn) this.windT = 0; this.windOn = wind; this.storm += ((storm ? 1 : 0) - this.storm) * .03;
  }
  jumping() {
    for (const q of this.ramps) { if (!q.done && this.s >= q.s && this.air <= 0) { q.done = 1; const need = Math.sqrt(q.gap * G * 1.25 * .5) * 1.28; q.need = need; this.air = .001; this.y = .02; const T = Math.max(.95, q.gap / this.v * 1.18) * (STAGES[this.stage].g < 1 ? 1.35 : 1); const g = G * (STAGES[this.stage].g === 1 ? 1.25 : .8) * (this.mod.grav || 1); this.vy = g * T / 2; q.T = T; this.jq = q; this.sqv -= 5; this.emit('jump', {}); if (this.v < 22) { this.jq.short = 1; } } }
  }
  land() {
    this.y = 0; const v = -this.vy; this.vy = 0; const T = this.air; this.air = 0; this.jumps++; const q = this.jq; if (q && this.s < q.s + q.gap * .8) return this.fail('fall');
    const hard = clamp(v / 9, .4, 1.5) * (this.lc ? 1.35 : 1); this.sqv -= 7.5 * hard; this.kick((this.r() - .5) * 1.6 * hard, -1.2 * hard); this.hurt(3.5 * hard / this.P.hard); const p = this.pts(300); this.emit('land', { hard, T, p });
  }
  traffic(dt) {
    const Z = this.stage, dens = (this.mod.dense || 1) * lerp(1, 1.5, Math.min(1, this.diff())); // cars appear in rows with a way through
    this.spawnRel += Math.max(4, this.v - 18) * dt; const gap = Math.max(30, this.v * lerp(1.55, 1.02, Math.min(1, this.diff()))) / (this.mod.dense || 1); const at = this.s + 230;
    if (this.spawnRel > gap && this.s > (this.tut ? 90 : 20) && !this.busy(at - 20) && !this.busy(this.s + 230 * this.v / Math.max(6, this.v - 18))) {
      this.spawnRel = 0; const free = clamp(this.lastFree + (this.r() * 3 | 0) - 1, 0, 2); this.lastFree = free; const two = this.r.chance(clamp(.16 + this.diff() * .42, 0, .62) * dens), L = [0, 1, 2].filter((l) => l !== free); if (!two) L.splice(this.r.chance(.5) ? 0 : 1, 1); const v = 17.5 + this.r() * 1.2;
      for (const l of L) { const k = this.r.weighted(FLEET[Z]), T = TYPES[k]; const c = { id: ++this.id, k, lane: l, s: at + this.r.range(-2, 5), v, len: T[0], w: T[1], x: laneX(l), skin: this.r() * 1e6 | 0, near: 0 }; if (!two && this.diff() > .22 && this.r.chance(.22)) c.merge = { d: free > l ? 1 : -1, at: this.r.range(46, 70), t: 0 }; this.cars.push(c); }
    }
    const safe = this.safe > this.t;
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const c = this.cars[i]; c.s += c.v * dt; const d = c.s - this.s; if (d < -40 || (d > 20 && this.busy(c.s) === 'jump')) { this.cars.splice(i, 1); continue; }
      if (c.merge) { const m = c.merge; if (!m.on && d < m.at) { m.on = 1; } if (m.on) { m.t += dt; if (m.t > .75) { const u = smooth(clamp((m.t - .75) / 1.1, 0, 1)); c.x = laneX(c.lane) + m.d * LANE * u; } } }
      const dz = Math.abs(d) - (c.len + 4.4) / 2, dx = Math.abs(c.x - this.x) - (c.w + 1.85) / 2;
      if (dz < 0 && dx < -.12 && this.y < 1.4 && !safe) { c.hit = 1; return this.fail('crash', { car: c }); }
      if (!c.near && dz < 0 && dx < 1.75) { const late = this.fromLane !== undefined && this.t - this.lcT < 1.05 && Math.abs(laneX(this.fromLane) - c.x) < 1.2; if (late || dx < .55) { c.near = 1; this.nearMiss(Math.sign(c.x - this.x), dx < .55 ? 2 : 1); } }
      if (!c.pass && d < 0) { c.pass = 1; this.emit('pass', { x: Math.sign(c.x - this.x), k: c.k, v: this.v - c.v }); }
    }
  }
  nearMiss(x, n = 1) { this.near++; this.combo++; this.comboT = 5; this.bestCombo = Math.max(this.bestCombo, this.combo); const p = this.pts(200 * n); this.emit('near', { x, p, n: this.combo, big: n > 1 }); }
  pickups(dt) {
    if (this.s > this.pickT * 20 + 40) { this.pickT += this.r.range(11, 20); const at = this.s + 190; if (!this.busy(at)) { const l = this.r() * 3 | 0; this.things.push({ id: ++this.id, t: !this.cherry && this.r.chance(.55) ? 'cherry' : 'cream', lane: l, s: at, fix: 1, good: 1 }); } }
    const safe = this.safe > this.t;
    for (let i = this.things.length - 1; i >= 0; i--) {
      const q = this.things[i], d = q.s - this.s; if (d < -30) { this.things.splice(i, 1); continue; } if (d > 60) continue; const X = laneX(q.lane), dx = Math.abs(X - this.x);
      if (q.tele && !q.warn && d < this.v * 1.7) { q.warn = 1; this.emit('tele', { q }); } if (q.tele && !q.fell && d < Math.max(12, this.v * .34)) { q.fell = 1; this.emit('fell', { q, x: Math.sign(X - this.x) }); }
      if (q.done || Math.abs(d) > 2.6) continue;
      if (q.good) { if (dx < 1.9 && this.y < 2.4) { q.done = 1; if (q.t === 'cherry') { this.cherry = 1; } else { this.form = Math.min(100, this.form + 30); this.cream = 1; } this.emit('got', { t: q.t, p: this.pts(150) }); } }
      else if (dx < (q.t === 'cone' || q.t === 'board' ? 1.35 : 1.75) && this.y < 1.1 && !safe) { q.done = 1; if (q.t === 'cone' || q.t === 'board') { q.hit = 1; q.hv = this.v; this.kick((this.x - X || .1) * 1.4, 1.6); this.hurt((q.t === 'board' ? 26 : 13) / this.P.hard, 1); this.v *= .9; this.combo = 0; this.emit('cone', { q }); } else { this.hurt(44 / this.P.hard, 1); this.kick((this.r() < .5 ? -1 : 1) * 3.2, 2); this.v *= .8; this.combo = 0; this.emit('struck', { q }); if (this.form <= 0) return this.fail('strike', { q }); } }
      else if (!q.good && q.tele && !q.near && dx < LANE + .3 && d < 0) { q.near = 1; if (this.t - (this.lcT ?? -9) < .9) this.nearMiss(Math.sign(X - this.x)); }
    }
  }
  // A person, running, with a very large spoon.
  chaser(dt) {
    const c = this.chase; if (!c) return; c.t += dt; const want = this.x + c.side * 2.45, ahead = this.cars.concat(this.things.filter((q) => !q.good)).some((q) => { const d = q.s - (this.s - c.z), X = q.x ?? laneX(q.lane); return d > -2 && d < this.v * .28 + 5 && Math.abs(X - c.x) < 1.6; });
    if (ahead && c.y <= 0 && c.st !== 'away') { c.vy = 11; c.y = .01; this.emit('hop', { x: c.side }); } if (c.y > 0) { c.vy -= 30 * dt; c.y = Math.max(0, c.y + c.vy * dt); }
    if (c.st === 'come') { c.z += (.6 - c.z) * Math.min(1, dt * 1.6); c.x += (want - c.x) * Math.min(1, dt * 3); if (c.t > 2.3) { c.st = 'run'; c.t = 0; c.wait = this.r.range(.5, 1.3); } }
    else if (c.st === 'run') { c.z += (-.1 - c.z) * Math.min(1, dt * 3); c.x += (want - c.x) * Math.min(1, dt * (2.6 + this.diff())); if (this.v * KMH > 222) c.fast = (c.fast || 0) + dt; if (c.fast > 2.6 || c.n >= c.max) { c.st = 'away'; c.t = 0; this.escapes++; this.emit('escape', { p: this.pts(1200) }); } else if (c.t > c.wait && Math.abs(c.x - want) < .8) { c.st = 'wind'; c.t = 0; c.lock = this.x; this.emit('spoonUp', { x: c.side }); } }
    else if (c.st === 'wind') { c.x += (c.lock + c.side * 2.45 - c.x) * Math.min(1, dt * 5); if (c.t > .85) { c.st = 'swing'; c.t = 0; } }
    else if (c.st === 'swing') { if (c.t > .13 && !c.hitDone) { c.hitDone = 1; const dx = Math.abs(this.x - c.x); if (dx < 3.7 && this.y < 2 && !(this.safe > this.t)) { this.hurt(30 / Math.sqrt(this.P.hard), 1); this.bites.push({ side: c.side, y: .45 + this.r() * .35 }); this.kick(-c.side * 2.2, 0); this.emit('bite', { x: c.side }); if (this.form <= 0) return this.fail('spoon'); } else { const p = this.pts(800); this.combo++; this.comboT = 5; this.emit('dodge', { p, x: c.side }); } } if (c.t > .55) { c.st = 'run'; c.t = 0; c.n++; c.hitDone = 0; c.wait = this.r.range(.6, 1.4); if (this.lane === 0) c.side = 1; else if (this.lane === 2) c.side = -1; } }
    else if (c.st === 'away') { c.z += (6 + c.t * 14) * dt; if (c.t > 2.6) this.chase = null; }
  }
}
