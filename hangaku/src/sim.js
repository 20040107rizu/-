// The sales floor, sixty seconds long. Pure logic: no drawing, no sound, everything it does is told through `out` events.
import { rng, clamp, lerp } from './rng.js'; import { ITEMS, STORES, GUNS, ONES } from './data.js';
export const STEP = 1 / 120, HW = 3.4, ROWS = [2.66, .94, -.78, -2.50], TIME = 60;
export const NEAR = .24, GOOD = .56; // how far from the middle still counts (0 = centre, 1 = edge)
let uid = 1;
export class Sim {
  constructor({ seed = 1, store = 'honten', gun = 'tegaru', size = {}, rule = null, tut = false } = {}) {
    this.deck = []; this.ev = null; this.fever = 0; this.r = rng(seed); this.store = { ...STORES[store], ...(rule || {}), id: store }; this.sp = STORES[store].sp * (rule?.sp || 1); this.gun = GUNS[gun]; this.core = this.gun.core * (rule?.core || 1); this.mul = this.gun.mul * (rule?.mul || 1); this.size = size; this.tut = tut;
    this.t = 0; this.left = TIME; this.items = []; this.cust = []; this.boss = null; this.out = []; this.score = 0; this.combo = 0; this.roll = this.gun.roll; this.load = 0; this.cool = 0; this.gauge = 0; this.fever = 0; this.ev = null; this.over = false; this.hold = 0; this.still = 0; this.shield = 0;
    this.s = { hits: 0, cen: 0, miss: 0, teika: 0, dbl: 0, boss: 0, lost: 0, save: 0, maxCombo: 0, fever: 0, sushi: 0, sushiN: 0, wagyu: 0, wagyuN: 0, wagyuAll: 0, gold: 0, zk: {}, top: null, bad: 0, shots: 0, snipe: 0 };
    this.rows = ROWS.map((y, i) => ({ y, d: i % 2 ? -1 : 1, v: [1.0, 1.22, 1.08, 1.3][i] * this.sp, next: i % 2 ? -HW - 1 : HW + 1, k: 1 })); for (const [i, R] of this.rows.entries()) { let x = -HW + .3; while (x < HW + .4) x = this.put(i, x, true); }
    const ev = this.store.ev.slice(); this.plan = tut ? [] : [[9, ev[0]], [20.5, ev[1]], [31, ev[2]], [41, ev[3]], [50, 'rush']]; this.nextCust = tut ? 99 : 4.5; this.deck = []; this.goldAt = !tut && this.r.chance(.4) ? this.r.range(14, 48) : 999;
  }
  emit(t, o = {}) { this.out.push({ t, ...o }); }
  get pace() { return 1 + this.t / TIME * .45 + (this.ev?.k === 'rush' ? .75 : 0) + (this.ev?.k === 'sushi' ? 1.75 : 0); }
  pick() { if (!this.deck.length) { this.deck = this.store.items.slice(); for (let i = this.deck.length; i-- > 1;) { const j = (this.r() * (i + 1)) | 0; [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]]; } } return this.deck.pop(); }
  make(id, row, x, o = {}) { const z = this.size[id] || { w: 1.7, h: 1.1 }, k = o.k || 1; const it = { uid: uid++, id, row, x, y: ROWS[row] + (o.oy || 0), w: z.w * k, h: z.h * k, k, p: ITEMS[id].p, teika: false, half: false, gold: false, age: 0, vy: 0, dy: 0, ph: this.r() * 6.28, own: 0, gone: 0, ...o }; if (it.gold) it.p = 30000; this.items.push(it); return it; }
  // lays one product so that its near edge starts at x; returns where the next one may start
  put(i, x, first) {
    const e = this.ev?.k, f = this.fever > 0; let id, o = {}, gap = this.r.range(.16, .38);
    if (e === 'sushi') { id = this.r.pick(ONES); gap = .09; o.sushi = 1; o.oy = .29; this.s.sushiN += 2; if (this.r.chance(.05) && !f) o.teika = true; }
    else if (e === 'wagyu' && i !== 1) { id = this.pick(); gap = this.r.range(.9, 1.6); }
    else { id = this.pick(); const q = this.r(); if (!f && !this.tut) { if (q < this.store.teika) o.teika = true; else if (q < this.store.teika + this.store.half) o.half = true; } if (this.tut) gap = .7; if (e === 'rush') gap *= .55; }
    const z = this.size[id] || { w: 1.7 }, w = z.w * (o.k || 1), a = this.make(id, i, x + w / 2, o); if (o.sushi) a.pair = this.make(this.r.pick(ONES), i, x + w / 2, { sushi: 1, oy: -.29 }); return x + w + gap;
  }
  step(dt) {
    if (this.over) return; this.t += dt; this.left = Math.max(0, TIME - this.t); this.cool -= dt; this.still += dt; if (this.load > 0 && (this.load -= dt) <= 0) { this.roll = this.gun.roll; this.emit('loaded'); }
    if (this.fever > 0 && (this.fever -= dt) <= 0) { this.fever = 0; this.emit('feverEnd'); for (const i of this.items) if (i.was) { i.teika = true; i.was = 0; } }
    // the evening's programme
    if (this.ev && this.ev.k !== 'rush' && this.plan[0]?.[1] === 'rush' && this.t >= 50) this.stop();
    if (this.plan.length && this.t >= this.plan[0][0] && !(this.ev && this.ev.k !== 'rush')) this.start(this.plan.shift()[1]); if (this.ev) { this.ev.t += dt; this.event(dt); }
    if (this.t > this.goldAt && !this.ev) { this.goldAt = 999; const i = 1, d = this.rows[i].d; this.make('makunouchi', i, d > 0 ? -HW - 1.2 : HW + 1.2, { gold: true, fly: d * 3.1, k: 1.05 }); this.emit('gold'); }
    const jerk = this.store.jerk ? (Math.sin(this.t * 1.9) > -.25 ? 1.35 : .08) : 1;
    for (const [i, R] of this.rows.entries()) { R.k = lerp(R.k, jerk, 1 - Math.exp(-9 * dt)); const m = R.d * R.v * this.pace * R.k * (this.ev?.k === 'wagyu' ? .55 : 1); R.m = m; let edge = R.d > 0 ? 99 : -99;
      // a sold product leaves a hole, and the ones behind hurry up to close it, so there is always something to aim at
      const Q = this.ev?.k === 'wagyu' ? [] : this.items.filter((it) => it.row === i && !it.free && it.fly === undefined && !it.sushi).sort((a, b) => (b.x - a.x) * R.d); for (let j = 1; j < Q.length; j++) { const g = Math.abs(Q[j - 1].x - Q[j].x) - (Q[j - 1].w + Q[j].w) / 2; Q[j].hurry = lerp(Q[j].hurry || 0, clamp((g - .42) * 5, 0, 3.4), 1 - Math.exp(-10 * dt)); } if (Q[0]) Q[0].hurry = 0;
      for (const it of this.items) if (it.row === i && !it.free) { it.x += (it.fly ?? m + R.d * (it.hurry || 0) * (R.k > .5 ? 1 : R.k)) * dt; if (it.fly === undefined) edge = R.d > 0 ? Math.min(edge, it.x - it.w / 2) : Math.max(edge, it.x + it.w / 2); }
      if (Math.abs(edge) > 50) edge = R.d > 0 ? -HW + .2 : HW - .2; const stop = this.ev?.k === 'wagyu' && i === 1;
      if (!stop) { if (R.d > 0 && edge > -HW - .1) { this.lead(i, (w) => Math.min(edge - this.gapNow(), -HW - .15) - w / 2); } if (R.d < 0 && edge < HW + .1) { this.lead(i, (w) => Math.max(edge + this.gapNow(), HW + .15) + w / 2); } } }
    for (const it of this.items) { it.age += dt; it.own = Math.max(0, it.own - dt); if (it.out > 0 && (it.out -= dt) <= 0) it.gone = 1; if (it.sell && !it.out && !it.want && this.t > it.sell) it.out = .26; it.dy = this.store.float ? Math.sin(this.t * 1.7 + it.ph) * .17 : 0; it.y = ROWS[it.row] + it.dy + (it.oy || 0); }
    this.items = this.items.filter((it) => !it.gone && Math.abs(it.x) < HW + 3.2 && !(it.fly !== undefined && it.fly * it.x > 0 && Math.abs(it.x) > HW + 1.6));
    this.people(dt); if (this.boss) this.walk(dt);
    if (this.left <= 0) { this.over = true; this.s.max = this.s.maxCombo; this.emit('end'); }
  }
  lead(i, f) { const n = this.items.length; this.put(i, 0); const a = this.items[n]; a.x = f(a.w); if (a.pair) { a.pair.x = a.x; a.pair = null; } }
  gapNow() { const e = this.ev?.k; return e === 'sushi' ? .10 : e === 'wagyu' ? this.r.range(.9, 1.6) : this.r.range(.16, .38) * (e === 'rush' ? .55 : 1) + (this.tut ? .5 : 0); }
  start(k) {
    this.ev = { k, t: 0, len: { sushi: 8.2, boss: 9, wagyu: 8.5, horde: 8, rush: 99 }[k], n: 0 }; this.emit('event', { k });
    if (k === 'boss') this.boss = { x: this.r.chance(.5) ? -HW - 1 : HW + 1, row: ROWS.length - 1, vx: 0, st: 'in', t: 0, hit: 0, say: 0, y: ROWS[ROWS.length - 1] }; if (k === 'sushi') { this.s.sushiN = 0; this.s.sushi = 0; } if (k === 'wagyu') { this.s.wagyuN = 0; this.s.wagyu = 0; for (const i of this.items) if (i.row === 1 && !i.gold) i.fly = Math.sign(i.x || 1) * 5; } if (k === 'horde') this.nextCust = .4; if (k === 'rush') this.nextCust = Math.min(this.nextCust, .5);
  }
  stop() { const k = this.ev.k; if (k === 'wagyu' && this.s.wagyuN && this.s.wagyu >= this.s.wagyuN) { this.s.wagyuAll++; const b = 20000; this.score += b; this.emit('bonus', { n: '和牛 完全制圧', v: b }); } if (k === 'sushi') { this.s.sushiBest = Math.max(this.s.sushiBest || 0, this.s.sushi); const b = this.s.sushi * 200; if (b) { this.score += b; this.emit('bonus', { n: `寿司 ${this.s.sushi}貫`, v: b }); } } this.emit('eventEnd', { k }); this.ev = null; this.nextCust = Math.max(this.nextCust, 2); }
  event(dt) {
    const e = this.ev; if (e.k === 'wagyu') { if (e.n < 4 && e.t > e.n * 1.75 + .5 && !this.items.some((i) => i.wag && !i.half)) { const s = e.n % 2 ? 1 : -1; const it = this.make('wagyu', 1, s * this.r.range(.2, 1), { k: 1.28, wag: 1, free: 1, drop: 1 }); e.n++; this.s.wagyuN++; this.emit('wagyu', { it }); this.come(it, lerp(1.9, 1.35, e.n / 4)); } if (e.n >= 4 && !this.items.some((i) => i.wag)) return this.stop(); }
    if (e.t > e.len && e.k !== 'boss') return this.stop(); if (e.k === 'boss' && !this.boss) this.stop();
  }
  // ---- customers: they pop up behind a product and take it when the ring closes
  come(it, T) { const c = { uid: uid++, it, x: it.x, row: it.row, t: 0, T, st: 'want', who: this.r.pick(['oba', 'oji', 'waka', 'oba2']), k: 0 }; this.cust.push(c); it.want = c; this.emit('cust', { c }); return c; }
  people(dt) {
    this.nextCust -= dt; const h = this.ev?.k === 'horde', ru = this.ev?.k === 'rush'; const cap = h ? 7 : ru ? 4 : this.t > 25 ? 3 : this.t > 12 ? 2 : 1;
    if (this.nextCust <= 0 && !['wagyu', 'sushi'].includes(this.ev?.k) && this.cust.filter((c) => c.st === 'want').length < cap) { const L = this.items.filter((i) => !i.want && !i.half && !i.teika && !i.gold && i.fly === undefined && Math.abs(i.x) < HW - .5 && !this.cust.some((c) => c.row === i.row && Math.abs(c.x - i.x) < 1.2)); if (L.length) { const it = this.r.pick(L); this.come(it, h ? this.r.range(1.5, 2.1) : ru ? 1.5 : lerp(3, 2, this.t / TIME)); } this.nextCust = (h ? .42 : ru ? .8 : lerp(4.6, 2.4, this.t / TIME) * this.r.range(.7, 1.3)) / (this.store.cust || 1); }
    for (const c of this.cust) { c.t += dt; if (c.st === 'want') { c.x = c.it.x; if (c.it.gone) c.st = 'bye'; else if (c.it.half && this.t - (c.it.hitT ?? 0) > .30 && c.t > .3) { this.take(c, true); } else if (!c.it.half && c.t >= c.T) this.take(c, false); else if (Math.abs(c.it.x) > HW + .7) { c.it.want = null; c.st = 'bye'; c.t = 0; } } }
    this.cust = this.cust.filter((c) => c.st === 'want' || c.t < 1.1);
  }
  take(c, ok) { const it = c.it; it.gone = 1; c.st = ok ? 'get' : 'steal'; c.t = 0; c.id = it.id; c.half = it.half; if (ok) { const v = Math.round((it.wag ? 6000 : 300 + it.p * .25) * this.cm() / 10) * 10; this.score += v; this.s.save++; if (it.wag) this.s.wagyu++; this.emit('sold', { c, it, v }); } else { this.s.lost++; this.break(); this.emit('stolen', { c, it }); } }
  // ---- the manager
  walk(dt) {
    const b = this.boss; b.t += dt; b.say -= dt; if (b.hit > 0) b.hit -= dt; const T = this.ev?.k === 'boss' ? this.ev : { t: 99, len: 9 };
    if (b.st === 'in' || b.st === 'walk') { b.goal ??= this.r.range(-1.8, 1.8); const d = b.goal - b.x; b.vx = lerp(b.vx, clamp(d * 2.2, -1.7, 1.7) * this.sp, 1 - Math.exp(-5 * dt)); if (Math.abs(d) < .12) { b.st = 'look'; b.t = 0; b.wait = this.r.range(.35, 1.0); b.vx = 0; } } else if (b.st === 'look') { b.vx = 0; if (b.t > b.wait) { if (T.t > T.len) { b.st = 'out'; b.goal = b.x > 0 ? HW + 1.6 : -HW - 1.6; } else { b.st = 'walk'; if (this.r.chance(.45)) { b.row = this.r.pick(ROWS.map((_, r) => r).filter((r) => Math.abs(r - b.row) === 1)); this.emit('bossRow', { b }); } b.goal = clamp(b.x + this.r.pick([-1, 1]) * this.r.range(1, 2.8), -2.5, 2.5); } } } else if (b.st === 'out') { b.vx = Math.sign(b.goal) * 2.4; if (Math.abs(b.x) > HW + 1.4) { this.boss = null; this.emit('bossOut'); return; } }
    b.x += b.vx * dt * (b.hit > 0 ? .2 : 1); b.y = lerp(b.y, ROWS[b.row], 1 - Math.exp(-8 * dt)); if (T.t > T.len && b.st !== 'out') { b.st = 'out'; b.goal = b.x > 0 ? HW + 1.6 : -HW - 1.6; }
  }
  bossHit(x, y) { const b = this.boss; if (!b) return false; const dx = x - b.x, dy = y - (b.y + .55); return (Math.abs(dx) < .40 && dy > -1.0 && dy < .35) || Math.hypot(dx / .42, (dy - .62) / .5) < 1; }
  // ---- shooting
  cm() { return 1 + Math.min(this.combo, 60) * .05; }
  q(it, x, y) { return Math.hypot((x - it.x) / (it.w / 2), (y - it.y) / (it.h / 2)); }
  inside(it, x, y, m = 1.02) { return Math.abs(x - it.x) < it.w / 2 * m && Math.abs(y - it.y) < it.h / 2 * m; }
  at(x, y, sweep) { let best = null, bq = 9; for (const it of this.items) if (!it.gone && !it.out && this.inside(it, x, y)) { const q = this.q(it, x, y) - (it.gold ? 1 : 0); if (q < bq) { bq = q; best = it; } } return best; }
  break() { if (this.combo > 2) this.emit('break', { n: this.combo }); this.combo = 0; }
  spend() { if (this.fever > 0) return; if (--this.roll <= 0) { this.load = this.gun.load; this.emit('reload'); } }
  ready() { return !this.over && this.load <= 0 && this.cool <= 0; }
  // one trigger pull at a point. kind: 'tap' (released) or 'sweep' (dragging across)
  fire(x, y, kind = 'tap', it = undefined) {
    if (this.over) return null; if (this.load > 0) { this.emit('dry'); return null; } if (this.cool > 0) return null; this.cool = kind === 'sweep' ? 1 / this.gun.rate : .07; this.s.shots++; this.spend(); const aim = kind === 'tap' ? this.still : 0;
    if (this.bossHit(x, y)) return this.shotBoss(x, y); it = it === undefined ? this.at(x, y) : it; if (!it) { this.s.miss++; this.break(); this.emit('miss', { x, y }); return 'miss'; }
    const r = this.stick(it, x, y, aim); if (this.gun.wide) for (const o of this.items) if (o !== it && !o.gone && !o.out && !o.half && Math.abs(o.x - it.x) < 2.1 && Math.abs(o.y - it.y) < 2 && Math.abs(o.x) < HW && this.s._w !== this.t) { this.s._w = this.t; this.stick(o, o.x + .2, o.y, 0, true); break; } return r;
  }
  shotBoss(x, y) { const b = this.boss, v = Math.round(5000 * (this.gun.risk || 1) * (1 + this.t / 60)); b.hit = 1.2; this.s.boss++; this.s.bad++; this.score -= v; this.break(); this.gauge = Math.max(0, this.gauge - .4); this.emit('boss', { x, y, v, dx: x - b.x, dy: y - b.y }); return 'boss'; }
  stick(it, x, y, aim = 0, side = false) {
    const q = this.q(it, x, y), dx = x - it.x, dy = y - it.y; it.mine = 1;
    if (it.half) { const v = Math.round(it.p * .25 * 2 * (this.gun.risk || 1)); it.quarter = 1; it.own = 1.2; this.score -= v; this.s.dbl++; this.s.bad++; this.break(); this.emit('double', { it, x, y, dx, dy, v }); return 'double'; }
    if (it.teika && !this.fever) { const v = Math.round(it.p * (this.gun.risk || 1)); it.half = 1; it.own = 1.2; it.wrong = 1; it.hitT = this.t; this.score -= v; this.s.teika++; this.s.bad++; this.break(); this.emit('teika', { it, x, y, dx, dy, v }); return 'teika'; }
    const g = q < NEAR * this.core ? 2 : q < GOOD ? 1 : 0; const snipe = g === 2 && aim > .45; this.combo++; this.s.maxCombo = Math.max(this.s.maxCombo, this.combo); let m = [1, 1.5, 3][g] * (snipe ? 1.5 : 1) * this.cm() * this.mul * (this.fever > 0 ? 2 : 1); if (this.boss && Math.abs(this.boss.x - it.x) < 1.15 && this.boss.row === it.row) { m *= 1.5; this.s.dare = (this.s.dare || 0) + 1; var dare = 1; }
    if (it.gold) m = [1, 1.5, 2][g] * this.mul; const v = Math.round(it.p * .5 * m / 10) * 10; this.score += v; it.half = 1; it.own = 1.3; it.hitT = this.t; if (!this.tut && !it.sushi && !it.wag && this.r.chance(.72)) it.sell = this.t + this.r.range(.9, 1.5); this.s.hits++; if (g === 2) this.s.cen++; if (snipe) this.s.snipe++; if (it.sushi) this.s.sushi++; if (it.gold) this.s.gold++; else this.s.zk[it.id] = Math.max(this.s.zk[it.id] || 0, v); if (!this.s.top || v > this.s.top.v) this.s.top = { id: it.id, v, gold: it.gold };
    if (this.fever <= 0) { this.gauge += (it.sushi ? .011 : .020) + g * (it.sushi ? .006 : .012); if (this.gauge >= 1) { this.gauge = 0; this.fever = 7; this.s.fever++; for (const o of this.items) if (o.teika && !o.half) { o.teika = false; o.was = 1; } this.emit('fever'); } }
    this.emit('hit', { it, x, y, dx, dy, g, v, q, snipe, dare, combo: this.combo, want: !!it.want, side }); return 'hit';
  }
  // dragging: every product the sight crosses is stuck at the moment the sight is closest to its middle
  sweep(x, y) { this.still = 0; if (this.over) return; if (this.bossHit(x, y)) { if (!(this.bossGrace > this.t)) { if (this.ready()) { this.bossGrace = this.t + 1.2; this.fire(x, y, 'sweep', null); } } return; } for (const it of this.items) { if (it.gone || it.mine || it.out) continue; if (!this.inside(it, x, y)) { if (it.trk) { const k = it.trk; it.trk = null; if (!k.done && this.ready() && !(it.half && !k.t)) { this.fire(it.x + k.dx, it.y + k.dy, 'sweep', it); } } continue; } const q = this.q(it, x, y), k = (it.trk ||= { q: 9 }); if (k.done) continue; if (q < k.q) { k.q = q; k.dx = x - it.x; k.dy = y - it.y; k.t = this.t; } if ((q > k.q + .10 || k.q < NEAR * .55) && this.ready()) { k.done = 1; this.fire(it.x + k.dx, it.y + k.dy, 'sweep', it); } } }
  lift() { for (const it of this.items) it.trk = null; }
}
