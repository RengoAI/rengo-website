import {
  BrandPage,
  brandColor as c,
  brandFonts,
  brandSemantic,
  brandTypeStyle,
  brandShadow,
  brandSpace,
  Section,
} from "@/brand-system";
import {
  canon,
  CapabilityRow,
  geist,
  HeroIntro,
  Icon,
  IMG,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import { RevealBox } from "@/features/brand-site/reveal-box";
import { RevealGroup } from "@/motion";
import { Box, Flex, Stack } from "@chakra-ui/react";
import React, { useRef } from "react";

/**
 * The "Rengo — Platform" mockup (Rengo Brand Drafts, Q4 Nov 2026), styled
 * only with brand primitives. GT Canon Medium titles ask for 500 and render
 * in Regular until that font file ships.
 */

export const Hero = () => (
  <Section
    name="hero"
    pad="none"
    gutter="none"
    align="center"
    // The section padding, and 200px more on desktop.
    pb={{
      base: brandSpace.sectionY,
      lg: `calc(${brandSpace.sectionY} + 200px)`,
    }}
  >
    <HeroIntro
      title="Data intelligence platform"
      titleSpacing="-0.36px"
      lede="Four layers turn your firm’s documents, spreadsheets, and systems into a governed foundation that agents and applications can run on."
      ledeW="400px"
    />
  </Section>
);

export type Layer = {
  title: string;
  body: string;
  capabilities: string[];
  rule: string;
  /** The first layer's list sits straight under the body. */
  listPadTop: string;
  visual: React.ReactNode;
  titleW?: string;
};

const LayerRow = ({ layer }: { layer: Layer }) => (
  <Section name="layer" pad="none" py={{ base: "40px", lg: "60px" }}>
    <RevealBox>
      <Flex
        direction={{ base: "column", lg: "row" }}
        gap={{ base: "32px", lg: "80px" }}
        align="flex-start"
      >
        {layer.visual}
        <Stack
          gap={brandSpace.gap.md}
          w={{ base: "full", lg: "340px" }}
          flexShrink={0}
        >
          <Text
            {...canon(400)}
            fontSize="26px"
            lineHeight="38px"
            letterSpacing="-0.78px"
            color={brandSemantic["primary-text"]}
            w={layer.titleW ?? "full"}
            maxW="full"
          >
            {layer.title}
          </Text>
          <Text
            {...geist(300)}
            fontSize="16px"
            lineHeight="24px"
            color={brandSemantic["secondary-text"]}
          >
            {layer.body}
          </Text>
          <Stack gap="0" pt={layer.listPadTop}>
            {layer.capabilities.map((title) => (
              <CapabilityRow key={title} title={title} rule={layer.rule} />
            ))}
          </Stack>
        </Stack>
      </Flex>
    </RevealBox>
  </Section>
);

/** The visual's size: fills the column when stacked, keeps the mockup width beside the text. */
const visualSize = (w: string) => ({
  w: { base: "full", lg: "auto" },
  h: { base: "320px", md: "480px", lg: "640px" },
  flex: { lg: `0 1 ${w}` },
  minW: "0",
});

const Panel = ({ w, bg }: { w: string; bg: string }) => (
  <Box {...visualSize(w)} rounded="4px" bg={bg} />
);

const SOURCES = [
  { title: "Q3 Board Deck", where: "page 14" },
  { title: "September KPI Pack", where: "sheet 2" },
  { title: "Lender Compliance Certificate", where: "page 3" },
];

/** The "Ask Rengo" product card floating on the applications gradient. */
const AskRengoCard = () => (
  <Stack
    w="496px"
    maxW="full"
    gap="17.506px"
    pt="20.424px"
    pb="8.753px"
    px="29.176px"
    bg={c.neutral.white}
    borderWidth="0.729px"
    borderColor={c.neutral.white}
    rounded="8.753px"
    backdropFilter="blur(8.753px)"
    boxShadow={brandShadow("0px 29.176px 58.353px -14.588px", 18)}
    overflow="hidden"
  >
    <Flex align="center" justify="space-between">
      <Text
        fontFamily={brandFonts.logo}
        fontSize="13.129px"
        lineHeight="17.506px"
        color={brandSemantic["primary-text"]}
      >
        rengo
      </Text>
      <Icon src={`${IMG}/card-dots.svg`} />
    </Flex>
    <Flex
      align="center"
      justify="space-between"
      bg={c.neutral.paper}
      borderWidth="0.729px"
      borderColor={c.blue.mist}
      rounded="full"
      pl="17.506px"
      pr="7.294px"
      py="7.294px"
    >
      <Text
        {...geist()}
        fontSize="11.671px"
        lineHeight="16.047px"
        color={brandSemantic["primary-text"]}
      >
        How did gross margin move across the portfolio last quarter?
      </Text>
      <Flex
        boxSize="26.259px"
        rounded="full"
        bg={c.blue.ink}
        align="center"
        justify="center"
        flexShrink={0}
      >
        <Icon src={`${IMG}/icon-arrow-up.svg`} />
      </Flex>
    </Flex>
    <Stack gap="8.753px" pt="5.835px">
      <Text
        {...geist()}
        fontSize="8.753px"
        lineHeight="1.4"
        letterSpacing="0.3501px"
        textTransform="uppercase"
        color={brandSemantic["tertiary-text"]}
      >
        Answer
      </Text>
      <Text
        {...geist()}
        fontSize="16.047px"
        lineHeight="21.882px"
        letterSpacing="-0.0802px"
        color={brandSemantic["primary-text"]}
      >
        Gross margin improved at most portfolio companies. The two declines
        trace to one-off freight costs flagged in the September board materials.
      </Text>
    </Stack>
    <Stack gap="0" pt="5.835px">
      {SOURCES.map(({ title, where }) => (
        <Flex
          key={title}
          w="full"
          maxW="436.188px"
          h="35.012px"
          py="10.212px"
          align="center"
          justify="space-between"
          borderTopWidth="0.729px"
          borderColor={c.blue.mist}
        >
          <Flex gap="8.753px" align="center">
            <Icon src={`${IMG}/icon-document.svg`} />
            <Text
              {...geist()}
              fontSize="10.941px"
              lineHeight="14.588px"
              color={brandSemantic["primary-text"]}
              whiteSpace="nowrap"
            >
              {title}
            </Text>
          </Flex>
          <Text
            {...geist()}
            fontSize="9.482px"
            lineHeight="13.129px"
            letterSpacing="0.1896px"
            color={brandSemantic["tertiary-text"]}
            whiteSpace="nowrap"
          >
            {where}
          </Text>
        </Flex>
      ))}
    </Stack>
  </Stack>
);

export const LAYERS: Layer[] = [
  {
    title: "Data infrastructure",
    body: "The ontology defines the things your firm cares about — funds, companies, metrics, periods, documents, people — and how they relate. Definitions are maintained once and applied everywhere, so “gross margin” means the same thing in every answer.",
    capabilities: [
      "Connect every source",
      "Versions and lineage for every figure",
      "Permissioned from the start",
    ],
    rule: brandSemantic["hairline-divider"],
    listPadTop: "0",
    visual: <Panel w="808px" bg={c.night[650]} />,
  },
  {
    title: "Ontology",
    body: "The ontology defines the things your firm cares about — funds, companies, metrics, periods, documents, people — and how they relate. ",
    capabilities: [
      "Typed entities for every record’s provenance",
      "Common data definitions, versioned",
      "Reconciliation across sources and data points",
    ],
    rule: brandSemantic["hairline-divider"],
    listPadTop: "16px",
    visual: (
      <Panel
        w="800px"
        bg={`linear-gradient(to bottom, ${c.plum[850]}, ${c.gray[400]} 55%, ${c.blue.ice})`}
      />
    ),
  },
  {
    title: "Agents",
    body: "Monitor incoming information, reconcile it, and draft the work your team reviews — replacing the manual work that takes hours.",
    capabilities: [
      "Data ingestion automatically resolved",
      "Draft work for reporting and reviews",
      "Surface anomalies and errors ",
    ],
    rule: c.gray[225],
    listPadTop: "16px",
    titleW: "438px",
    visual: (
      <Box flex={{ lg: "0 1 auto" }} minW="0" maxW="full">
        <Icon src={`${IMG}/agents-visual.svg`} />
      </Box>
    ),
  },
  {
    title: "Applications ",
    body: "Answers, dashboards, and reports built on the same governed foundation — so the figure in the board deck, the dashboard, and the chat answer is always the same figure.",
    capabilities: [
      "Collective intelligence for every question",
      "Monitor portfolio performance in one place",
      "Automated reporting ",
    ],
    rule: c.gray[225],
    listPadTop: "16px",
    visual: (
      <Flex
        {...visualSize("800px")}
        p={{ base: "16px", lg: "40px" }}
        rounded="4px"
        align="center"
        justify="center"
        overflow="hidden"
        bgImage={`linear-gradient(to bottom, ${c.blue.ink}, ${c.blue.dusk} 55%, ${c.blue.ice})`}
      >
        <AskRengoCard />
      </Flex>
    ),
  },
];

const PRINCIPLES = [
  {
    n: "01",
    title: "Strategize",
    body: "We start with your sources, your workflows, and the questions your team asks most often. Our platform provides the underlying technology. Our engineers work directly with your team to adapt it to your data, reporting requirements",
  },
  {
    n: "02",
    title: "Build",
    body: "Our engineers configure ingestion, the ontology, and your definitions around your data. Povides the underlying technology. Our engineers work directly with your team to adapt it to your data, reporting requirements, and workflows.",
  },
  {
    n: "03",
    title: "Run & extend",
    body: "Our platform provides the underlying technology. Our engineers work directly with your team to adapt it to your data, reporting requirements, and workflows.",
  },
];

/**
 * `geistTitles` sets the title in Geist Header 3 and the principles' titles
 * in Header 4, as `<h2>` and `<h3>`, as platform version C does.
 */
export const HowWeWork = ({ geistTitles }: { geistTitles?: boolean }) => (
  <Section
    name="how-we-work"
    pad="none"
    rule
    gap={{ base: "40px", lg: "64px" }}
    pt={{ base: "72px", md: "96px", lg: "140px" }}
    pb={brandSpace.sectionY}
  >
    <RevealGroup>
      <RevealBox w="560px" maxW="full">
        {geistTitles ? (
          <Text
            as="h2"
            {...brandTypeStyle("h3")}
            color={brandSemantic["primary-text"]}
          >
            How we work
          </Text>
        ) : (
          <Text
            {...canon(500)}
            fontSize="32px"
            lineHeight="38px"
            letterSpacing="-0.32px"
            color={brandSemantic["primary-text"]}
          >
            How we work
          </Text>
        )}
      </RevealBox>
      <Flex gap="20px" direction={{ base: "column", lg: "row" }}>
        {PRINCIPLES.map(({ n, title, body }) => (
          <RevealBox
            key={n}
            display="flex"
            flex={{ lg: "1 0 0" }}
            h={{ base: "auto", lg: "397px" }}
          >
            <Stack
              flex="1"
              gap={{ base: "32px", lg: "0" }}
              justify="space-between"
              pl="16px"
              py="4px"
              borderLeftWidth="1px"
              borderColor={c.gray[225]}
            >
              <Text
                {...geist()}
                fontSize="12px"
                lineHeight="16px"
                color={c.gray[300]}
              >
                {n}
              </Text>
              <Stack gap="12px">
                {geistTitles ? (
                  <Text
                    as="h3"
                    {...brandTypeStyle("h4")}
                    color={brandSemantic["primary-text"]}
                  >
                    {title}
                  </Text>
                ) : (
                  <Text
                    {...canon(500)}
                    fontSize="22px"
                    lineHeight="26px"
                    letterSpacing="-0.44px"
                    color={brandSemantic["primary-text"]}
                  >
                    {title}
                  </Text>
                )}
                <Text
                  {...geist()}
                  fontSize="16px"
                  lineHeight="1.4"
                  color={brandSemantic["secondary-text"]}
                  w="353px"
                  maxW="full"
                >
                  {body}
                </Text>
              </Stack>
            </Stack>
          </RevealBox>
        ))}
      </Flex>
    </RevealGroup>
  </Section>
);

export const PlatformPage = () => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="light" trigger={secondSection} />
      <Hero />
      <Box ref={secondSection}>
        {LAYERS.map((layer) => (
          <LayerRow key={layer.title} layer={layer} />
        ))}
      </Box>
      <HowWeWork />
      <SiteFooter />
    </BrandPage>
  );
};
