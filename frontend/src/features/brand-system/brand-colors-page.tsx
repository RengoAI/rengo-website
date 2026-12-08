import {
  Button,
  BrandPage,
  brandPalette,
  brandSemantic,
  brandSemanticTokens,
  brandSpace,
  BrandText,
  Section,
} from "@/brand-system";
import { Box, chakra, Flex, Grid, Stack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

/**
 * Every color primitive in `brandPalette`, by hue in scale order, with its
 * token name, hex and CSS variable; then the five semantic tokens in use.
 */

const INK = brandSemantic["primary-text"];
const MUTED = brandSemantic["secondary-text"];
const RULE = brandSemantic["hairline-divider"];

const WHITE = brandPalette.neutral.white;
const NOIR = brandPalette.neutral.noir;

const channel = (v: number) => {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance of a `#rrggbb` hex. */
const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The more legible of white and noir text on a fill, and its ratio. */
const labelOn = (hex: string) => {
  const onWhite = contrast(hex, WHITE);
  const onNoir = contrast(hex, NOIR);
  return onWhite >= onNoir
    ? { ink: WHITE, name: "white", ratio: onWhite }
    : { ink: NOIR, name: "noir", ratio: onNoir };
};

const SwatchButton = chakra("button");

/** Copies `text`; shows "Copied" even where the clipboard is unavailable. */
const useCopy = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = (text: string) => {
    try {
      navigator.clipboard?.writeText(text).catch(() => undefined);
    } catch {
      // No clipboard (insecure context, old browser): the state still shows.
    }
    setCopied(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 1400);
  };
  return { copied, copy };
};

type SwatchProps = {
  token: string;
  hex: string;
  cssVar: string;
  copied: boolean;
  onCopy: () => void;
};

const Swatch = ({ token, hex, cssVar, copied, onCopy }: SwatchProps) => {
  const label = labelOn(hex);
  return (
    <Stack gap={brandSpace.gap.sm}>
      <SwatchButton
        type="button"
        onClick={onCopy}
        aria-label={`Copy ${token}`}
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
        alignItems="flex-start"
        h="120px"
        p="12px"
        rounded="4px"
        bg={hex}
        color={label.ink}
        borderWidth="1px"
        borderColor={RULE}
        cursor="copy"
        textAlign="left"
        _focusVisible={{
          outline: `2px solid ${brandSemantic["link-button"]}`,
          outlineOffset: "2px",
        }}
      >
        <BrandText variant="label" color="inherit">
          {copied ? "Copied" : "Copy"}
        </BrandText>
        <BrandText variant="captionSm" color="inherit">
          Aa {label.name} {label.ratio.toFixed(1)}:1
        </BrandText>
      </SwatchButton>
      <Box>
        <BrandText variant="label" color={INK}>
          {token}
        </BrandText>
        <BrandText variant="captionSm" color={MUTED}>
          {hex}
        </BrandText>
        <BrandText variant="captionSm" color={MUTED} wordBreak="break-all">
          {cssVar}
        </BrandText>
      </Box>
    </Stack>
  );
};

const Group = ({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) => (
  <Flex
    borderTopWidth="1px"
    borderColor={RULE}
    pt={brandSpace.gap.lg}
    gap={brandSpace.gap.md}
    direction={{ base: "column", md: "row" }}
  >
    <Box w={{ base: "full", md: "200px" }} flexShrink={0}>
      <BrandText variant="h5" color={INK}>
        {title}
      </BrandText>
      {note && (
        <BrandText variant="captionSm" color={MUTED}>
          {note}
        </BrandText>
      )}
    </Box>
    <Box flex="1" minW="0">
      {children}
    </Box>
  </Flex>
);

const SWATCH_GRID = "repeat(auto-fill, minmax(150px, 1fr))";

const Primitives = () => {
  const { copied, copy } = useCopy();
  return (
    <Stack gap={brandSpace.gap.lg}>
      {Object.entries(brandPalette).map(([hue, steps]) => (
        <Group
          key={hue}
          title={hue}
          note={`${Object.keys(steps).length} steps · light to dark`}
        >
          <Grid gap={brandSpace.gap.md} templateColumns={SWATCH_GRID}>
            {Object.entries(steps).map(([step, hex]) => {
              const token = `${hue}.${step}`;
              return (
                <Swatch
                  key={step}
                  token={token}
                  hex={hex}
                  cssVar={`--brand-${hue}-${step}`}
                  copied={copied === token}
                  onCopy={() => copy(token)}
                />
              );
            })}
          </Grid>
        </Group>
      ))}
    </Stack>
  );
};

/** `var(--brand-neutral-noir)` → `neutral.noir`. */
const primitiveOf = (value: string) =>
  value.replace(/^var\(--brand-([a-z]+)-(.+)\)$/, "$1.$2");

const hexOf = (value: string) => {
  const [hue, step] = primitiveOf(value).split(".");
  return (brandPalette as Record<string, Record<string, string>>)[hue][step];
};

const SemanticSample = ({ name }: { name: string }) => {
  const color = `var(--brand-${name})`;
  switch (name) {
    case "primary-text":
      return (
        <BrandText variant="bodyLg" color={color}>
          Headings and body copy.
        </BrandText>
      );
    case "secondary-text":
      return (
        <BrandText variant="bodyMd" color={color}>
          Descriptions and supporting copy.
        </BrandText>
      );
    case "tertiary-text":
      return (
        <BrandText variant="captionMd" color={color}>
          Eyebrows, captions and metadata.
        </BrandText>
      );
    case "link-button":
      return (
        <BrandText variant="bodyMd" color={INK}>
          Read the{" "}
          <chakra.a
            href="#semantic"
            color={color}
            textDecoration="underline"
            textUnderlineOffset="3px"
            _focusVisible={{ outline: `2px solid ${color}` }}
          >
            platform overview
          </chakra.a>
          .
        </BrandText>
      );
    default:
      return (
        <Stack gap="0" maxW="360px">
          <BrandText variant="captionMd" color={MUTED} py="8px">
            Portfolio revenue
          </BrandText>
          <Box h="1px" bg={color} />
          <BrandText variant="captionMd" color={MUTED} py="8px">
            EBITDA margin
          </BrandText>
        </Stack>
      );
  }
};

const Semantic = () => (
  <Stack id="semantic" gap="0">
    {Object.entries(brandSemanticTokens).map(([name, value]) => (
      <Grid
        key={name}
        borderTopWidth="1px"
        borderColor={RULE}
        py={brandSpace.gap.md}
        gap={brandSpace.gap.md}
        alignItems="center"
        templateColumns={{ base: "1fr", md: "48px 240px 1fr" }}
      >
        <Box
          boxSize="48px"
          rounded="4px"
          bg={value}
          borderWidth="1px"
          borderColor={RULE}
        />
        <Box>
          <BrandText variant="label" color={INK}>
            {name}
          </BrandText>
          <BrandText variant="captionSm" color={MUTED}>
            → {primitiveOf(value)} · {hexOf(value)}
          </BrandText>
          <BrandText variant="captionSm" color={MUTED}>
            --brand-{name}
          </BrandText>
        </Box>
        <SemanticSample name={name} />
      </Grid>
    ))}
  </Stack>
);

export const BrandColorsPage = () => (
  <BrandPage>
    <Section name="colors-header" gap={brandSpace.gap.md} pb="0">
      <Box>
        <Button as={Link} to="/brand-system" size="sm">
          ← Brand system
        </Button>
      </Box>
      <BrandText variant="d2" color={INK}>
        Color
      </BrandText>
      <BrandText variant="bodyMd" color={MUTED} maxW="560px">
        Every primitive in brandPalette, by hue from light to dark. Click a
        swatch to copy its token name; use it as
        brandColor.&lt;hue&gt;.&lt;step&gt;. Each swatch shows whether white or
        noir text reads better on it.
      </BrandText>
    </Section>
    <Section name="colors-primitives" gap={brandSpace.gap.lg}>
      <BrandText variant="h3" color={INK}>
        Primitives
      </BrandText>
      <Primitives />
    </Section>
    <Section name="colors-semantic" gap={brandSpace.gap.lg} pt="0">
      <Stack gap="4px">
        <BrandText variant="h3" color={INK}>
          Semantic tokens
        </BrandText>
        <BrandText variant="bodyMd" color={MUTED}>
          The only roles. Use brandSemantic[&quot;&lt;name&gt;&quot;].
        </BrandText>
      </Stack>
      <Semantic />
    </Section>
  </BrandPage>
);
