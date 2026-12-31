// What each sleeper does about her: how often, how fast, and the thing only that one does.
import { clamp, lerp } from './rng.js'; import { V3, U, single, cast, uncast } from './gfx.js';
// T warning before the hand lands, r how wide, gap seconds between hands (calm, alarmed), roll seconds between turns, wake how he hunts when awake
export const FOE = {
  jun: { T: 1.05, r: .135, gap: [5.2, 3.2], roll: [15, 22], poses: ['supine', 'star', 'belly'], wake: 1.25, veins: 3, quota: 450, sp: [15, 20], calm: 1.15 },
  neda: { T: .95, r: .14, gap: [5, 3], roll: [6.5, 9.5], poses: ['star', 'side', 'hero', 'side2', 'supine', 'belly', 'run'], wake: 1.15, veins: 3, quota: 700, sp: [9, 13], calm: 1 },
  yama: { T: 1.10, r: .185, gap: [5, 3], roll: [17, 24], poses: ['supine', 'star', 'belly'], wake: 1.2, veins: 4, quota: 1000, sp: [8, 11], stock: 1.7, calm: 1 },
  haya: { T: .74, r: .125, gap: [4.2, 2.4], roll: [12, 17], poses: ['run', 'hero', 'supine', 'attn'], wake: .9, veins: 3, quota: 1100, sp: [9, 12], calm: 1, combo: 2 },
  bou: { T: .90, r: .14, gap: [4.6, 2.8], roll: [20, 28], poses: ['pray', 'attn', 'supine'], wake: 1.0, veins: 3, quota: 1100, sp: [10, 13], calm: 1.1, beat: 1 },
  gen: { T: .68, r: .075, gap: [3.8, 2.3], roll: [16, 24], poses: ['attn', 'belly', 'supine'], wake: .8, veins: 3, quota: 1100, sp: [11, 15], calm: .95, lead: 1, tool: 'tool_hashi' },
  haka: { T: .82, r: .15, gap: [4.2, 2.6], roll: [14, 20], poses: ['supine', 'belly', 'star'], wake: .95, veins: 3, quota: 1350, sp: [6, 9], calm: .9, tool: 'tool_racket' },
  robo: { T: .78, r: .165, gap: [3.8, 2.3], roll: [18, 26], poses: ['attn', 'supine', 'star'], wake: .9, veins: 4, quota: 1700, sp: [6.5, 9], calm: .85 },
};
const v = new V3();
// the special thing, called on its own clock
export const SPECIAL = {
  jun(g) { g.phone = 3.4; g.emit('phone'); g.room.x = [{ p: new V3(-.55, g.w.top + .30, -.25), c: new V3(1.1, 1.7, 2.8), k: .75, tag: 'phone', on: 1, get m() { return null; } }]; g.after(3.4, () => { g.room.x = []; }); },
  neda(g) { g.kick(); if (Math.random() < .5) g.after(.8, () => g.kick()); },
  yama(g) { g.gust = { t: 0, l: 5.2 }; g.emit('gust'); },
  haya(g) { if (g.alert < .15 && !g.near) return g.kick(); for (let i = 0; i < 3; i++) g.after(i * .52, () => g.slap({ T: .70, r: .115, hand: i % 2, force: 1 })); g.emit('combo3'); },
  bou(g) { g.emit('beat', 0); for (let i = 1; i < 3; i++) g.after(i * .5, () => g.emit('beat', i)); g.after(1.5, () => { g.emit('katsu'); g.wave = { p: g.giant.mouth.clone(), r: .1, v: 1.25, hit: 0 }; g.giant.feel({ wide: 1, squeeze: .6 }, .7, true); g.w.shake(.5); }); },
  gen(g) { g.emit('still'); g.hush = 1.0; g.after(1.0, () => { for (let i = 0; i < 3; i++) g.after(i * .34, () => g.slap({ T: .50, r: .068, force: 1, lead: 1.1 })); }); },
  haka(g) { const k = g.R(); if (k < .5) { const m = g.mq.p, a = g.R() * 6.28; g.cloud.push({ x: clamp(m.x + Math.cos(a) * .12, -1, 1), y: m.y, z: clamp(m.z + Math.sin(a) * .12, -1, 1.2), r: .06, R: .30, t: 0, l: 6.5, warn: .9 }); g.emit('spray'); } else { g.zap = { t: 0, l: 6 }; g.emit('zapOn'); } },
  robo(g) { if (g.R() < .55 && g.alert > .2) g.rocket(); else { g.scan = { t: 0, l: 5.6, a: g.R() * 6 }; g.emit('scan'); } },
};
