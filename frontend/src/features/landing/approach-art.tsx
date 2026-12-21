import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { drawOfferingArt } from "@/components/site/canvas/offering-art";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { Box } from "@chakra-ui/react";

type Context = CanvasRenderingContext2D;

// Three planes narrow to one direction, then stack into a working system.
const planes = (converge: boolean) => (ctx: Context) => {
  for (let i = 0; i < 3; i++) {
    const x = converge ? 88 - i * 32 : 114 - i * 32;
    const y = converge ? 48 + i * 80 : 40 + i * 70;
    const endX = converge ? 440 : x + 330;
    const endY = converge ? 80 : y - 28;
    const light = ctx.createLinearGradient(x, y, endX, endY);
    light.addColorStop(0, ["#b9f2ff", "#77c8f6", "#478cca"][i]);
    light.addColorStop(0.42, "#4685ce");
    if (converge) light.addColorStop(0.85, "#4685ce99");
    light.addColorStop(1, "#25497700");
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.lineTo(endX, endY + (converge ? 0 : 62));
    ctx.lineTo(x, y + (converge ? 52 : 62));
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(204, 249, 255, 0.6)";
    ctx.fillRect(x, y, 1, converge ? 52 : 62);
  }
};

// Successive horizons extend the same curve into a wider reach.
const horizons = (ctx: Context) => {
  ctx.save();
  ctx.translate(240, 375);
  for (const radius of [320, 273, 226]) {
    const light = ctx.createRadialGradient(0, 0, radius - 86, 0, 0, radius);
    light.addColorStop(0, "#25497700");
    light.addColorStop(0.7, "#3e80c4aa");
    light.addColorStop(0.96, "#74bcf8");
    light.addColorStop(1, "#ceffff");
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.arc(0, 0, radius, Math.PI, 2 * Math.PI);
    ctx.fill();
  }
  ctx.restore();
  const fade = ctx.createLinearGradient(12, 0, 468, 0);
  fade.addColorStop(0, "#0000");
  fade.addColorStop(0.55, "#000");
  fade.addColorStop(1, "#0000");
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = fade;
  ctx.fillRect(-100, 0, 680, 400);
  const base = ctx.createLinearGradient(0, 164, 0, 270);
  base.addColorStop(0, "#000");
  base.addColorStop(1, "#0000");
  ctx.fillStyle = base;
  ctx.fillRect(-100, 0, 680, 400);
};

const artwork = [planes(true), planes(false), horizons];

export const ApproachArt = ({
  index,
  active,
}: {
  index: number;
  active: boolean;
}) => {
  const canvas = useStaticCanvas((ctx, width, height) =>
    drawOfferingArt(ctx, width, height, artwork[index]),
  );

  return (
    <Box
      aria-hidden
      position="absolute"
      top="0"
      left="50%"
      transform="translateX(-50%)"
      // Keep the canvas at its expanded size while the card animates.
      w={{ base: "full", md: "calc((100cqw - 16px) * 2.79 / 4.79)" }}
      h={{ base: "54%", md: "64%" }}
      pointerEvents="none"
      opacity={{ base: 1, md: active ? 1 : 0 }}
      transition={active ? "opacity 350ms ease 200ms" : "opacity 150ms ease"}
      _motionReduce={{ transition: "none" }}
    >
      <CanvasFill ref={canvas} />
    </Box>
  );
};
