import {
  brandColor,
  brandFonts,
  brandSpace,
  BrandText,
  BrandTone,
  brandTypeScale,
  BrandTypeVariant,
  displayWeight,
} from "@/brand-system";
import { Box, Flex, Stack } from "@chakra-ui/react";
import { INK, MUTED, Row, RULE, TabIntro } from "./showcase-kit";

const HEADLINE = "Unlock the full potential of enterprise data";
const BODY =
  "Rengo brings frontier AI and structured data to every team, so investment professionals spend less time reconciling files and more time making decisions with confidence.";
const CAPTION = "Source: Q3 2026 portfolio report · Updated Dec 4, 2026";

type Group = {
  title: string;
  notes: string[];
  variants: { variant: BrandTypeVariant; name: string; sample: string }[];
};

const GROUPS: Group[] = [
  {
    title: "Display",
    notes: ["GT Canon", "Regular (400) on light, Light (300) on dark"],
    variants: (["d1", "d2", "d3", "d4", "d5"] as const).map((variant, i) => ({
      variant,
      name: `Display ${i + 1}`,
      sample: `Display ${i + 1}`,
    })),
  },
  {
    title: "Headings",
    notes: ["Geist"],
    variants: (["h1", "h2", "h3", "h4", "h5"] as const).map((variant) => ({
      variant,
      name: variant.toUpperCase(),
      sample: HEADLINE,
    })),
  },
  {
    title: "Body",
    notes: ["Geist", "Lead is Light (300), for the hero description"],
    variants: [
      { variant: "lead", name: "Lead", sample: BODY },
      { variant: "bodyLg", name: "Body LG", sample: BODY },
      { variant: "bodyMd", name: "Body MD", sample: BODY },
      { variant: "bodySm", name: "Body SM", sample: BODY },
    ],
  },
  {
    title: "Captions",
    notes: ["Geist"],
    variants: [
      { variant: "captionMd", name: "Caption MD", sample: CAPTION },
      { variant: "captionSm", name: "Caption SM", sample: CAPTION },
    ],
  },
  {
    title: "Label",
    notes: ["Geist", "Row labels and small emphasis"],
    variants: [
      { variant: "label", name: "Label", sample: "Portfolio revenue" },
    ],
  },
];

const FONT_NAME: Record<string, string> = {
  [brandFonts.display]: "GT Canon",
  [brandFonts.sans]: "Geist",
};

/** "52 / 52px · −1.44px tracking · 400 · GT Canon" */
const spec = (variant: BrandTypeVariant, tone: BrandTone) => {
  const step = brandTypeScale[variant];
  const weight = "fontWeight" in step ? step.fontWeight : displayWeight[tone];
  const font = FONT_NAME[brandFonts[step.family]];
  return [
    `${step.fontSize}px / ${step.lineHeight}px`,
    `${step.letterSpacing}px tracking · ${weight}`,
    font,
  ];
};

const Specimen = ({
  variant,
  name,
  sample,
  tone,
  first = false,
}: Group["variants"][number] & { tone: BrandTone; first?: boolean }) => {
  const ink = tone === "dark" ? brandColor.neutral.paper : INK;
  const muted = tone === "dark" ? brandColor.neutral.slate : MUTED;
  return (
    <Flex
      borderTopWidth={first ? "0" : "1px"}
      borderColor={tone === "dark" ? brandColor.neutral.graphite : RULE}
      pt={first ? "0" : brandSpace.gap.md}
      pb={brandSpace.gap.md}
      gap={{ base: brandSpace.gap.sm, md: brandSpace.gap.lg }}
      direction={{ base: "column", md: "row" }}
      align="flex-start"
    >
      <Stack gap="4px" w={{ base: "full", md: "200px" }} flexShrink={0}>
        <BrandText variant="label" color={ink}>
          {name} · {variant}
        </BrandText>
        {spec(variant, tone).map((line) => (
          <BrandText key={line} variant="captionSm" color={muted}>
            {line}
          </BrandText>
        ))}
      </Stack>
      <BrandText
        variant={variant}
        tone={tone}
        color={ink}
        flex="1"
        minW="0"
        maxW={variant.startsWith("body") ? "720px" : undefined}
        overflowWrap="anywhere"
      >
        {sample}
      </BrandText>
    </Flex>
  );
};

export const TypographyTab = () => (
  <Stack gap={brandSpace.gap.lg}>
    <TabIntro title="Typography">
      Every step of the web type scale. Use one through BrandText&apos;s
      variant, or spread brandTypeStyle(variant, tone) on any element.
    </TabIntro>
    {GROUPS.map((group) => (
      <Row key={group.title} title={group.title} notes={group.notes}>
        {group.variants.map((v, i) => (
          <Specimen key={v.variant} {...v} tone="light" first={i === 0} />
        ))}
      </Row>
    ))}
    <Box
      bg={brandColor.neutral.noir}
      rounded="4px"
      p={{ base: brandSpace.gap.md, md: brandSpace.gap.lg }}
    >
      <BrandText variant="h5" color={brandColor.neutral.paper} pb="8px">
        Display on dark
      </BrandText>
      <BrandText
        variant="captionSm"
        color={brandColor.neutral.slate}
        pb={brandSpace.gap.md}
      >
        tone=&quot;dark&quot; sets GT Canon Light.
      </BrandText>
      {GROUPS[0].variants.map((v) => (
        <Specimen key={v.variant} {...v} tone="dark" />
      ))}
    </Box>
  </Stack>
);
