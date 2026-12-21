import { useMotionEnabled } from "@/motion/use-motion-enabled";
import { useEffect, useRef } from "react";

const FRAME_MS = 1000 / 30;

type AmbientFieldProps = {
  /** Line colour; defaults to the inherited text colour at low opacity. */
  color?: string;
  lines?: number;
  className?: string;
};

/**
 * Slow drifting line field for hero backgrounds. Absolutely fills its
 * positioned parent, ignores the pointer, pauses offscreen and when the tab
 * is hidden, and renders a single still frame for reduced-motion visitors.
 */
export const AmbientField = ({
  color = "currentColor",
  lines = 18,
  className,
}: AmbientFieldProps) => {
  const enabled = useMotionEnabled();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    let visible = true;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle =
        color === "currentColor" ? getComputedStyle(canvas).color : color;
      ctx.lineWidth = 1;
      for (let i = 0; i < lines; i++) {
        const base = (h / (lines + 1)) * (i + 1);
        ctx.globalAlpha = 0.08 + 0.12 * (i / lines);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y =
            base +
            Math.sin(x * 0.004 + t + i * 0.35) * 22 +
            Math.sin(x * 0.011 - t * 0.7 + i) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };
    // Drift this slow reads the same at 30fps, at half the main-thread cost.
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      t += 0.008;
      last = now;
      draw();
    };
    const start = () => {
      if (!raf && visible && !document.hidden)
        raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    draw();
    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener("resize", onResize);
    if (!enabled) return () => window.removeEventListener("resize", onResize);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    start();
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, color, lines]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};
