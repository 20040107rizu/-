import { save, persist } from './save.js';
import { NETA, NETA_KEYS, ACH, DEATHS, classify, titleOf, dailyInfo } from './data.js';

export const met = (need) => !need || (need.total && save.total >= need.total) || (need.best && save.best >= need.best) || (need.ikura && save.ikura >= need.ikura) || (need.ach && save.ach[need.ach]) || (need.rareSeen && Object.keys(save.rareSeen).length >= need.rareSeen) || (need.deaths && Object.keys(save.deaths).length >= need.deaths);
export const needText = (n) => n.total ? [`累計 ¥${n.total.toLocaleString()} を稼ぐ`, save.total / n.total] : n.best ? [`1回の会計で ¥${n.best.toLocaleString()}`, save.best / n.best] : n.ikura ? [`いくらを累計 ${n.ikura} 粒ひろう`, save.ikura / n.ikura] : n.ach ? [`実績「${ACH[n.ach][0]}」で入荷。${ACH[n.ach][1]}`, 0] : n.rareSeen ? ['珍事に1回遭遇する', 0] : [`死因を ${n.deaths} 種類集める`, Object.keys(save.deaths).length / n.deaths];

// Called once per run. Returns everything the receipt needs to brag about.
export function finish(sim, { daily } = {}) {
  const prev = save.best, st = sim.stats, dist = Math.floor(sim.dist * 1.0), cause = classify(sim, prev), out = { cause, newDeath: !save.deaths[cause], prevBest: prev, newBest: false, titleUp: null, ach: [], neta: [], dist, score: sim.score };
  const t0 = titleOf(prev);
  save.plays++; save.total += sim.score; save.dist += dist; save.ikura += st.ikura; save.kin += st.plates[4]; save.time += sim.t; save.deaths[cause] = (save.deaths[cause] || 0) + 1; for (const r of st.rare) save.rareSeen[r] = (save.rareSeen[r] || 0) + 1; save.pity = st.rare.length ? 0 : save.pity + 1; save.bestDist = Math.max(save.bestDist, dist); save.bestCombo = Math.max(save.bestCombo, sim.maxCombo);
  if (sim.score > save.best) { save.best = sim.score; out.newBest = prev > 0; }
  if (titleOf(save.best) !== t0) out.titleUp = titleOf(save.best);
  if (daily) { const D = dailyInfo(), r = (save.daily[D.key] ||= { best: 0, n: 0 }); r.n++; out.dailyBest = sim.score > r.best; r.best = Math.max(r.best, sim.score); const ks = Object.keys(save.daily).sort(); while (ks.length > 40) delete save.daily[ks.shift()]; }
  const C = { first: st.plates.some((x) => x), kin1: st.plates[4] >= 1, kin10: save.kin >= 10, combo10: sim.maxCombo >= 10, combo30: sim.maxCombo >= 30, flip3: sim.bestFlips >= 2, long: st.longest >= 6, save1: st.saves >= 1, save5: st.saves >= 5, hashi5: st.near >= 5, fever1: sim.feverCount >= 1, fever3: sim.feverCount >= 3, tuna: save.rareSeen.tuna, train: save.rareSeen.shinkansen, dark: save.rareSeen.blackout, d1000: dist >= 1000, d3000: dist >= 3000, deaths6: Object.keys(save.deaths).length >= 6, daily: Object.keys(save.daily).length >= 3, pudding: sim.netaKey === 'pudding' && sim.score >= 10000 };
  for (const k in C) if (C[k] && !save.ach[k]) { save.ach[k] = 1; out.ach.push(k); }
  for (const k of NETA_KEYS) if (!save.unl[k] && met(NETA[k].need)) { save.unl[k] = 1; out.neta.push(k); }
  persist(); return out;
}
