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
