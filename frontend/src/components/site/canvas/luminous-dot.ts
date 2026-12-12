// Cache the radial falloff once per tint. Thousands of dots share these
// textures, including the soft edge of the central point of light.
const tints = ["#ccd6e0", "#91acc6", "#758da8"] as const;
const sprites: HTMLCanvasElement[] = [];

export const lightTint = (sample: number) =>
  sample < 0.18 ? 2 : sample < 0.56 ? 1 : 0;

const sprite = (tint: number) => {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 96;
  const ctx = tile.getContext("2d")!;
  const glow = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  const color = tints[tint];
  // Keep the core legible, with only a short falloff between adjacent dots.
  glow.addColorStop(0, color);
  glow.addColorStop(0.09, color + "f2");
  glow.addColorStop(0.13, color + "b0");
  glow.addColorStop(0.2, color + "22");
  glow.addColorStop(0.34, color + "09");
  glow.addColorStop(0.65, color + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 96, 96);
  return tile;
};

export const drawLight = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  tint: number,
  strength: number,
) => {
  const image = (sprites[tint] ??= sprite(tint));
  const extent = radius * 8;
  ctx.globalAlpha = Math.min(1, strength);
  ctx.drawImage(image, x - extent, y - extent, extent * 2, extent * 2);
};
