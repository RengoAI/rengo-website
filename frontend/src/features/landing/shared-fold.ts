import {
  seededRandom,
  smoothstep,
} from "@/components/site/canvas/canvas-utils";
import { INK } from "@/components/site/canvas/ink";
import { GRID_GUTTER } from "@/theme/tokens/layout";

const tints = ["#5579aa", INK.rengo400, INK.sky, "#d0e2f9"];

/** Each card crops a section of the same ribbon. */
export const drawSharedFold = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  index: number,
  layout: "pair" | "expanding-trio" = "pair",
) => {
  if (height <= 0) return;
  const sample = seededRandom(15 + index);
  const scale = Math.max(0.68, Math.min(1.34, width / 649));
  // Expanding cards need fixed sampling so dots stay in place as the crop stretches.
  const expanding = layout === "expanding-trio";
  const parts = expanding ? 3 : 2;
  const gap =
    !expanding && window.innerWidth >= 768
      ? parseFloat(GRID_GUTTER) / width
      : 0;
  const count = expanding ? Math.round(height * 16) : Math.floor(4150 * scale);

  for (let i = 0; i < count; i++) {
    // Extend the sampling area past the crop so the dots meet at both edges.
    const along = sample() * 1.32 - 0.16;
    const across = sample() * 2 - 1;
    const progress = (along + index * (1 + gap)) / (parts + gap);
    const phase = 8.43 * progress + 0.53;
    const center =
      0.51 +
      0.191 * Math.sin(6.66 * progress + 0.45) +
      0.056 * Math.sin(13.8 * progress - 0.31);
    const depth = 0.5 + 0.5 * Math.cos(phase) * across;
    const x = along + 0.112 * across;
    const y =
      center +
      across * (0.268 * Math.sin(phase) + 0.01) +
      0.014 * (sample() - 0.5) +
      0.025 * across * across * Math.cos(phase);
    const brightness = sample();
    const size = sample();
    const glint = sample();
    if (x < 0 || x > 1 || y < 0 || y > 1) continue;

    const radius =
      scale * (0.73 + 0.44 * size + 0.32 * depth + 0.38 * glint ** 7);
    ctx.fillStyle = tints[Math.floor(0.15 + 1.83 * glint + 1.23 * depth)];
    ctx.globalAlpha = Math.min(
      1,
      (0.3 + 0.38 * brightness + 0.31 * depth) *
        (0.91 - 0.17 * across) *
        (1 - smoothstep(0.83, 1, y)),
    );
    ctx.beginPath();
    ctx.arc(x * width, y * height, radius, 0, Math.PI * 2);
    ctx.fill();
  }
};
