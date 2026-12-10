import {
  BrandPage,
  Button,
  brandColor as c,
  brandSemantic,
  BrandText,
  type BrandTone,
  type BrandTypeVariant,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
  Surface,
} from "@/brand-system";
import {
  Art,
  canon,
  geist,
  IMG,
  RouterLink,
  SITE,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import { QuoteCarousel } from "@/features/brand-site/quote-carousel";
import { RevealBlock, RevealBox } from "@/features/brand-site/reveal-box";
import { HomeHeroGraphic } from "@/motion-graphics/home-hero";
import { duration, ease } from "@/motion/tokens";
import {
  CharReveal,
  Magnetic,
  RevealGroup,
  useMotionEnabled,
  useScrollFade,
} from "@/motion";
import { motion } from "motion/react";
import { Box, chakra, Flex, Stack } from "@chakra-ui/react";
import { forwardRef, type ReactNode, useRef } from "react";

/**
 * The site mockup "V1 -- Messages" (Rengo Brand Drafts, Q4 Nov 2026), styled
 * only with the brand system's primitives: every color is a `brandColor`
 * primitive and every face a `brandFonts` family. Sizes are the mockup's own
 * where they sit off the type scale.
 *
 * Every section is laid out on the brand grid (`Grid12`): 12 columns with
 * a 20px gutter on desktop, 8 on tablets, 4 on phones. Spans are noted as
 * desktop / tablet / phone.
 */

/**
 * The hero (Brand Drafts, node 326:3224): periwinkle at the top lifting
 * through dusk and plane to paper at the foot, under ink copy. Figma's stops
 * are #8594BD, #93A7B7, #D0D6DE and #F5F5F5; dusk is the nearest primitive
 * to the second, the rest exact. The nav's void text over the top reads at
 * about 4.6:1, and no lower than that while the blues drift.
 *
 * The two blues drift: both stops shift by --hero-drift, which HERO_DRIFT
 * animates. Plane and paper hold still, so the copy's ground never changes.
 */
const HERO_BG_LIGHT = `linear-gradient(181.23deg, ${c.blue.periwinkle} calc(0% + var(--hero-drift, 0%)), ${c.blue.dusk} calc(45.274% + var(--hero-drift, 0%)), ${c.neutral.plane} 82.212%, ${c.neutral.paper} 100%)`;

/**
 * v2's dark hero (Brand Drafts, node 319:2811): slate night at the top
 * deepening into plum, which holds from 82% down to the hero's foot. Figma's
 * top stop is #353E50; night.600 is the nearest primitive.
 */
const HERO_BG_DARK = `linear-gradient(180deg, ${c.night[600]} 0%, ${c.plum[900]} 82.465%)`;

/**
 * --hero-drift, registered so it animates (an unregistered custom property
 * would jump), swinging the blues 12% of the hero's height up and down over
 * 14s each way. It inherits, so the graphic's veil, which repeats the
 * background, drifts with the hero.
 */
const HERO_DRIFT_CSS = `
@property --hero-drift { syntax: "<percentage>"; inherits: true; initial-value: 0%; }
@keyframes hero-drift { from { --hero-drift: -12%; } to { --hero-drift: 12%; } }`;
const HERO_DRIFT = "hero-drift 14s ease-in-out infinite alternate";

/**
 * Type that steps through the scale by breakpoint, e.g. `{ base: "d3", lg:
 * "d2" }`, in the face and weight of its largest step.
 */
const responsiveType = (
  steps: Partial<Record<"base" | "md" | "lg", BrandTypeVariant>>,
  tone?: BrandTone,
) => {
  const styles = Object.entries(steps).map(
    ([bp, v]) => [bp, brandTypeStyle(v, tone)] as const,
  );
  const largest = styles[styles.length - 1][1];
  const at = (k: "fontSize" | "lineHeight" | "letterSpacing") =>
    Object.fromEntries(styles.map(([bp, style]) => [bp, style[k]]));
  return {
    fontFamily: largest.fontFamily,
    fontWeight: largest.fontWeight,
    fontSize: at("fontSize"),
    lineHeight: at("lineHeight"),
    letterSpacing: at("letterSpacing"),
  };
};

/** The hero title: Display 2 on desktop, Display 3 below (Figma: 42 / 1.04). */
const heroTitleType = responsiveType({ base: "d3", lg: "d2" });

/**
 * The page's two looks. `light` (/brand-site, node 326:3223): ink copy on
 * the drifting blue ground, Display 2, a dark button. `dark` (/brand-site-v2,
 * node 311:1826): paper copy on night-to-plum, GT Canon Light, a paper
 * button, and the intro statement set left in the grid's right-hand columns.
 */
const HERO_LOOKS = {
  light: {
    background: HERO_BG_LIGHT,
    tone: "light",
    ink: c.blue.ink,
    title: { ...heroTitleType, pb: { lg: "24px" } },
    copyGap: brandSpace.gap.md,
    pb: { base: "56px", lg: "88px" },
    button: { variant: "primary", label: "Book a call →" },
    drift: true,
    glow: true,
  },
  dark: {
    background: HERO_BG_DARK,
    tone: "dark",
    ink: c.neutral.paper,
    // Geist Header 1, Header 3 on phones, at 300.
    title: {
      ...responsiveType({ base: "h3", lg: "h1" }, "dark"),
      fontWeight: 300,
      pb: { lg: "11px" },
    },
    copyGap: brandSpace.gap.lg,
    pb: { base: "56px", lg: "94px" },
    button: { variant: "secondary", label: "Book a call" },
    drift: false,
    glow: false,
  },
} as const;

type Look = keyof typeof HERO_LOOKS;

/**
 * As in the mockup (Brand Drafts, node 326:3223): the copy sits along the
 * bottom of the hero, the title left and the description and button right,
 * with the graphic above it. On phones the copy stacks at the bottom. Ink
 * copy on the light ground, the title's foot on the button's top edge.
 *
 * The hero fills the viewport (100svh, 100vh where svh is unsupported); the
 * fixed nav lies over it. Below HERO_MIN_H it stops shrinking and the page
 * scrolls, so the copy never runs into the nav.
 */
const HERO_MIN_H = { base: "520px", lg: "560px" };
/** The hero copy's flex row, taking scroll-linked motion values. */
const MotionFlex = chakra(motion.div);

const Hero = ({ look }: { look: Look }) => {
  const { background, tone, ink, title, copyGap, pb, button, drift, glow } =
    HERO_LOOKS[look];
  const drifting = useMotionEnabled() && drift;
  // The copy fades and lifts away as the hero scrolls off, and back.
  const fade = useScrollFade<HTMLDivElement>();
  return (
    <Section
      ref={fade.ref}
      name="hero"
      pad="none"
      gutter="none"
      position="relative"
      css={{
        height: "100vh",
        "@supports (height: 100svh)": { height: "100svh" },
        animation: drifting ? HERO_DRIFT : undefined,
      }}
      minH={HERO_MIN_H}
      overflow="hidden"
      bgImage={background}
    >
      {drifting && <style>{HERO_DRIFT_CSS}</style>}
      <Art src={`${IMG}/hero-haze.svg`} left="calc(50% + 36px)" top="36.5px" />
      <HomeHeroGraphic background={background} look={look} />
      {/*
       * The warm glow along the bottom edge (node 319:2813), light look
       * only: a blurred paper ellipse just below the hero, centred 60px
       * right of middle.
       * Over the graphic's veil, which would hide it, and under the copy;
       * the dots have faded out by the time they reach it.
       */}
      {glow && (
        <Art
          src={`${IMG}/hero-haze-bottom.svg`}
          left="calc(50% - 500px)"
          // Its box reaches 160px higher than Figma's export, so the blur
          // fades out instead of stopping at an edge.
          top="calc(100% - 287px)"
        />
      )}
      <MotionFlex
        data-motion-part="hero-content"
        style={{ opacity: fade.opacity, y: fade.y }}
        position="relative"
        display="flex"
        flex="1"
        flexDirection="column"
        justifyContent="flex-end"
        pt="136px"
        pb={pb}
        px={brandSpace.margin}
        color={ink}
      >
        {/* Title 1–5 / 1–6 / 1–4; description and button 9–12 / 1–6 / 1–4. */}
        <Grid12 alignItems="end" rowGap={brandSpace.gap.md}>
          <GridCol span={{ base: "full", md: 6, lg: 5 }}>
            <RevealBlock immediate>
              <Text {...title}>AI transformation, grounded in your data</Text>
            </RevealBlock>
          </GridCol>
          <GridCol
            start={{ base: 1, lg: 9 }}
            span={{ base: "full", md: 6, lg: 4 }}
          >
            <RevealBlock immediate delay={0.4}>
              <Stack gap={copyGap} align="flex-start">
                <BrandText variant="lead" tone={tone} color={ink}>
                  We build the data layer that enables AI to learn from and act
                  on your organization’s knowledge.
                </BrandText>
                <Flex gap="12px" wrap="wrap">
                  <Magnetic>
                    <Button variant={button.variant} size="sm">
                      {button.label}
                    </Button>
                  </Magnetic>
                </Flex>
              </Stack>
            </RevealBlock>
          </GridCol>
        </Grid12>
      </MotionFlex>
    </Section>
  );
};

/** Section titles: Display 3, stepping down to Display 4 on phones. */
const sectionTitleType = responsiveType({ base: "d4", md: "d3" });

const Intro = forwardRef<HTMLDivElement, { look: Look }>(({ look }, ref) => (
  <Section
    ref={ref}
    name="intro"
    // 554px on desktop: 80px less above and below the centred statement.
    h={{ base: "auto", lg: "554px" }}
    minH={{ base: "420px", lg: "0" }}
  >
    {/*
     * The statement, centred on the grid: 3–10 / 2–7 / 1–4; under the dark
     * hero, set left in 6–12 / 3–8 / 1–4.
     */}
    <Grid12 flex="1" alignItems="center">
      <GridCol
        start={
          look === "dark"
            ? { base: 1, md: 3, lg: 6 }
            : { base: 1, md: 2, lg: 3 }
        }
        span={
          look === "dark"
            ? { base: "full", md: 6, lg: 7 }
            : { base: "full", md: 6, lg: 8 }
        }
      >
        <RevealBox>
          <Text
            {...sectionTitleType}
            color={brandSemantic["primary-text"]}
            textAlign={look === "dark" ? undefined : "center"}
          >
            <CharReveal text="We combine engineering, our platform and strategic expertise to change how organizations operate" />
          </Text>
        </RevealBox>
      </GridCol>
    </Grid12>
  </Section>
));
Intro.displayName = "Intro";

type Photo = {
  src: string;
  /** Which part of the photo stays in frame. */
  position: string;
};

/**
 * The Portfolio management and Investor relations photos are Unsplash
 * placeholders (photo-1497215842964, photo-1504384308090) until the shoot.
 */
const USE_CASES: { title: string; body: string; photo: Photo }[] = [
  {
    title: "Portfolio management",
    body: "“What did we originally forecast for this company this year?” Trace any figure back through models, budgets and restatements.",
    photo: {
      src: `${IMG}/use-case-portfolio-management.webp`,
      position: "center",
    },
  },
  {
    title: "Value creation",
    body: "Bring KPIs and financials from monthly packs, board decks and lender reports into one consistent view across every company.",
    photo: {
      src: `${IMG}/use-case-value-creation.webp`,
      position: "89% center",
    },
  },
  {
    title: "Investor relations",
    body: "Draft board materials and investor updates from figures that have already been reconciled and checked.",
    photo: {
      src: `${IMG}/use-case-investor-relations.webp`,
      position: "center",
    },
  },
  {
    title: "Legal & compliance",
    body: "Ask questions across documents, spreadsheets and meeting notes, with every answer cited to where it came from.",
    photo: {
      src: `${IMG}/use-case-legal-compliance.webp`,
      position: "center 55%",
    },
  },
];

const Img = chakra("img");

/** A card with no fill of its own: a photo, then its text flush below it. */
const UseCaseCard = ({
  title,
  body,
  photo,
}: {
  title: string;
  body: string;
  photo: Photo;
}) => (
  <Surface bg="transparent" flex="1">
    <Box flexShrink={0} h="299px">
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
    <Stack flex="1" gap="12px" pt="16px">
      <Text {...brandTypeStyle("bodyLg")} color={brandSemantic["primary-text"]}>
        {title}
      </Text>
      <Text
        {...geist(400)}
        fontSize="14px"
        lineHeight="21px"
        letterSpacing="0.14px"
        color={brandSemantic["secondary-text"]}
      >
        {body}
      </Text>
    </Stack>
  </Surface>
);

const MotionBox = chakra(motion.div);

/**
 * A use-case card's entrance: opacity only, slow, one after another, starting
 * once the heading's characters are under way.
 */
const cardFade = (i: number) => ({
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: ease.out,
      delay: duration.base + i * 0.15,
    },
  },
});

