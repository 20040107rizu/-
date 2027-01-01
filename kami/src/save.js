const KEY = 'kami-1';
const DEF = { sn: 0, pf: 0, row: 0, bk: 0, chain: 0, chainW: '', far: {}, farE: 0, dead: 0, cow: 0, st: {}, best: {}, it: {}, eq: '', go: 0, ph: {}, th: {}, daily: {}, ach: {}, seen: {}, tut: 0, last: '', runs: 0, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
