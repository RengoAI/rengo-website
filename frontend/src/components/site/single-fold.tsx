import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { INK } from "@/components/site/canvas/ink";
import {
  seededRandom,
  smoothstep,
} from "@/components/site/canvas/canvas-utils";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";

/** A single ribbon below the booking link, drawn only when its box changes. */
const drawFold = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) => {
  const compact = width < 960;
  const density = compact ? 0.45 : width < 1024 ? 0.7 : 1;
  const scale = Math.min(1.25, Math.max(0.62, width / 1450));
  // Lift the left edge on wide screens and leave the button room on short ones.
  const lift = 0.255 + 0.443 * smoothstep(1000, 1380, width);
  const drop = 0.036 * (1 - smoothstep(430, 600, height));

  const sample = seededRandom(31);

  for (let i = 0; i < 4450; i++) {
    const along = sample() * 1.16 - 0.08;
    const across = sample() * 2 - 1;
    const size = sample();
    const tint = sample();
    const fleck = sample();
    const brightness = sample();
    const x = along + 0.06 * across;
    if (sample() > density || x < 0 || x > 1) continue;

    const center = compact
      ? 0.852 -
        0.137 * (1 - smoothstep(-0.06, 0.54, x)) -
        0.034 * smoothstep(0.59, 1.1, x)
      : 0.858 +
        drop -
        lift * (1 - smoothstep(-0.093, 0.426, x)) -
        0.222 * smoothstep(0.58, 1.15, x) +
        0.018 * Math.sin(10 * x + 0.55);
    // The ribbon turns edge-on as its projected width passes through zero.
    const twist = 0.16 + 0.84 * Math.sin(along * 8.57 + 1.1);
    const fold =
      (compact ? 0.047 : 0.106) * (across * twist + 0.14 * (size - 0.5));
    const y = center + fold + 0.002 * (fleck - 0.5);
    const light =
      0.5 + 0.5 * Math.cos(along * 2 * Math.PI * 1.34 + 0.85 * across + 0.6);
    const edge = smoothstep(0.04, 0.5, Math.abs(x - 0.49));
    const radius =
      scale * (0.96 + 0.53 * size + 0.39 * fleck ** 6 + 0.11 * light);
    ctx.fillStyle =
      tint > 0.88 ? INK.sky : tint > 0.39 ? INK.rengo400 : INK.rengo500;
    ctx.globalAlpha =
      (0.28 + 0.3 * light + 0.22 * brightness) *
      (0.47 + 0.44 * edge) *
      (1 - smoothstep(0.85, 0.991, y));
    ctx.beginPath();
    ctx.arc(x * width, y * height, radius, 0, 2 * Math.PI);
    ctx.fill();
  }
};

export const SingleFold = () => {
  const ref = useStaticCanvas(drawFold);
  return <CanvasFill ref={ref} pointerEvents="none" />;
};
