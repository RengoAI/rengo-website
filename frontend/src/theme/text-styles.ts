import { defineTextStyles } from "@chakra-ui/react";

const pageTitle = {
  fontFamily: "body",
  fontSize: { base: "2.25rem", md: "3.5rem" },
  lineHeight: { base: "38px", md: "56px" },
  fontWeight: { base: "400", md: "350" },
  letterSpacing: { base: "-0.76px", md: "-1.46px" },
} as const;

const display = {
  fontFamily: "display",
  fontWeight: "400",
  fontSize: { base: "1.875rem", md: "2.25rem" },
  letterSpacing: { base: "-0.36px", md: "-0.88px" },
  lineHeight: { base: "36px", md: "38px" },
} as const;

const sectionHeading = {
  fontFamily: "body",
  fontSize: { base: "1.75rem", md: "2.25rem" },
  fontWeight: "400",
  letterSpacing: { base: "-0.28px", md: "-0.76px" },
  lineHeight: { base: "32px", md: "38px" },
} as const;

export const textStyles = defineTextStyles({
  site: {
    page: { value: pageTitle },
    reading: { value: pageTitle },
    // Shared by long-form pages and their listing layouts.
    editorialTitle: {
      value: {
        ...pageTitle,
        fontSize: { ...pageTitle.fontSize, md: "3rem" },
        lineHeight: { ...pageTitle.lineHeight, md: "48px" },
      },
    },
    listingFeature: {
      value: {
        ...display,
        fontSize: { ...display.fontSize, md: "2rem" },
        lineHeight: { ...display.lineHeight, md: "34px" },
      },
    },
    listingSection: {
      value: {
        ...sectionHeading,
        fontSize: { ...sectionHeading.fontSize, md: "2rem" },
        lineHeight: { ...sectionHeading.lineHeight, md: "34px" },
      },
    },
    hero: {
      value: {
        fontFamily: "display",
        fontWeight: "300",
        fontSize: {
          base: "clamp(1.5625rem, 7.9vw, 2.25rem)",
          md: "2.5rem",
          lg: "clamp(2.5rem, 3.5vw, 3.25rem)",
        },
        lineHeight: { base: "1.1", md: "1" },
        letterSpacing: { base: "-0.88px", md: "-1px", lg: "-0.02em" },
      },
    },
    outro: {
      value: {
        ...display,
        fontSize: { base: "2.25rem", md: "3.25rem" },
        lineHeight: { base: "38px", md: "1" },
        letterSpacing: { base: "-0.88px", md: "-1.44px" },
      },
    },
    feature: {
      value: {
        ...display,
        fontSize: { base: "1.875rem", md: "2.25rem", lg: "2.75rem" },
        lineHeight: { base: "36px", md: "38px", lg: "44px" },
        letterSpacing: { base: "-0.36px", md: "-0.88px", lg: "-1px" },
      },
    },
    section: { value: sectionHeading },
    statement: {
      value: {
        ...pageTitle,
        fontSize: { base: "2.25rem", md: "2.75rem" },
        lineHeight: { base: "38px", md: "44px" },
        letterSpacing: { base: "-0.76px", md: "-0.96px" },
      },
    },
    card: {
      value: {
        fontFamily: "body",
        fontSize: { base: "1.5rem", md: "1.75rem" },
        fontWeight: "400",
        letterSpacing: "-0.28px",
        lineHeight: "1.143",
      },
    },
    subheading: {
      value: {
        fontFamily: "body",
        fontSize: "1.5rem",
        fontWeight: "400",
        letterSpacing: "-0.12px",
        lineHeight: "28px",
      },
    },
    lead: {
      value: {
        fontFamily: "body",
        fontSize: "1.125rem",
        fontWeight: "350",
        letterSpacing: "-0.04px",
        lineHeight: "30px",
      },
    },
    quote: { value: display },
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
