import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { drawOfferingArt } from "@/components/site/canvas/offering-art";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { Box } from "@chakra-ui/react";

type Context = CanvasRenderingContext2D;
type Draw = (ctx: Context) => void;

const wash = (ctx: Context, x: number, y: number, dx: number, dy: number) => {
  const g = ctx.createLinearGradient(x, y, x + dx, y + dy);
  g.addColorStop(0, "#c5f6ff");
  g.addColorStop(0.08, "#80caff");
  g.addColorStop(0.42, "#488cdece");
  g.addColorStop(1, "#21457400");
  ctx.fillStyle = g;
};

const alignment: Draw = (ctx) => {
  for (let i = 0; i < 5; i++) {
    const y = 40 + 41 * i;
    const x = 70 + Math.abs(i - 2) * 56;
    ctx.globalAlpha = i === 2 ? 1 : 0.64;
    wash(ctx, x, y, 420 - x, 0);
    ctx.fillRect(x, y, 420 - x, 34);
  }
};

const lattice: Draw = (ctx) => {
  ctx.translate(240, 140);
  ctx.transform(1, -0.24, 0.42, 0.84, 0, 0);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++) {
      const x = i * 86 - 169,
        y = j * 66 - 96;
      ctx.globalAlpha = 1 - (i + j) * 0.09;
      wash(ctx, x, y, 20, 65);
      ctx.fillRect(x, y, 80, 60);
    }
};

const growth: Draw = (ctx) => {
  for (let i = 0; i < 7; i++) {
    const x = 53 + 54 * i,
      y = 198 - 158 * (i / 6) ** 2;
    wash(ctx, x, y, 0, 244 - y);
    ctx.fillRect(x, y, 48, 244 - y);
  }
};

const artwork = [alignment, lattice, growth];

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
      <CanvasFill
        ref={canvas}
        filter="invert(1) hue-rotate(180deg) saturate(0.68)"
        mixBlendMode="multiply"
      />
    </Box>
  );
};
