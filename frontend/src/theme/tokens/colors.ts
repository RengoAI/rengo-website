import { defineTokens } from "@chakra-ui/react";
import { rgba } from "color2k";

export const colors = defineTokens.colors({
  nearBlack: { value: "#090F1A" },
  transparent: { value: "transparent" },
  current: { value: "currentColor" },
  black: { value: "#09090B" },
  white: { value: "#FFFFFF" },
  whiteAlpha: {
    50: { value: "rgba(255, 255, 255, 0.04)" },
    100: { value: "rgba(255, 255, 255, 0.06)" },
    150: { value: "rgba(255, 255, 255, 0.10)" },
    200: { value: "rgba(255, 255, 255, 0.08)" },
    300: { value: "rgba(255, 255, 255, 0.16)" },
    400: { value: "rgba(255, 255, 255, 0.24)" },
    450: { value: "rgba(255, 255, 255, 0.42)" },
    500: { value: "rgba(255, 255, 255, 0.36)" },
    550: { value: "rgba(255, 255, 255, 0.52)" },
    600: { value: "rgba(255, 255, 255, 0.48)" },
    700: { value: "rgba(255, 255, 255, 0.64)" },
    800: { value: "rgba(255, 255, 255, 0.80)" },
    900: { value: "rgba(255, 255, 255, 0.92)" },
    950: { value: "rgba(255, 255, 255, 0.95)" },
  },
  blackAlpha: {
    50: { value: "rgba(0, 0, 0, 0.04)" },
    100: { value: "rgba(0, 0, 0, 0.06)" },
    200: { value: "rgba(0, 0, 0, 0.08)" },
    300: { value: "rgba(0, 0, 0, 0.16)" },
    400: { value: "rgba(0, 0, 0, 0.24)" },
    500: { value: "rgba(0, 0, 0, 0.36)" },
    600: { value: "rgba(0, 0, 0, 0.48)" },
    700: { value: "rgba(0, 0, 0, 0.64)" },
    800: { value: "rgba(0, 0, 0, 0.80)" },
    900: { value: "rgba(0, 0, 0, 0.92)" },
    950: { value: "rgba(0, 0, 0, 0.95)" },
  },
  gray: {
    25: { value: "#FCFCFD" },
    50: { value: "#FAF9FC" },
    75: { value: "#F5F5F5" },
    100: { value: "#F2F2F7" },
    115: { value: "#EEF1F5" },
    125: { value: "#E5E5EA" },
    150: { value: "#EBEBF1" },
    200: { value: "#E4E4EC" },
    275: { value: "#B8C0CE" },
    300: { value: "#D0D1DD" },
    400: { value: "#9998B3" },
    500: { value: "#676685" },
    600: { value: "#474A67" },
    700: { value: "#373454" },
    800: { value: "#1E1D39" },
    850: { value: "#16162A" },
    875: { value: "#121224" },
    900: { value: "#101828" },
    950: { value: "#0A0A1A" },
  },
  red: {
    50: { value: "#fef3f3" },
    100: { value: "#fde5e5" },
    150: { value: "#fcdada" },
    200: { value: "#fad0d0" },
    300: { value: "#f5a9a9" },
    350: { value: "#f19191" },
    400: { value: "#ed7a7a" },
    500: { value: "#e35555" },
    600: { value: "#d93939" },
    700: { value: "#b32929" },
    800: { value: "#8a1f1f" },
    900: { value: "#5c1414" },
    950: { value: "#380c0c" },
  },
  orange: {
    50: { value: "#fdf8f4" },
    100: { value: "#f9eedf" },
    150: { value: "#f6e5d0" },
    200: { value: "#f2dcc2" },
    300: { value: "#e8c49a" },
    400: { value: "#d9a775" },
    500: { value: "#c48a58" },
    600: { value: "#a6714a" },
    700: { value: "#84593c" },
    800: { value: "#654430" },
    900: { value: "#453023" },
    950: { value: "#2b1e17" },
  },
  yellow: {
    25: { value: "#fefdf9" },
    50: { value: "#fdfbf3" },
    75: { value: "#fbf7e8" },
    100: { value: "#f9f3dc" },
    150: { value: "#f6ecc9" },
    200: { value: "#f2e6b5" },
    300: { value: "#e5d088" },
    400: { value: "#d1b560" },
    500: { value: "#b89744" },
    600: { value: "#987b34" },
    700: { value: "#655121" },
    800: { value: "#4d3e1a" },
    900: { value: "#342912" },
    950: { value: "#1f190b" },
  },
  // Hunter green leaning palette
  green: {
    50: { value: "#f3f7f5" },
    100: { value: "#e4ede8" },
    150: { value: "#d6e4dc" },
    200: { value: "#c9dcd1" },
    300: { value: "#a4c4b2" },
    400: { value: "#7aa58e" },
    500: { value: "#578470" },
    600: { value: "#446959" },
    700: { value: "#2a533c" },
    800: { value: "#203f2e" },
    900: { value: "#152a1e" },
    950: { value: "#0d1a13" },
  },
  blue: {
    50: { value: "#f4f7fb" },
    75: { value: "#edf2f9" },
    100: { value: "#e6eef7" },
    150: { value: "#d9e5f3" },
    200: { value: "#cdddf0" },
    300: { value: "#adc6e3" },
    400: { value: "#8aabcf" },
    500: { value: "#6d8fb8" },
    600: { value: "#5a759a" },
    700: { value: "#495d7c" },
    800: { value: "#3a4860" },
    900: { value: "#283141" },
    950: { value: "#1b2028" },
  },
  cyan: {
    50: { value: "#f5f9f9" },
    100: { value: "#e8f1f2" },
    150: { value: "#dceaec" },
    200: { value: "#d1e3e6" },
    300: { value: "#b3d0d4" },
    400: { value: "#92b8bc" },
    500: { value: "#769ca2" },
    600: { value: "#608187" },
    700: { value: "#4d666b" },
    800: { value: "#3c4f52" },
    900: { value: "#283537" },
    950: { value: "#1b2324" },
  },
  purple: {
    50: { value: "#f9f6fb" },
    100: { value: "#f2e9f7" },
    150: { value: "#eadef2" },
    200: { value: "#e1d3ed" },
    300: { value: "#cbbadf" },
    400: { value: "#b098cd" },
    500: { value: "#9578b8" },
    600: { value: "#7c5f9f" },
    700: { value: "#634a7f" },
    800: { value: "#4b3861" },
    900: { value: "#322540" },
    950: { value: "#211828" },
  },
  pink: {
    50: { value: "#faf6f8" },
    100: { value: "#f4ecf1" },
    150: { value: "#eee2ea" },
    200: { value: "#e9d9e3" },
    300: { value: "#d9bfcf" },
    400: { value: "#c49fb5" },
    500: { value: "#ab8298" },
    600: { value: "#8e6a7e" },
    700: { value: "#705464" },
    800: { value: "#55404d" },
    900: { value: "#382b33" },
    950: { value: "#251c22" },
  },
  primary: {
    "25": { value: "#F0F4FA" },
    "50": { value: "#E1EAF5" },
    "100": { value: "#C3D4EB" },
    "150": { value: "#A6BFDF" },
    "200": { value: "#88AAD4" },
    "300": { value: "#5585BE" },
    "400": { value: "#3169A8" },
    "500": { value: "#1A4F8A" },
    "600": { value: "#163F6E" },
    "650": { value: "#1A3358" },
    "700": { value: "#0F2D52" },
    "800": { value: "#0C1D34" },
    "900": { value: "#060F1A" },
  },
  // Mirror hunter green palette to success tokens for consistency
  success: {
    50: { value: "#f2f8f4" },
    100: { value: "#e1f0e6" },
    150: { value: "#d2e6d9" },
    200: { value: "#c1ddcc" },
    300: { value: "#9bc9ad" },
    400: { value: "#6daf89" },
    500: { value: "#4a9069" },
    600: { value: "#387352" },
    700: { value: "#25573b" },
    800: { value: "#1c422d" },
    900: { value: "#122c1d" },
    950: { value: "#0b1a12" },
  },
  error: {
    "25": { value: "#fdfaf9" },
    "50": { value: "#faf4f3" },
    "100": { value: "#f4e9e7" },
    "200": { value: "#e9d3cf" },
    "300": { value: "#d9b6b0" },
    "400": { value: "#c4948c" },
    "500": { value: "#aa756d" },
    "600": { value: "#8d5f59" },
    "700": { value: "#6f4b46" },
    "800": { value: "#553a36" },
    "900": { value: "#382725" },
  },
  warning: {
    "25": { value: "#fdfbf7" },
    "50": { value: "#faf6ed" },
    "100": { value: "#f4ecd8" },
    "200": { value: "#e9d8b5" },
    "300": { value: "#d8bf8c" },
    "400": { value: "#c2a36a" },
    "500": { value: "#a78652" },
    "600": { value: "#896d44" },
    "700": { value: "#6b5536" },
    "800": { value: "#51412a" },
    "900": { value: "#362c1c" },
  },
  brand: {
    highlight: { value: "#3B8BE0" },
  },

  // ---------------------------------------------------------------------
  // Brand primitives (Figma: Rengo Marketing Site, node 427:2286 "Color").
  //
  // The five named brand colours are the anchors; every step marked
  // `← brand` is an exact Figma value. The rest are interpolated around
  // the anchor at constant hue, varying lightness with a slight
  // saturation lift toward the dark end so the deep steps stay chromatic
  // rather than going muddy.
  //
  // Ramps are a flat 8 steps, 100 (lightest) → 800 (darkest). No
  // half-steps. Sky and Maroon are single brand colours used as accents,
  // so they are flat tokens rather than ramps.
  // ---------------------------------------------------------------------

  /** Light surfaces: page, nav, cards, footer. Warm, barely-there neutrals. */
  canvas: {
    0: { value: "#FFFFFF" },
    50: { value: "#FAFBF9" }, // footer
    100: { value: "#FAFAFA" }, // nav + section surface ← brand (Supporting Neutral)
    200: { value: "#F8F8F8" }, // page, and the default surface
    300: { value: "#F5F5F6" }, // inset chip ← brand (gray #F5F5F5)
    350: { value: "#F1F1F2" }, // testimonial cards — halfway from 300 to 400
    400: { value: "#EDEDEE" }, // hairline border
    500: { value: "#D5D5D5" },
  },

  /** Rengo blue — the primary. Anchored at 500. */
  rengo: {
    100: { value: "#F1F4F9" },
    200: { value: "#DBE4F0" },
    300: { value: "#B8C8E0" },
    400: { value: "#7D9AC5" },
    500: { value: "#43679B" }, // ← brand (Rengo blue)
    600: { value: "#355582" },
    700: { value: "#284267" },
    800: { value: "#192A43" },
  },

  /**
   * Silver — the desaturated cousin of Rengo blue. Same hue (~215°) at
   * roughly a third of the saturation, which is what makes it read as a
   * cool grey rather than a blue. Anchored at 200.
   */
  silver: {
    100: { value: "#E8EDF4" }, // ← brand (problem band)
    200: { value: "#D4DCE7" }, // ← brand (Silver)
    250: { value: "#C6D0DE" }, // ruled rows — halfway from 200 to 300
    300: { value: "#B8C4D5" },
    400: { value: "#95A5BB" },
    500: { value: "#7386A0" },
    600: { value: "#59687D" },
    700: { value: "#404A59" },
    800: { value: "#20242B" }, // ← brand (dark band)
  },

  /**
   * Neutrals, built out from Soot Black. Carries a slight blue cast
   * (~208°, ~11% saturation) inherited from the anchor, so it sits with
   * the blues instead of fighting them the way a pure grey would.
   */
  soot: {
    100: { value: "#F1F2F4" },
    200: { value: "#DDE1E3" },
    300: { value: "#BCC2C8" },
    400: { value: "#949FA8" },
    500: { value: "#6B7985" },
    600: { value: "#4B555D" },
    700: { value: "#30373D" }, // ← brand (Soot Black)
    800: { value: "#151718" }, // ← brand (Soot)
  },

  /** Sky — light blue accent. Flat: one value, used as itself. */
  sky: { value: "#B0C7EB" },

  /** Maroon — the single warm accent. Flat, and sparing by design. */
  // One ramp step (+12 lightness, same hue and saturation) above the
  // original #7F364D.
  crimson: { value: "#AA4867" },

  /**
   * The Business Overview's palette (its proposal.css), for the graphics
   * ported from it: steel blues and navy, quieter than the site's own.
   */
  overview: {
    navyDeep: { value: "#1B2A36" }, // --navy-deep: dark grounds
    navy: { value: "#253746" }, // --navy: headings, dark marks
    slate: { value: "#35566D" }, // --slate: accent, Rengo's path
    line: { value: "#9AABBA" }, // --line: diagram connectors
    steel: { value: "#8FA9BC" }, // the database's third slab
    steelLight: { value: "#8FB0C8" }, // the top slab's inner outline
    haze: { value: "#C9D6E0" }, // the database's second slab
    tint2: { value: "#E6EDF2" }, // --tint-2: highlight fill, bottom slab
    tint: { value: "#F4F6F8" }, // --tint: panels
    lineDark: { value: "#5C6E7D" }, // --line-dark: connectors on dark
    onDark2: { value: "#C9D6E0" }, // --on-dark-2: text on dark
    rule: { value: "#C9D0D6" }, // --rule: strong rules, pill borders
  },

  // Marketing site palette (Figma: Rengo Marketing Site)
  indigo: {
    // Indigo1 — primary headline / ink
    900: { value: "#213044" },
    // Indigo2 — secondary body / accent ink
    700: { value: "#124476" },
  },
  // Neutral ramp for marketing surfaces (Figma greys)
  slate: {
    10: { value: "#FAFAFA" },
    20: { value: "#eaedee" },
    25: { value: "#dee5e7" },
    30: { value: "#d3dde1" },
    40: { value: "#a9b7c6" },
    50: { value: "#768ca6" },
    100: { value: "#425366" },
  },
  // Accent used for emphasized phrases in headlines
  accent: {
    link: { value: "#0071e3" },
    onDark: { value: "#3298eb" },
  },
  // Muted ink used by the trust/compliance strip
  ink: {
    muted: { value: "#303e62" },
    body: { value: "#425366" },
  },
  // Dark panel surfaces (case study + CTA sections)
  panel: {
    900: { value: "#0d1d2c" },
    800: { value: "#102137" },
    700: { value: "#163655" },
    border: { value: "#384771" },
    hairline: { value: "#4c5268" },
    footerBorder: { value: "#223857" },
    fg: { value: "#e5e6e7" },
    fgMuted: { value: "#97aec8" },
    fgSubtle: { value: "#8999ac" },
    link: { value: "#5a6a8a" },
    copyright: { value: "#3a4a6a" },
  },
  drawerOverlay: { value: rgba(0, 0, 0, 0.05) },
  // Modern gradients using existing color palette
  gradients: {
    primary: { value: "linear-gradient(135deg, #0078D4 0%, #004280 100%)" },
    primaryLight: {
      value: "linear-gradient(135deg, #4DA9FF 0%, #0078D4 100%)",
    },
    secondary: { value: "linear-gradient(135deg, #6d8fb8 0%, #495d7c 100%)" },
    success: { value: "linear-gradient(135deg, #4a9069 0%, #387352 100%)" },
    warning: { value: "linear-gradient(135deg, #b89744 0%, #987b34 100%)" },
    error: { value: "linear-gradient(135deg, #aa756d 0%, #8d5f59 100%)" },
    purple: { value: "linear-gradient(135deg, #9578b8 0%, #7c5f9f 100%)" },
    cyan: { value: "linear-gradient(135deg, #769ca2 0%, #608187 100%)" },
    // Glass morphism gradients
    glass: {
      value:
        "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)",
    },
    glassLight: {
      value:
        "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.1) 100%)",
    },
    glassDark: {
      value:
        "linear-gradient(135deg, rgba(16,24,40,0.15) 0%, rgba(16,24,40,0.05) 100%)",
    },
    // Subtle background gradients using gray palette
    background: { value: "linear-gradient(135deg, #FAF9FC 0%, #F2F2F7 100%)" },
    backgroundDark: {
      value: "linear-gradient(135deg, #1E1D39 0%, #0A0A1A 100%)",
    },
  },
  // Glass morphism color tokens
  glass: {
    light: { value: "rgba(255, 255, 255, 0.25)" },
    medium: { value: "rgba(255, 255, 255, 0.15)" },
    dark: { value: "rgba(255, 255, 255, 0.05)" },
    surface: { value: "rgba(255, 255, 255, 0.1)" },
    overlay: { value: "rgba(16, 24, 40, 0.1)" },
  },
});
