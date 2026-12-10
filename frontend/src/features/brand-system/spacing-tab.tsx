import {
  brandColor,
  brandGridValues,
  brandSpace,
  brandSpaceValues,
  BrandText,
  Grid12,
  GridCol,
} from "@/brand-system";
import { Box, Flex, Grid, Stack } from "@chakra-ui/react";
import { INK, MUTED, Row, RULE, TabIntro } from "./showcase-kit";

const FILL = `color-mix(in srgb, ${brandColor.blue.signal} 22%, transparent)`;
const EDGE = brandColor.blue.signal;

type Responsive = { mobile: string; tablet: string; desktop: string };

/** Desktop, tablet and mobile values, the live one first. */
const Steps = ({ values }: { values: Responsive }) => (
  <Grid templateColumns="auto 1fr" columnGap="12px" rowGap="2px">
    {(["desktop", "tablet", "mobile"] as const).map((bp) => (
      <Box key={bp} display="contents">
        <BrandText variant="captionSm" color={MUTED}>
          {bp}
        </BrandText>
        <BrandText variant="captionSm" color={INK}>
          {values[bp]}
        </BrandText>
      </Box>
    ))}
  </Grid>
);

/** A bar as long as the token at this viewport. */
const Bar = ({ size, label }: { size: string; label: string }) => (
  <Flex align="center" gap="12px">
    <Box
      h="24px"
      w={size}
      flexShrink={0}
      bg={FILL}
      borderInlineWidth="1px"
      borderColor={EDGE}
    />
    <BrandText variant="captionSm" color={MUTED}>
      {label}
    </BrandText>
  </Flex>
);

/** A scaled-down section: margin left and right, sectionY top and bottom. */
const SectionDiagram = () => (
  <Box
    borderWidth="1px"
    borderColor={RULE}
    bg={brandColor.neutral.white}
    rounded="4px"
    overflow="hidden"
    maxW="720px"
  >
    <Box h={brandSpace.sectionY} bg={FILL} position="relative">
      <BrandText variant="captionSm" color={INK} p="8px">
        sectionY
      </BrandText>
    </Box>
    <Flex>
      <Box w={brandSpace.margin} flexShrink={0} bg={FILL} />
      <Stack flex="1" gap={brandSpace.gap.md} py="4px">
        <Box h="20px" bg={brandColor.gray[100]} rounded="2px" w="60%" />
        <Grid templateColumns="repeat(3, 1fr)" gap={brandSpace.gap.md}>
          {[0, 1, 2].map((i) => (
            <Box key={i} h="56px" bg={brandColor.gray[100]} rounded="2px" />
          ))}
        </Grid>
      </Stack>
      <Box w={brandSpace.margin} flexShrink={0} bg={FILL} />
    </Flex>
    <Box h={brandSpace.sectionY} bg={FILL} display="flex" alignItems="flex-end">
      <BrandText variant="captionSm" color={INK} p="8px">
        sectionY · margin either side · gap.md between items
      </BrandText>
    </Box>
  </Box>
);

/** The live grid: one tinted cell per column, then sample spans on it. */
const GridDemo = () => {
  const { columns, gutter } = brandGridValues;
  const cell = (label: string) => (
    <Box h="40px" bg={FILL} borderInlineWidth="1px" borderColor={EDGE} px="4px">
      <BrandText variant="captionSm" color={INK}>
        {label}
      </BrandText>
    </Box>
  );
  return (
    <Stack gap={brandSpace.gap.sm}>
      <Grid12 rowGap="8px">
        {Array.from({ length: columns.desktop }, (_, i) => (
          <GridCol
            key={i}
            display={{
              base: i < columns.mobile ? "block" : "none",
              md: i < columns.tablet ? "block" : "none",
              lg: "block",
            }}
          >
            {cell(String(i + 1))}
          </GridCol>
        ))}
        <GridCol span={{ base: "full", md: 4, lg: 3 }}>
          {cell("3 / 4 / 4")}
        </GridCol>
        <GridCol span={{ base: "full", md: 4, lg: 3 }}>
          {cell("3 / 4 / 4")}
        </GridCol>
        <GridCol span={{ base: "full", md: 8, lg: 6 }}>
          {cell("6 / 8 / 4")}
        </GridCol>
        <GridCol start={{ base: 1, lg: 3 }} span={{ base: "full", lg: 8 }}>
          {cell("start 3, span 8 / full / full")}
        </GridCol>
      </Grid12>
      <Grid templateColumns="auto 1fr" columnGap="12px" rowGap="2px">
        {(["desktop", "tablet", "mobile"] as const).map((bp) => (
          <Box key={bp} display="contents">
            <BrandText variant="captionSm" color={MUTED}>
              {bp}
            </BrandText>
            <BrandText variant="captionSm" color={INK}>
              {columns[bp]} columns · {gutter} gutter
            </BrandText>
          </Box>
        ))}
      </Grid>
    </Stack>
  );
};

export const SpacingTab = () => {
  const { margin, sectionY, gap } = brandSpaceValues;
  return (
    <Stack gap={brandSpace.gap.lg}>
      <TabIntro title="Spacing">
        Five tokens and a grid. margin and sectionY step down below desktop
        (tablet from 768px, desktop from 1024px); the gaps are fixed. Bars show
        this viewport&apos;s value. Section applies margin and sectionY by
        default. Layouts sit on the column grid inside the margin.
      </TabIntro>
      <Row title="margin" notes={["brandSpace.margin", "Page left and right"]}>
        <Stack gap={brandSpace.gap.sm}>
          <Bar size={brandSpace.margin} label="this viewport" />
          <Steps values={margin} />
        </Stack>
      </Row>
      <Row
        title="sectionY"
        notes={["brandSpace.sectionY", "Section top and bottom"]}
      >
        <Stack gap={brandSpace.gap.sm}>
          <Bar size={brandSpace.sectionY} label="this viewport" />
          <Steps values={sectionY} />
        </Stack>
      </Row>
      <Row title="gap" notes={["brandSpace.gap.sm | md | lg", "Fixed"]}>
        <Stack gap={brandSpace.gap.sm}>
          {(["sm", "md", "lg"] as const).map((size) => (
            <Bar
              key={size}
              size={brandSpace.gap[size]}
              label={`gap.${size} · ${gap[size]}`}
            />
          ))}
        </Stack>
      </Row>
      <Row
        title="Grid"
        notes={[
          "Grid12 · GridCol start / span",
          "brandGrid.columns · brandGrid.gutter",
          "In development: ?grid=1 or Shift+G overlays it",
        ]}
      >
        <GridDemo />
      </Row>
      <Row title="In a section" notes={["How the tokens combine"]}>
        <SectionDiagram />
      </Row>
    </Stack>
  );
};
