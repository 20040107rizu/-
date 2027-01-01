// Pure game simulation: no rendering, no audio, deterministic for a given seed + inputs.
import { Track, ZONE_LEN } from './track.js';
import { rng, clamp, lerp, damp } from './rng.js';

export const STEP = 1 / 120;
export const PLATES = [
  { id: 'shiro', name: '白皿', min: 30, fresh: 2.5, gauge: 2 },
  { id: 'ao', name: '青皿', min: 170, fresh: 5, gauge: 4 },
  { id: 'aka', name: '赤皿', min: 420, fresh: 8, gauge: 7 },
  { id: 'kuro', name: '黒皿', min: 950, fresh: 12, gauge: 10 },
  { id: 'kin', name: '金皿', min: 1900, fresh: 18, gauge: 15 },
];
export const RARES = ['tuna', 'shinkansen', 'blackout'];
const FEVER_TIME = 12.3; // overwritten by the music engine so that it is exactly 8 bars

export class Sim {
  constructor({ seed = 1, mod = {}, neta = {}, rarePity = 0, feverTime = FEVER_TIME } = {}) {
    this.seed = seed; this.mod = mod;
    this.neta = { grip: 1, turn: 1, dry: 1, score: 1, ...neta };
    this.track = new Track(seed, mod);
    this.r = rng(seed ^ 0x51ab);
    this.feverTime = feverTime;
    this.t = 0;
    this.s = 14; this.d = 0; this.phi = 0; this.om = 0; this.v = 30; this.boost = 6;
    this.beta = 0; this.betaV = 0;            // visual drift angle
    this.hold = false; this.drift = null; this.dir = this.track.curves[0].dir;
    this.ci = 0;                              // current/next curve index
    this.score = 0; this.combo = 0; this.comboT = 0; this.maxCombo = 0;
    this.fresh = 100; this.gauge = 0; this.gauge0 = 0;
    this.fever = 0; this.feverReady = false; this.feverCount = 0;
    this.teeter = 0; this.teeterSide = 0; this.edgeT = 0;
    this.timeScale = 1;
    this.rare = null; this.rarePity = rarePity; this.nextRareAt = 330 + this.r.range(0, 160);
    this.zone = this.track.zoneAt(0); this.zoneIdx = 0;
    this.itemI = 0;
    this.over = null;
    this.ev = [];
    this.stats = { plates: [0, 0, 0, 0, 0], ikura: 0, saves: 0, near: 0, bump: 0, best: 0, bestD: 0, rare: [], driftT: 0, flips: 0, wasabi: 0, longest: 0 };
    this.track.ensure(420);
  }
  emit(t, o = {}) { o.t = t; this.ev.push(o); }
  drain() { const e = this.ev; this.ev = []; return e; }
  get dist() { return this.s - 14; }
  get halfW() { return this.track.W(this.s); }

  startFever() {
    this.feverReady = false; this.gauge = this.gauge0 = 0; this.fever = this.feverTime; this.feverCount++;
    this.teeter = 0;
    this.emit('fever');
  }

  update(dt, hold) {
    // `dt` is real time; slow motion is part of the rules (it gives time to save a teeter).
    if (this.over) return;
    this.timeScale = damp(this.timeScale, this.teeter > 0 ? 0.34 : 1, this.teeter > 0 ? 30 : 9, dt);
    this.step(dt * this.timeScale, dt, hold);
  }

