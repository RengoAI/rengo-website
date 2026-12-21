import { useReducedMotion } from "motion/react";

/** False when the visitor prefers reduced motion; every component gates on this. */
export const useMotionEnabled = (): boolean => !useReducedMotion();
