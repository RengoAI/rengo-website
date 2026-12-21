import { seededRandom } from "@/components/site/canvas/canvas-utils";

type Context = CanvasRenderingContext2D;

const gradient = (
  ctx: Context,
  x: number,
  y: number,
  x2: number,
  y2: number,
  ...colors: string[]
) => {
  const fill = ctx.createLinearGradient(x, y, x2, y2);
  colors.forEach((color, i) =>
    fill.addColorStop(i / (colors.length - 1), color),
  );
  return fill;
};

export const steps = (ctx: Context) => {
  for (let i = 0; i < 3; i++) {
    const x = 22 + i * 53;
    const y = 42 + i * 65;
    ctx.fillStyle = gradient(
      ctx,
      x,
      y + 65,
      460 - i * 25,
      y - 18,
      ["#abecff", "#70c4ef", "#3f78ae"][i],
      "#4a84c7",
      "#254977",
      "#192f5000",
    );
    ctx.fillRect(x, y, 436 - i * 91, 65);
    ctx.fillStyle = gradient(ctx, x, y, 430, y, "#c9f8ffd9", "#76abda00");
    ctx.fillRect(x, y, 436 - i * 91, 1);
  }
};

export const arc = (ctx: Context) => {
  const light = ctx.createRadialGradient(247, 370, 96, 247, 370, 308);
  light.addColorStop(0, "#27457400");
  light.addColorStop(0.62, "#27457400");
  light.addColorStop(0.84, "#3265a2a6");
  light.addColorStop(0.97, "#74bcf8");
  light.addColorStop(1, "#ceffff");
  ctx.save();
  ctx.translate(240, 138);
  ctx.rotate(-0.22);
  ctx.translate(-240, -138);
  ctx.fillStyle = light;
  ctx.fill(new Path2D("M-60 370 A307 307 0 1 1 554 370 Z"));
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = gradient(
    ctx,
    10,
    0,
    460,
    0,
    "#0000",
    "#0009",
    "#000",
    "#000b",
    "#0000",
  );
  ctx.fillRect(-100, -100, 680, 600);
  ctx.restore();
};

export const drawOfferingArt = (
  ctx: Context,
  width: number,
  height: number,
  draw: (ctx: Context) => void,
) => {
  // Fit the shared 480 × 280 artwork within the available space.
  const scale = Math.min((width * 0.68) / 480, (height * 0.84) / 280);
  ctx.save();
  ctx.translate(width / 2, height * 0.52);
  ctx.scale(scale, scale);
  ctx.translate(-240, -140);
  draw(ctx);
  ctx.restore();

  // Tint only the shapes with a repeatable, finely woven grain.
  grainTile ??= makeGrainTile();
  const pattern = ctx.createPattern(grainTile, "repeat");
  if (!pattern) return;
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
};

let grainTile: HTMLCanvasElement | undefined;
const makeGrainTile = () => {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 180;
  const brush = tile.getContext("2d");
  if (!brush) return tile;
  const pixels = brush.createImageData(180, 180);
  const random = seededRandom(14);
  for (let i = 0; i < 180 * 180; i++) {
    const v =
      random() -
      0.5 +
      0.13 * Math.sin((((i % 180) + Math.floor(i / 180)) * Math.PI) / 2);
    const shade = v > 0 ? 255 : 0;
    pixels.data.set([shade, shade, shade, Math.abs(v) * 92], 4 * i);
  }
  brush.putImageData(pixels, 0, 0);
  return tile;
};
