import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import {
  seededRandom,
  smoothstep,
} from "@/components/site/canvas/canvas-utils";
import { INK } from "@/components/site/canvas/ink";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { INK_BG } from "@/components/site/site-constants";
import { Box } from "@chakra-ui/react";

type Illustration = "controls" | "core" | "isolation" | "encryption";

// All four illustrations use a centered 320 × 200 drawing space.
const draw = (ctx: CanvasRenderingContext2D, kind: Illustration) => {
  const random = seededRandom(124);
  const dot = (x: number, y: number, light: number, radius = 1) => {
    ctx.fillStyle =
      light > 0.85 ? "#e1efff" : light > 0.57 ? INK.sky : INK.rengo400;
    ctx.globalAlpha = Math.min(1, light);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  };

  switch (kind) {
    case "controls":
      // Three planes of records, with a check picked out on the upper grid.
      for (let layer = 2; layer >= 0; layer--) {
        for (let u = -14; u <= 14; u++)
          for (let v = -14; v <= 14; v++) {
            const x = (u - v) * 4,
              y = (u + v) * 1.9;
            const check =
              layer === 0 &&
              x >= -42 &&
              x <= 49 &&
              Math.abs(y - (16 - 0.69 * Math.abs(x + 11))) < 5;
            dot(
              x,
              y + 22 * (layer - 1),
              check ? 1 : (0.43 + random() * 0.32) * (1 - layer * 0.27),
              check ? 2.4 : 1.05,
            );
          }
      }
      break;
    case "core":
      // A dense core and a translucent outer shell, sampled on a sphere.
      for (const radius of [76, 24]) {
        const count = radius === 76 ? 2200 : 690;
        for (let i = 0; i < count; i++) {
          const z = 1 - (2 * (i + 0.5)) / count;
          const r = radius * Math.sqrt(1 - z * z);
          const angle = i * Math.PI * (3 - Math.sqrt(5));
          const light =
            radius === 76
              ? 0.36 + 0.26 * z + 0.28 * random()
              : 0.74 + 0.22 * z + 0.18 * random();
          dot(
            r * Math.cos(angle),
            r * Math.sin(angle),
            light,
            0.66 + random() * 0.58,
          );
        }
      }
      break;
    case "isolation":
      // Two rippling fields taper toward a clear, unbroken gap.
      for (const side of [-1, 1]) {
        for (let i = 0; i < 2200; i++) {
          const t = random(),
            v = random() * 2 - 1;
          const wave = Math.sin(v * 3.2 + t * 3.6 + side * 0.6);
          const x = side * (13 + 117 * t + 8 * wave);
          const y = v * (71 - 32 * t) + side * (24 * t + 12 * wave);
          dot(
            x,
            y,
            (0.55 + 0.45 * random()) * (1 - 0.85 * t),
            0.64 + 0.62 * random(),
          );
        }
      }
      break;
    case "encryption":
      // Ordered rows converge, cross, then disperse into a scrambled field.
      for (let row = -7; row <= 7; row++) {
        for (let col = -54; col <= 54; col++) {
          const x = col * 2.48;
          const progress = smoothstep(-48, 55, x);
          const spread = smoothstep(0, 103, x);
          const y =
            row * 6.8 * Math.cos(progress * Math.PI) +
            spread * 56 * (random() - 0.5);
          dot(
            x + spread * (random() - 0.5) * 8,
            y,
            (0.42 + 0.54 * random()) *
              (1 - 0.68 * smoothstep(92, 138, Math.abs(x))),
            0.72 + random() * 0.52,
          );
        }
      }
  }
};

export const SecurityIllustration = ({ kind }: { kind: Illustration }) => {
  const ref = useStaticCanvas((ctx, width, height) => {
    ctx.translate(width / 2, height / 2);
    ctx.scale(width / 320, height / 200);
    draw(ctx, kind);
  });
  return (
    <Box
      position="relative"
      aspectRatio={1.6}
      bg={INK_BG}
      borderRadius="6px"
      overflow="hidden"
      bgImage="radial-gradient(ellipse at center, #172b47, transparent 73%)"
    >
      <CanvasFill ref={ref} />
    </Box>
  );
};
