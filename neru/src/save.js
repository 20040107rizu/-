const KEY = 'neru-1';
const DEF = { d: {}, c: {}, it: {}, gm: {}, tries: 0, wakes: 0, late: 0, yen: 0, maxYen: 0, minT: 0, zero: 0, last3: 0, chain: 0, comfy: 0, gold: 0, launch: 0, boss: 0, nap: 0, used: 0, daily: {}, days: 0, ach: {}, seen: {}, last: 0, lab: { room: 0, who: 'kaisha' }, tut: 0, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
