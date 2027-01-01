// Picture sharpness for every game: draw at the screen's own pixels, and only give pixels up when that really makes it faster.
// A phone in power saving shows 30 pictures a second however little there is to draw. Lowering the picture does not help there,
// so a slow start is answered by one try at the bottom: if the bottom is no faster, slowness is not about pixels and they come back.
const LV = [3, 2.6, 2.25, 1.9, 1.6, 1.6], HAND = [1.35, 2, 3], FAST = 20.5;
const median = (a) => a.sort((x, y) => x - y)[a.length >> 1];

export class Quality {
  // o: save, persist, post, apply(pixelRatio, low), fixed (true while a test sets the quality itself)
  constructor(o) {
    Object.assign(this, o); this.f = []; this.last = 0; this.skip = 30; this.hand = null; this.pend = 0; this.rest = 0;
    const d = devicePixelRatio || 1; this.lv = LV.map((p, i) => ({ pr: Math.min(d, p), low: i === LV.length - 1 })).filter((l, i, a) => l.low || !i || l.pr !== a[i - 1].pr);
    const r = o.post.render.bind(o.post), z = o.post.resize.bind(o.post), P = o.post;
    P.render = (...a) => { this.tick(); return r(...a); };
    // Above 2.45 pixels per point two samples per pixel are as smooth as four were at 2, for half the memory.
    P.resize = (w, h) => { const s = P.samples; if (s > 2 && w > innerWidth * 2.45) P.samples = 2; z(w, h); P.samples = s; };
    const s = o.save.pq; this.search(0); if (s && s.d === d && Date.now() - s.t < 864e5) { this.i = Math.min(s.i, this.lv.length - 1); this.goal = s.g || FAST; this.done = true; }   // what this phone managed, for a day
  }
  search(i) { this.i = i; this.bad = -1; this.good = null; this.goal = FAST; this.from = 0; this.done = false; this.rest = 0; }
  // hand: 'auto', or 0 / 1 / 2 as chosen in the settings
  set(hand) { const h = hand === 'auto' ? null : +hand; if (h === this.hand && this.on) return; if (this.on) this.search(0); this.on = true; this.hand = h; this.use(); }
  use() { const l = this.hand === null ? this.lv[this.i] : { pr: Math.min(devicePixelRatio || 1, HAND[this.hand]), low: false }; this.pr = l.pr; this.f = []; this.skip = 24; this.apply(l.pr, l.low); }
  go(i) { this.i = i; if (this.pend) return; this.pend = 1; setTimeout(() => { this.pend = 0; this.use(); }, 0); }
  tick(now = performance.now()) {
    const d = now - this.last; if (d < 3) return; this.last = now; if (this.fixed || !this.on || this.hand !== null || this.pend || d > 200 || document.hidden) return;
    if (this.skip > 0) { this.skip--; return; } this.f.push(d); if (this.f.length < (this.done ? 150 : 36)) return;
    const m = median(this.f); this.f = []; this.judge(m, now);
  }
  judge(m, now) {
    const end = this.lv.length - 1, slow = m > this.goal;
    if (this.done) { if (!slow) { this.rest = 0; return; } if (++this.rest < 2 || now - (this.at || 0) < 4e4) return; this.rest = 0; this.search(this.i); }   // it got heavy later on (heat): look again
    if (slow && this.i === end) {
      if (this.from && m > this.from * .85) { this.goal = this.from * 1.12; this.bad = -1; this.good = null; this.settle(0, now); return; }   // pixels were not the reason
      if (this.goal === FAST && this.from) { this.goal = m * 1.15; this.good = end; } else return this.settle(end, now);
    } else if (slow) { if (this.good === null && !this.from && ++this.rest < 2) return; this.bad = Math.max(this.bad, this.i); if (this.good === null) { this.from = m; return this.go(end); } } else this.good = this.good === null ? this.i : Math.min(this.good, this.i);
    if (this.good - this.bad <= 1) return this.settle(this.good, now); this.go((this.good + this.bad) >> 1);
  }
  settle(i, now) { this.done = true; this.at = now; this.save.pq = { i, g: this.goal, d: devicePixelRatio || 1, t: Date.now() }; this.persist(); if (i !== this.i) this.go(i); }
}
