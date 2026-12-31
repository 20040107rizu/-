const KEY = 'shazai-tatsujin-1';
const DEF = { best: 0, bestRounds: 0, bestCombo: 0, plays: 0, ok: 0, S: 0, F: 0, degs: 0, wigs: 0, techs: 0, clear: 0, time: 0, deep: 0, seen: {}, ach: {}, suit: 'kon', wig: 'std', venue: 'kaigi', tech: 'dogeza', title: '', newU: {}, daily: {}, tut: 0, days: 0, lastDay: '', rares: {}, set: { music: 80, sfx: 90, voice: 95, reduce: matchMedia?.('(prefers-reduced-motion: reduce)').matches || false, haptic: true, q: 'auto' } };
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} return { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } }; })();
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
