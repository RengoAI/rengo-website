import { colors } from "@/theme/tokens/colors";
import { fonts } from "@/theme/tokens/fonts";
import { layoutSizes, layoutSpacing, layoutVars } from "@/theme/tokens/layout";
import {
  createSystem,
  defaultConfig,
  defineConfig,
  mergeConfigs,
} from "@chakra-ui/react";
import { recipes } from "./recipes";
import { semanticColors } from "./semantic-tokens/colors";
import { textStyles } from "./text-styles";

const config = defineConfig({
  preflight: true,
  cssVarsPrefix: "rengo",
  cssVarsRoot: ":where(html, .rengo-theme)",
  globalCss: {
    // Responsive section gutters, read by the `gutter*` spacing tokens.
    ...layoutVars,
    // Global typography settings
    "html, body": {
      fontVariantNumeric: "lining-nums tabular-nums",
      // Match the marketing canvas so the scrollbar gutter isn't pure white
      bg: "slate.10",
    },
    // Ensure all semantic heading elements use the heading font token directly.
    // This acts as a safety net independent of Chakra style prop resolution,
    // which only runs after React mounts.
    "h1, h2, h3, h4, h5, h6": {
      fontFamily: "var(--rengo-fonts-heading)",
    },
    body: {
      WebkitFontSmoothing: "auto",
    } as any,
    // Elements the browser sets bold by default, at medium (500) instead:
    // anything heavier is an explicit choice. See AGENTS.md.
    "b, strong, th": {
      fontWeight: "500",
    },
    // Remove scrollbar track styling but keep thumb visible
    "*::-webkit-scrollbar": {
      width: "10px",
      height: "10px",
    },
    "*::-webkit-scrollbar-track": {
      background: "var(--rengo-colors-slate-10)",
    },
    "*::-webkit-scrollbar-thumb": {
      background: "rgba(0, 0, 0, .5)",
      borderRadius: "5px",
      border: "2px solid transparent",
      backgroundClip: "padding-box",
    },
    "*::-webkit-scrollbar-thumb:hover": {
      background: "rgba(0, 0, 0, .6)",
      backgroundClip: "padding-box",
    },
    "*::-webkit-scrollbar-corner": {
      background: "var(--rengo-colors-slate-10)",
    },
    // Firefox + reserve scrollbar space so the rim line stays aligned
    html: {
      scrollbarGutter: "stable",
      scrollbarColor: "rgba(0, 0, 0, 0.5) var(--rengo-colors-slate-10)",
    },
    // Hairline on the left edge of the scrollbar gutter
    "html::after": {
      content: '""',
      position: "fixed",
      top: 0,
      right: 0,
      bottom: 0,
      width: "1px",
      background: "var(--rengo-colors-slate-30)",
      pointerEvents: "none",
      zIndex: 9999,
    },
  },
  theme: {
    recipes,
    textStyles,
    tokens: {
      colors,
      fonts,
      spacing: layoutSpacing,
      sizes: layoutSizes,
    },
    semanticTokens: {
      colors: semanticColors,
    },
  },
});

export const system = createSystem(mergeConfigs(defaultConfig, config));
