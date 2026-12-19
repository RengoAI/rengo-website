/**
 * Fine light grain as a CSS background layer, tiled. Each speck's alpha
 * comes from the noise, so the darkest specks vanish and the grain stays
 * sparse. `amount` is its opacity, 0–100.
 */
export const grainLayer = (amount: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -.9'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='${amount / 100}'/></svg>`,
  )}")`;
