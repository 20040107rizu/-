const KEY = 'oji-1';
const DEF = { best: 0, runs: 0, merges: 0, chain: 0, top: 1, routes: 0, rk: {}, pats: 0, drops: 0, acts: 0, z: {}, iro: {}, nleg: 0, niro: 0, nz: 0, daily: {}, ach: {}, list: [], seen: {}, tut: 0, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
