import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { drawSharedFold } from "./shared-fold";

type ApproachArtProps = {
  index: number;
  active: boolean;
};

export const ApproachArt = ({ index, active }: ApproachArtProps) => {
  const ref = useStaticCanvas((ctx, width, height) => {
    drawSharedFold(ctx, width, height, index, "expanding-trio");
  });
  return (
    <CanvasFill
      ref={ref}
      pointerEvents="none"
      opacity={{ md: active ? 1 : 0.86 }}
      filter={{ md: active ? "brightness(1.12)" : "none" }}
      transition="opacity 350ms, filter 350ms"
      _motionReduce={{ transition: "none" }}
    />
  );
};
