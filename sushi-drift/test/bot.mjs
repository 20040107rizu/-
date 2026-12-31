// Auto-players of different skill. They only see what a player sees: lane, position, upcoming bends.
export function makeBot(level, r) {
  // level: reaction delay (s), noise (units), planning error
  const q = []; let want = false;
  return (sim, dt) => {
    const T = sim.track, dir = sim.dir, w = T.W(sim.s);
    const c = T.curves[sim.ci];
    const look = level.look;
    // Predict the lateral position a moment ahead for both choices and pick the better one.
    const sim1 = (hold) => {
      let s = sim.s, d = sim.d, phi = sim.phi, om = sim.om, cost = 0;
      const h = 1 / 30;
      for (let t = 0; t < look; t += h) {
        const k = T.K(s), inC = s > c.s0 - sim.v * 0.12 && s < c.s1;
        const sd = sim.v * Math.cos(phi) / Math.max(0.5, 1 - k * d);
        let tg = hold && s < c.s1 ? dir * sim.v * (inC ? Math.max(c.k * 1.26, 1 / 60) : 1 / 60) - phi * 1.1 : k * sd * 0.36 - phi * (Math.abs(k) > 0.004 ? 1.7 : 4.4);
        om += (tg - om) * Math.min(1, 15 * h); phi += (om - k * sd) * h; s += sd * h; d += sim.v * Math.sin(phi) * h;
        const inside = inC ? c.dir * w * level.greed : 0;
        cost += (d - inside) ** 2 * h + (Math.abs(d) > w - level.margin ? 60 * h : 0);
        for (const it of T.items.slice(sim.itemI, sim.itemI + 40)) if ((it.type === 'hashi' && it.st) || (it.type === 'traffic' && it.d !== null && !it.hit)) if (Math.abs(it.s - s) < 3 && Math.abs(it.d - d) < 2.4) cost += 220 * h;
      }
      return cost;
    };
    const n = () => (r() - 0.5) * level.noise;
    const a = sim1(true) * (1 + n()), b = sim1(false) * (1 + n());
    q.push(a < b * (want ? 1.25 : 0.8));
    if (q.length > level.delay / dt) want = q.shift();
    return want;
  };
}
export const LEVELS = {
  novice: { delay: 0.28, noise: 1.9, look: 0.42, greed: 0.1, margin: 1.2 },
  mid: { delay: 0.2, noise: 1.1, look: 0.55, greed: 0.2, margin: 0.9 },
  good: { delay: 0.12, noise: 0.25, look: 0.75, greed: 0.35, margin: 0.6 },
  expert: { delay: 0.08, noise: 0.1, look: 0.8, greed: 0.5, margin: 0.35 },
};
