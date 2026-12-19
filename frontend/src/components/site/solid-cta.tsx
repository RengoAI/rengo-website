import { INK_BG } from "@/components/site/site-constants";
import { Box, type BoxProps } from "@chakra-ui/react";
import { ArrowRight } from "lucide-react";

const tones = {
  dark: { bg: INK_BG, color: "white" },
  light: { bg: "white", color: INK_BG },
  secondary: { bg: "silver.200", color: INK_BG },
} as const;

type CtaProps = BoxProps & {
  tone?: keyof typeof tones;
  size?: "nav" | "compact" | "standard";
  arrow?: boolean | "always";
} & ({ embedded: true; href?: never } | { embedded?: false; href?: string });

// The extra padding makes room for the arrow without moving the text vertically.
const reveal = {
  paddingRight: "36px",
  "& svg": { opacity: 1 },
};

/** An embedded CTA is a label inside a card link, with no second tab stop. */
export const SolidCta = ({
  tone = "dark",
  size = "standard",
  arrow = true,
  embedded = false,
  children,
  href,
  ...rest
}: CtaProps) => (
  <Box
    {...(embedded
      ? { as: "span" }
      : href
        ? { as: "a", href }
        : { as: "button", type: "button" })}
    {...tones[tone]}
    position="relative"
    h={{ nav: "28px", compact: "32px", standard: "40px" }[size]}
    px={size === "nav" ? "14px" : "18px"}
    borderRadius="full"
    display="inline-flex"
    justifyContent="center"
    alignItems="center"
    fontFamily="body"
    fontSize={size === "standard" ? "16px" : "14px"}
    fontWeight={size === "nav" ? 400 : 350}
    letterSpacing={size === "nav" ? "0.07px" : "normal"}
    lineHeight={size === "standard" ? "22px" : "18px"}
    whiteSpace="nowrap"
    cursor="pointer"
    transition={arrow === true ? "padding 180ms ease" : "none"}
    _motionReduce={{ transition: "none" }}
    css={
      arrow === true
        ? {
            "& svg": {
              position: "absolute",
              right: "14px",
              top: "calc(50% - 8px)",
              opacity: 0,
              transition: "opacity 180ms ease",
              _motionReduce: { transition: "none" },
            },
            "@media (hover: hover)": {
              [embedded ? "a:hover &" : "&:hover"]: reveal,
            },
            [embedded ? "a:focus-visible &" : "&:focus-visible"]: reveal,
          }
        : {
            gap: "8px",
            "@media (hover: hover)": {
              [embedded ? "a:hover &" : "&:hover"]: { opacity: 0.85 },
            },
          }
    }
    {...rest}
  >
    {children}
    {arrow && <ArrowRight aria-hidden size={16} strokeWidth={1.5} />}
  </Box>
);
