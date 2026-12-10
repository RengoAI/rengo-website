import {
  BrandPage,
  BrandText,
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
  geist,
  Icon,
  IMG,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import { Outro } from "@/features/brand-site/brand-site-page";
import { Hero, UseCases } from "@/features/brand-site/value-creation-page";
import { duration, ease, RevealGroup, useMotionEnabled } from "@/motion";
import { Box, chakra, Flex, Stack } from "@chakra-ui/react";
import { motion } from "motion/react";
import { type KeyboardEvent, useId, useRef, useState } from "react";

/**
 * Value creation · version C: the live page's hero without its dashboard,
 * its sticky-scroll "The work behind value creation" with 560px items, then what Rengo does for each team in
 * a dark panel beside a segmented control over each team's title and
 * checklist (Figma 348:190), and the landing page's outro.
 */

const MotionBox = chakra(motion.div);

/** One team's tab: its title and checklist. */
export type Team = {
  tab: string;
  title: string;
  items: { head: string; body: string }[];
};

/** What Rengo does for each team. */
const TEAMS: Team[] = [
  {
    tab: "CFOs",
    title: "One reconciled view of every portfolio company",
    items: [
      {
        head: "Consolidated financials",
        body: "Portfolio roll-ups built from reconciled source figures.",
      },
      {
        head: "Variance without re-keying",
        body: "Monthly actuals against plan, budget and prior year.",
      },
      {
        head: "Cash and covenants",
        body: "Leverage and covenant headroom updated on every close.",
      },
      {
        head: "Board and LP materials",
        body: "Prepared from checked figures, each cited to its source.",
      },
    ],
  },
  {
    tab: "Asset managers",
    title: "Spot problems early and drive the value creation plan",
    items: [
      {
        head: "Performance against plan",
        body: "Every company against plan, budget and prior year.",
      },
      {
        head: "Value creation plan tracking",
        body: "Initiatives measured against their EBITDA impact.",
      },
      {
        head: "Early warnings",
        body: "Alerts when a KPI or covenant starts to drift.",
      },
      {
        head: "Benchmarks",
        body: "Companies compared on consistent KPI definitions.",
      },
    ],
  },
];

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
 * frame. `title` and `teams` default to value creation's.
 */
export const Teams = ({
  title = "What Rengo does for CFOs and asset managers",
  teams = TEAMS,
}: {
  title?: string;
  teams?: Team[];
}) => {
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
            <Text as="span" color={brandSemantic["tertiary-text"]} pr="8px">
              {String(i + 1).padStart(2, "0")}
            </Text>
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

export const ValueCreationVersionCPage = () => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="light" trigger={secondSection} />
      <Hero dashboard={false} display1 />
      <Box ref={secondSection}>
        <UseCases itemHeight="560px" display2 />
      </Box>
      <Teams />
      <Outro />
      <SiteFooter />
    </BrandPage>
  );
};
