const KEY = 'biru-1';
const DEF = { st: {}, tries: 0, parks: 0, one: 0, perf: 0, din: 0, drift: 0, dmax: 0, near: 0, clean: 0, maxCost: 0, cost: 0, dead: {}, air: 0, yuki: 0, cars: 0, by: {}, best: 0, bestB: {}, vmax: 0, time: 0, daily: {}, ach: {}, seenB: { biru: 1 }, seenA: { 0: 1 }, tut: {}, last: 0, bk: 'biru', set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, replay: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
