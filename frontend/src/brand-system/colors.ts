/**
 * The brand system's colors, in two layers.
 *
 * Primitives (`brandPalette`, `brandColor.<hue>.<step>`) are raw values named
 * by hue, with no role attached. `neutral` is the Rengo Brand System Figma's
 * "2.5 Color — Neutrals" frame (node 7:190) step for step, plus `noir`, the
 * Ink of "2.2 Color — Primary". `blue.signal|mist|void`, `earth.*` are the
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
export const brandPalette = {
  neutral: {
    white: "#ffffff",
    paper: "#f5f5f5",
    fog: "#dfe0dc",
    plane: "#d0d6de",
    slate: "#8a93a0",
    graphite: "#4e5561",
    noir: "#1a1b22",
  },
  blue: {
    cloud: "#edf0f2",
    frost: "#cedcf2",
    ice: "#c2daf7",
    mist: "#d8dedd",
    periwinkle: "#8594bd",
    dusk: "#869eb0",
    harbor: "#4c5b76",
    signal: "#296ddb",
    ink: "#1b2639",
    /** The solid dark: primary buttons, dark bands, shadows. */
    void: "#2c2b31",
  },
  earth: {
    lagoon: "#2f5a6b",
    oxblood: "#4e2538",
  },
  gray: {
    75: "#efefef",
    100: "#ececec",
    115: "#e5e5e5",
    200: "#dbdada",
    225: "#d6d6d6",
    250: "#c8c8c8",
    300: "#b5b5b5",
    375: "#8c939a",
    400: "#878c91",
    600: "#505050",
    900: "#1b1b1b",
  },
  night: {
    600: "#3c3c4b",
    650: "#363545",
    750: "#2a2934",
  },
  plum: {
    800: "#2b1b39",
    850: "#231a1d",
    900: "#200d1b",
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
  "hairline-divider": brandColor.gray[100],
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
