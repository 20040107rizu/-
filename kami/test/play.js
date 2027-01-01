import { View } from '../src/view.js'; import { Sim, judge } from '../src/sim.js'; import { stage } from '../src/stages.js'; import RAPIER from '@dimforge/rapier3d-simd-compat'; import { U } from '../src/gfx.js'; import { Show } from '../src/show.js';
await RAPIER.init(); const v = new View(document.getElementById('c')); await v.init(); await document.fonts.ready; window.v = v; window.U = U; let sh;
window.go = (id, seed = 3, o = {}) => { const st = stage(id); window.s = new Sim(RAPIER, st, { seed }); v.stage(st, window.s); window.show = sh = new Show(v); v.pose = 'play'; v.snap = 1; Object.assign(v, o); return window.s.bodies.length; };
window.adv = (sec, dt = 1 / 30) => { for (let t = 0; t < sec; t += dt) { const k = sh ? sh.scale : 1; if (window.s.sn || window.s.inh) { v.before(); window.s.step(); window.s.step(); sh.events(window.s); } v.sync(1); v.update(dt); } }; window.draw = () => v.render(1 / 30);
window.ready = 1;

import { Kit as KitC0 } from '../src/kit.js'; import { TH as T0, LM as L0 } from '../src/data.js'; window.KitC = KitC0; window.NM = [...T0, ...L0];
window.stageOf = stage; window.goStage = (st) => { window.s = new Sim(RAPIER, st, { seed: 1 }); v.stage(st, window.s); window.show = sh = new Show(v); };
