/** Shared easing, duration and stagger tokens. Every motion component reads these. */
export const ease = {
  /** Default entrance: fast start, long settle. */
  out: [0.16, 1, 0.3, 1],
  /** Symmetric, for loops and progress. */
  inOut: [0.65, 0, 0.35, 1],
  /** Exits. */
  in: [0.7, 0, 0.84, 0],
} as const satisfies Record<string, readonly [number, number, number, number]>;

export const duration = {
  fast: 0.2,
  base: 0.6,
  slow: 0.9,
  ambient: 24,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
  loose: 0.15,
} as const;

/**
 * Reveal once any part has crossed 80px into the viewport. A fractional
 * `amount` never fires for sections taller than 1/amount viewports.
 */
export const viewportDefaults = {
  once: true,
  amount: "some",
  margin: "0px 0px -80px 0px",
} as const;

export const spring = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.6,
} as const;
