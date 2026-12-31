const KEY = 'sushi-magare-1';
const DEF = { best: 0, bestDist: 0, bestCombo: 0, total: 0, dist: 0, plays: 0, ikura: 0, kin: 0, time: 0, rareSeen: {}, deaths: {}, ach: {}, neta: 'maguro', unl: { maguro: 1 }, seen: { maguro: 1 }, daily: {}, pity: 0, zones: {}, set: { music: 80, sfx: 90, voice: 90, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
