import { defineTokens } from "@chakra-ui/react";

const sans = '"Geist Variable", ui-sans-serif, system-ui, sans-serif';

export const fonts = defineTokens.fonts({
  // GT Canon is preview-only until production webfonts are available.
  display: {
    value: `"GT Canon", "Noto Serif", "Source Serif 4", Georgia, ui-serif, serif`,
  },
  wordmark: {
    value: `"Newsreader Variable", "Noto Serif", "Source Serif 4", Georgia, "Times New Roman", ui-serif, serif`,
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
