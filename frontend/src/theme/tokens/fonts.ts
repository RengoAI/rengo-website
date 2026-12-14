import { defineTokens } from "@chakra-ui/react";

const sans = '"Geist Variable", ui-sans-serif, system-ui, sans-serif';

export const fonts = defineTokens.fonts({
  // Editorial display face for the rebrand — pull quotes, stat figures,
  // accordion titles. Self-hosted from /public/fonts (Light 300, Regular 400).
  display: {
    value: `Serrif, "Noto Serif", "Source Serif 4", Georgia, ui-serif, serif`,
  },
  wordmark: {
    value: `"Noto Serif", "Source Serif 4", Georgia, "Times New Roman", ui-serif, serif`,
  },
  body: { value: sans },
  heading: { value: sans },
  // The Business Overview's reading face, for blog post body text.
  garamond: {
    value: `"EB Garamond Variable", Garamond, "Times New Roman", ui-serif, serif`,
  },
  mono: {
    value: `"Geist Mono", "Space Mono", SFMono-Regular, Menlo, Monaco, ui-monospace, monospace`,
  },
  // Numeric / label mono used for case-study indices
  numeric: {
    value: `"Chivo Mono", "Geist Mono", SFMono-Regular, ui-monospace, monospace`,
  },
});
