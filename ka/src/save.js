const KEY = 'ka-1';
const DEF = { best: 0, far: 0, eggs: 0, bank: 0, dead: 0, runs: 0, nights: 0, ends: 0, blood: 0, perf: 0, dodge: 0, mult: 1, big: 0, wakes: 0, brave: 0, clean: 0, quiet: 0, last: 0, early: 0, full: 0, over: 0, bites: 0, slaps: 0, n: {}, area: {}, rare: {}, evo: {}, by: {}, gene: {}, kind: 'ie', kseen: { ie: 1 }, daily: {}, ach: {}, top: [], tut: 0, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto', inv: false } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