/** Heading 1–5 / 1–6 / 1–4; cards 3 each / 4 each / 4 each. */
/** The light page's section titles: Geist Header 2, Header 3 on phones. */
const geistSectionTitleType = responsiveType({ base: "h3", md: "h2" });

const UseCases = ({ look }: { look: Look }) => (
  <Section
    name="use-cases"
    // The same gap above the cards as What we do's.
    gap="60px"
  >
    <Grid12>
      <GridCol span={{ base: "full", md: 6, lg: 5 }}>
        {look === "light" ? (
          <Text
            as="h2"
            {...geistSectionTitleType}
            color={brandSemantic["primary-text"]}
          >
            Solutions we build
          </Text>
        ) : (
          <Text {...brandTypeStyle("d4")} color={brandSemantic["primary-text"]}>
            <CharReveal text="Every solution your team needs," />{" "}
            <Box as="br" display={{ base: "none", md: "inline" }} />
            <CharReveal text="we build it from one source of truth" />
          </Text>
        )}
      </GridCol>
    </Grid12>
    <RevealGroup>
      <Grid12 rowGap={brandSpace.gap.lg}>
        {USE_CASES.map((card, i) => (
          <GridCol key={card.title} span={{ base: "full", md: 4, lg: 3 }}>
            <MotionBox variants={cardFade(i)} display="flex" h="full">
              <UseCaseCard {...card} />
            </MotionBox>
          </GridCol>
        ))}
      </Grid12>
    </RevealGroup>
  </Section>
);

