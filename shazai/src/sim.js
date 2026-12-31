// The whole game without a single pixel: press conferences, one after another, until the company burns down.
// step(dt, hold) moves time; everything the outside needs to show or play is pushed to `ev`.
import { rng, clamp } from './rng.js'; import { ALL, DEPTH, byId } from './scandals.js';
export const TECH = [
  { id: 'dogeza', name: '土下座', need: 0, mul: 2, land: 1.05, line: '床に、すべてを。' }, { id: 'jump', name: 'ジャンピング土下座', need: 5, mul: 2.3, land: 1.35, line: '高さは、反省の高さ。' },
  { id: 'slide', name: 'スライディング土下座', need: 12, mul: 2.4, land: 1.5, line: '遠くから、お詫びします。' }, { id: 'kirimomi', name: 'きりもみ土下座', need: 22, mul: 2.7, land: 1.7, line: '三回転の、誠意。' },
  { id: 'gotai', name: '五体投地', need: 35, mul: 2.6, land: 1.25, line: 'もう、立ちません。' }, { id: 'zanzo', name: '連続残像謝罪', need: 50, mul: 3, land: 1.8, line: '一秒に、百回。' },
  { id: 'mujuryoku', name: '無重力土下座', need: 75, mul: 3.2, land: 2.1, line: '重力にも、謝りたい。' }, { id: 'kami', name: '神・土下座', need: 110, mul: 4, land: 2.0, line: '光あれ。すみません。' } ];
