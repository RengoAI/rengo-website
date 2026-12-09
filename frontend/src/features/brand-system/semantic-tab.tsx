import {
  brandPalette,
  brandSemanticTokens,
  brandSpace,
  BrandText,
} from "@/brand-system";
import { Box, chakra, Grid, Stack } from "@chakra-ui/react";
import { INK, MUTED, RULE, TabIntro } from "./showcase-kit";

/** The five semantic tokens, the primitive each points at, and a sample. */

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

const SemanticTable = () => (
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

export const SemanticTab = () => (
  <Stack gap={brandSpace.gap.lg}>
    <TabIntro title="Semantic tokens">
      The only roles. Each points at a primitive; use it as
      brandSemantic[&quot;&lt;name&gt;&quot;] or var(--brand-&lt;name&gt;).
    </TabIntro>
    <SemanticTable />
  </Stack>
);
