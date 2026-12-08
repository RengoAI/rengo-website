import {
  Button,
  brandColor,
  BrandPage,
  brandPalette,
  brandSemantic,
  brandSemanticTokens,
  brandSpace,
  brandSpaceValues,
  brandSurfaceTone,
  BrandText,
  BrandTone,
  brandTypeScale,
  BrandTypeVariant,
  Quote,
  Section,
  SectionHeader,
  StatTile,
  Surface,
} from "@/brand-system";
import { Box, Flex, Grid, Stack } from "@chakra-ui/react";
import { Link } from "react-router";

/**
 * Specimen of the brand system: the web type scale (laid out as the Figma
 * "Typography scale - Web" frame), color primitives and semantic tokens,
 * spacing, the button, and the layout blocks.
 */

const INK = brandSemantic["primary-text"];
const MUTED = brandSemantic["secondary-text"];
const RULE = brandSemantic["hairline-divider"];
const SAMPLE = "Unlock the full potential of enterprise data";
const BODY_SAMPLE =
  "Rengo brings frontier AI and structured data to every team, so investment professionals spend less time reconciling files and more time making decisions with confidence.";
const CAPTION_SAMPLE = "Source: Q3 2026 portfolio report · Updated Dec 4, 2026";

type Specimen = {
  variant: BrandTypeVariant;
  name: string;
  sample: string;
  muted?: boolean;
};

type Group = {
  title: string;
  notes: string[];
  specimens: Specimen[];
};

const GROUPS: Group[] = [
  {
    title: "Display",
    notes: [
      "GT Canon · Regular on light, Light on dark",
      "Used for splash titles, headers, quotes, accents.",
    ],
    specimens: (["d1", "d2", "d3", "d4", "d5"] as const).map((variant, i) => ({
      variant,
      name: `D${i + 1}`,
      sample: `Display ${i + 1}`,
    })),
  },
  {
    title: "Headings",
    notes: ["Geist · 350 / 400 / 450"],
    specimens: (["h1", "h2", "h3", "h4", "h5"] as const).map((variant) => ({
      variant,
      name: variant.toUpperCase(),
      sample: SAMPLE,
    })),
  },
  {
    title: "Body",
    notes: ["Geist · 400"],
    specimens: [
      { variant: "bodyLg", name: "Body LG", sample: BODY_SAMPLE },
      { variant: "bodyMd", name: "Body MD", sample: BODY_SAMPLE },
      { variant: "bodySm", name: "Body SM", sample: BODY_SAMPLE },
    ],
  },
  {
    title: "Caption",
    notes: ["Geist · 400, and GT Canon"],
    specimens: [
      { variant: "captionMd", name: "Caption MD", sample: CAPTION_SAMPLE },
      { variant: "captionSm", name: "Caption SM", sample: CAPTION_SAMPLE },
      {
        variant: "captionDisplayMd",
        name: "Caption MD · Canon",
        sample: CAPTION_SAMPLE,
      },
      {
        variant: "captionDisplaySm",
        name: "Caption SM · Canon",
        sample: CAPTION_SAMPLE,
      },
    ].map((s) => ({ ...s, muted: true }) as Specimen),
  },
  {
    title: "Label",
    notes: ["Geist · 450"],
    specimens: [{ variant: "label", name: "Label", sample: "Body LG" }],
  },
];

const describe = (variant: BrandTypeVariant, tone: BrandTone) => {
  const step = brandTypeScale[variant];
  const pct = Math.round((step.lineHeight / step.fontSize) * 1000) / 10;
  const weight =
    "fontWeight" in step ? step.fontWeight : tone === "dark" ? 300 : 400;
  return [
    `${step.fontSize}px / ${step.lineHeight}px (${pct}%)`,
    `${step.letterSpacing}px tracking · ${weight}`,
  ];
};

