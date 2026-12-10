import { useMotionEnabled } from "@/motion/use-motion-enabled";
import {
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type RefObject } from "react";

/** 0→1 progress of the page scroll, smoothed; drive a progress bar with it. */
export const usePageProgress = (): MotionValue<number> => {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
};

/**
 * Parallax offset for an element as it crosses the viewport. Attach `ref` to
 * the element and spread `style` onto a motion component. Zero travel when
 * motion is reduced.
 */
export const useParallax = <T extends HTMLElement>(
  distance = 60,
): {
  ref: RefObject<T>;
  y: MotionValue<number>;
} => {
  const enabled = useMotionEnabled();
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    enabled ? [distance, -distance] : [0, 0],
  );
  return { ref, y };
};

/**
 * Fades an element out, rising a little, as `ref`'s element (e.g. a hero)
 * scrolls up out of view, and back in as it returns: tied to the scroll
 * position, so it reverses on its own. Spread the values onto a motion
 * component's `style`. Fully shown when motion is reduced.
 */
export const useScrollFade = <T extends HTMLElement>(
  distance = 40,
  /** Fraction of `ref`'s height scrolled by which it has fully faded. */
  by = 0.6,
): {
  ref: RefObject<T>;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
} => {
  const enabled = useMotionEnabled();
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(
    scrollYProgress,
    [0, by],
    enabled ? [1, 0] : [1, 1],
  );
  const y = useTransform(
    scrollYProgress,
    [0, by],
    enabled ? [0, -distance] : [0, 0],
  );
  return { ref, opacity, y };
};
