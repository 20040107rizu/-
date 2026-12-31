export function rng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (lo, hi) => lo + (hi - lo) * f();
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.chance = (p) => f() < p;
  f.weighted = (pairs) => {
    let sum = 0;
    for (const p of pairs) sum += p[1];
    let r = f() * sum;
    for (const p of pairs) if ((r -= p[1]) <= 0) return p[0];
    return pairs[0][0];
  };
  return f;
}
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => ((t = clamp(t, 0, 1)), t * t * (3 - 2 * t));
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