const SpecimenRow = ({
  specimen,
  tone,
}: {
  specimen: Specimen;
  tone: BrandTone;
}) => {
  const ink = tone === "dark" ? "white" : INK;
  const muted = tone === "dark" ? "rgba(255,255,255,0.6)" : MUTED;
  return (
    <Flex
      borderTopWidth="1px"
      borderColor={tone === "dark" ? "rgba(255,255,255,0.16)" : RULE}
      py="32px"
      gap={{ base: "16px", md: "48px" }}
      direction={{ base: "column", md: "row" }}
      align="flex-start"
    >
      <Stack gap="6px" w="200px" flexShrink={0}>
        <BrandText variant="label" color={ink}>
          {specimen.name}
        </BrandText>
        <Box>
          {describe(specimen.variant, tone).map((line) => (
            <BrandText key={line} variant="captionSm" color={muted}>
              {line}
            </BrandText>
          ))}
        </Box>
      </Stack>
      <BrandText
        variant={specimen.variant}
        tone={tone}
        color={specimen.muted ? muted : ink}
        maxW={specimen.variant.startsWith("body") ? "720px" : undefined}
        flex="1"
      >
        {specimen.sample}
      </BrandText>
    </Flex>
  );
};

const GroupHeader = ({
  title,
  notes,
  tone,
}: Pick<Group, "title" | "notes"> & { tone: BrandTone }) => (
  <Stack gap="4px" pb="24px">
    <BrandText
      variant="h5"
      fontWeight={400}
      color={tone === "dark" ? "white" : INK}
    >
      {title}
    </BrandText>
    {notes.map((note) => (
      <BrandText
        key={note}
        variant="captionSm"
        color={tone === "dark" ? "rgba(255,255,255,0.6)" : MUTED}
      >
        {note}
      </BrandText>
    ))}
  </Stack>
);

/** Every color primitive, by hue, with its token name and value. */
const Colors = () => (
  <Box>
    <GroupHeader
      title="Color primitives"
      notes={[
        "brandColor.<hue>.<step> · neutral is the Figma's Neutrals frame (node 7:190) step for step, plus noir (Ink)",
      ]}
      tone="light"
    />
    {Object.entries(brandPalette).map(([hue, steps]) => (
      <Flex
        key={hue}
        borderTopWidth="1px"
        borderColor={RULE}
        py="32px"
        gap={{ base: "16px", md: "48px" }}
        direction={{ base: "column", md: "row" }}
      >
        <BrandText variant="label" color={INK} w="200px" flexShrink={0}>
          {hue}
        </BrandText>
        <Grid
          flex="1"
          gap="16px"
          templateColumns="repeat(auto-fill, minmax(120px, 1fr))"
        >
          {Object.entries(steps).map(([step, hex]) => (
            <Stack key={step} gap="8px">
              <Box
                h="64px"
                rounded="4px"
                bg={hex}
                borderWidth="1px"
                borderColor={RULE}
              />
              <Box>
                <BrandText variant="label" color={INK}>
                  {step}
                </BrandText>
                <BrandText variant="captionSm" color={MUTED}>
                  {hex}
                </BrandText>
              </Box>
            </Stack>
          ))}
        </Grid>
      </Flex>
    ))}
  </Box>
);

const Swatch = ({
  name,
  value,
  note,
}: {
  name: string;
  value: string;
  note?: string;
}) => (
  <Stack gap="8px">
    <Box
      h="64px"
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
        {note ?? value}
      </BrandText>
    </Box>
  </Stack>
);

const primitiveName = (cssVar: string) =>
  cssVar.replace(/^var\(--brand-([a-z]+)-(.+)\)$/, "$1.$2");

