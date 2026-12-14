/** Linear interpolation from `a` to `b`. */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** A uniform random number in [lo, hi). */
export const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

/** Cubic ease-in-out over [0, 1]. */
export const easeInOut = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;

export const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Restart the same sequence each time a static dot pattern is redrawn. */
export const seededRandom = (seed: number) => () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
};
