// The rules without the menus: play nights by bot, fast, or stage a moment for a picture.
import { World } from '../src/world.js'; import { U, V3 } from '../src/gfx.js'; import { Game } from '../src/game.js'; import { Bot } from './bot.js'; import { ORDER } from '../src/data.js'; import { EVO } from '../src/evo.js';
const w = new World(document.getElementById('c')), P = new URLSearchParams(location.search); await w.boot(); w.size(innerWidth, innerHeight, +(P.get('d') || 1)); const log = (window.L = []); const g = new Game(w, (k, o) => log.push([+(g.clock || 0).toFixed(2), k, o])); Object.assign(window, { w, g, U, V3, Bot, ORDER, EVO });
window.set = async (i, o = {}) => { g.begin({ from: i, ...o }); await w.set(g.who); g.night(); }; window.tick = (dt = 1 / 60) => { const d = g.step(dt) ?? dt; g.draw(d); w.step(d); };
window.run = (s, bot, until) => { for (let t = 0; t < s; t += 1 / 60) { bot?.step(1 / 60); tick(); if (until?.()) break; } };
window.ok = 1;
