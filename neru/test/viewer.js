// A bare stage for looking at one happening at a time.
import { World } from '../src/world.js'; import { Game } from '../src/game.js'; import { COMBO, CK, ITEMS, KEYS, GIM, DAYS, WHO } from '../src/data.js';
const w = new World(document.getElementById('c')), P = new URLSearchParams(location.search); await w.boot(); w.size(innerWidth, innerHeight, 1); const ev = []; const g = new Game(w, (k, o) => ev.push([k, o])); window.w = w; window.g = g; window.ev = ev; Object.assign(window, { COMBO, CK, ITEMS, KEYS, GIM, DAYS, WHO });
window.adv = (s) => { for (let i = 0; i < s * 60; i++) { g.step(1 / 60); w.step(1 / 60, [96, 190]); } };
window.go = async (room, who) => { w.dirty = 1; await g.load(room, who); g.start({ lab: 1, D: { room, who, hp: 100, tray: [] } }); w.wipe = null; adv(.3); };
window.one = (k) => { ev.length = 0; g.yen = 0; if (k.includes('+')) g.use(...k.split('+'), { x: 1, z: 0 }); else if (GIM[k]) g.gim(k); else g.use(k, null, { x: 1, z: 0 }); };
window.run = (t0 = 0, max = 14) => { let t = t0; const T = performance.now(); while (g.d.busy && t < max) { adv(.05); t += .05; } return { t: +t.toFixed(2), ms: Math.round(performance.now() - T), left: g.d.busy, yen: Math.round(g.yen), hurt: +ev.filter((e) => e[0] === 'hurt').reduce((a, e) => a + e[1].v, 0).toFixed(1), n: w.phys.L.length, fx: w.fx.L.length, K: w.K.length, ruin: +w.room.ruin.toFixed(2) }; };
window.shot = () => { w.render(); }; await window.go(+(P.get('r') || 0), P.get('w') || 'kaisha'); window.ok = 1;
