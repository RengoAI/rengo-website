import "./fonts.css";

/**
 * The brand system's web type scale, from the "Typography scale - Web" frame
 * of the Rengo Brand System Figma file. Every size, line height, tracking and
 * weight is the value bound to the Figma text style, in px, not the
 * annotation printed beside it (several annotations disagree with the style).
 */

export const brandFonts = {
  display: `"GT Canon", Georgia, "Times New Roman", serif`,
  sans: `Geist, "Inter Tight", Inter, ui-sans-serif, -apple-system, system-ui, sans-serif`,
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

type ScaleStep = {
  family: "display" | "sans";
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  /** Absent for display steps: their weight comes from the tone. */
  fontWeight?: number;
};

export const brandTypeScale = {
  d1: { family: "display", fontSize: 52, lineHeight: 52, letterSpacing: -1.44 },
  d2: { family: "display", fontSize: 44, lineHeight: 44, letterSpacing: -1 },
  d3: { family: "display", fontSize: 36, lineHeight: 38, letterSpacing: -0.88 },
  d4: { family: "display", fontSize: 30, lineHeight: 36, letterSpacing: -0.36 },
  d5: { family: "display", fontSize: 24, lineHeight: 28, letterSpacing: -0.27 },

  h1: {
    family: "sans",
    fontSize: 52,
    lineHeight: 52,
    letterSpacing: -1.56,
    fontWeight: 350,
  },
  h2: {
    family: "sans",
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: -0.9,
    fontWeight: 350,
  },
  h3: {
    family: "sans",
    fontSize: 36,
    lineHeight: 38,
    letterSpacing: -0.44,
    fontWeight: 400,
  },
  h4: {
    family: "sans",
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.3,
    fontWeight: 450,
  },
  h5: {
    family: "sans",
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: -0.11,
    fontWeight: 450,
  },

  bodyLg: {
    family: "sans",
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.04,
    fontWeight: 400,
  },
  bodyMd: {
    family: "sans",
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: 400,
  },
  bodySm: {
    family: "sans",
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    fontWeight: 400,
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
  captionDisplayMd: {
    family: "display",
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.4,
  },
  captionDisplaySm: {
    family: "display",
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: -0.4,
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

/** CSS for one step of the scale, with display weight picked by tone. */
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
    fontWeight: step.fontWeight ?? displayWeight[tone],
  };
};
