// A finger that plays by itself. skill 0 clumsy .. 1 careful
import { clamp } from '../src/rng.js';
export class Bot {
  constructor(g, skill = .6, greed = .8) { this.g = g; this.k = skill; this.gr = greed; this.t = 0; this.react = .42 - .24 * skill; this.goal = null; this.seen = new Map(); }
  step(dt) { const g = this.g; if (g.mode !== 'play') { if (g.stick.on) g.upp(); return; } this.t += dt; const p = g.p, n = g.room.nest; const s = g.stick; const stk = (dx, dz) => { const l = Math.hypot(dx, dz) || 1, k = Math.min(1, l / .16); if (!s.on) g.down(200, 500); s.x = dx / l * k; s.y = dz / l * k; s.still = k > .3 ? 0 : s.still; };
    // threats
    let th = null; for (const a of g.atk) { if (!this.seen.has(a)) this.seen.set(a, a.t + this.react * (.7 + .6 * Math.random()) + (Math.random() > .55 + .45 * this.k ? .5 : 0)); if (a.t < this.seen.get(a) || a.done) continue; const left = a.T - a.t; const wait = a.k === 'roll' ? .5 : .40 + .15 * Math.random() * (1 - this.k); if (left < wait && g.inZone(a)) th = a; }
    if (th) { if (g.onBody()) { if (Math.random() < .5 + .5 * this.k) { const a = th.p ? Math.atan2(p.z - th.p.z, p.x - th.p.x) : Math.random() * 6; s.x = th.p ? Math.cos(a) : 0; s.y = th.p ? Math.sin(a) || .5 : .8; } g.upp(); return; } const a = th.p || p; stk(p.x - a.x + .01, p.z - a.z + .02); s.still = 0; return; }
    for (const c of g.cloud) if (c.t > .3 && Math.hypot(p.x - c.x, p.z - c.z) < c.R + .05 && this.k > .3) { if (g.onBody()) g.upp(); else stk(p.x - c.x, p.z - c.z + .01); return; }
    const limit = .25 + .5 * this.gr, full = g.load > (.35 + .65 * this.gr) || g.clock > g.len - 7 && g.belly > 2;
    if (g.st === 'suck') { s.on = 1; if (full || g.alert > limit + .1 || g.awake && g.greed > .7 || g.greed > 2 + 5 * this.gr) { this.home = full || g.load > .5; this.rest = !this.home && g.alert > limit; g.upp(); } return; } if (g.st === 'land') return; if (g.st === 'hide') { if (g.alert < .15) g.upp(); return; }
    if (g.belly < .3) this.home = 0; if (g.met && g.belly < .3 && !(this.gr > .8 && g.clock < g.len * .7)) this.home = 1;
    if (g.awake || this.rest && g.alert > .22 || this.home || g.belly > g.s.cap * .9) { this.rest = g.alert > .22; const d = Math.hypot(n.x - p.x, n.z - p.z); if (d < .04) { if (s.on) g.upp(); return; } return stk(n.x - p.x, n.z - p.z); }
    // the best vein
    let b = null, m = 1e9; for (const v of g.veins) if (v.p && !v.dead && !v.cv) { const d = Math.hypot(v.p.x - p.x, v.p.z - p.z) - v.st * .01 + (v.a === 'ear' ? .5 : 0) + (v.a === 'nose' ? .2 : 0); if (d < m) { m = d; b = v; } } if (!b) return stk(-p.x, .2 - p.z); const dx = b.p.x - p.x, dz = b.p.z - p.z; if (Math.hypot(dx, dz) < .05 && Math.hypot(g.v.x, g.v.z) < .3) { if (!s.on) g.down(200, 500); s.x = s.y = 0; s.still += 0; } else stk(dx, dz); } }