/** The five semantic tokens and the primitive each points at. */
const Semantic = () => (
  <Box>
    <GroupHeader
      title="Semantic tokens"
      notes={[
        'brandSemantic["<name>"] · CSS var --brand-<name> · the only roles; each points at a primitive',
      ]}
      tone="light"
    />
    <Grid
      borderTopWidth="1px"
      borderColor={RULE}
      pt="32px"
      gap="16px"
      templateColumns="repeat(auto-fill, minmax(160px, 1fr))"
    >
      {Object.entries(brandSemanticTokens).map(([name, value]) => (
        <Swatch
          key={name}
          name={name}
          value={value}
          note={primitiveName(value)}
        />
      ))}
    </Grid>
    <Stack gap="8px" pt="32px">
      <BrandText variant="bodyMd" color={brandSemantic["primary-text"]}>
        primary-text: headings and body copy.
      </BrandText>
      <BrandText variant="bodyMd" color={brandSemantic["secondary-text"]}>
        secondary-text: descriptions and supporting copy.
      </BrandText>
      <BrandText variant="bodyMd" color={brandSemantic["tertiary-text"]}>
        tertiary-text: eyebrows, captions, metadata.
      </BrandText>
      <BrandText variant="bodyMd" color={brandSemantic["link-button"]}>
        link-button: links and interactive accents.
      </BrandText>
      <Box h="1px" bg={brandSemantic["hairline-divider"]} maxW="480px" />
    </Stack>
  </Box>
);

const SpaceBar = ({
  name,
  width,
  values,
}: {
  name: string;
  width: string;
  values: string;
}) => (
  <Flex
    borderTopWidth="1px"
    borderColor={RULE}
    py="24px"
    gap={{ base: "16px", md: "48px" }}
    direction={{ base: "column", md: "row" }}
    align={{ base: "flex-start", md: "center" }}
  >
    <Box w="200px" flexShrink={0}>
      <BrandText variant="label" color={INK}>
        {name}
      </BrandText>
      <BrandText variant="captionSm" color={MUTED}>
        {values}
      </BrandText>
    </Box>
    <Box
      h="24px"
      w={width}
      bg={brandColor.blue.signal}
      opacity={0.24}
      rounded="2px"
    />
  </Flex>
);

/** The spacing tokens at this viewport's size. */
const Spacing = () => {
  const { margin, sectionY, gap } = brandSpaceValues;
  const steps = (v: { mobile: string; tablet: string; desktop: string }) =>
    `${v.desktop} desktop · ${v.tablet} tablet · ${v.mobile} mobile`;
  return (
    <Box>
      <GroupHeader
        title="Spacing"
        notes={[
          "brandSpace.margin · brandSpace.sectionY · brandSpace.gap.sm|md|lg · bars show this viewport's value",
          "Section uses margin and sectionY by default",
        ]}
        tone="light"
      />
      <SpaceBar
        name="margin"
        width={brandSpace.margin}
        values={steps(margin)}
      />
      <SpaceBar
        name="sectionY"
        width={brandSpace.sectionY}
        values={steps(sectionY)}
      />
      <SpaceBar name="gap.sm" width={brandSpace.gap.sm} values={gap.sm} />
      <SpaceBar name="gap.md" width={brandSpace.gap.md} values={gap.md} />
      <SpaceBar name="gap.lg" width={brandSpace.gap.lg} values={gap.lg} />
    </Box>
  );
};

/** Every button variant and size, as a button, a link and disabled. */
const Buttons = () => (
  <Box>
    <GroupHeader
      title="Button"
      notes={[
        "Button · variant primary (void) | secondary (paper) · size sm 24px | lg 32px · href or as renders a link",
      ]}
      tone="light"
    />
    {(["primary", "secondary"] as const).map((variant) => (
      <Flex
        key={variant}
        borderTopWidth="1px"
        borderColor={RULE}
        py="32px"
        gap={{ base: "16px", md: "48px" }}
        direction={{ base: "column", md: "row" }}
      >
        <BrandText variant="label" color={INK} w="200px" flexShrink={0}>
          {variant}
        </BrandText>
        <Flex
          gap={brandSpace.gap.md}
          wrap="wrap"
          align="center"
          p="24px"
          rounded="4px"
          bg={
            variant === "secondary"
              ? brandColor.blue.void
              : brandColor.neutral.white
          }
          flex="1"
        >
          <Button variant={variant} size="lg">
            Book a call
          </Button>
          <Button variant={variant} size="sm">
            Book a call
          </Button>
          <Button variant={variant} href="#button">
            Link
          </Button>
          <Button variant={variant} disabled>
            Disabled
          </Button>
          <Button variant={variant} size="sm" href="#button" disabled>
            Disabled link
          </Button>
        </Flex>
      </Flex>
    ))}
  </Box>
);

