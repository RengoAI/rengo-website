import { grainLayer } from "@/components/site/canvas/grain";
import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import {
  seededRandom,
  smoothstep,
} from "@/components/site/canvas/canvas-utils";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { Box } from "@chakra-ui/react";

/** The mid French blue ground, and the pale blue its light is dotted in. */
const GROUND = "#445073";
const LIGHT: [number, number, number] = [206, 221, 243];
/** The shade's specks: a little under the ground. */
const SHADE: [number, number, number] = [44, 54, 82];

/**
 * Soft pools of light, as (x, y) across the band (0–1), radius as a share
 * of its height, and strength: a broad one low on the left, a smaller one
 * high on the right.
 */
const POOLS = [
  { x: 0.16, y: 0.92, r: 0.95, k: 1 },
  { x: 0.86, y: 0.08, r: 0.55, k: 0.55 },
];

/**
 * Stipples the light one dot at a time: each one-pixel cell lights with a
 * chance that follows the pools, so the shading is a gradient of grain
 * rather than a blend. Where it is darkest a few specks go deeper still.
 */
const drawStipple = (ctx: CanvasRenderingContext2D) => {
  const { width, height } = ctx.canvas;
  const image = ctx.createImageData(width, height);
  const data = image.data;
  const random = seededRandom(17);
  const cell = Math.max(1, Math.round(width / ctx.canvas.clientWidth));
  // On a tall, narrow band the pools overlap; dim them so the heading keeps
  // a quieter ground.
  const dim = 0.6 + 0.4 * smoothstep(0.8, 2, width / height);
  for (let cy = 0; cy < height; cy += cell) {
    for (let cx = 0; cx < width; cx += cell) {
      let light = 0;
      for (const pool of POOLS) {
        const dx = (cx / width - pool.x) * (width / height);
        const dy = cy / height - pool.y;
        light += pool.k * Math.exp(-(dx * dx + dy * dy) / (pool.r * pool.r));
      }
      light = Math.min(1, light) * dim;
      const roll = random();
      let rgb: [number, number, number] | undefined;
      let alpha = 0;
      if (roll < 0.92 * light ** 1.6) {
        rgb = LIGHT;
        alpha = 150 + 105 * light * random();
      } else if (roll > 1 - 0.18 * (1 - light) ** 2) {
        rgb = SHADE;
        alpha = 200;
      }
      if (!rgb) continue;
      for (let y = cy; y < Math.min(cy + cell, height); y++)
        for (let x = cx; x < Math.min(cx + cell, width); x++) {
          const i = (y * width + x) * 4;
          data[i] = (rgb[0] * alpha) / 255;
          data[i + 1] = (rgb[1] * alpha) / 255;
          data[i + 2] = (rgb[2] * alpha) / 255;
          data[i + 3] = alpha;
        }
    }
  }
  ctx.putImageData(image, 0, 0);
};

/**
 * A band's ground in mid French blue, its light pooled in stippled grain,
 * under a fine paper texture. Drawn once per size, with no animation.
 */
export const StippleGlow = () => {
  const canvas = useStaticCanvas((ctx) => drawStipple(ctx));
  return (
    <Box
      aria-hidden
      position="absolute"
      inset="0"
      bg={GROUND}
      pointerEvents="none"
    >
      <CanvasFill ref={canvas} />
      <Box position="absolute" inset="0" bgImage={grainLayer(9)} />
    </Box>
  );
};