/**
 * Hover motion inside a pillar: an element moves by `to` while its card (the
 * `group`) is hovered or keyboard-focused, and eases back after. None under
 * reduced motion.
 */
const onCardHover = (to: string) => ({
  transition: `transform ${duration.slow}s cubic-bezier(0.22, 1, 0.36, 1)`,
  "@media (prefers-reduced-motion: no-preference)": {
    ".group:hover &, .group:focus-visible &": { transform: to },
  },
});

/**
 * One of the blurred gradient panes stacked in the platform pillar. On hover
 * the stack fans out up and to the right, each pane `step` times further.
 */
const Pane = ({
  left,
  top,
  step,
}: {
  left: string;
  top: string;
  step: number;
}) => (
  <Box
    position="absolute"
    left={left}
    top={top}
    w="800px"
    h="640px"
    rounded="4px"
    filter="blur(10px)"
    bgImage={`linear-gradient(to bottom, ${c.plum[850]}, ${c.gray[400]} 55%, ${c.blue.ice})`}
    css={onCardHover(`translate(${step * 10}px, ${step * -8}px)`)}
  />
);

/**
 * One of the blurred gradient circles stacked in the applied-AI pillar: the
 * panes' sibling, lagoon into frost instead of plum into ice. On hover the
 * stack fans out down and to the left, each circle `step` times further.
 */
