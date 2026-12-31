import { Sim } from '../src/sim.js';
// a person: reacts late to moving targets, misjudges angles, presses off the beat
export function play(seed, { jit, err, react, miss = 0, tech = 1, max = 400 }) {
  const s = new Sim({ seed, voice: () => 1.6 }); let R = seed * 7919 + 1; const rnd = () => ((R = (R * 48271) % 2147483647) / 2147483647), g = () => (rnd() + rnd() + rnd() - 1.5) * 1.15; const dt = 1 / 60; let hold = false, aim = 0, tm = 0, seenT = 0, cue = 0, rel = 0, ph = '', land = 0;
  while (s.phase !== 'over' && s.t < max) {
    if (s.phase !== ph) { ph = s.phase; if (ph === 'speech') { cue = s.cue + g() * jit; aim = s.target + g() * err; seenT = s.target; if (rnd() < miss) aim += (rnd() < .5 ? -1 : 1) * 30; tm = 0; rel = g() * jit + .2; } }
    if (s.phase === 'speech') hold = s.pt >= cue; else if (s.phase === 'bow') {
      if (s.tq) { if (s.tq.t < .1) land = s.tech.land + g() * jit * .8; hold = s.tq.t >= land; }
      else { if (tech && s.fever >= 100 && s.pt > .15) s.useTech(); if (s.target !== seenT) { tm += dt; if (tm > react) { seenT = s.target; aim = s.target + g() * err; tm = 0; } } hold = s.peak >= 0 ? s.peak < Math.max(.05, rel) : s.ang + s.vel * .07 < aim; } } else hold = false;
    s.step(dt, hold); s.ev.length = 0;
  }
  return s;
}
export const SK = { 初見: { jit: .34, err: 16, react: .7, miss: .2, tech: 0 }, ふつう: { jit: .2, err: 9, react: .45, miss: .07 }, うまい: { jit: .11, err: 5, react: .33, miss: .015 }, 達人: { jit: .06, err: 3, react: .25 } };
if (process.argv[1].endsWith('bots.mjs')) for (const [k, o] of Object.entries(SK)) { const L = Array.from({ length: 200 }, (_, i) => play(i + 1, o)); const q = (f, p = .5) => L.map(f).sort((a, b) => a - b)[Math.floor(L.length * p)]; const c = {}; L.forEach((s) => Object.entries(s.counts).forEach(([r, n]) => (c[r] = (c[r] || 0) + n))); const tot = Object.values(c).reduce((a, b) => a + b); console.log(k, '時間', q((s) => s.t, .1) | 0, q((s) => s.t) | 0, q((s) => s.t, .9) | 0, '会見', q((s) => s.n + 1), '点', q((s) => s.score), q((s) => s.score, .9), '宇宙到達', L.filter((s) => s.n >= 14).length / 2 + '%', 'クリア', L.filter((s) => s.cleared).length / 2 + '%', Object.entries(c).map(([r, n]) => r + Math.round(n / tot * 100)).join(' '), 'ハゲ', L.filter((s) => s.bald).length / 2 + '%'); }
