import { Box, type BoxProps } from "@chakra-ui/react";

const tones = {
  dark: { bg: "site.bg.ink", color: "white", hoverBg: "#4c5b76" },
  light: { bg: "white", color: "site.bg.ink", hoverBg: "site.bg.frost" },
  secondary: {
    bg: "silver.200",
    color: "site.bg.ink",
    hoverBg: "site.bg.frost",
  },
} as const;

const sizes = {
  nav: {
    h: "24px",
    px: "10px",
    borderRadius: "4px",
    fontSize: "14px",
    lineHeight: "18px",
    fontWeight: 400,
    letterSpacing: "0.07px",
    gap: "6px",
    arrowSize: 12,
  },
  standard: {
    h: "32px",
    px: "16px",
    borderRadius: "4px",
    fontSize: "16px",
    lineHeight: "22px",
    fontWeight: 350,
    letterSpacing: "0px",
    gap: "8px",
    arrowSize: 14,
  },
  large: {
    h: "48px",
    px: "24px",
    borderRadius: "6px",
    fontSize: "18px",
    lineHeight: "30px",
    fontWeight: 350,
    letterSpacing: "-0.04px",
    gap: "10px",
    arrowSize: 18,
  },
} as const;

const ButtonArrow = ({ size }: { size: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden
    style={{ flexShrink: 0 }}
  >
    <path d="M2 8H13.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9 3.5L13.5 8L9 12.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

type CtaProps = BoxProps & {
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  arrow?: boolean;
} & ({ embedded: true; href?: never } | { embedded?: false; href?: string });

/** An embedded CTA is a label inside a card link, with no second tab stop. */
export const SolidCta = ({
  tone = "dark",
  size = "standard",
  arrow = false,
  embedded = false,
  children,
  href,
  ...rest
}: CtaProps) => {
  const { hoverBg, ...colors } = tones[tone];
  const { arrowSize, ...dimensions } = sizes[size];
  return (
    <Box
      {...(embedded
        ? { as: "span" }
        : href
          ? { as: "a", href }
          : { as: "button", type: "button" })}
      {...colors}
      {...dimensions}
      display="inline-flex"
      justifyContent="center"
      alignItems="center"
      flexShrink={0}
      fontFamily="body"
      whiteSpace="nowrap"
      textDecoration="none"
      cursor="pointer"
      transition="background-color 200ms cubic-bezier(0.16, 1, 0.3, 1), color 200ms cubic-bezier(0.16, 1, 0.3, 1)"
      _motionReduce={{ transition: "none" }}
      _focusVisible={{
        outline: "2px solid",
        outlineColor: "site.highlight",
        outlineOffset: "2px",
      }}
      css={{
        "@media (hover: hover)": {
          [embedded ? "a:hover &" : "&:hover"]: { bg: hoverBg },
          "@media (prefers-reduced-motion: no-preference)": {
            "& > svg": {
              transition: "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)",
            },
            [embedded ? "a:hover & > svg" : "&:hover > svg"]: {
              transform: "translateX(3px)",
            },
          },
        },
      }}
      {...rest}
    >
      {children}
      {arrow && <ButtonArrow size={arrowSize} />}
    </Box>
  );
};