const Orb = ({
  right,
  top,
  step,
}: {
  right: string;
  top: string;
  step: number;
}) => (
  <Box
    position="absolute"
    right={right}
    top={top}
    boxSize="440px"
    rounded="full"
    filter="blur(10px)"
    bgImage={`linear-gradient(to bottom, ${c.blue.frost}, ${c.blue.dusk} 45%, ${c.earth.lagoon})`}
    css={onCardHover(`translate(${step * -10}px, ${step * 8}px)`)}
  />
);

/** The circles, anchored top right; scaled down on phones' shorter cards. */
const Orbs = () => (
  <Box
    position="absolute"
    inset="0"
    transform={{ base: "scale(0.6)", lg: "none" }}
    transformOrigin="top right"
  >
    <Orb right="-120px" top="-250px" step={1} />
    <Orb right="-40px" top="-190px" step={2} />
    <Orb right="40px" top="-130px" step={3} />
    <Orb right="120px" top="-70px" step={4} />
  </Box>
);

/**
 * Geist headings: H5 on phones and tablets, H4 on desktop, set Light (300)
 * on these cards, below the 350 the dark tone would give them.
 */
const pillarType = {
  ...responsiveType({ base: "h5", lg: "h4" }, "dark"),
  fontWeight: 300,
};

