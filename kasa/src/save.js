const KEY = 'kasa-1';
const DEF = { total: 0, best: 0, bestCombo: 0, bestFling: 0, bestIn: 0, bestT: 0, bestWave: 0, plays: 0, near: 0, fling: 0, crash: 0, lost: 0, waves: 0, dino: 0, bikes: 0, kasa: 0, sumo: 0, over: 0, drops: 0, got: 0, met: {}, zk: {}, ach: {}, daily: {}, top10: [], areas: {}, tut: 0, umbNow: 'vinyl', umb: { vinyl: 1 }, lv: {}, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