export const RANK = { S: { name: '完璧な謝罪', mul: 3, anger: -20 }, A: { name: '誠意、届く', mul: 1.8, anger: -11 }, B: { name: 'まあまあの謝罪', mul: 1, anger: -3 }, C: { name: '心がこもっていない', mul: .4, anger: 7 }, F: { name: '炎上', mul: 0, anger: 27 } };
const CHAP = [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4]; export const FINALE = 14;
const da0 = (a, n) => (a < 0 ? Math.max(.5, 1 - n * .025) : 1);      // the public forgives less and less
export class Sim {
  constructor({ seed = 1, tech = 'dogeza', seen = {}, voice = null, start = 0 } = {}) {
    this.r = rng(seed); this.tech = TECH.find((t) => t.id === tech) || TECH[0]; this.seen = seen; this.vlen = voice || (() => 1.7); this.ev = []; this.t = 0; this.n = start - 1; this.anger = 30; this.score = 0; this.combo = 0; this.maxCombo = 0; this.fever = 0;
    this.ang = 0; this.vel = 0; this.rel = 0; this.gauge = 0; this.wig = 0; this.bald = false; this.degs = 0; this.best = null; this.counts = { S: 0, A: 0, B: 0, C: 0, F: 0 }; this.log = []; this.used = {}; this.techs = 0; this.phase = 'none'; this.pt = 0; this.cleared = false; this.quirk = null; this.next();
  }
  emit(type, o = {}) { this.ev.push({ type, ...o }); }
  go(p) { this.phase = p; this.pt = 0; }
  get lv() { return this.n; }
  pick() {
    if (this.n === FINALE) return byId.final;
    const ci = this.n < CHAP.length ? CHAP[this.n] : this.r.weighted([[4, 5], [3, 3], [2, 1]]); let L = ALL.filter((s) => s.ci === ci && !s.final && !this.used[s.id]); if (!L.length) { this.used = {}; L = ALL.filter((s) => s.ci === ci && !s.final); }
    if (this.n === 0) L = L.filter((s) => s.k >= 1 && s.k <= 2); else if (this.n < 3) L = L.filter((s) => s.k <= 3);
    if (this.prevK != null) { const M = L.filter((s) => s.k !== this.prevK); if (M.length) L = M; }          // never the same bow twice running
    return this.r.weighted(L.map((s) => [s, this.seen[s.id] ? 1 : 2.4]));
  }
  next() {
    this.n++; const s = this.s = this.pick(); this.used[s.id] = 1; this.prevK = s.k; const d = this.d = DEPTH[s.k], n = this.n, r = this.r;
    this.target = d.deg; this.tol = d.tol * (n < 2 ? 1.35 : n < 5 ? 1.12 : Math.max(n > FINALE ? .14 : .36, 1.05 - (n - 5) * .036)); this.need = d.hold * (n < 2 ? .8 : 1);
    this.gold = n > 2 && !s.final && r.chance(1 / 22); this.fill = 0; this.press = null; this.flying = false; this.off = 0; this.offT = 0; this.over = 0; this.peak = -1; this.tq = null; this.hush = 0; this.evs = []; this.seenEv = []; this.quirk = null;
    // what will go wrong while he is down there
    const p = n < 2 ? 0 : clamp(.35 + n * .05, 0, .92);
    if (n === 2 || r.chance(p)) { let o = r.weighted([['q', 3], ['exec', s.exec ? 3.5 : 0], ['flash', 1.6], ['dark', n > 3 ? .8 : 0]]); if (n === 2) o = s.exec ? 'exec' : 'q'; this.evs.push({ k: o, at: r.range(.25, .55) }); if (n > 8 && r.chance(.35)) this.evs.push({ k: 'q', at: r.range(.7, .85) }); }
    if (s.final) this.evs = [{ k: 'exec', at: .3 }, { k: 'q', at: .7 }];
    this.anger = clamp(this.anger + (n === 0 ? 0 : 3 + Math.min(20, n * .95)), 0, 96);
    this.slateT = n === 0 ? 2.6 : s.final ? 3.4 : Math.max(1.55, 2.15 - n * .04); this.go('slate'); this.emit('slate', { s, n, gold: this.gold });
  }
  startSpeech() {
    const L = this.vlen(this.s.k, this.n), n = this.n, r = this.r; this.stall = n > 4 && r.chance(.3 + Math.min(.3, n * .015)) ? r.range(.35, .7) : 0; this.stallAt = r.range(.35, .55); this.lead = Math.max(L, 1.15); this.cue = this.lead + this.stall; this.go('speech'); this.emit('speech', { len: this.lead, stall: this.stall, at: this.stallAt * this.lead, k: this.s.k });
  }
  // how far the closing ring has come, 0..1 (it hesitates when he does)
  get ring() { const t = this.pt, a = this.stallAt * this.lead; return clamp((t < a ? t : t < a + this.stall ? a : t - this.stall) / this.lead, 0, 1.4); }
  useTech() {
    if (this.fever < 100 || this.tq || !(this.phase === 'bow' || (this.phase === 'speech' && this.pt > .2))) return false;
    this.fever = 0; this.techs++; this.tq = { t: 0, hit: null }; if (this.phase !== 'bow') { this.press = 0; this.go('bow'); } this.emit('tech', { tech: this.tech }); return true;
  }
  bend(dt, hold) {
    const a0 = this.ang;
    if (hold) { this.rel = 0; const v = 45 + this.ang * .5; this.vel += (v - this.vel) * (1 - Math.exp(-dt * 16)); }
    else { this.rel += dt; if (this.vel > 0) this.vel *= Math.exp(-dt * 15); if (this.rel > .1) this.vel -= dt * (130 + this.ang * 1.1); this.vel = Math.max(this.vel, -(75 + this.ang * 1.1)); if (this.phase === 'bow' && this.peak < 0 && this.inband) this.vel = Math.max(this.vel, -(12 + this.n * .8)); }   // sincerity has a little grip
    this.ang = clamp(this.ang + this.vel * dt, 0, 180); if (this.ang <= 0 || this.ang >= 180) this.vel = 0; if (this.ang > a0) this.degs += this.ang - a0;
    // the hairpiece: depth and jerks loosen it, calm lets it creep home
    if (!this.bald && this.n > 0) { const j = Math.abs(this.vel - (this.pv || 0)) / Math.max(dt, .001); this.wig = clamp(this.wig + dt * ((this.ang > 55 ? (this.ang - 55) * .0011 : -.16) + Math.min(j, 1500) * .0002 * (this.ang > 30 ? 1 : 0)), 0, 1); if (this.wig > .45 && !this.wigSaid) { this.wigSaid = 1; this.emit('wigslip'); } if (this.wig < .2) this.wigSaid = 0; if (this.wig >= 1) { this.bald = true; this.emit('wigfall'); this.anger = clamp(this.anger - 4, 0, 99); } }
    this.pv = this.vel;
  }
  step(dt, hold) {
    this.t += dt; this.pt += dt; const P = this.phase;
    if (P === 'over' || P === 'none') { this.bend(dt, false); return; }
    if (this.tq && P === 'bow') return this.stepTech(dt, hold);
    this.bend(dt, P === 'slate' || P === 'judge' || P === 'ending' ? false : hold);
    if (P === 'slate') { if (this.pt >= this.slateT) this.startSpeech(); }
    else if (P === 'speech') {
      const e = this.pt - this.cue;
      if (hold && !this.wasHold && e > -.42) { this.press = e; this.go('bow'); this.emit('bow', { e, q: this.timing(e) }); }
      else if (hold && this.ang > 9 && !this.flying) { this.flying = true; this.press = -.5; this.emit('flying'); this.go('bow'); }
      else if (e > .55) { this.anger = clamp(this.anger + dt * 9, 0, 100); if (!this.hush) { this.hush = 1; this.emit('silence'); } if (e > 2.6 || this.anger >= 100) this.judge('F', '沈黙'); }
    } else if (P === 'bow') this.stepBow(dt, hold);
    else if (P === 'judge') { if (this.pt > this.judgeT) { if (this.anger >= 100) { this.go('over'); this.emit('over', this.result()); } else if (this.s.final && this.lastRank !== 'F') { this.cleared = true; this.go('ending'); this.emit('ending'); } else this.next(); } }
    else if (P === 'ending') { if (this.pt > 9.5) { this.anger = Math.min(this.anger, 40); this.next(); } }
    this.wasHold = hold;
  }
  skip() { if (this.phase === 'slate' && this.pt > .45) this.pt = this.slateT; else if (this.phase === 'ending' && this.pt > 3) this.pt = 99; }
  timing(e) { return e < -.24 ? 'フライング' : Math.abs(e) < .15 ? '完璧な間' : e < .34 ? '良い間' : '遅い'; }
  shift(to, k) { this.from = this.target; this.target = clamp(to, 15, 172); this.tolS = 1; this.moveT = .55; this.emit(k, { up: this.target > this.from, to: this.target }); }
  stepBow(dt, hold) {
    const f = this.fill / this.need;
    for (const e of this.evs) if (!e.done && f >= e.at) {
      e.done = 1; this.seenEv.push(e.k);
      if (e.k === 'q') { const d = this.target > 120 ? -34 : this.target < 40 ? 24 : this.r.chance(.6) ? 26 : -24; this.shift(this.target + d, 'question'); }
      else if (e.k === 'exec') { const n = DEPTH[Math.min(6, this.s.k + 1)].deg; this.shift(this.s.k >= 6 ? 140 : n, 'exec'); }
      else if (e.k === 'flash') { this.storm = 1.4; this.emit('storm'); } else if (e.k === 'dark') { this.dark = 1.7; this.emit('dark'); }
    }
    if (this.storm > 0) this.storm -= dt; if (this.dark > 0) { this.dark -= dt; if (this.dark <= 0) this.emit('light'); } if (this.moveT > 0) this.moveT -= dt;
    const a = this.ang, tg = this.target, o = a - tg, inb = Math.abs(o) <= this.tol; this.inband = inb;
    if (this.peak < 0) {
      if (inb) { this.fill += dt; this.off += Math.abs(o) / this.tol * dt; this.offT += dt; if (!this.wasIn) this.emit('in'); if (this.fill >= this.need) { this.peak = 0; this.emit('peak'); } }
      else if (o > 0) { this.fill = Math.max(0, this.fill - dt * .5); this.over += dt; if (o > this.tol + 7 && !this.warnD && !(this.moveT > 0)) { this.warnD = 1; this.emit('deep'); } if (tg < 150 && o > 40 && !(this.moveT > 0)) return this.judge('F', 'ふざけている'); this.anger = clamp(this.anger + dt * 4, 0, 100); }
      else { if (this.pt > .9) { this.anger = clamp(this.anger + dt * 2.5, 0, 100); if (!this.warnS && a < tg - this.tol - 6 && this.vel < 5) { this.warnS = 1; this.emit('shallow'); } } }
      if (inb) this.warnD = this.warnS = 0; this.wasIn = inb;
      if (!hold && a < 6 && this.pt > .3) return this.judge(f > .78 ? 'C' : 'F', f > .78 ? '短い' : '浅い');
      if (this.pt > 11) return this.judge('F', '長すぎる');
    } else {
      this.peak += dt; if (!hold && this.relAt == null) this.relAt = this.peak; if (hold) this.relAt = null;
      if (this.relAt != null && this.peak - this.relAt > .16) return this.finish(this.relAt);
      if (o > this.tol + 14 && tg < 150) return this.finish(1.2); if (this.peak > 1.7) return this.finish(9);
    }
  }
  finish(late) {
    this.relAt = null; const q = this.timing(this.press), acc = 1 - this.off / Math.max(.01, this.offT), rel = late < .5 ? 2 : late < .95 ? 1 : 0; let p = (q === '完璧な間' ? 2 : q === '良い間' ? 1 : 0) + rel + (acc > .5 ? 2 : acc > .3 ? 1 : 0) - (this.over > .5 ? 1 : 0);
    this.acc = acc; this.lateQ = late < .5 ? '完璧な頭上げ' : late < .95 ? '頭上げ' : '上げ遅れ'; this.judge(p >= 5 ? 'S' : p >= 3 ? 'A' : p >= 1 ? 'B' : 'C', null, { q, acc, late: this.lateQ, late0: late });
  }
  stepTech(dt, hold) {
    const T = this.tq, L = this.tech.land; T.t += dt; this.ang += ((T.t > L * .75 ? 176 : 60) - this.ang) * (1 - Math.exp(-dt * 7)); this.vel = 0;
    const tap = hold && !T.was && T.t > .25; T.was = hold; if (T.was0 === undefined) { T.was0 = hold; }
    if (tap && T.hit == null) { T.hit = T.t - L; this.emit('land', { e: T.hit, ok: Math.abs(T.hit) < .14 }); }
    if (T.t > L + .55) { const e = T.hit == null ? 9 : Math.abs(T.hit); this.tq = null; this.degs += 176; this.judge(e < .14 ? 'S' : e < .32 ? 'A' : 'B', null, { tech: this.tech, q: e < .14 ? '完璧な着地' : e < .32 ? '良い着地' : 'ただの着地' }); }
  }
  judge(rank, why, o = {}) {
    const R = RANK[rank], k = this.s.k; this.counts[rank]++; this.lastRank = rank; this.peak = -1; this.relAt = null; this.dark = 0; this.storm = 0; this.warnD = this.warnS = 0; this.wasIn = false;
    if (rank === 'S' || rank === 'A') { this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo); } else if (rank !== 'B') this.combo = 0;
    const cm = 1 + Math.min(20, Math.max(0, this.combo - 1)) * .15, g = this.gold ? 3 : 1, b = this.bald ? 1.25 : 1, pts = Math.round((100 + k * 60) * R.mul * cm * g * b * (o.tech ? o.tech.mul : 1) * (1 + this.n * .06) / 10) * 10;
    this.score += pts; const da = R.anger * (rank === 'F' ? (this.n < 2 ? .7 : 1 + Math.min(.6, this.n * .035)) : da0(R.anger, this.n)) * (o.tech && rank === 'S' ? 1.6 : 1); this.anger = clamp(this.anger + da, 0, 100); this.fever = clamp(this.fever + (o.tech ? 0 : { S: 34, A: 20, B: 9, C: 0, F: 0 }[rank]), 0, 100);
    const e = { rank, why, pts, k, s: this.s, combo: this.combo, bald: this.bald, gold: this.gold, bowBack: rank === 'S' && this.r.chance(.09), ang: Math.round(this.ang), target: this.d.deg, evs: this.seenEv, n: this.n, ...o }; this.log.push(e);
    if (!this.best || pts > this.best.pts) this.best = e; this.judgeT = rank === 'S' ? (o.tech ? 3 : 2.5) : rank === 'F' ? 1.9 : 1.35; this.go('judge'); this.emit('judge', e);
  }
  result() { return { score: this.score, rounds: this.n + 1, ok: this.counts.S + this.counts.A + this.counts.B, counts: this.counts, combo: this.maxCombo, degs: Math.round(this.degs), last: this.s, best: this.best, bald: this.bald, cleared: this.cleared, techs: this.techs, log: this.log, time: this.t }; }
}
