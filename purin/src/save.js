const KEY = 'purin-shutoko-1';
const DEF = { best: 0, bestDist: 0, bestCombo: 0, total: 0, dist: 0, plays: 0, near: 0, saves: 0, jumps: 0, bites: 0, escapes: 0, cherryBest: 0, vmax: 0, allStages: 0, stages: {}, deaths: {}, ach: {}, pud: 'purin', unl: { purin: 1 }, seen: { purin: 1 }, daily: {}, tut: 0, log: [], set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
