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
  compact?: boolean;
  arrow?: boolean;
} & ({ embedded: true; href?: never } | { embedded?: false; href?: string });

// The extra padding makes room for the arrow without moving the text vertically.
const reveal = {
  paddingRight: "36px",
  "& svg": { opacity: 1 },
};

/** An embedded CTA is a label inside a card link, with no second tab stop. */
export const SolidCta = ({
  tone = "dark",
  compact = false,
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
    h={compact ? "32px" : "40px"}
    px="18px"
    borderRadius="full"
    display="inline-flex"
    justifyContent="center"
    alignItems="center"
    fontFamily="body"
    fontSize="14px"
    fontWeight={400}
    lineHeight="20px"
    whiteSpace="nowrap"
    cursor="pointer"
    transition="padding 180ms ease"
    _motionReduce={{ transition: "none" }}
    css={{
      "& svg": {
        position: "absolute",
        right: "14px",
        top: "calc(50% - 8px)",
        opacity: 0,
        transition: "opacity 180ms ease",
        _motionReduce: { transition: "none" },
      },
      "@media (hover: hover)": {
        [embedded ? "a:hover &" : "&:hover"]: arrow
          ? reveal
          : { opacity: 0.85 },
      },
      [embedded ? "a:focus-visible &" : "&:focus-visible"]: arrow ? reveal : {},
    }}
    {...rest}
  >
    {children}
    {arrow && <ArrowRight aria-hidden size={16} strokeWidth={1.5} />}
  </Box>
);