/** The page, section and surface primitives, rendered as brand pages use them. */
const Blocks = () => (
  <BrandPage minH="auto">
    <Section name="specimen-blocks" gap="64px">
      <GroupHeader
        title="Layout and blocks"
        notes={[
          "BrandPage · Section (pad section/none, gutter page/none, rule) · margin and sectionY step down at 768px and 1024px",
          "SectionHeader · Surface (tone, elevation) · StatTile · Quote",
        ]}
        tone="light"
      />
      <SectionHeader
        eyebrow="What we do"
        title="Every solution your team needs, built from one source of truth"
        body="SectionHeader: Body MD eyebrow, Display 3 title, Body MD lead."
      />
      <Grid gap="16px" templateColumns="repeat(auto-fill, minmax(160px, 1fr))">
        {(
          Object.keys(brandSurfaceTone) as (keyof typeof brandSurfaceTone)[]
        ).map((tone) => (
          <Surface
            key={tone}
            tone={tone}
            h="120px"
            p="16px"
            justify="flex-end"
            borderWidth="1px"
            borderColor={RULE}
          >
            <BrandText
              variant="label"
              color={
                ["dark", "night", "panel"].includes(tone)
                  ? brandColor.neutral.paper
                  : brandColor.blue.ink
              }
            >
              {tone}
            </BrandText>
          </Surface>
        ))}
      </Grid>
      <Flex gap="24px" wrap="wrap">
        <Surface elevation="raised" p="24px" w="280px">
          <BrandText variant="label" color={brandColor.blue.ink}>
            elevation=&quot;raised&quot;
          </BrandText>
        </Surface>
        <Surface elevation="floating" p="24px" w="280px">
          <BrandText variant="label" color={brandColor.blue.ink}>
            elevation=&quot;floating&quot;
          </BrandText>
        </Surface>
      </Flex>
      <Grid gap="12px" templateColumns="repeat(auto-fit, minmax(200px, 1fr))">
        <StatTile
          label="Portfolio revenue · LTM"
          value="$412M"
          delta="+8.2% vs prior year"
          deltaTone="positive"
        />
        <StatTile
          label="Portfolio EBITDA margin"
          value="18.4%"
          delta="−0.6 pts vs plan"
          deltaTone="negative"
        />
        <StatTile
          label="Companies off plan"
          value="3 of 12"
          delta="2 flagged"
        />
      </Grid>
      <Quote
        maxW="520px"
        quote="Answering a simple question about our portfolio used to mean a day in models and board decks. With Rengo, the answer comes back in minutes."
        name="Customer Name"
        role="Partner, Investment Firm"
      />
    </Section>
  </BrandPage>
);

export const BrandSystemPage = () => (
  <BrandPage bg={brandColor.neutral.white}>
    <Stack gap="96px" p={{ base: "16px", md: "40px" }}>
      <Flex justify="space-between" align="center" gap="16px" wrap="wrap">
        <BrandText variant="d3" color={INK}>
          Web
        </BrandText>
        <Button as={Link} to="/brand-system/colors" size="sm">
          All color primitives →
        </Button>
      </Flex>
      {GROUPS.map((group) => (
        <Box key={group.title}>
          <GroupHeader {...group} tone="light" />
          {group.specimens.map((s) => (
            <SpecimenRow key={s.name} specimen={s} tone="light" />
          ))}
        </Box>
      ))}
      <Colors />
      <Semantic />
      <Spacing />
      <Buttons />
    </Stack>
    <Box
      bg={brandColor.neutral.noir}
      p={{ base: "16px", md: "40px" }}
      pb="96px"
    >
      <GroupHeader
        title="Display on dark"
        notes={["GT Canon Light, the display face against a dark background."]}
        tone="dark"
      />
      {GROUPS[0].specimens.map((s) => (
        <SpecimenRow key={s.name} specimen={s} tone="dark" />
      ))}
    </Box>
    <Blocks />
  </BrandPage>
);
