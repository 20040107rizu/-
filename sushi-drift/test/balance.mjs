import { Sim, STEP } from '../src/sim.js';
import { rng } from '../src/rng.js';
import { makeBot, LEVELS } from './bot.mjs';
const N = +process.argv[2] || 24;
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
for (const [name, lv] of Object.entries({ ...LEVELS, none: null, always: 1, mash: 2 })) {
  const R = [];
  for (let i = 0; i < N; i++) {
    const sim = new Sim({ seed: 1000 + i * 77 }); const r = rng(i + 5); const bot = lv && lv.look ? makeBot(lv, r) : null; let hold = false, n = 0;
    let bar = 0;
    while (!sim.over && sim.t < 400) {
      if (n++ % 4 === 0) hold = bot ? bot(sim, STEP * 4) : lv === 1 ? true : lv === 2 ? (n >> 5) % 2 === 0 : false;
      sim.update(STEP, hold);
      if (sim.feverReady && (bar += STEP) > 1) { bar = 0; sim.startFever(); }
      sim.drain();
    }
    R.push(sim);
  }
  const causes = {}; R.forEach((s) => (causes[s.over?.cause || 'alive'] = (causes[s.over?.cause || 'alive'] || 0) + 1));
  const pl = [0, 1, 2, 3, 4].map((i) => (R.reduce((a, s) => a + s.stats.plates[i], 0) / N).toFixed(1));
  console.log(name.padEnd(7), 't med', med(R.map((s) => s.t)).toFixed(0), 'max', Math.max(...R.map((s) => s.t)).toFixed(0), '| score med', med(R.map((s) => s.score)), 'max', Math.max(...R.map((s) => s.score)), '| plates', pl.join('/'), '| fever', (R.reduce((a, s) => a + s.feverCount, 0) / N).toFixed(1), 'saves', (R.reduce((a, s) => a + s.stats.saves, 0) / N).toFixed(1), 'near', (R.reduce((a, s) => a + s.stats.near, 0) / N).toFixed(1), 'rare', (R.reduce((a, s) => a + s.stats.rare.length, 0) / N).toFixed(2), JSON.stringify(causes));
}
