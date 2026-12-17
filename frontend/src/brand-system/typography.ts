import "./fonts.css";

/**
 * The brand system's web type scale, from the "Typography scale - Web" frame
 * of the Rengo Brand System Figma file. Every size, line height, tracking and
 * weight is the value bound to the Figma text style, in px, not the
 * annotation printed beside it (several annotations disagree with the style).
 */

export const brandFonts = {
  display: `"GT Canon", Georgia, "Times New Roman", serif`,
  sans: `Geist, "Geist Variable", "Inter Tight", Inter, ui-sans-serif, -apple-system, system-ui, sans-serif`,
  logo: `Newsreader, Georgia, "Times New Roman", serif`,
  mono: `"Geist Mono", SFMono-Regular, Menlo, ui-monospace, monospace`,
} as const;

/** The background a piece of display type sits on. */
export type BrandTone = "light" | "dark";

/** GT Canon Regular on light backgrounds, Light on dark ones. */
export const displayWeight: Record<BrandTone, number> = {
  light: 400,
  dark: 300,
};

/**
 * Geist on dark backgrounds is set at 350 at most: light text on a dark
 * ground reads heavier than the same weight on light. Steps already lighter
 * keep their own weight; `h4` drops to 300 (`darkWeight`).
 */
export const sansWeightOnDark = 350;

/** A Geist weight for a tone: the weight given on light, at most 350 on dark. */
export const sansWeight = (weight: number, tone: BrandTone = "light") =>
  tone === "dark" ? Math.min(weight, sansWeightOnDark) : weight;

type ScaleStep = {
  family: "display" | "sans";
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  /** Absent for display steps: their weight comes from the tone. On a dark
   * tone a sans step is capped at `sansWeightOnDark`, or takes `darkWeight`. */
  fontWeight?: number;
  /** A sans step's own weight on dark tones, in place of the cap. */
  darkWeight?: number;
};

export const brandTypeScale = {
  d1: { family: "display", fontSize: 52, lineHeight: 52, letterSpacing: -1.44 },
  d2: { family: "display", fontSize: 44, lineHeight: 44, letterSpacing: -1 },
  d3: { family: "display", fontSize: 36, lineHeight: 38, letterSpacing: -0.88 },
  d4: { family: "display", fontSize: 30, lineHeight: 36, letterSpacing: -0.36 },
  d5: { family: "display", fontSize: 24, lineHeight: 28, letterSpacing: -0.27 },

  h1: {
    family: "sans",
    fontSize: 56,
    lineHeight: 56,
    letterSpacing: -1.46,
    fontWeight: 350,
  },
  h2: {
    family: "sans",
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: -0.96,
    fontWeight: 350,
  },
  h3: {
    family: "sans",
    fontSize: 36,
    lineHeight: 38,
    letterSpacing: -0.76,
    fontWeight: 400,
  },
  h4: {
    family: "sans",
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.28,
    fontWeight: 400,
    darkWeight: 300,
  },
  h5: {
    family: "sans",
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: -0.12,
    fontWeight: 450,
  },

  bodyLg: {
    family: "sans",
    fontSize: 18,
    lineHeight: 30,
    letterSpacing: -0.04,
    fontWeight: 350,
  },
  bodyMd: {
    family: "sans",
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: 350,
  },
  bodySm: {
    family: "sans",
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    fontWeight: 350,
  },

  captionMd: {
    family: "sans",
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.07,
    fontWeight: 400,
  },
  captionSm: {
    family: "sans",
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.06,
    fontWeight: 400,
  },
  /** The smallest print: the footer's copyright. */
  captionXs: {
    family: "sans",
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 0,
    fontWeight: 300,
  },

  /** Body SM at the label weight: row labels and small emphasis. */
  label: {
    family: "sans",
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    fontWeight: 450,
  },
} as const satisfies Record<string, ScaleStep>;

export type BrandTypeVariant = keyof typeof brandTypeScale;

/** CSS for one step of the scale, its weight picked by tone. */
export const brandTypeStyle = (
  variant: BrandTypeVariant,
  tone: BrandTone = "light",
) => {
  const step: ScaleStep = brandTypeScale[variant];
  return {
    fontFamily: brandFonts[step.family],
    fontSize: `${step.fontSize}px`,
    lineHeight: `${step.lineHeight}px`,
    letterSpacing: `${step.letterSpacing}px`,
    fontWeight:
      step.fontWeight === undefined
        ? displayWeight[tone]
        : tone === "dark" && step.darkWeight !== undefined
          ? step.darkWeight
          : sansWeight(step.fontWeight, tone),
  };
};

/**
 * Type that steps through the scale by breakpoint, e.g. `{ base: "d3", lg:
 * "d2" }`: each step's size, leading, tracking and weight at its
 * breakpoint, in the face of its largest step (steps share a face).
 */
export const responsiveType = (
  steps: Partial<Record<"base" | "md" | "lg", BrandTypeVariant>>,
  tone?: BrandTone,
) => {
  const styles = Object.entries(steps).map(
    ([bp, v]) => [bp, brandTypeStyle(v, tone)] as const,
  );
  const largest = styles[styles.length - 1][1];
  const at = <
    K extends "fontSize" | "lineHeight" | "letterSpacing" | "fontWeight",
  >(
    k: K,
  ) => Object.fromEntries(styles.map(([bp, style]) => [bp, style[k]]));
  return {
    fontFamily: largest.fontFamily,
    fontWeight: at("fontWeight"),
    fontSize: at("fontSize"),
    lineHeight: at("lineHeight"),
    letterSpacing: at("letterSpacing"),
  };
};
