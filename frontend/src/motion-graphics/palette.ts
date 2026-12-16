import { brandPalette as p } from "@/brand-system";

/**
 * The particle graphics' colors and dot styles, in one place so they are easy
 * to swap. From the Figma hero visual (node 300:1645). Canvas needs real color
 * values, so these are hexes, not `brandColor` CSS variables.
 *
 * Each dot style is one flat base color; the engine derives its lit and shaded
 * tones from it (lighter facing the light, darker away), so no new hues appear.
 */
export type DotStyle = {
  color: string;
  /** Share of all dots, 0–1; shares should sum to 1. */
  share: number;
  /** Size range in px as drawn in Figma, at `FIGMA_FRAME_WIDTH`. */
  size: readonly [number, number];
  /** How far toward white a dot facing the light goes, 0–1 (default 0.4). */
  lift?: number;
};

export type ParticlePalette = {
  background: string;
  /**
   * A soft radial vignette over the background: darker at `center` (fractions
   * of the stage), easing to slightly lighter at the edges. Each is a mix
   * toward black or white, 0–1, so it stays the background's own grey.
   */
  vignette?: { center: readonly [number, number]; dark: number; light: number };
  dots: readonly DotStyle[];
  /**
   * The darkest tone a dot takes, fully away from the light: dots shade all
   * the way to it. Without it, dots shade partway toward black. Give no dot
   * style a base darker than it, or that style stays darker.
   */
  shadow?: string;
  /**
   * What far dots fade toward over a version's own gradient background, in
   * place of the gradient's midpoint: for a graphic laid over a different
   * ground than its version's.
   */
  fade?: string;
  /**
   * A lighter color the main dots (the first style) take on the side facing
   * the light and toward the viewer, so a form reads as shaded. `threshold`
   * (0–1) is how lit and near a dot must be; `softness` dithers the edge.
   */
  highlight?: Omit<DotStyle, "share" | "size"> & {
    threshold: number;
    softness: number;
  };
};

/** Width of the Figma frame the dot sizes were drawn at. */
export const FIGMA_FRAME_WIDTH = 814;

export const particlePalette: ParticlePalette = {
  background: p.gray[900],
  vignette: { center: [0.43, 0.43], dark: 0.3, light: 0.05 },
  dots: [
    // Main dots: a steel blue with no brand token.
    { color: "#4a6e8a", share: 0.78, size: [2.1, 2.7], lift: 0.42 },
    // A faint inner structure, not highlights.
    { color: p.blue.ink, share: 0.22, size: [1.6, 1.6], lift: 0.16 },
  ],
};

/**
 * A version's own stage background, in place of the palette's flat one: a
 * vertical gradient through these colors, top to bottom, with no vignette.
 */
export type StageBackground = {
  gradient: readonly string[];
  /**
   * Draws no background, for a graphic laid over a page's own; far dots
   * still fade toward the gradient's midpoint.
   */
  transparent?: boolean;
};

/** The stage's background as CSS, for the elements around the canvas. */
export const stageBackgroundCss = (
  palette: ParticlePalette,
  background?: StageBackground,
) =>
  background
    ? `linear-gradient(180deg, ${background.gradient.join(", ")})`
    : palette.background;

/** Color helpers, shared with the engine. */
export const hexToRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const v = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};

/** Mixes an rgb color toward another by k (0–1). */
export const mix = (a: number[], b: number[], k: number) =>
  a.map((v, c) => v + (b[c] - v) * k);
export const toHex = (rgb: number[]) =>
  "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

/** Mixes one hex color toward another by k (0–1), e.g. a token toward black. */
export const mixHex = (a: string, b: string, k: number) =>
  toHex(mix(hexToRgb(a), hexToRgb(b), k));
