import {
  BrandPage,
  BrandText,
  Button,
  brandColor as c,
  brandSemantic,
  brandShadow,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { RevealBox } from "@/features/brand-site/reveal-box";
import {
  canon,
  geist,
  HeroIntro,
  Icon,
  IMG,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import {
  duration,
  ease,
  Magnetic,
  RevealGroup,
  useMotionEnabled,
} from "@/motion";
import { Box, type BoxProps, chakra, Flex, Stack } from "@chakra-ui/react";
import { motion } from "motion/react";
import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

/**
 * The Solutions pages, carried over from the website-draft-1 branch: a
 * Display 1 hero on a tinted gradient, the sticky-scroll work, what Rengo
 * does for each team behind a segmented control, and the closing call to
 * action. Each page differs only in its copy and its hero's gradient.
 */

const MotionBox = chakra(motion.div);

/** A brand color mixed into white: the heroes' tints. */
export const tint = (color: string, pct: number) =>
  `color-mix(in srgb, ${color} ${pct}%, ${c.neutral.white})`;

/** A hero's ground, white at the top to paper at the foot. */
export const heroGradient = (mid: string, low: string) =>
  `linear-gradient(180deg, ${c.neutral.white} 0%, ${mid} 42.592%, ${low} 80%, ${c.neutral.paper} 100%)`;

export type Solution = {
  title: string;
  lede: string;
  gradient: string;
  workTitle: string;
  work: WorkItem[];
  teamsTitle: string;
  teams: Team[];
};

/** One team's tab: its title and checklist. */
export type Team = {
  tab: string;
  title: string;
  items: { head: string; body: string }[];
};

const EASE = `cubic-bezier(${ease.out.join(", ")})`;

/**
 * Four units of work in a portfolio team's month and quarter, in the order
 * the month runs: the close, the warnings it raises, the plan it measures,
 * and the reporting it feeds.
 */
export type WorkItem = {
  title: string;
  body: string;
  /** Its gradient thumbnail, filling the stage. */
  Visual: () => ReactNode;
};

/**
 * The stage a use case's gradient thumbnail fills, at 8:7 at every width.
 * Grey only until the thumbnail paints.
 */
const Stage = ({ children, ...props }: BoxProps & { children: ReactNode }) => (
  <Box
    position="relative"
    aspectRatio="8 / 7"
    rounded="4px"
    overflow="hidden"
    bg={c.gray[100]}
    {...props}
  >
    {children}
  </Box>
);

/**
 * As on rogo.com's "The future of financial work": a centred title, then on
 * desktop a tall column of the four units of work on the left (columns
 * 1–5), a hairline apart, beside a sticky stage on the right (7–12). The one crossing the
 * viewport's middle is at full ink and its visual shows on the stage; the
 * others are dimmed. Below desktop each unit stacks its own stage over its
 * text, nothing sticks and nothing dims. Under reduced motion the visuals
 * and the dimming switch without easing.
 */
/** Display 2 from tablets up, Display 3 on phones: version C's title. */
const D2 = brandTypeStyle("d2");
const D3 = brandTypeStyle("d3");
const display2Title = {
  fontSize: { base: D3.fontSize, md: D2.fontSize },
  lineHeight: { base: D3.lineHeight, md: D2.lineHeight },
  letterSpacing: { base: D3.letterSpacing, md: D2.letterSpacing },
};

/**
 * `itemHeight` is each item's desktop height, 72vh by default; `display2`
 * sets the title in Display 2.
 */
export const UseCases = ({
  itemHeight = "72vh",
  display2,
  title: sectionTitle,
  work,
}: {
  itemHeight?: string;
  display2?: boolean;
  title: string;
  work: WorkItem[];
}) => {
  const motionOn = useMotionEnabled();
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // A line across the viewport's middle: the item it crosses is active.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(items.current.indexOf(e.target as HTMLDivElement));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const tr = (prop: string) =>
    motionOn ? `${prop} ${duration.slow}s ${EASE}` : "none";

  return (
    <Section
      name="use-cases"
      pad="none"
      rule
      py={{ base: "96px", lg: "160px" }}
    >
      <RevealBox pb={{ base: "56px", lg: "120px" }}>
        <Text
          {...brandTypeStyle("d1")}
          fontSize={{ base: "36px", md: "44px", lg: "52px" }}
          lineHeight={{ base: "38px", md: "44px", lg: "52px" }}
          {...(display2 ? display2Title : {})}
          color={brandSemantic["primary-text"]}
          textAlign="center"
          css={{ textWrap: "balance" }}
        >
          {sectionTitle}
        </Text>
      </RevealBox>
      <Grid12 rowGap="0">
        <GridCol start={1} span={{ base: "full", lg: 5 }} gridRow={{ lg: 1 }}>
          {work.map(({ title, body, Visual }, i) => (
            <Box
              key={title}
              ref={(el: HTMLDivElement | null) => {
                items.current[i] = el;
              }}
              display="flex"
              flexDirection="column"
              justifyContent={{ lg: "center" }}
              minH={{ lg: itemHeight }}
              borderTopWidth={{ base: "0", lg: i ? "1px" : "0" }}
              // gray.225, as the Problem cards' rules: the hairline-divider
              // token is too faint to see on this page's paper.
              borderColor={c.gray[225]}
              pt={{ base: i ? "72px" : "0", lg: "0" }}
            >
              <Stage
                display={{ base: "block", lg: "none" }}
                mb="28px"
                aria-hidden
              >
                <Visual />
              </Stage>
              <Stack
                gap="12px"
                maxW={{ md: "560px", lg: "none" }}
                opacity={{ base: 1, lg: i === active ? 1 : 0.3 }}
                transition={tr("opacity")}
              >
                <Text
                  {...brandTypeStyle("h4")}
                  fontWeight={400}
                  fontSize={{ base: "24px", lg: "28px" }}
                  lineHeight={{ base: "28px", lg: "32px" }}
                  color={brandSemantic["primary-text"]}
                  css={{ textWrap: "balance" }}
                >
                  {title}
                </Text>
                <BrandText
                  variant="bodyMd"
                  color={brandSemantic["secondary-text"]}
                >
                  {body}
                </BrandText>
              </Stack>
            </Box>
          ))}
        </GridCol>
        {/* The sticky stage, desktop only: every visual, one shown. */}
        <GridCol
          start={7}
          span={6}
          // Row 1 beside the text column, which comes first in the source.
          gridRow={1}
          display={{ base: "none", lg: "block" }}
        >
          <Stage
            position="sticky"
            top="max(96px, calc(50vh - 290px))"
            aria-hidden
          >
            {work.map(({ title, Visual }, i) => (
              // A crossfade, the incoming thumbnail settling from 103%.
              <Box
                key={title}
                position="absolute"
                inset="0"
                opacity={i === active ? 1 : 0}
                transform={i === active || !motionOn ? "none" : "scale(1.03)"}
                transition={`${tr("opacity")}, ${tr("transform")}`}
              >
                <Visual />
              </Box>
            ))}
          </Stage>
        </GridCol>
      </Grid12>
    </Section>
  );
};

/** Arrow keys, Home and End move between tabs, as the ARIA pattern has it. */
const useTabKeys = (count: number, set: (i: number) => void) => {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const to =
      e.key === "ArrowRight"
        ? (i + 1) % count
        : e.key === "ArrowLeft"
          ? (i - 1 + count) % count
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? count - 1
              : null;
    if (to === null) return;
    e.preventDefault();
    set(to);
    refs.current[to]?.focus();
  };
  return { refs, onKeyDown };
};

/**
 * A segmented control over each team's title and checklist, beside a dark
 * frame.
 */
export const Teams = ({ title, teams }: { title: string; teams: Team[] }) => {
  const [active, setActive] = useState(0);
  const motionOn = useMotionEnabled();
  const id = useId();
  const { refs, onKeyDown } = useTabKeys(teams.length, setActive);
  const team = teams[active];

  // The tab strip, then the selected team's title and checklist: the right
  // column on desktop (9–12), beside the dark frame (1–8); first on phones.
  const panel = (
    <Stack gap={brandSpace.gap.lg} px={{ lg: brandSpace.gap.sm }}>
      <Flex
        role="tablist"
        aria-label="Teams"
        gap="4px"
        p="4px"
        w="max-content"
        maxW="full"
        rounded="4px"
        bg={c.gray[100]}
      >
        {teams.map(({ tab }, i) => (
          <chakra.button
            key={tab}
            ref={(el: HTMLButtonElement | null) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            {...geist(i === active ? 500 : 400)}
            fontSize="14px"
            lineHeight="18px"
            whiteSpace="nowrap"
            px={{ base: "14px", md: "18px" }}
            py="10px"
            rounded="4px"
            cursor="pointer"
            bg={i === active ? c.neutral.white : "transparent"}
            color={
              i === active
                ? brandSemantic["primary-text"]
                : brandSemantic["secondary-text"]
            }
            boxShadow={i === active ? brandShadow("0 1px 1px", 12) : "none"}
            transition={motionOn ? "background 0.2s, color 0.2s" : "none"}
            _focusVisible={{
              outline: `2px solid ${c.blue.signal}`,
              outlineOffset: "2px",
            }}
          >
            For {tab}
          </chakra.button>
        ))}
      </Flex>
      <MotionBox
        key={active}
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        display="flex"
        flexDirection="column"
        gap={brandSpace.gap.lg}
        initial={motionOn ? { opacity: 0 } : false}
        animate={{
          opacity: 1,
          transition: { duration: duration.base, ease: ease.out },
        }}
      >
        <BrandText
          variant="h4"
          color={brandSemantic["primary-text"]}
          css={{ textWrap: "balance" }}
        >
          {team.title}
        </BrandText>
        <Stack gap="0" pt="8px">
          {team.items.map(({ head, body }, i) => (
            <Flex
              key={head}
              gap="12px"
              py="16px"
              align="flex-start"
              borderTopWidth={i ? "1px" : "0"}
              borderColor={c.gray[115]}
            >
              <Icon src={`${IMG}/icon-check.svg`} />
              <Stack gap="2px" flex="1">
                <BrandText
                  variant="bodyMd"
                  fontWeight={500}
                  lineHeight="18px"
                  color={brandSemantic["primary-text"]}
                >
                  {head}
                </BrandText>
                <BrandText
                  variant="bodySm"
                  color={brandSemantic["secondary-text"]}
                >
                  {body}
                </BrandText>
              </Stack>
            </Flex>
          ))}
        </Stack>
      </MotionBox>
    </Stack>
  );

  return (
    <Section name="teams" rule={c.gray[225]} gap={{ base: "40px", lg: "60px" }}>
      <RevealGroup>
        <RevealBox>
          <Text
            {...brandTypeStyle("d2")}
            fontSize={{ base: "32px", md: "44px" }}
            lineHeight={{ base: "36px", md: "48px" }}
            color={brandSemantic["primary-text"]}
            maxW="720px"
            css={{ textWrap: "balance" }}
          >
            {title}
          </Text>
        </RevealBox>
        <RevealBox>
          <Grid12 rowGap={{ base: "40px", lg: "20px" }}>
            {/* The dark frame a UI graphic sits in, left empty. */}
            <GridCol
              span={{ base: "full", lg: 8 }}
              gridRow={{ lg: 1 }}
              order={{ base: 2, lg: 0 }}
              aria-hidden
            >
              <Box
                h={{ lg: "540px" }}
                // 20px short of its columns' right edge on desktop.
                mr={{ lg: "20px" }}
                aspectRatio={{ base: "16 / 10", lg: "auto" }}
                rounded="4px"
                bg={c.blue.ink}
              />
            </GridCol>
            <GridCol
              start={{ lg: 9 }}
              span={{ base: "full", md: 6, lg: 4 }}
              gridRow={{ lg: 1 }}
            >
              {panel}
            </GridCol>
          </Grid12>
        </RevealBox>
      </RevealGroup>
    </Section>
  );
};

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

const SolutionHero = ({
  title,
  lede,
  gradient,
}: Pick<Solution, "title" | "lede" | "gradient">) => (
  <Section
    name="hero"
    pad="none"
    gutter="none"
    align="center"
    pb="24px"
    bgImage={gradient}
  >
    <HeroIntro
      title={title}
      titleSpacing="-0.72px"
      lede={lede}
      ledeW="420px"
      display1
    />
  </Section>
);

export const SolutionPage = ({ solution }: { solution: Solution }) => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="light" trigger={secondSection} />
      <SolutionHero {...solution} />
      <Box ref={secondSection}>
        <UseCases
          itemHeight="560px"
          display2
          title={solution.workTitle}
          work={solution.work}
        />
      </Box>
      <Teams title={solution.teamsTitle} teams={solution.teams} />
      <Outro />
      <SiteFooter />
    </BrandPage>
  );
};
