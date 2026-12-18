/**
 * The brand system's colors, in two layers.
 *
 * Primitives (`brandPalette`, `brandColor.<hue>.<step>`) are raw values named
 * by hue, with no role attached. `neutral` is the Rengo Brand System Figma's
 * "2.5 Color — Neutrals" frame (node 7:190) step for step, plus `noir`, the
 * Ink of "2.2 Color — Primary". `blue.signal|mist|void` are the
 * Figma's other named swatches as the site build uses them; the remaining
 * steps are fills the site mockups use without a variable, the numbered
 * scales running light (low) to dark (high).
 *
 * Semantic tokens (`brandSemantic`) are the only roles: five of them, each
 * pointing at a primitive and never holding a hex value itself.
 *
 * Every value is a CSS custom property that `BrandPage` sets on the page
 * root, so `brandColor.*` and `brandSemantic.*` only resolve inside one.
 */
/** The lightest gray, which is also the page's paper. */
const GRAY_25 = "#fafafa";

export const brandPalette = {
  neutral: {
    white: "#ffffff",
    paper: GRAY_25,
    slate: "#8a93a0",
    graphite: "#4e5561",
    noir: "#1a1b22",
  },
  blue: {
    cloud: "#edf0f2",
    frost: "#cedcf2",
    ice: "#c2daf7",
    mist: "#d8dedd",
    /** A cool blue-grey: the open card in "From strategy to deployment". */
    haze: "#dfe3ec",
    periwinkle: "#8594bd",
    dusk: "#869eb0",
    harbor: "#4c5b76",
    /** Halfway from harbor to ink (harbor 1:1 with ink): the closed cards in
     * "From strategy to deployment". */
    storm: "#34405a",
    signal: "#296ddb",
    ink: "#1b2639",
    /** The solid dark: primary buttons, dark bands, shadows. */
    void: "#2c2b31",
  },
  /** Even steps of lightness (CIELAB L*) from 25 to 900, with 50 and 75
   * splitting the gap between 25 and 100 into thirds. */
  gray: {
    25: GRAY_25,
    50: "#eeeeee",
    75: "#e2e2e2",
    100: "#d6d6d6",
    200: "#b3b3b3",
    300: "#919191",
    400: "#717171",
    500: "#525252",
    700: "#363636",
    900: "#1b1b1b",
  },
  night: {
    600: "#3c3c4b",
    650: "#363545",
    750: "#2a2934",
  },
} as const;

type Palette = typeof brandPalette;
type Hue = keyof Palette;

const cssVarName = (hue: string, step: string) => `--brand-${hue}-${step}`;
const cssVar = (hue: string, step: string) => `var(${cssVarName(hue, step)})`;

const primitiveVars = Object.fromEntries(
  Object.entries(brandPalette).flatMap(([hue, steps]) =>
    Object.entries(steps).map(([step, hex]) => [cssVarName(hue, step), hex]),
  ),
);

/**
 * `brandColor.neutral.paper` → `var(--brand-neutral-paper)`. Valid inside a
 * `BrandPage`.
 */
export const brandColor = Object.fromEntries(
  Object.entries(brandPalette).map(([hue, steps]) => [
    hue,
    Object.fromEntries(Object.keys(steps).map((s) => [s, cssVar(hue, s)])),
  ]),
) as { [H in Hue]: { [S in keyof Palette[H]]: string } };

/**
 * The five semantic tokens, by CSS variable name, each set to a primitive:
 * text in three strengths from the neutral scale, Signal for links and
 * interactive accents, and the hairline rule between rows and sections.
 */
export const brandSemanticTokens = {
  "primary-text": brandColor.neutral.noir,
  "secondary-text": brandColor.neutral.graphite,
  "tertiary-text": brandColor.neutral.slate,
  "link-button": brandColor.blue.signal,
  "hairline-divider": brandColor.gray[50],
} as const;

type SemanticName = keyof typeof brandSemanticTokens;

/** `brandSemantic["primary-text"]` → `var(--brand-primary-text)`. */
export const brandSemantic = Object.fromEntries(
  Object.keys(brandSemanticTokens).map((name) => [
    name,
    `var(--brand-${name})`,
  ]),
) as { [N in SemanticName]: string };

/** Every primitive and semantic token as a CSS custom property. */
export const brandColorVars = {
  ...primitiveVars,
  ...Object.fromEntries(
    Object.entries(brandSemanticTokens).map(([name, value]) => [
      `--brand-${name}`,
      value,
    ]),
  ),
} as React.CSSProperties;
