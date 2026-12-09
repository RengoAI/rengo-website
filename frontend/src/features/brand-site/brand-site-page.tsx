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
import { Box, chakra, Flex, Stack } from "@chakra-ui/react";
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

type Photo = {
  src: string;
  /** Height of the photo itself, below `strip`. */
  h: string;
  /** Void above the photo. */
  strip?: string;
  /** Which part of the photo stays in frame. */
  position: string;
};

const USE_CASES: { title: string; body: string; photo?: Photo }[] = [
  {
    title: "Portfolio management",
    body: "“What did we originally forecast for this company this year?” Trace any figure back through models, budgets and restatements.",
  },
  {
    title: "Value creation",
    body: "Bring KPIs and financials from monthly packs, board decks and lender reports into one consistent view across every company.",
    photo: {
      src: `${IMG}/use-case-value-creation.webp`,
      h: "278px",
      strip: "21px",
      position: "89% center",
    },
  },
  {
    title: "Investor relations",
    body: "Draft board materials and investor updates from figures that have already been reconciled and checked.",
  },
  {
    title: "Legal & compliance",
    body: "Ask questions across documents, spreadsheets and meeting notes, with every answer cited to where it came from.",
    photo: {
      src: `${IMG}/use-case-legal-compliance.webp`,
      h: "299px",
      position: "center 55%",
    },
  },
];

const Img = chakra("img");

const UseCaseText = ({ title, body }: { title: string; body: string }) => (
  <>
    <Text
      {...geist(350)}
      fontSize="20px"
      lineHeight="36px"
      letterSpacing="-0.6px"
      color={c.neutral.paper}
    >
      {title}
    </Text>
    <Text
      {...geist()}
      fontSize="14px"
      lineHeight="21px"
      letterSpacing="0.14px"
      color={brandSemantic["tertiary-text"]}
    >
      {body}
    </Text>
  </>
);

/** A void card: text alone at the bottom, or a photo over a text block. */
const UseCaseCard = ({
  title,
  body,
  photo,
}: {
  title: string;
  body: string;
  photo?: Photo;
}) =>
  photo ? (
    <Surface bg={c.blue.void} flex="1">
      <Box
        flexShrink={0}
        pt={photo.strip}
        h={`calc(${photo.h} + ${photo.strip ?? "0px"})`}
      >
        <Img
          src={photo.src}
          alt=""
          w="full"
          h="full"
          objectFit="cover"
          objectPosition={photo.position}
          display="block"
        />
      </Box>
      <Stack flex="1" minH="164px" gap="12px" p="16px" justify="flex-end">
        <UseCaseText title={title} body={body} />
      </Stack>
    </Surface>
  ) : (
    <Surface
      bg={c.blue.void}
      flex="1"
      minH={{ base: "280px", lg: "0" }}
      gap="12px"
      p="24px"
      justify="flex-end"
    >
      <UseCaseText title={title} body={body} />
    </Surface>
  );

const UseCases = () => (
  <Section name="use-cases" gap={{ base: "40px", lg: "72px" }}>
    <RevealGroup>
      <RevealBox w="512px" maxW="full">
        <Text
          {...canon(400)}
          fontSize={{ base: "26px", md: "32px" }}
          lineHeight="1.2"
          letterSpacing="-1.28px"
          color={brandSemantic["primary-text"]}
        >
          Every solution your team needs,{" "}
          <Box as="br" display={{ base: "none", md: "inline" }} />
          we build it from one source of truth
        </Text>
      </RevealBox>
      <Flex gap={brandSpace.gap.sm} h={{ lg: "463px" }} wrap="wrap">
        {USE_CASES.map((card) => (
          <RevealBox
            key={card.title}
            display="flex"
            flex={{
              base: "1 1 100%",
              md: "1 1 calc(50% - 8px)",
              lg: "1 0 0",
            }}
            minW="0"
          >
            <UseCaseCard {...card} />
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

const WhatWeDo = () => (
  <Section name="what-we-do" gap="40px">
    <RevealGroup>
      <RevealBox pt="24px">
        <Stack gap={brandSpace.gap.md} align="flex-start">
          <Text
            {...canon(400)}
            fontSize={{ base: "28px", md: "32px" }}
            lineHeight="36px"
            letterSpacing="-0.96px"
            color={brandSemantic["primary-text"]}
            w="574px"
            maxW="full"
          >
            What we do
          </Text>
          <BrandText variant="bodyMd" color={c.blue.void} w="643px" maxW="full">
            We take a different approach — extracting information from your
            documents and maintaining it in a structured database where it can
            be verified, updated, and reused.
          </BrandText>
        </Stack>
      </RevealBox>
      <Flex gap={brandSpace.gap.sm} direction={{ base: "column", md: "row" }}>
        <RevealBox
          data-motion-part="pillar"
          display="flex"
          flex={{ md: "1 0 0" }}
          w="full"
          h={{ base: "320px", lg: "564px" }}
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
          h={{ base: "320px", lg: "564px" }}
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
  <Section name="testimonials" gap="60px" overflow="hidden">
    <RevealGroup>
      <RevealBox pt="24px">
        <BrandText variant="captionMd" color={brandSemantic["tertiary-text"]}>
          What our customers say
        </BrandText>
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
