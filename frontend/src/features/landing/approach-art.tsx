import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import {
  seededRandom,
  smoothstep,
} from "@/components/site/canvas/canvas-utils";
import { INK } from "@/components/site/canvas/ink";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";

type ApproachArtProps = {
  stage: "converge" | "organize" | "branch";
  active: boolean;
};

const palette = [INK.rengo500, INK.rengo400, INK.sky, "#d0e2f9"];

export const ApproachArt = ({ stage, active }: ApproachArtProps) => {
  const ref = useStaticCanvas((ctx, width, height) => {
    // Keep the same points as the card expands. Only their spacing changes.
    const random = seededRandom(371);
    const scale = Math.min(1.35, Math.max(0.68, Math.sqrt(width / 500)));
    const count = Math.round(height * 10);
    for (let i = 0; i < count; i++) {
      const x = random();
      const lane = ((i % 5) - 2) / 2;
      const across = random() * 2 - 1;
      const noise = random() + random() - 1;
      const depth = random();
      // All three drawings meet at the same height at the card edges.
      let y = 0.5;
      if (stage === "converge") {
        const loose = 1 - smoothstep(0, 0.86, x);
        y +=
          loose * (0.52 * across + 0.18 * noise) +
          0.105 * Math.sin(2 * Math.PI * x);
      } else if (stage === "organize") {
        const spread = smoothstep(0, 0.38, x) * (1 - smoothstep(0.64, 1, x));
        y +=
          spread * (0.3 * lane + 0.025 * across) +
          0.052 * Math.sin(2 * Math.PI * x);
      } else {
        const spread = smoothstep(0.14, 1, x);
        y +=
          spread * (0.44 * lane + 0.06 * across) -
          0.08 * Math.sin(2 * Math.PI * x);
      }
      y +=
        0.035 * noise +
        0.065 * across * Math.sin(Math.PI * (2 * x + 0.2)) * depth;
      ctx.globalAlpha =
        (0.32 + 0.6 * depth) * smoothstep(0, 0.13, Math.min(y, 1 - y));
      ctx.fillStyle = palette[Math.floor(random() * 2.2 + depth * 1.7)];
      ctx.beginPath();
      ctx.arc(
        x * width,
        y * height,
        scale * (0.76 + 0.56 * depth + 0.46 * random() ** 6),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  });
  return (
    <CanvasFill
      ref={ref}
      pointerEvents="none"
      opacity={{ md: active ? 1 : 0.74 }}
      filter={{ md: active ? "brightness(1.16)" : "none" }}
      transition="opacity 350ms, filter 350ms"
      _motionReduce={{ transition: "none" }}
    />
  );
};
