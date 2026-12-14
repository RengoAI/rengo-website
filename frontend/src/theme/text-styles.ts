import { defineTextStyles } from "@chakra-ui/react";

// Site roles are shared across marketing pages and editorial routes.
const title = {
  fontFamily: "body",
  fontWeight: "350",
  letterSpacing: "-0.035em",
  lineHeight: "1.15",
} as const;

export const textStyles = defineTextStyles({
  site: {
    page: {
      value: {
        ...title,
        fontSize: { base: "2.375rem", md: "3rem", xl: "4rem" },
        lineHeight: { base: "1.2", md: "1.05" },
      },
    },
    reading: {
      value: { ...title, fontSize: { base: "2.125rem", md: "2.5rem" } },
    },
    section: {
      value: {
        ...title,
        fontSize: { base: "1.75rem", md: "2rem", lg: "2.5rem" },
        letterSpacing: "-0.028em",
      },
    },
    statement: {
      value: {
        ...title,
        fontSize: { base: "1.75rem", md: "2.25rem", lg: "2.75rem" },
        letterSpacing: "-0.03em",
        lineHeight: "1.18",
      },
    },
    card: {
      value: {
        ...title,
        fontSize: { base: "1.5rem", lg: "1.75rem" },
        fontWeight: "400",
        letterSpacing: "-0.025em",
        lineHeight: "1.18",
      },
    },
    subheading: {
      value: {
        ...title,
        fontSize: "1.375rem",
        fontWeight: "400",
        letterSpacing: "-0.015em",
        lineHeight: "1.32",
      },
    },
    lead: {
      value: {
        fontFamily: "body",
        fontSize: { base: "1rem", lg: "1.125rem" },
        fontWeight: "400",
        letterSpacing: "normal",
        lineHeight: "1.56",
      },
    },
    quote: {
      value: {
        ...title,
        fontSize: { base: "1.375rem", md: "1.625rem", lg: "2.125rem" },
        fontWeight: "400",
        letterSpacing: "-0.025em",
        lineHeight: "1.35",
      },
    },
    prose: {
      value: {
        fontFamily: "garamond",
        fontSize: "1.25rem",
        fontWeight: "400",
        letterSpacing: "normal",
        lineHeight: { base: "1.45", md: "1.5" },
      },
    },
  },
  // Geist — the structural headings.
  h1: {
    value: {
      fontFamily: "body",
      fontSize: { base: "2.5rem", md: "3.5rem" }, // 40px → 60px
      fontWeight: "350",
      letterSpacing: "-0.025em",
      lineHeight: "1",
    },
  },
  h2: {
    value: {
      fontFamily: "body",
      fontSize: { base: "2rem", md: "2.5rem" }, // 32px → 40px
      fontWeight: "350",
      letterSpacing: "-0.025em",
      lineHeight: "1",
    },
  },
  h3: {
    value: {
      fontFamily: "body",
      fontSize: { base: "1.625rem", md: "2.125rem" }, // 26px → 32px
      fontWeight: "350",
      letterSpacing: "-0.025em",
      lineHeight: "1",
    },
  },
  h4: {
    value: {
      fontFamily: "body",
      fontSize: { base: "1.5rem", md: "1.625rem" }, // 22px → 26px
      fontWeight: "400",
      letterSpacing: "-0.025em",
      lineHeight: "1.2",
    },
  },
  h5: {
    value: {
      fontFamily: "body",
      fontSize: { base: "1.375rem", md: "1.5rem" }, // 20px → 24px
      fontWeight: "400",
      letterSpacing: "-0.025em",
      lineHeight: "1.2",
    },
  },
  h6: {
    value: {
      fontFamily: "body",
      fontSize: { base: "1.125rem", md: "1.125rem" }, // 20px — accordion titles
      fontWeight: "400",
      letterSpacing: "-0.02em",
      lineHeight: "1.2",
    },
  },

  // Serrif Light — the display voice. Sizes track the heading scale, except
  // d4 and d5, which sit at the two sizes the design actually sets in Serrif.
  d1: {
    value: {
      fontFamily: "display",
      fontSize: { base: "2.5rem", md: "3.75rem" }, // 40px → 60px
      fontWeight: "300",
      letterSpacing: "-0.04em",
      lineHeight: "1",
    },
  },
  d2: {
    value: {
      fontFamily: "display",
      fontSize: { base: "2.25rem", md: "2.5rem" }, // 36px → 44px — stat figures
      fontWeight: "300",
      letterSpacing: "-0.02em",
      lineHeight: "1",
    },
  },
  d3: {
    value: {
      fontFamily: "display",
      fontSize: { base: "2rem", md: "2.25rem" }, // 32px → 36px
      fontWeight: "300",
      letterSpacing: "-0.02em",
      lineHeight: "1",
    },
  },
  d4: {
    value: {
      fontFamily: "display",
      fontSize: "1.625rem", // 26px — accordion titles
      fontWeight: "300",
      letterSpacing: "-0.02em",
      lineHeight: "1",
    },
  },
  d5: {
    value: {
      fontFamily: "display",
      fontSize: { base: "1.125rem", md: "1.25rem" }, // 20px → 24px — pull quotes, compliance titles
      fontWeight: "300",
      letterSpacing: "-0.01em",
      lineHeight: "1.25",
    },
  },

  body: {
    md: {
      value: {
        fontFamily: "body",
        fontSize: "1rem", // 16px
        fontWeight: "400",
        letterSpacing: "normal",
        lineHeight: "1.5625",
      },
    },
    sm: {
      value: {
        fontFamily: "body",
        fontSize: "0.875rem",
        fontWeight: "400",
        letterSpacing: "0",
        lineHeight: "1.4286",
      },
    },
  },

  /** 12px eyebrow / category label. Positive tracking — see note above. */
  label: {
    value: {
      fontFamily: "body",
      fontSize: "0.75rem", // 12px
      fontWeight: "400",
      letterSpacing: "0.02em",
      lineHeight: "1.25",
    },
  },
  /** 10px annotation, the smallest type in the design. */
  caption: {
    value: {
      fontFamily: "body",
      fontSize: "0.625rem", // 10px
      fontWeight: "300",
      letterSpacing: "0.02em",
      lineHeight: "1.15",
    },
  },
});
