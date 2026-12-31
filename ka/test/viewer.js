// A bare stage to look at things one at a time.
import { World } from '../src/world.js'; import { U } from '../src/gfx.js'; import { V3 } from '../src/gfx.js';
const w = new World(document.getElementById('c')), P = new URLSearchParams(location.search); await w.boot(); w.size(innerWidth, innerHeight, +(P.get('d') || 1)); Object.assign(window, { w, U, V3 }); await w.set(P.get('w') || 'neda'); w.eyeOn = null;
window.M = { p: new V3(.2, 1.0, .5), vel: new V3(), n: new V3(0, 1, 0), land: 0, full: 0, suck: 0 }; window.adv = (s, f) => { for (let i = 0; i < s * 60; i++) { f?.(); w.mq.step(1 / 60, M); w.step(1 / 60); } }; window.cam = (x, y, z, d, pitch, yaw = 0, o = {}) => { w.focus = { x, y, z, d, pitch, yaw, k: 400, ...o }; w.frame(.1); }; adv(.1); window.ok = 1;