  step(dt, rdt, input) {
    const T = this.track;
    this.t += dt;
    T.ensure(this.s + 420);
    const w = T.W(this.s);

    // --- where are we, and which way does the player want to go? ----------
    while (this.ci < T.curves.length - 1 && T.curves[this.ci].s1 - this.v * 0.1 < this.s) this.ci++;
    const c = T.curves[this.ci];
    const inCurve = this.s > c.s0 - this.v * 0.12;
    // `input` is the player's own steering, -1..1 (0 = finger up or centred). `true` means "whichever way the bend goes" (demo, tests).
    const steer = input === true ? c.dir : clamp(+input || 0, -1, 1), hold = steer !== 0, amt = lerp(0.62, 1.12, Math.abs(steer)), want = Math.sign(steer) || this.dir;
    if (want !== this.dir) {
      const old = this.dir; this.dir = want;
      if (this.drift && this.drift.t > 0.25 && want === c.dir && this.flipCi !== this.ci) {
        this.flipCi = this.ci;
        // Kept holding through an S bend: the tail swings to the other side.
        this.drift.flips++; this.stats.flips++; this.bestFlips = Math.max(this.bestFlips || 0, this.drift.flips);
        this.drift.pot += 60 * this.comboMult();
        this.emit('flip', { dir: this.dir, n: this.drift.flips, from: old });
      }
    }

    // --- press / release ---------------------------------------------------
    if (hold && !this.hold) {
      this.drift = { ci: this.ci, t: 0, pot: 0, flips: 0, edge: 0, s0: this.s };
      this.emit('press', { dir: this.dir });
    } else if (!hold && this.hold) {
      this.settle();
      this.emit('release', {});
    }
    this.hold = hold;

    // --- steering ----------------------------------------------------------
    const k = T.K(this.s);
    const sdot = (this.v * Math.cos(this.phi)) / clamp(1 - k * this.d, 0.5, 1.6);
    let target;
    const slip = this.soy > 0 ? 0.6 : 1;
    if (hold) {
      const into = inCurve && this.dir === c.dir, kh = (into ? Math.max(c.k * 1.26, 1 / 60) : 1 / 60) * (input === true ? 1 : amt);
      target = this.dir * this.v * kh * this.neta.turn - this.phi * 1.1;
      const lim = into ? 0.5 : 0.24;       // on a straight, holding only side-steps
      if (this.phi * this.dir > lim) target = Math.min(this.dir * target, k * sdot * this.dir) * this.dir;
    } else {
      target = k * sdot * 0.36 - this.phi * (Math.abs(k) > 0.004 ? 1.7 : 4.4) * this.neta.grip * slip;
    }
    this.om = damp(this.om, target, hold ? 17 : 14, dt);
    this.phi = clamp(this.phi + (this.om - k * sdot) * dt, -0.95, 0.95);
    this.s += sdot * dt;
    this.d += this.v * Math.sin(this.phi) * dt;

    // --- speed ---------------------------------------------------------------
    const D = T.diff(this.s);
    const base = lerp(30, 35, D) + (this.fever > 0 ? 7 : 0) + (this.rare?.type === 'shinkansen' ? 5 : 0);
    this.boost = damp(this.boost, 0, 1.15, dt);
    this.v = damp(this.v, base + this.boost - (hold ? 1.6 : 0), 4, dt);

    // --- visual drift angle (spring, overshoots on release) ------------------
    const bt = hold ? this.dir * (inCurve && this.dir === c.dir ? 0.86 : 0.55) * (input === true ? 1 : amt) : 0;
    this.betaV += ((bt - this.beta) * (hold ? 95 : 130) - this.betaV * (hold ? 13 : 12)) * dt;
    this.beta += this.betaV * dt;

    // --- drift score ---------------------------------------------------------
    const e = w - Math.abs(this.d);
    this.edgeMul = e < 1.0 ? 3 : e < 2.0 ? 2 : 1;
    const strength = Math.min(1.6, Math.abs(k) * 34);
    if (this.drift) {
      const q = this.drift;
      q.t += dt; this.stats.driftT += dt; this.stats.longest = Math.max(this.stats.longest, q.t);
      if (strength > 0.12 && k * this.dir > 0) {      // only sliding into the bend fills a plate
        const gain = 84 * (this.v / 30) * strength * this.edgeMul * (1 + q.t * 0.55) * this.scoreMul();
        q.pot += gain * dt;
        if (this.edgeMul > 1) { q.edge += dt * (this.edgeMul - 1); this.gauge += dt * 1.8 * (this.edgeMul - 1); }
        const tier = this.tierOf(q.pot);
        if (tier > (q.tier ?? -1)) { q.tier = tier; this.emit('tier', { tier }); }
      }
      this.comboT = 3.2;
    } else if (this.combo > 0) {
      this.comboT -= dt;
      if (this.comboT <= 0) { this.emit('comboEnd', { n: this.combo }); this.combo = 0; }
    }
    this.strength = strength;

    // --- freshness -----------------------------------------------------------
    if (this.demo) this.fresh = 100;
    else if (this.fever <= 0) {
      const rate = (4.6 + 8.6 * clamp(this.t / 80, 0, 4)) * this.neta.dry * (this.mod.dry || 1);
      const was = this.fresh;
      this.fresh -= rate * dt * (0.78 + 0.22 * clamp(this.t / 45, 0, 1));   // the first minute forgives
      if (was > 27 && this.fresh <= 27) this.emit('pinch');
      if (was <= 36 && this.fresh > 36) this.emit('pinchEnd');
      if (this.fresh <= 0) return this.end('dry');
    }

    // --- fever ----------------------------------------------------------------
    if (this.fever > 0) {
      this.fever -= dt;
      if (this.fever <= 0) { this.fever = 0; this.fresh = Math.max(this.fresh, 45); this.lastFeverEnd = this.t; this.emit('feverEnd'); }
    } else if (this.gauge >= 100 && !this.feverReady) {
      this.gauge = 100; this.feverReady = true; this.emit('feverReady'); // the music engine starts it on a bar line
    }
    // Every fever makes the next one harder to earn.
    if (this.gauge > this.gauge0) this.gauge = this.gauge0 + (this.gauge - this.gauge0) / (1 + 0.5 * this.feverCount);
    this.gauge0 = this.gauge = Math.min(this.gauge, 100);

    this.edges(w, dt, rdt);
    if (this.over) return;
    if (this.demo) { this.gauge = 0; return this.zones(); }
    this.things(dt);
    if (this.over) return;
    this.rares(dt);

    this.zones();
  }
  zones() {
    const T = this.track, zi = Math.floor(this.s / ZONE_LEN);
    if (zi !== this.zoneIdx) { this.zoneIdx = zi; this.zone = T.zoneAt(this.s); this.emit('zone', { zone: this.zone, n: zi }); }
  }

