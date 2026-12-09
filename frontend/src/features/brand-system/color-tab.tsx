import {
  brandPalette,
  brandSemantic,
  brandSpace,
  BrandText,
} from "@/brand-system";
import { Box, chakra, Grid, Stack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { INK, MUTED, Row, RULE, TabIntro } from "./showcase-kit";

/**
 * Every color primitive in `brandPalette`, by hue in scale order, with its
 * token name, hex and CSS variable, a copy button and a contrast hint.
 */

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

const SWATCH_GRID = "repeat(auto-fill, minmax(150px, 1fr))";

const Primitives = () => {
  const { copied, copy } = useCopy();
  return (
    <Stack gap={brandSpace.gap.lg}>
      {Object.entries(brandPalette).map(([hue, steps]) => (
        <Row
          key={hue}
          title={hue}
          notes={[`${Object.keys(steps).length} steps · light to dark`]}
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
        </Row>
      ))}
    </Stack>
  );
};

export const ColorTab = () => (
  <Stack gap={brandSpace.gap.lg}>
    <TabIntro title="Color">
      Every primitive in brandPalette, by hue from light to dark. Click a swatch
      to copy its token name; use it as brandColor.&lt;hue&gt;.&lt;step&gt;.
      Each swatch shows whether white or noir text reads better on it.
    </TabIntro>
    <Primitives />
  </Stack>
);