/**
 * The panes, anchored top left as in the mockup; scaled down below desktop,
 * where the card is shorter (more on tablets, whose title is larger), so
 * they stay above the title.
 */
const Panes = () => (
  <Box
    position="absolute"
    inset="0"
    transform={{ base: "scale(0.6)", md: "scale(0.5)", lg: "none" }}
    transformOrigin="top left"
  >
    <Pane left="37px" top="-301px" step={1} />
    <Pane left="114px" top="-382px" step={2} />
    <Pane left="200px" top="-466px" step={3} />
    <Pane left="281px" top="-535px" step={4} />
  </Box>
);

const PillarLabel = ({ children }: { children: string }) => (
  <Text {...pillarType} color={c.neutral.paper} position="relative" zIndex={1}>
    {children}
  </Text>
);

const Svg = chakra("svg");

/**
 * The long arrow a linked pillar shows in its bottom-right corner on hover
 * or keyboard focus, sliding in from the left; under reduced motion it only
 * fades.
 */
const PillarArrow = () => (
  <Svg
    aria-hidden
    position="absolute"
    right="28px"
    bottom="32px"
    zIndex={1}
    w="64px"
    h="14px"
    viewBox="0 0 64 14"
    fill="none"
    stroke={c.neutral.paper}
    strokeWidth="1.25"
    opacity={0}
    transform="translateX(-12px)"
    transition={`opacity ${duration.base}s ease-out, transform ${duration.slow}s cubic-bezier(0.22, 1, 0.36, 1)`}
    css={{
      ".group:hover &, .group:focus-visible &": {
        opacity: 1,
        transform: "none",
      },
      "@media (prefers-reduced-motion: reduce)": { transform: "none" },
    }}
  >
    <path d="M0 7h62M56 1l6 6-6 6" />
  </Svg>
);

/**
 * A What we do card: its title at the foot, its graphic behind, which fans
 * out gently on hover. With `to` the whole card is a link to that page and
 * shows the long arrow on hover.
 */
const Pillar = ({
  tone,
  label,
  graphic,
  to,
}: {
  tone: "dark" | "night";
  label: string;
  graphic: ReactNode;
  to?: string;
}) => {
  const card = (
    <Surface
      tone={tone}
      flex="1"
      position="relative"
      justify="flex-end"
      p="28px"
    >
      <PillarLabel>{label}</PillarLabel>
      {graphic}
      {to && <PillarArrow />}
    </Surface>
  );
  return (
    <RevealBox
      data-motion-part="pillar"
      display="flex"
      h={{ base: "280px", lg: "524px" }}
    >
      {to ? (
        <RouterLink
          to={to}
          className="group"
          display="flex"
          flex="1"
          rounded="4px"
          color="inherit"
          textDecoration="none"
          _focusVisible={{
            outline: `2px solid ${c.blue.void}`,
            outlineOffset: "3px",
          }}
        >
          {card}
        </RouterLink>
      ) : (
        <Box className="group" display="flex" flex="1">
          {card}
        </Box>
      )}
    </RevealBox>
  );
};