  comboMult() { return 1 + 0.12 * Math.min(this.combo, 25); }
  scoreMul() {
    return this.comboMult() * this.neta.score * (this.fever > 0 ? 3 : 1) * (this.rare?.type === 'tuna' ? 3 : this.rare ? 2 : 1);
  }
  tierOf(p) { let t = -1; for (let i = 0; i < PLATES.length; i++) if (p >= PLATES[i].min) t = i; return t; }

  settle() {
    const q = this.drift; this.drift = null;
    if (!q) return;
    const tier = this.tierOf(q.pot);
    if (tier < 0) return;
    // One bend, one plate: chopping a bend into crumbs earns pocket money, not a streak.
    const again = q.ci === this.plateCi, k = again ? 0.3 : 1; this.plateCi = q.ci; this.comboT = 3.2;
    if (!again) { this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo); }
    const pts = Math.round(q.pot * k / 10) * 10;
    this.score += pts;
    this.stats.plates[tier]++;
    this.stats.best = Math.max(this.stats.best, pts);
    const back = this.refresh(PLATES[tier].fresh * k);
    this.gauge += PLATES[tier].gauge * k;
    this.boost += (3 + tier * 2.4) * k;
    this.emit('plate', { tier, pts, combo: this.combo, flips: q.flips, t: q.t, again, back });
  }
  refresh(n) { const was = this.fresh; this.fresh = Math.min(100, was + n); return this.fresh - was; }   // what really came back

  edges(w, dt, rdt) {
    const a = Math.abs(this.d), side = Math.sign(this.d);
    if (this.demo || this.safe || this.s < this.track.curves[0].s0 + 4) {        // rolling start and first lesson: nobody falls yet
      const lim = w * 0.62; if (a > lim) { this.d = side * lim; if (this.phi * side > 0) this.phi *= 0.8; }
      return;
    }
    if (this.fever > 0) {
      const lim = w - 0.25;
      if (a > lim) {
        this.d = side * lim;
        if (this.phi * side > 0) { const f = Math.abs(this.phi); this.phi = -side * Math.min(0.22, f * 0.5); this.om *= 0.3; if (f > 0.06) this.emit('rail', { side, f }); }
      }
      return;
    }
    if (a > w) {
      if (this.teeter <= 0) { this.teeterSide = side; this.emit('teeter', { side }); }
      this.teeter += rdt;
      // Outside the lane the plate rail gives a last bit of bite.
      if (a > w + 1.25) return this.end(side === this.track.curves[this.ci].dir ? 'inside' : 'outside');
    } else if (this.teeter > 0 && a < w - 0.15) {
      this.teeter = 0; this.stats.saves++;
      const back = this.refresh(7); this.gauge += 10;
      const pts = Math.round(200 * this.scoreMul() / 10) * 10; this.score += pts;
      this.emit('save', { pts, back });
    }
  }

  things(dt) {
    const T = this.track, items = T.items;
    while (this.itemI < items.length && items[this.itemI].s < this.s - 14) this.itemI++;
    for (let i = this.itemI; i < items.length; i++) {
      const it = items[i];
      if (it.s > this.s + 95) { if (it.type !== 'traffic') break; else continue; }
      const ds = it.s - this.s;
      if (it.type === 'ikura') {
        if (it.got || Math.abs(ds) > 2.6) continue;
        const reach = this.fever > 0 || this.neta.magnet ? 3.4 : 1.75;
        if (Math.abs(it.d - this.d) < reach) {
          it.got = true; this.stats.ikura++; this.fresh = Math.min(100, this.fresh + 0.4); this.gauge += 0.85;
          const pts = Math.round(10 * this.scoreMul()); this.score += pts;
          this.ikuraChain = this.t - (this.ikuraT ?? -9) < 0.6 ? (this.ikuraChain || 0) + 1 : 0; this.ikuraT = this.t;
          this.emit('ikura', { id: it.id, chain: this.ikuraChain, pts });
        }
      } else if (it.type === 'wasabi') {
        if (!it.got && Math.abs(ds) < 2 && Math.abs(it.d - this.d) < 2.4) {
          it.got = true; this.stats.wasabi++; this.boost += 17; const back = this.refresh(9); this.gauge += 8;
          this.emit('wasabi', { id: it.id, back });
        }
      } else if (it.type === 'hashi') this.hashi(it, ds);
      else if (it.type === 'traffic') this.traffic(it, ds, dt);
    }
  }
  openSide(s, room = 3.1) {
    // Lateral spot for a hazard so that "hold" (towards the next curve) or "wait" always gets past it.
    const T = this.track, w = T.W(s), dir = T.curves[T.curveAt(s, this.ci)].dir;
    return w - dir * this.d > room ? this.d : -dir * w * 0.38;
  }
  hashi(it, ds) {
    const eta = ds / this.v;
    if (!it.st && eta < 1.55) { it.st = 1; it.d = clamp(this.openSide(it.s), -this.track.W(it.s) + 1, this.track.W(it.s) - 1); it.t0 = this.t; this.emit('hashiWarn', { id: it.id, d: it.d }); }
    if (it.st === 1 && eta < 0.42) { it.st = 2; it.t1 = this.t; this.emit('hashiStab', { id: it.id, d: it.d }); }
    if (it.st === 2 && !it.done && ds < 1.1 && ds > -1.4) {
      const g = Math.abs(it.d - this.d);
      if (g < 1.35) {
        it.done = true;
        if (this.fever > 0) { it.st = 3; this.bonus('smash', 250, 6); } else return this.end('hashi');
      }
    }
    if (it.st === 2 && !it.done && ds < -1.4) {
      it.done = true;
      if (Math.abs(it.d - this.d) < 3.3) this.near('hashi');
    }
  }
  traffic(it, ds, dt) {
    if (it.d === null) {
      if (ds > 85) return;
      const T = this.track, w = T.W(it.s), dir = T.curves[T.curveAt(it.s, this.ci)].dir;
      it.d = this.r.chance(0.55) ? clamp(this.openSide(it.s), -w + 1.4, w - 1.4) : -dir * w * 0.45;
      it.v = 9; it.s0 = it.s;
    }
    if (it.hit) return;
    if (ds < 85) it.s += it.v * dt;
    if (!it.done && Math.abs(ds) < 2.5) {
      const g = Math.abs(it.d - this.d);
      if (g < 1.95) {
        it.done = it.hit = true; it.hitT = this.t;
        if (this.fever > 0) return this.bonus('smash', 250, 6, { id: it.id });
        this.stats.bump++;
        const lost = this.drift?.pot || 0; if (this.drift) { this.drift.pot = 0; this.drift.tier = -1; }
        this.combo = 0; this.fresh -= 20; this.v *= 0.55; this.boost = 0;
        this.phi = clamp((Math.sign(this.d - it.d) || 1) * 0.2, -0.3, 0.3);
        this.emit('bump', { id: it.id, kind: it.kind, lost });
        if (this.fresh <= 0) this.end('bump');
      }
    }
    if (!it.done && ds < -2.5) { it.done = true; if (Math.abs(it.d - this.d) < 3.6) this.near('traffic'); }
  }
  near(kind) {
    this.stats.near++; const back = this.refresh(6);
    this.bonus('near', 120, 5, { kind, back });
  }
  bonus(t, base, g, o = {}) {
    const pts = Math.round(base * this.scoreMul() / 10) * 10; this.score += pts; this.gauge += g;
    this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo); this.comboT = 3.2;
    this.emit(t, { ...o, pts, combo: this.combo });
  }

  rares(dt) {
    if (this.rare) {
      this.rare.left -= dt;
      if (this.rare.type === 'tuna' && (this.rare.rain -= dt) < 0) {
        this.rare.rain = 0.09;
        const s = this.s + 46 + this.r.range(0, 10), w = this.track.W(s);
        // keep items sorted enough: scan window tolerates small disorder
        const it = { type: 'ikura', s, d: this.r.range(-w, w) * 0.85, rain: true, id: this.track.items.length };
        let i = this.track.items.length; while (i > this.itemI && this.track.items[i - 1].s > s) i--;
        this.track.items.splice(i, 0, it); this.emit('spawn', { it });
      }
      if (this.rare.left <= 0) { this.emit('rareEnd', { type: this.rare.type }); this.rare = null; }
    } else if (this.s > this.nextRareAt) {
      this.nextRareAt = this.s + 260 + this.r.range(0, 160);
      const p = (this.mod.rare ? 0.8 : 0.17) + this.rarePity * 0.07;
      if (this.fever <= 0 && !this.feverReady && this.r.chance(p)) {
        this.rarePity = 0;
        const type = this.r.weighted([['tuna', 1], ['shinkansen', 1.3], ['blackout', 1.1]]);
        this.rare = { type, left: type === 'tuna' ? 11 : 9, rain: 1.2 };
        this.stats.rare.push(type);
        this.emit('rare', { type });
      }
    }
  }

  end(cause) {
    this.over = { cause, t: this.t, s: this.s, d: this.d, zone: this.zone, rare: this.rare?.type || null, dir: this.dir, justFevered: this.feverCount > 0 && this.fever <= 0 };
    this.stats.bestD = Math.floor(this.dist);
    if (this.drift) this.over.lost = Math.round(this.drift.pot);
    this.emit('over', this.over);
  }
}
