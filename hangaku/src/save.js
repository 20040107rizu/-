const KEY = 'hangaku-sniper-1';
const DEF = { total: 0, best: 0, bests: {}, bestCombo: 0, hits: 0, cen: 0, snipe: 0, shots: 0, plays: 0, clean: 0, boss: 0, dbl: 0, teika: 0, minus: 0, save: 0, fever: 0, fevBest: 0, sushiBest: 0, wagyuAll: 0, gold: 0, zk: {}, ach: {}, daily: {}, top10: [], tut: 0, store: 'honten', gun: 'tegaru', seen: { honten: 1, tegaru: 1 }, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
