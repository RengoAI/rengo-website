/** Restart the same sequence each time a static dot pattern is redrawn. */
export const seededRandom = (seed: number) => () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
};
