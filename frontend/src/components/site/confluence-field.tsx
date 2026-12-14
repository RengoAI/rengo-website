import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import {
  type ConfluenceConfig,
  type ConfluencePalette,
  createConfluence,
} from "@/components/site/canvas/confluence";
import { INK } from "@/components/site/canvas/ink";
import { NAV_H } from "@/components/site/site-constants";
import { StillDots } from "@/components/site/statement-band";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box } from "@chakra-ui/react";
import { mix } from "color2k";
import { useEffect, useRef, useState } from "react";

/**
 * The hero's blues: far particles a shade under Rengo blue, near ones and
 * the grid in the lighter Rengo blue, the neck glowing toward sky.
 */
export const HERO_PALETTE: ConfluencePalette = {
  far: mix(INK.rengo500, "#000000", 0.12),
  near: INK.rengo400,
  glow: INK.sky,
};

/** The hero's field: its neck three quarters of the way across. */
const HERO_CONFIG: Partial<ConfluenceConfig> = { neckAt: 0.75 };

/** Where a still frame sits in the loop: the grid already formed. */
const STILL_AT = 0.3;

/**
 * The confluence field behind a hero, from under the nav to its section's
 * heading, which it stays above at every size. It runs only while on
 * screen, holds still under reduced motion, and falls back to still dots
 * without WebGL.
 */
export const ConfluenceField = ({
  palette = HERO_PALETTE,
  config = HERO_CONFIG,
}: {
  palette?: ConfluencePalette;
  config?: Partial<ConfluenceConfig>;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || fallback) return;
    const field = createConfluence(canvas, palette, config);
    if (!field) {
      setFallback(true);
      return;
    }

    // The art fills the space above the heading, less a little air.
    const heading = canvas.closest("section")?.querySelector("h1");
    const fit = () => {
      const top = canvas.getBoundingClientRect().top;
      const title = heading?.getBoundingClientRect().top;
      field.resize(title === undefined ? undefined : title - top - 24);
    };
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    if (heading) resize.observe(heading);
    fit();

    let frame: number | undefined;
    let elapsed = STILL_AT * field.loopPeriod;
    let last = 0;
    const tick = (now: number) => {
      elapsed += last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      field.draw(elapsed);
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      last = 0;
    };
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced && frame === undefined)
        frame = requestAnimationFrame(tick);
      else if (!entry.isIntersecting) stop();
    });
    visible.observe(canvas);
    field.draw(elapsed);

    const lost = () => setFallback(true);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      stop();
      visible.disconnect();
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      field.dispose();
    };
  }, [fallback, reduced, palette, config]);

  return (
    <Box
      position="absolute"
      zIndex="-1"
      inset="0"
      top={`${NAV_H}px`}
      pointerEvents="none"
      aria-hidden
    >
      {fallback ? <StillDots /> : <CanvasFill ref={ref} />}
    </Box>
  );
};
