import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { seededRandom } from "@/components/site/canvas/canvas-utils";
import { INK } from "@/components/site/canvas/ink";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { NAV_H } from "@/components/site/site-constants";
import { Box } from "@chakra-ui/react";

// The Opportunity's four trajectories, drawn once at the hero's actual size.
export const PlatformCurves = () => {
  const ref = useStaticCanvas((ctx, width, height) => {
    const random = seededRandom(4417);
    const scale = Math.min(1.5, Math.max(0.76, width / 1250));
    const baseline = 0.86;
    const curves = [0.035, 0.22, 0.51, 0.79];

    curves.forEach((rise, index) => {
      const y = (x: number) =>
        height *
        (baseline - rise * (index === 0 ? x : 0.058 * x + 0.942 * x ** 2.55));
      const strength = [0.34, 0.45, 0.65, 1][index];

      // Feather a band of blue below each line, fading toward the lower edge.
      ctx.save();
      ctx.beginPath();
      for (let x = -1; x <= width + 1; x++)
        ctx.lineTo(x, y(Math.max(0, x / width)));
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.filter = `blur(${18 * scale}px)`;
      ctx.globalAlpha = 0.24 * strength;
      const glow = ctx.createLinearGradient(0, 0, 0, height);
      glow.addColorStop(0, INK.rengo500);
      glow.addColorStop(0.76, INK.rengo500);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fill();
      ctx.restore();

      // A crisp center with a looser, out-of-focus field around it.
      // Batch the soft dots so the blur runs only once per curve.
      const drawDots = (soft: boolean) => {
        ctx.save();
        if (soft) ctx.filter = `blur(${1.4 * scale}px)`;
        ctx.fillStyle = INK.sky;
        ctx.globalAlpha = strength * 0.32;
        ctx.beginPath();
        const count = width * (soft ? 0.56 : 1.65);
        for (let i = 0; i < count; i++) {
          const x = random();
          const spread = 7 + 17 * Math.sin(5 * x + index * 0.65) ** 2;
          const offset =
            (2 * random() - 1) * spread * scale * (soft ? 1.65 : random() ** 2);
          const radius = scale * (soft ? 2.1 : 0.78 + random() * 0.8);
          if (!soft) {
            ctx.beginPath();
            ctx.globalAlpha = strength * (0.38 + random() * 0.6);
            ctx.fillStyle = random() > 0.7 ? INK.sky : INK.rengo400;
          }
          ctx.moveTo(x * width + radius, y(x) + offset);
          ctx.arc(x * width, y(x) + offset, radius, 0, Math.PI * 2);
          if (!soft) ctx.fill();
        }
        if (soft) ctx.fill();
        ctx.restore();
      };
      drawDots(true);
      drawDots(false);
    });
  });

  return (
    <Box
      position={{ base: "relative", lg: "absolute" }}
      flex="1"
      minH="200px"
      inset={{ lg: 0 }}
      top={{ lg: `${NAV_H}px` }}
      pointerEvents="none"
      aria-hidden
      css={{
        maskImage: {
          lg: "radial-gradient(ellipse 56% 33% at 0% 48%, transparent 48%, black 100%)",
        },
      }}
    >
      <CanvasFill ref={ref} />
    </Box>
  );
};
