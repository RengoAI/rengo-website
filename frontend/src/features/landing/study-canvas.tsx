import { useEffect, useRef } from "react";
import { drawStudy, type Study } from "./offering-art";

// Draw once at a fixed resolution. Let the browser fit the image as a card expands.
export const StudyCanvas = ({ study }: { study: Study }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 1440, 840);
    drawStudy(ctx, 1440, 840, study.draw);
  }, [study]);
  return (
    <canvas
      ref={ref}
      width={1440}
      height={840}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        pointerEvents: "none",
      }}
      aria-hidden
    />
  );
};
