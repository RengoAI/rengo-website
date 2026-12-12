import { ArrowLink, type ArrowLinkProps } from "@/components/site/arrow-link";
import { INK_BG } from "@/components/site/site-constants";
import { Box, type BoxProps } from "@chakra-ui/react";
import React from "react";

/** The hover's colour change: a gentle ease in and out, fill and label
 * together. */
const HOVER_EASE = "300ms ease-in-out";

/*
 * The tones are the Business Overview's ink: navy for the primary, its
 * tints for the secondary, white on dark bands. Each hover steps within its
 * own family (navy to slate, silver 200 to 300, white to tint), and the
 * label
 * keeps its colour, so nothing flips. Accents (the highlight blue, the
 * crimson) stay off buttons.
 */
const TONE_BG = {
  dark: INK_BG,
  light: "site.bg.raised",
  // Blue-grey, a step deeper than the tints; the Overview's haze leans teal.
  secondary: "silver.200",
} as const;

const TONE_HOVER = {
  dark: { bg: "overview.slate" },
  light: { bg: "overview.tint" },
  secondary: { bg: "silver.300" },
} as const;

/** The label: white on navy, navy on the light tones. */
const TONE_INK = {
  dark: "site.fg.onDark",
  light: INK_BG,
  secondary: "overview.navy",
} as const;

/**
 * Filled CTA in the v3 shape, in a dark (primary), a light or a secondary
 * tone, in the Business Overview's colours (above).
 *
 * With `href` it renders as a link, since it navigates; without, a button.
 * `labelProps` restyles the label, e.g. for the outro's larger CTA.
 */
export const SolidCta: React.FC<
  {
    tone?: "dark" | "light" | "secondary";
    href?: string;
    labelProps?: ArrowLinkProps;
  } & BoxProps
> = ({
  tone = "dark",
  children = "Get started",
  href,
  labelProps,
  ...rest
}) => (
  <Box
    {...(href ? { as: "a", href } : { as: "button", type: "button" })}
    h="40px"
    px="14px"
    borderRadius="4px"
    className="group"
    bg={TONE_BG[tone]}
    display="inline-flex"
    alignItems="center"
    cursor="pointer"
    transition={`background-color ${HOVER_EASE}`}
    _hover={TONE_HOVER[tone]}
    {...rest}
  >
    <ArrowLink
      color={TONE_INK[tone]}
      fontWeight={400}
      gap="20px"
      _hover={{}}
      {...labelProps}
    >
      {children}
    </ArrowLink>
  </Box>
);
