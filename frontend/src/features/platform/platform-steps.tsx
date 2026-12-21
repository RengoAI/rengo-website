import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { drawOfferingArt, steps } from "@/components/site/canvas/offering-art";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { Box } from "@chakra-ui/react";

export const PlatformSteps = () => {
  const ref = useStaticCanvas((ctx, width, height) => {
    drawOfferingArt(ctx, width, height, steps);
  });

  return (
    <Box position="relative" bg="site.bg.ink" pointerEvents="none" aria-hidden>
      <CanvasFill ref={ref} />
    </Box>
  );
};
