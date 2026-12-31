// The tank. Every ojisan is a round weight (a longer one while he reads or stands), and every one of them has plans of his own.
import { rng, clamp } from './rng.js'; import { RAD, TIER, ACT, ROUTE, DES, LEG, vid } from './data.js';
export const HW = 5, H = 12.4, SUB = 6; const DT = 1 / 60, h = DT / SUB, PI2 = Math.PI * 2, wrapA = (a) => a - PI2 * Math.round(a / PI2);
const CM = [1, 1, 1.6, 2.5, 4, 6, 9, 13, 18, 25], tri = (t) => t * (t + 1) * 5;
export class Sim {
  constructor(o = {}) {
    const R = (this.rule = o.rule || {}); this.r = rng(o.seed || (Math.random() * 1e9) | 0); this.rq = rng((o.seed || (Math.random() * 1e9) | 0) ^ 0x5bd1); this.hw = HW * (R.w || 1); this.H = H + (R.line || 0); this.g = 36 * (R.g || 1); this.mu = R.mu ?? .42; this.e = R.e ?? .10; this.rk = R.r || 1;
    this.B = []; this.id = 1; this.ev = []; this.t = 0; this.acc = 0; this.score = 0; this.chain = 0; this.chT = 0; this.best = 0; this.merges = 0; this.drops = 0; this.pat = 2; this.patK = 0; this.over = false; this.cool = 0; this.x = 0; this.sway = 0; this.gk = 1; this.calmT = 0; this.dblT = 0; this.graceT = 0; this.gatherT = 0; this.zeroT = 0; this.hap = null; this.hapT = 48 + this.r() * 14; this.danger = 0; this.top = 1; this.slow = 1; this.kinds = {}; this.st = { routes: 0, rk: {}, legs: 0, iro: 0, pats: 0, acts: 0 }; this.bank = o.bank || {}; this.q = []; for (let i = 0; i < 3; i++) this.q.push(this.roll()); if (o.tut) { this.q = [{ t: 1 }, { t: 1 }, { t: 2 }]; this.hapT = 90; }
  }
  emit(k, d = {}) { this.ev.push({ k, ...d }); }
  roll() { const r = this.rq, n = this.drops + this.q.length, d = Math.min(1, n / 70); if (n > 14 && r() < .016 * (this.rule.leg || 1) + (n - (this.lastLeg || 0) > 85 ? .06 : 0)) { this.lastLeg = n; const unseen = LEG.filter((k) => !this.bank[k]); const L = unseen.length && r() < .7 ? unseen : LEG; return { t: 0, leg: L[Math.floor(r() * L.length)] }; } const t = r.weighted([[1, 34 - 20 * d], [2, 30 - 9 * d], [3, 20 + 7 * d], [4, 11 + 11 * d], [5, n > 8 ? 5 + 9 * d : 0]]); return { t, iro: r() < 1 / 45 }; }
  add(t, x, y, o = {}) { const des = o.leg || vid(t, o.route), D = DES[des], r = (o.leg ? .98 : RAD[t]) * this.rk; const b = { id: this.id++, t, des, leg: o.leg || null, route: o.route || null, iro: !!o.iro, x, y, a: o.a || 0, vx: o.vx || 0, vy: o.vy || 0, w: 0, r0: r, r: o.grow ? r * .62 : r, hl: 0, ax: 0, m: r * r, age: 0, act: null, ph: 0, at: 0, dir: 1, tgt: 0, cd: 2 + this.r() * 5, over: 0, land: 0, near: 0, fly: 0, mood: 0, kick: 0 }; b.im = 1 / b.m; b.ii = 1 / (.42 * b.m * r * r); this.B.push(b); this.top = Math.max(this.top, t); return b; }
  actOf(b) { if (b.leg) return null; const R = this.rule; if (R.all && this.r() < R.mix) return R.all; if (b.route && b.route !== 'miracle') return b.route; return TIER[b.t].act; }
  // ---- the player's two hands
  aim(x) { const r = this.q[0].leg ? .98 : RAD[this.q[0].t]; this.x = clamp(x, -this.hw + r * this.rk + .02, this.hw - r * this.rk - .02); }
  drop() { if (this.cool > 0 || this.over) return false; const n = this.q.shift(); this.drops++; this.q.push(this.roll()); this.aimx = this.x; const b = this.add(n.t, clamp(this.x, -this.hw + 1.0 * this.rk * (n.leg ? .98 : RAD[n.t]), this.hw - this.rk * (n.leg ? .98 : RAD[n.t])), this.H + 1.75, { leg: n.leg, iro: n.iro, vy: -7, a: (this.r() - .5) * .3 }); b.fresh = 1; this.cool = .5; this.aim(this.x); this.emit('drop', { b }); return b; }
  poke(b) { if (this.pat < 1 || !b || b.leg || b.dead || this.over) return false; this.pat--; this.st.pats++; const a = b.act && !b.ph ? b.act : this.actOf(b); if (b.act && b.ph) this.end(b); this.tell(b, a, .38); this.emit('pat', { b }); return true; }
  at(x, y) { let q = null, k = .25; for (const b of this.B) { const d = Math.hypot(b.x - x, b.y - y) - b.r; if (d < k) { k = d; q = b; } } return q; }
  // ---- lives of their own
  twin(b, far = 7) { let q = null, k = far; for (const o of this.B) if (o !== b && o.t === b.t && !o.leg && !o.dead) { const d = Math.hypot(o.x - b.x, o.y - b.y) - o.r - b.r; if (d < k) { k = d; q = o; } } return q; }
  tell(b, a, T) { const A = ACT[a]; b.act = a; b.ph = 0; b.at = T ?? A.T; b.aT = b.at; const m = this.twin(b, 9); b.tgt = 0; b.dir = m && this.r() < .72 ? Math.sign(m.x - b.x) || 1 : this.r() < .5 ? -1 : 1; if (b.x < -this.hw + b.r * 1.15 && a === 'roll') b.dir = 1; if (b.x > this.hw - b.r * 1.15 && a === 'roll') b.dir = -1; if (a === 'talk') { const q = m || this.near(b); if (q) { b.tgt = q.id; b.dir = Math.sign(q.x - b.x) || 1; } } if (a === 'golf') { const q = this.ball(b) || ((b.dir *= -1), this.ball(b)); if (q) b.tgt = q.id; } if (a === 'create') { const q = this.small(b); if (q) b.tgt = q.id; } this.st.acts++; this.emit('tell', { b, a }); }
  near(b) { let q = null, k = 9; for (const o of this.B) if (o !== b && !o.dead) { const d = Math.hypot(o.x - b.x, o.y - b.y) - o.r - b.r; if (d < k) { k = d; q = o; } } return q; }
  small(b) { let q = null; for (const o of this.B) if (o !== b && !o.leg && !o.dead && o.t < 11 && (!q || o.t < q.t)) q = o; return q; }
  ball(b) { let q = null, k = 1.1; for (const o of this.B) if (o !== b && !o.dead && (o.x - b.x) * b.dir > -.1 * b.r) { const d = Math.hypot(o.x - b.x, o.y - b.y) - o.r - b.r; if (d < k) { k = d; q = o; } } return q; }
  get(id) { return this.B.find((o) => o.id === id); }
  mark(o, a) { o.by = a; o.byT = this.t + 2.4; }
  kickB(o, vx, vy, w = 0) { o.vx += vx; o.vy += vy; o.w += w; o.kick = .6; o.fly = .5; }
  begin(b) {
    const a = b.act, B = this.B; b.ph = 1; b.at = ACT[a].D; b.aT = b.at; this.emit('act', { b, a }); const sz = Math.sqrt(b.r);
    if (a === 'golf') { const q = this.ball(b); if (q) { const k = clamp(Math.sqrt(b.m / q.m), .55, 1.5); this.kickB(q, b.dir * 7.5 * k, 14.5 * k, -b.dir * 7); this.mark(q, a); this.emit('shot', { b, o: q }); } else this.emit('whiff', { b }); }
    if (a === 'sneeze') for (const o of B) if (o !== b) { const dx = o.x - b.x, dy = o.y - b.y, d = Math.hypot(dx, dy) || 1, gap = d - b.r - o.r, R = 2.6 * sz; if (gap < R) { const k = (1 - Math.max(0, gap) / R) * 12.5 * clamp(Math.sqrt(b.m / o.m), .4, 1.35); this.kickB(o, dx / d * k, dy / d * k * .8 + k * .42, (this.r() - .5) * 10); this.mark(o, a); } }
    if (a === 'order') { for (const o of B) if (o !== b) { this.kickB(o, 0, 6.5 + this.r() * 2); this.mark(o, a); } this.gatherT = Math.max(this.gatherT, 1.5); }
    if (a === 'zerog') for (const o of B) this.mark(o, a); if (a === 'zerog') this.zeroT = Math.max(this.zeroT, ACT.zerog.D);
    if (a === 'create') { const q = this.small(b); if (q) this.up(q, 'miracle'); }
    if (a === 'stand') for (const o of B) if (o !== b && o.y > b.y && Math.hypot(o.x - b.x, o.y - b.y) - o.r - b.r < .2) this.mark(o, a);
  }
  end(b) { this.emit('done', { b, a: b.act }); b.act = null; b.ph = 0; b.cd = (5.5 + this.r() * 6) * (this.rule.cd || 1) * (1 - .34 * Math.min(1, this.drops / 110)); }
  up(q, route) { q.dead = 1; const n = this.add(Math.min(11, q.t + 1), q.x, q.y, { grow: 1, route: q.t < 11 ? route : null, vy: 3 }); this.gain(tri(n.t), n); this.emit('up', { a: q, n }); this.B = this.B.filter((o) => !o.dead); this.note(n); return n; }
  note(n) { if (!n.leg) this.kinds[n.des] = (this.kinds[n.des] || 0) + 1; }
  life() {
    const busy = this.B.filter((b) => b.act && !b.ph).length; let slots = (this.B.length > 13 ? 3 : this.B.length > 5 ? 2 : 1) - busy; const wait = [];
    for (const b of this.B) {
      b.age += DT; b.near = 0; if (b.kick > 0) b.kick -= DT; if (b.fly > 0) b.fly -= DT; if (b.r < b.r0) b.r = Math.min(b.r0, b.r + b.r0 * DT * 2.6);
      if (b.leg) { b.at += b.land ? DT : 0; if (b.land && b.at > 1.25 && !b.dead) this.bless(b); continue; }
      if (b.act) { b.at -= DT; if (!b.ph) { if (b.at <= 0) this.begin(b); } else { this.doing(b); if (b.at <= 0) this.end(b); } }
      else if (this.calmT <= 0 && !this.over) { b.cd -= DT; if (b.cd <= 0 && b.age > 2 && b.land) wait.push(b); }
      const want = b.ph && b.act === 'paper' ? b.r0 * .95 : b.ph && b.act === 'stand' ? b.r0 * .92 * (b.at > .35 ? 1 : 0) : 0; if (want) b.ax = b.act === 'stand' ? 1 : 0; b.hl += clamp(want - b.hl, -DT * b.r0 * 3.2, DT * b.r0 * (b.act === 'stand' ? 9.5 : 3.4)); if (b.hl < 1e-3) b.hl = 0;
    }
    while (slots > 0 && wait.length) { const b = wait.splice(Math.floor(this.r() * wait.length), 1)[0]; this.tell(b, this.actOf(b)); slots--; }
  }
  doing(b) {
    const a = b.act, u = 1 - b.at / b.aT;
    if (a === 'roll' || a === 'paper') this.mark(b, a); if (a === 'roll') { const k = Math.sin(Math.min(1, u * 1.25) * Math.PI); b.w += (-b.dir * 7.5 / Math.sqrt(b.r) * k - b.w) * .25; b.vx += b.dir * 26 * k * DT; }
    if (a === 'talk') { const q = this.get(b.tgt); if (q && q !== b) { this.mark(q, a); const dx = b.x - q.x, dy = b.y - q.y, d = Math.hypot(dx, dy) || 1, k = 46 * clamp(Math.sqrt(b.m / q.m), .6, 1.4) * DT; q.vx += dx / d * k; q.vy += dy / d * k * .8 + 9 * DT; b.vx -= dx / d * k * .35; } }
    if (a === 'money') for (const o of this.B) if (o !== b) { const dx = (o.x - b.x) * b.dir, dy = o.y - b.y; if (dx > -.2 && Math.abs(dy) < b.r + o.r + .8) { const k = 62 * Math.sin(u * Math.PI) * clamp(b.r / o.r, .5, 1.6) * DT; o.vx += b.dir * k; o.vy += k * .38; this.mark(o, a); if (!o.paid || this.t - o.paid > 2) { o.paid = this.t; this.gain(20, o, 1); this.emit('coin', { b: o }); } } }
    if (a === 'float') { this.mark(b, a); const k = Math.sin(Math.min(1, u * 1.1) * Math.PI); b.vy += (this.g * .98 * this.gk + (5.5 * k - b.vy) * 5) * DT; b.vx += Math.sin(this.t * 2 + b.id) * 6 * DT; b.lite = 1; } else b.lite = 0;
  }
  // a legend looks around for a second, and then becomes somebody's next step
  bless(b) { let q = null; for (const o of this.B) if (o !== b && !o.leg && !o.dead && Math.hypot(o.x - b.x, o.y - b.y) - o.r - b.r < .22 && (!q || o.t > q.t)) q = o; if (!q) { if (b.at > 6) { this.power(b); b.dead = 1; this.gain(500, b); this.emit('bye', { b }); this.B = this.B.filter((o) => !o.dead); } return; } b.dead = 1; q.dead = 1; this.st.legs++; this.power(b); const t = Math.min(11, q.t + 1), n = this.add(t, (q.x * q.m + b.x * b.m) / (q.m + b.m), (q.y * q.m + b.y * b.m) / (q.m + b.m), { grow: 1, route: 'miracle', vy: 4, iro: q.iro || this.r() < .1 }); this.link(); const p = this.gain(300 + tri(t) * 2, n); this.emit('legend', { a: b, o: q, n, p, c: this.chain }); this.B = this.B.filter((o) => !o.dead); this.note(n); this.merges++; }
  power(b) { const p = DES[b.des].p; this.emit('power', { b, p }); if (p === 'warm') for (const o of this.B) o !== b && this.kickB(o, (this.r() - .5) * 5, 7 + this.r() * 4, (this.r() - .5) * 6); if (p === 'feast') for (let i = 0; i < 3; i++) { const q = this.small(b); if (q) this.up(q, null); } if (p === 'sweep') { for (const o of this.B) if (o.t && o.t <= 2 && o !== b && !o.dead) { o.dead = 1; this.gain(60, o, 1); this.emit('sweep', { b: o }); } this.B = this.B.filter((o) => !o.dead || o === b); } if (p === 'double') this.dblT = 15; if (p === 'pat') this.pat = Math.min(5, this.pat + 2); if (p === 'gather') this.gatherT = 3.2; if (p === 'calm') this.calmT = 15; if (p === 'lift') this.zeroT = 3; if (p === 'time') this.graceT = 10; }
  gain(p, b, flat) { const v = Math.round(p * (this.dblT > 0 ? 2 : 1)); this.score += v; if (flat) this.emit('pt', { x: b.x, y: b.y, p: v }); return v; }
  link(fresh) { this.chain = this.chT > 0 && !fresh ? this.chain + 1 : 1; this.chT = 1.9; this.best = Math.max(this.best, this.chain); this.patK += (this.chain > 1 ? 2 : 1) * (this.rule.pat || 1); while (this.patK >= 14) { this.patK -= 14; if (this.pat < 3) { this.pat++; this.emit('charge'); } } }
  merge(a, b) {
    a.dead = b.dead = 1; this.merges++; this.link(a.fresh && a.age < 2.5 || b.fresh && b.age < 2.5); const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, t = a.t + 1;
    if (a.t >= 11) { const p = this.gain(20000, a); this.emit('bang', { a, b, x, y, p }); for (const o of this.B) if (!o.dead) { if (o.t <= 5) { o.dead = 1; this.gain(tri(o.t), o, 1); this.emit('sweep', { b: o }); } else { const d = Math.hypot(o.x - x, o.y - y) || 1; this.kickB(o, (o.x - x) / d * 12, 12); } } this.B = this.B.filter((o) => !o.dead); return; }
    let route = null; const on = [a, b].filter((o) => o.act && (o.ph || o.at < o.aT - .25)).sort((p, q) => q.ph - p.ph)[0], k = on ? on.act : [a, b].filter((o) => o.byT > this.t).sort((p, q) => q.byT - p.byT)[0]?.by; if (k) route = ACT[k].k === 'gen' ? k : 'miracle'; if (this.chain >= 3) route = 'miracle';
    const iro = a.iro || b.iro ? this.r() < .5 : this.r() < 1 / 60, n = this.add(t, x, y, { grow: 1, route, iro, vx: (a.vx + b.vx) / 2, vy: 4.4, a: wrapA(a.a) * .3 }); n.land = 1; n.cd = 4 + this.r() * 6; const p = this.gain(tri(t) * CM[Math.min(9, this.chain)] * (route ? 2 : 1) * (iro ? 3 : 1), n); if (route) { this.st.routes++; this.st.rk[route] = 1; } if (iro) this.st.iro++;
    this.B = this.B.filter((o) => !o.dead); for (const o of this.B) if (o !== n) { const dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy) || 1; if (d < n.r0 + o.r + .5) { o.vx += dx / d * 2.4; o.vy += dy / d * 2.4 + .6; } } this.note(n); this.emit('merge', { a, b, n, p, c: this.chain, route });
  }
  happen() {
    if (this.hap) { const a = this.hap; a.t += DT; if (a.t < 0) return; if (!a.on) { a.on = 1; this.emit('hap', { a: a.k }); if (a.k === 'bonus') this.dblT = 12; if (a.k === 'trip') this.zeroT = 3.2; if (a.k === 'meet') this.gatherT = 3.6; if (a.k === 'lunch') for (const b of this.B) if (!b.leg && !b.act && b.land) this.tell(b, 'roll', .7 + this.r() * 1.6); if (a.k === 'taiso') for (const b of this.B) if (!b.leg && !b.act && b.land && b.t < 8) this.tell(b, 'stand', .6 + (b.x + this.hw) / this.hw * 1.3); } if (a.k === 'train') this.sway = Math.sin(a.t * 2.5) * 17 * Math.sin(Math.min(1, a.t / 5) * Math.PI) ** .5; if (a.t > a.T) { this.sway = 0; this.emit('hapend', { a: a.k }); this.hap = null; this.hapT = 42 + this.r() * 26; } return; }
    this.hapT -= DT; if (this.hapT <= 0 && !this.over && this.B.length > 5) { const K = ['train', 'lunch', 'taiso', 'bonus', 'trip', 'meet'].filter((k) => k !== this.lastHap), k = K[Math.floor(this.r() * K.length)]; this.lastHap = k; this.hap = { k, t: -2.6, T: { train: 5, lunch: 3, taiso: 4, bonus: 12, trip: 3.4, meet: 4 }[k] }; this.emit('warn', { a: k }); }
  }
  // ---- weight
  step1() {
    this.t += DT; if (this.cool > 0) this.cool -= DT; if (this.chT > 0 && (this.chT -= DT) <= 0) { if (this.chain > 1) this.emit('chainend', { c: this.chain }); this.chain = 0; } for (const k of ['calmT', 'dblT', 'graceT', 'gatherT', 'zeroT']) if (this[k] > 0) this[k] -= DT;
    this.happen(); this.life(); const B = this.B, n = B.length, g = this.g * (this.gk = this.zeroT > 0 ? .04 : 1);
    if (this.gatherT > 0) for (const b of B) { const q = !b.leg && this.twin(b, 6); if (q) { const dx = q.x - b.x, dy = q.y - b.y, d = Math.hypot(dx, dy) || 1; b.vx += dx / d * 30 * DT; b.vy += dy / d * 26 * DT + 5 * DT; } }
    if (this.zeroT > 0) for (const b of B) { b.vy += (1.7 - b.vy * .8) * DT * (this.zeroT > .6 ? 1.6 : 0); b.vx += Math.sin(this.t * 1.7 + b.id * 2.4) * 5 * DT; b.w *= .995; }
    for (const b of B) { const A = wrapA(b.a), tellK = b.act && !b.ph ? 1 : 0; b.w += -clamp(A, -1.2, 1.2) * (tellK ? 46 : b.ph && b.act !== 'roll' ? 60 : b.land ? 5.5 : 9) * DT; b.w *= tellK ? .90 : b.fly > 0 || b.ph && b.act === 'roll' ? .995 : .965; b.vx *= .998; }
    // who might touch whom
    const P = (this.P ||= []); P.length = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = B[i], b = B[j], R = a.r + a.hl + b.r + b.hl + .35; const dx = a.x - b.x, dy = a.y - b.y; if (dx * dx + dy * dy < R * R) P.push(a, b); }
    for (let s = 0; s < SUB; s++) {
      for (const b of B) { b.vy -= g * h; b.vx += this.sway * h; const v = Math.hypot(b.vx, b.vy); if (v > 34) { b.vx *= 34 / v; b.vy *= 34 / v; } b.w = clamp(b.w, -22, 22); b.px = b.x; b.py = b.y; b.pa = b.a; b.x += b.vx * h; b.y += b.vy * h; b.a += b.w * h; }
      for (let k = 0; k < P.length; k += 2) this.pair(P[k], P[k + 1]); for (const b of B) this.wall(b);
      for (const b of B) { b.vx = (b.x - b.px) / h; b.vy = (b.y - b.py) / h; b.w = (b.a - b.pa) / h; }
      if (this.C) { for (const c of this.C) c(); this.C.length = 0; }
    }
    // friends meet
    for (let k = 0; k < P.length; k += 2) { const a = P[k], b = P[k + 1]; if (a.dead || b.dead || a.t !== b.t || a.leg || b.leg || a.age < .12 || b.age < .12) continue; if (this.gap(a, b) < .03) this.merge(a, b); }
    // the line
    let mx = 0; for (const b of this.B) { const top = b.y + b.r0 * .55, hot = b.land && b.age > 1.1 && top > this.H && !(b.fly > 0 && Math.abs(b.vy) > 5) && !b.leg && this.graceT <= 0 && this.zeroT <= 0; b.over = clamp(b.over + (hot ? DT : -DT * 1.6), 0, 9); mx = Math.max(mx, b.over); } const d0 = this.danger; this.danger = mx / 3.2; if (d0 < .12 && this.danger >= .12) this.emit('danger'); if (d0 >= .06 && this.danger < .06) this.emit('safe'); if (this.danger >= 1 && !this.over) { this.over = true; this.emit('over', { b: this.B.reduce((p, q) => (q.over > p.over ? q : p)) }); }
  }
  seg(b) { const c = Math.cos(b.a), s = Math.sin(b.a), l = b.hl; return b.ax ? [-s * l, c * l] : [c * l, s * l]; }
  close(a, b) { // nearest points of two short lines: offsets from each centre
    const [ux, uy] = this.seg(a), [vx, vy] = this.seg(b), wx = a.x - b.x, wy = a.y - b.y, A = ux * ux + uy * uy, C = vx * vx + vy * vy, Bb = ux * vx + uy * vy, D = ux * wx + uy * wy, E = vx * wx + vy * wy; let s = 0, t = 0; if (A > 1e-7 && C > 1e-7) { const den = A * C - Bb * Bb; s = den > 1e-6 ? clamp((Bb * E - C * D) / den, -1, 1) : 0; t = clamp((Bb * s + E) / C, -1, 1); s = clamp((Bb * t - D) / A, -1, 1); } else if (A > 1e-7) s = clamp(-D / A, -1, 1); else if (C > 1e-7) t = clamp(E / C, -1, 1); return [ux * s, uy * s, vx * t, vy * t]; }
  gap(a, b) { if (!a.hl && !b.hl) return Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r; const [p, q, u, v] = this.close(a, b); return Math.hypot(a.x + p - b.x - u, a.y + q - b.y - v) - a.r - b.r; }
  pair(a, b) {
    let p = 0, q = 0, u = 0, v = 0; if (a.hl || b.hl) [p, q, u, v] = this.close(a, b); let nx = a.x + p - b.x - u, ny = a.y + q - b.y - v, d = Math.hypot(nx, ny); const C = d - a.r - b.r; if (C > 0) return; if (d < 1e-5) { nx = 0; ny = 1; d = 1; } nx /= d; ny /= d; if (a.leg || b.leg || (!a.land || !b.land)) { if (a.land) this.touch(b); if (b.land) this.touch(a); }
    const rx = p - nx * a.r, ry = q - ny * a.r, sx = u + nx * b.r, sy = v + ny * b.r, ca = rx * ny - ry * nx, cb = sx * ny - sy * nx; const ia = a.im * (a.lite ? 3 : 1), ib = b.im * (b.lite ? 3 : 1); const wa = ia + ca * ca * a.ii, wb = ib + cb * cb * b.ii, l = Math.min(-C, .035) / (wa + wb) * .92; const vn = ((a.vx - a.w * ry) - (b.vx - b.w * sy)) * nx + ((a.vy + a.w * rx) - (b.vy + b.w * sx)) * ny;
    a.x += nx * l * ia; a.y += ny * l * ia; a.a += ca * l * a.ii; b.x -= nx * l * ib; b.y -= ny * l * ib; b.a -= cb * l * b.ii;
    const tx = -ny, ty = nx, ta = rx * ty - ry * tx, tb = sx * ty - sy * tx; const dx = (a.x - a.px - (a.a - a.pa) * ry) - (b.x - b.px - (b.a - b.pa) * sy), dy = (a.y - a.py + (a.a - a.pa) * rx) - (b.y - b.py + (b.a - b.pa) * sx); const dt = dx * tx + dy * ty, W = ia + ta * ta * a.ii + ib + tb * tb * b.ii; let f = -dt / W; const lim = this.mu * l; f = clamp(f, -lim, lim); a.x += tx * f * ia; a.y += ty * f * ia; a.a += ta * f * a.ii; b.x -= tx * f * ib; b.y -= ty * f * ib; b.a -= tb * f * b.ii;
    if (vn < -3.2) { const e = (-vn * (1 + this.e) - 0) / (ia + ib) * this.e; (this.C ||= []).push(() => { a.vx += nx * e * ia; a.vy += ny * e * ia; b.vx -= nx * e * ib; b.vy -= ny * e * ib; }); if (vn < -5.5 && this.t - (a.hitT || 0) > .12) { a.hitT = b.hitT = this.t; this.emit('hit', { a, b, v: -vn, x: a.x - nx * a.r, y: a.y - ny * a.r }); } }
  }
  touch(b) { if (!b.land) { b.land = 1; if (b.leg) { b.at = 0; this.emit('hello', { b }); } else this.emit('land', { b }); } }
  wall(b) { const [ux, uy] = b.hl ? this.seg(b) : [0, 0]; for (const s of b.hl ? [1, -1] : [0]) { const px = ux * s, py = uy * s; this.plane(b, px, py, 0, 1, b.y + py - b.r); this.plane(b, px, py, 1, 0, b.x + px - b.r + this.hw); this.plane(b, px, py, -1, 0, this.hw - b.x - px - b.r); } }
  plane(b, px, py, nx, ny, C) { if (C > 0) return; if (ny) this.touch(b); const rx = px - nx * b.r, ry = py - ny * b.r, c = rx * ny - ry * nx, w = b.im + c * c * b.ii, l = Math.min(-C, .035) / w; const vn = (b.vx - b.w * ry) * nx + (b.vy + b.w * rx) * ny; b.x += nx * l * b.im; b.y += ny * l * b.im; b.a += c * l * b.ii; const tx = -ny, ty = nx, t = rx * ty - ry * tx, dx = b.x - b.px - (b.a - b.pa) * ry, dy = b.y - b.py + (b.a - b.pa) * rx, W = b.im + t * t * b.ii, lim = this.mu * l; const f = clamp(-(dx * tx + dy * ty) / W, -lim, lim); b.x += tx * f * b.im; b.y += ty * f * b.im; b.a += t * f * b.ii; if (vn < -3.2) { const e = -vn * this.e; (this.C ||= []).push(() => { b.vx += nx * e; b.vy += ny * e; }); if (vn < -5.5 && this.t - (b.hitT || 0) > .12) { b.hitT = this.t; this.emit('hit', { a: b, b: null, v: -vn, x: b.x - nx * b.r, y: b.y - ny * b.r }); } } }
  step(dt) { this.acc = Math.min(this.acc + dt * this.slow, .1); while (this.acc >= DT) { this.acc -= DT; this.step1(); if (this.over) break; } }
}
