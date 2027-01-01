const KEY = 'ginte-1';
const DEF = { shows: 0, tapes: 0, one: 0, maxH: 0, maxC: 0, both: 0, oshiN: 0, fake: 0, fansa: 0, miracle: 0, gold: 0, enc: 0, give: 0, keep: 0, night: 0, toku: 60, fp: 0, oshi: -1, body: 0, on: 'white', wear: {}, seats: {}, col: {}, st: {}, best: {}, bn: {}, daily: {}, ach: {}, seen: {}, tut: 0, last: '', set: { music: 85, sfx: 85, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
