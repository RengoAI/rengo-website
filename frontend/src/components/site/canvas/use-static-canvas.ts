import { useEffect, useRef } from "react";

/** Paint in CSS pixels on mount and resize, without an animation loop. */
export const useStaticCanvas = (
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void,
) => {
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRef.current(ctx, width, height);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return ref;
};