const WhatWeDo = ({ look }: { look: Look }) => (
  <Section
    name="what-we-do"
    gap="60px"
    bg={c.gray[100]}
    // 100px top and bottom on desktop; the usual section padding below it.
    pad="none"
    py={{ base: brandSpace.sectionY, lg: "100px" }}
  >
    <RevealGroup>
      {/*
       * Title 1–6 / 1–6 / 1–4; lede beside it on desktop, 7–12 and set
       * right, below it on tablet (1–6) and phones. Pillars 6 / 4 / 4 each.
       */}
      <Grid12 pt="24px" rowGap={brandSpace.gap.md} alignItems="start">
        <GridCol span={{ base: "full", md: 6 }}>
          <RevealBox>
            <Text
              as={look === "light" ? "h2" : undefined}
              {...(look === "light" ? geistSectionTitleType : sectionTitleType)}
              color={brandSemantic["primary-text"]}
            >
              What we do
            </Text>
          </RevealBox>
        </GridCol>
        <GridCol
          start={{ base: 1, lg: 7 }}
          span={{ base: "full", md: 6, lg: 6 }}
        >
          <RevealBox>
            <BrandText
              variant="bodyMd"
              color={brandSemantic["secondary-text"]}
              textAlign={{ base: "left", lg: "right" }}
            >
              We take a different approach — extracting information from your
              documents and maintaining it in a structured database where it can
              be verified, updated, and reused.
            </BrandText>
          </RevealBox>
        </GridCol>
      </Grid12>
      <Grid12>
        <GridCol span={{ base: "full", md: 4, lg: 6 }}>
          <Pillar
            tone="dark"
            label="Data intelligence platform"
            graphic={<Panes />}
            to={SITE.platform}
          />
        </GridCol>
        <GridCol span={{ base: "full", md: 4, lg: 6 }}>
          <Pillar tone="night" label="Applied AI services" graphic={<Orbs />} />
        </GridCol>
      </Grid12>
    </RevealGroup>
  </Section>
);

/**
 * The caption sits on the grid (1–12) under a hairline that runs the
 * content width. The quotes are a marquee that bleeds past it to the page
 * edges; its cards are grid-sized (5 / 5 / 4 columns, a gutter apart) and
 * the first starts on column 1. Half the section padding above, as What we
 * do's bottom padding already separates the two.
 */
const Testimonials = () => (
  <Section
    name="testimonials"
    gap="60px"
    overflow="hidden"
    bg={c.gray[100]}
    pt={`calc(${brandSpace.sectionY} / 2)`}
  >
    <RevealGroup>
      <Grid12 pt="16px" borderTopWidth="1px" borderColor={c.gray[225]}>
        <GridCol span="full">
          <RevealBox>
            <BrandText
              variant="captionMd"
              color={brandSemantic["secondary-text"]}
            >
              What our customers say
            </BrandText>
          </RevealBox>
        </GridCol>
      </Grid12>
      <RevealBox
        data-motion-part="quote"
        mx={`calc(-1 * ${brandSpace.margin})`}
      >
        <QuoteCarousel />
      </RevealBox>
    </RevealGroup>
  </Section>
);

/**
 * The Outro's blue haze, breathing: it scales gently between 0.92 and 1.08
 * about its centre on a 9s loop. The mask sits on the still wrapper, so the
 * fade in from the section's top edge (90px into the art) never moves and
 * the haze never meets the grey band above with a hard line. Still under
 * reduced motion.
 */
const OutroHaze = () => {
  const motionOn = useMotionEnabled();
  return (
    <Box
      position="absolute"
      pointerEvents="none"
      left="calc(50% - 692px)"
      top="-90px"
      maskImage="linear-gradient(to bottom, transparent 90px, black 300px)"
    >
      <motion.img
        src={`${IMG}/cta-haze.svg`}
        alt=""
        style={{ display: "block", maxWidth: "none" }}
        animate={motionOn ? { scale: [0.92, 1.08, 0.92] } : undefined}
        transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
      />
    </Box>
  );
};

/** The landing page's closing call to action, shared with other pages. */
export const Outro = () => (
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
    bgImage={`linear-gradient(to bottom, ${c.gray[100]}, ${c.gray[100]} 8%, ${c.gray[200]} 30%, ${c.night[600]})`}
  >
    <OutroHaze />
    {/* Headline 3–10 / 1–8 / 1–4, centred; the button on the grid's centre. */}
    <RevealGroup>
      <Grid12 position="relative" rowGap="0">
        <GridCol start={{ base: 1, lg: 3 }} span={{ base: "full", lg: 8 }}>
          <RevealBox>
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
        </GridCol>
      </Grid12>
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

/**
 * The landing page: the dark hero, with the nav's light text over it, then
 * the light page's sections (the centred intro and its Geist section titles).
 */
export const BrandSitePage = () => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="dark" trigger={secondSection} />
      <Hero look="dark" />
      <Intro ref={secondSection} look="light" />
      <UseCases look="light" />
      <WhatWeDo look="light" />
      <Testimonials />
      <Outro />
      <SiteFooter />
    </BrandPage>
  );
};
