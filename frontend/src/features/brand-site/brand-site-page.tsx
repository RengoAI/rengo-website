import {
  BrandPage,
  Button,
  brandColor as c,
  brandSemantic,
  BrandText,
  brandSpace,
  Quote,
  Section,
  Surface,
} from "@/brand-system";
import {
  Art,
  canon,
  geist,
  IMG,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import { RevealBlock, RevealBox } from "@/features/brand-site/reveal-box";
import { Magnetic, RevealGroup } from "@/motion";
import { Box, Flex, Stack } from "@chakra-ui/react";
import { forwardRef, useRef } from "react";

/**
 * The site mockup "V1 -- Messages" (Rengo Brand Drafts, Q4 Nov 2026), styled
 * only with the brand system's primitives: every color is a `brandColor`
 * primitive and every face a `brandFonts` family. Sizes are the mockup's own
 * where they sit off the type scale.
 *
 * GT Canon Medium (the intro and use-case titles) ships no font file yet, so
 * those titles ask for 500 and render in Regular until it does.
 */

const Hero = () => (
  <Section
    name="hero"
    pad="none"
    gutter="none"
    position="relative"
    h={{ base: "auto", lg: "847px" }}
    pb={{ base: "96px", lg: "140px" }}
    overflow="hidden"
    bgImage={`linear-gradient(180deg, ${c.plum[900]} 0%, ${c.blue.harbor} 38%, ${c.blue.dusk} 62%, ${c.neutral.paper} 97.115%)`}
  >
    <Art src={`${IMG}/hero-haze.svg`} left="calc(50% + 36px)" top="36.5px" />
    <Art
      src={`${IMG}/hero-haze-low.svg`}
      left="calc(50% - 500px)"
      top="660px"
    />
    <Flex
      data-motion-part="hero-content"
      position={{ base: "relative", lg: "absolute" }}
      inset={{ lg: "0" }}
      h={{ lg: "787px" }}
      direction={{ base: "column", lg: "row" }}
      align={{ base: "flex-start", lg: "center" }}
      justify="space-between"
      gap={{ base: "32px", lg: "0" }}
      pt="136px"
      pb={{ base: "0", lg: "112px" }}
      px={brandSpace.margin}
      color={c.neutral.paper}
    >
      <RevealBlock immediate w={{ base: "full", lg: "415px" }} maxW="full">
        <Text {...canon(300)} fontSize="36px" lineHeight="1.02">
          AI transformation, grounded in your data
        </Text>
      </RevealBlock>
      <RevealBlock immediate delay={0.4} w={{ base: "full", lg: "auto" }}>
        <Stack gap={brandSpace.gap.lg} align="flex-start">
          <BrandText
            variant="bodyMd"
            color={c.neutral.paper}
            w="400px"
            maxW="full"
          >
            We build the data layer that enables AI to learn from and act on
            your organization’s knowledge.
          </BrandText>
          <Flex gap="12px" wrap="wrap">
            <Magnetic>
              <Button variant="secondary" size="sm">
                Book a call
              </Button>
            </Magnetic>
          </Flex>
        </Stack>
      </RevealBlock>
    </Flex>
  </Section>
);

const Intro = forwardRef<HTMLDivElement>((_, ref) => (
  <Section
    ref={ref}
    name="intro"
    h={{ base: "auto", lg: "714px" }}
    minH={{ base: "420px", lg: "0" }}
  >
    <Stack
      position="relative"
      h="full"
      flex="1"
      gap="12px"
      align="flex-end"
      justify="center"
    >
      <RevealBox w="767px" maxW="full">
        <Text
          {...canon(500)}
          fontSize={{ base: "24px", md: "32px" }}
          lineHeight="1.08"
          letterSpacing="-0.64px"
          color={brandSemantic["primary-text"]}
        >
          We combine engineering, our platform and strategic expertise to change
          how organizations operate
        </Text>
      </RevealBox>
      <Art
        src={`${IMG}/point-cloud.svg`}
        left="35px"
        top="65px"
        display={{ base: "none", lg: "block" }}
      />
    </Stack>
  </Section>
));
Intro.displayName = "Intro";

const USE_CASES = [
  {
    title: "Value creation",
    body: "Bring KPIs and financials from monthly packs, board decks and lender reports into one consistent view across every company.",
  },
  {
    title: "Portfolio management",
    body: "“What did we originally forecast for this company this year?” Trace any figure back through models, budgets and restatements.",
  },
  {
    title: "Investor relations",
    body: "Draft board materials and investor updates from figures that have already been reconciled and checked.",
  },
  {
    title: "Legal & compliance",
    body: "Ask questions across documents, spreadsheets and meeting notes, with every answer cited to where it came from.",
  },
];

const UseCases = () => (
  <Section name="use-cases" rule gap={{ base: "40px", lg: "72px" }}>
    <RevealGroup>
      <RevealBox w="560px" maxW="full">
        <Text
          {...canon(500)}
          fontSize={{ base: "26px", md: "32px" }}
          lineHeight="1.2"
          letterSpacing="-1.28px"
          color={brandSemantic["primary-text"]}
        >
          Every solution your team needs,
          <br />
          we build it from one source of truth
        </Text>
      </RevealBox>
      <Flex gap="20px 16px" h={{ lg: "463px" }} wrap="wrap">
        {USE_CASES.map(({ title, body }) => (
          <RevealBox
            key={title}
            display="flex"
            flex={{ base: "1 1 100%", md: "1 1 calc(50% - 8px)", lg: "1 0 0" }}
            minW="200px"
            minH={{ base: "200px", lg: "0" }}
          >
            <Surface
              tone="muted"
              flex="1"
              gap="12px"
              justify="flex-end"
              p="24px"
            >
              <BrandText variant="bodyLg" color={brandSemantic["primary-text"]}>
                {title}
              </BrandText>
              <Text
                {...geist()}
                fontSize="14px"
                lineHeight="1.5"
                color={brandSemantic["secondary-text"]}
              >
                {body}
              </Text>
            </Surface>
          </RevealBox>
        ))}
      </Flex>
    </RevealGroup>
  </Section>
);

/** One of the blurred gradient panes stacked in the platform pillar. */
const Pane = ({ left, top }: { left: string; top: string }) => (
  <Box
    position="absolute"
    left={left}
    top={top}
    w="800px"
    h="640px"
    rounded="4px"
    filter="blur(10px)"
    bgImage={`linear-gradient(to bottom, ${c.plum[850]}, ${c.gray[400]} 55%, ${c.blue.ice})`}
  />
);

const PillarLabel = ({ children }: { children: string }) => (
  <Text
    {...canon(300)}
    fontSize="22px"
    lineHeight="28px"
    color={c.neutral.paper}
    position="relative"
    zIndex={1}
    whiteSpace="nowrap"
  >
    {children}
  </Text>
);

/** The small section subtitle ("What we do", "What our customers have said"). */
const Subtitle = ({ color, children }: { color: string; children: string }) => (
  <Text {...geist()} fontSize="16px" lineHeight="1.08" color={color}>
    {children}
  </Text>
);

const WhatWeDo = () => (
  <Section
    name="what-we-do"
    pad="none"
    gap={{ base: "40px", lg: "60px" }}
    pt={brandSpace.sectionY}
    pb={{ base: "40px", lg: "60px" }}
  >
    <RevealGroup>
      <RevealBox>
        <Stack gap="12px" {...geist()} fontSize="16px">
          <Subtitle color={brandSemantic["tertiary-text"]}>What we do</Subtitle>
          <Text
            lineHeight="1.4"
            letterSpacing="-0.032px"
            color={c.blue.void}
            w="360px"
            maxW="full"
          >
            We take a different approach — extracting information from your
            documents and maintaining it in a structured database where it can
            be verified, updated, and reused.
          </Text>
        </Stack>
      </RevealBox>
      <Flex
        gap="20px"
        align="flex-end"
        direction={{ base: "column", md: "row" }}
      >
        <RevealBox
          data-motion-part="pillar"
          display="flex"
          flex={{ md: "1 0 0" }}
          w="full"
          h={{ base: "320px", lg: "421px" }}
        >
          <Surface
            tone="dark"
            flex="1"
            position="relative"
            justify="flex-end"
            p="28px"
          >
            <PillarLabel>Data intelligence platform</PillarLabel>
            <Pane left="37px" top="-301px" />
            <Pane left="114px" top="-382px" />
            <Pane left="200px" top="-466px" />
            <Pane left="281px" top="-535px" />
          </Surface>
        </RevealBox>
        <RevealBox
          data-motion-part="pillar"
          display="flex"
          flex={{ md: "1 0 0" }}
          w="full"
          h={{ base: "320px", lg: "421px" }}
        >
          <Surface tone="night" flex="1" justify="flex-end" p="28px">
            <PillarLabel>Applied AI services</PillarLabel>
          </Surface>
        </RevealBox>
      </Flex>
    </RevealGroup>
  </Section>
);

const QUOTE =
  "Answering a simple question about our portfolio used to mean a day in models and board decks. With Rengo, the answer comes back in minutes — with the source attached, so we can act on it.";

const Testimonials = () => (
  <Section name="testimonials" gap="56px" h={{ lg: "680px" }} overflow="hidden">
    <RevealGroup>
      <RevealBox>
        <Subtitle color={brandSemantic["secondary-text"]}>
          What our customers have said
        </Subtitle>
      </RevealBox>
      <Flex gap="56px" align="center" direction={{ base: "column", lg: "row" }}>
        {[1, 2, 3].map((i) => (
          <RevealBox
            key={i}
            data-motion-part="quote"
            display={{ base: i === 1 ? "block" : "none", lg: "block" }}
            w={{ base: "full", lg: "520px" }}
            flexShrink={0}
          >
            <Quote
              quote={QUOTE}
              name="Customer Name"
              role="Partner, Investment Firm"
            />
          </RevealBox>
        ))}
      </Flex>
    </RevealGroup>
  </Section>
);

const Outro = () => (
  <Section
    name="outro"
    pad="none"
    position="relative"
    h={{ lg: "667px" }}
    gap={brandSpace.gap.lg}
    align="center"
    justify="center"
    py={{ base: "96px", lg: "200px" }}
    overflow="hidden"
    bgImage={`linear-gradient(to bottom, ${c.neutral.paper}, ${c.gray[200]} 27.404%, ${c.night[600]})`}
  >
    <Art src={`${IMG}/cta-haze.svg`} left="calc(50% - 692px)" top="-90px" />
    <RevealGroup>
      <RevealBox position="relative" w="854px" maxW="full">
        <Text
          {...canon(300)}
          fontSize={{ base: "40px", md: "52px", lg: "60px" }}
          lineHeight="1.02"
          letterSpacing="-1.5px"
          color={c.blue.void}
          textAlign="center"
        >
          Ready to make your data
          <br />
          your alpha?
        </Text>
      </RevealBox>
      <RevealBox position="relative" pt="8px">
        <Magnetic>
          <Button variant="primary" size="lg">
            Book a call
          </Button>
        </Magnetic>
      </RevealBox>
    </RevealGroup>
  </Section>
);

export const BrandSitePage = () => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="dark" trigger={secondSection} />
      <Hero />
      <Intro ref={secondSection} />
      <UseCases />
      <WhatWeDo />
      <Testimonials />
      <Outro />
      <SiteFooter />
    </BrandPage>
  );
};
