import { chakra, Flex, Stack, StackProps } from "@chakra-ui/react";
import React from "react";
import { BrandText } from "./brand-text";
import { brandColor as c, brandSemantic } from "./colors";
import { Surface } from "./layout";
import { BrandTone, BrandTypeVariant, brandFonts } from "./typography";

/** Text with no recipe, so a parent's sizes are not overridden. */
const P = chakra("p");

type SectionHeaderProps = Omit<StackProps, "title"> & {
  /** The small label above the title ("What we do"). */
  eyebrow?: string;
  title: React.ReactNode;
  /** A paragraph under the title. */
  body?: React.ReactNode;
  /** `dark` for a header set on a dark band. */
  tone?: BrandTone;
  /** Type step for the title; display steps follow `tone`. */
  titleVariant?: BrandTypeVariant;
  /** Width the title wraps at. */
  titleW?: string;
  /** Width the body wraps at. */
  bodyW?: string;
};

/**
 * A section's eyebrow, title and lead paragraph, stacked. Titles default to
 * Display 3 (GT Canon 36/38); the eyebrow is Body MD.
 */
export const SectionHeader = ({
  eyebrow,
  title,
  body,
  tone = "light",
  titleVariant = "d3",
  titleW = "560px",
  bodyW = "420px",
  ...props
}: SectionHeaderProps) => {
  const ink = tone === "dark" ? c.neutral.paper : c.blue.ink;
  return (
    <Stack gap="16px" align="flex-start" {...props}>
      {eyebrow && (
        <BrandText variant="bodyMd" tone={tone} color={c.neutral.slate}>
          {eyebrow}
        </BrandText>
      )}
      <BrandText
        variant={titleVariant}
        tone={tone}
        color={ink}
        w={titleW}
        maxW="full"
      >
        {title}
      </BrandText>
      {body && (
        <BrandText
          variant="bodyMd"
          tone={tone}
          color={tone === "dark" ? c.blue.mist : c.neutral.graphite}
          w={bodyW}
          maxW="full"
        >
          {body}
        </BrandText>
      )}
    </Stack>
  );
};

type QuoteProps = StackProps & {
  quote: string;
  name: string;
  role: string;
  /** Portrait URL; a placeholder disc when omitted. */
  avatar?: string;
};

/** A customer quote with its attribution, as on the home testimonials. */
export const Quote = ({ quote, name, role, avatar, ...props }: QuoteProps) => (
  <Stack gap="24px" {...props}>
    <P
      fontFamily={brandFonts.display}
      fontWeight={400}
      fontSize="24px"
      lineHeight="1.2"
      letterSpacing="-0.48px"
      color={brandSemantic["primary-text"]}
    >
      {quote}
    </P>
    <Flex gap="16px" align="center">
      <img
        src={avatar ?? "/img/brand-site/avatar-placeholder.svg"}
        alt=""
        width={48}
        height={48}
        style={{ borderRadius: "50%", flexShrink: 0 }}
      />
      <Stack gap="2px" fontFamily={brandFonts.sans}>
        <P
          fontWeight={500}
          fontSize="16px"
          lineHeight="22px"
          color={brandSemantic["primary-text"]}
        >
          {name}
        </P>
        <P
          fontSize="14px"
          lineHeight="1.5"
          color={brandSemantic["secondary-text"]}
        >
          {role}
        </P>
      </Stack>
    </Flex>
  </Stack>
);

const DELTA_TONE = {
  positive: c.earth.lagoon,
  negative: c.earth.oxblood,
  neutral: c.neutral.graphite,
} as const;

type StatTileProps = StackProps & {
  label: string;
  value: string;
  /** The change line under the value ("+8.2% vs prior year"). */
  delta?: string;
  deltaTone?: keyof typeof DELTA_TONE;
};

/** A KPI: label, figure and its change, on a subtle surface. */
export const StatTile = ({
  label,
  value,
  delta,
  deltaTone = "neutral",
  ...props
}: StatTileProps) => (
  <Surface
    tone="subtle"
    gap="8px"
    p="16px"
    fontFamily={brandFonts.sans}
    {...props}
  >
    <P fontSize="12px" lineHeight="16px" color={c.neutral.slate}>
      {label}
    </P>
    <P
      fontWeight={300}
      fontSize="28px"
      lineHeight="32px"
      letterSpacing="-0.28px"
      color={c.blue.ink}
    >
      {value}
    </P>
    {delta && (
      <P fontSize="12px" lineHeight="16px" color={DELTA_TONE[deltaTone]}>
        {delta}
      </P>
    )}
  </Surface>
);

export type { QuoteProps, SectionHeaderProps, StatTileProps };
