import {
  BrandPage,
  BrandText,
  Button,
  brandColor as c,
  brandFonts,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
  StatTile,
  Surface,
} from "@/brand-system";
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
import { RevealBlock, RevealBox } from "@/features/brand-site/reveal-box";
import {
  AlertThumbnail,
  BoardThumbnail,
  PlanThumbnail,
  VarianceThumbnail,
} from "@/features/brand-site/use-case-thumbnails";
import {
  duration,
  ease,
  Magnetic,
  RevealGroup,
  useMotionEnabled,
} from "@/motion";
import { Box, type BoxProps, Flex, Stack } from "@chakra-ui/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * The "Rengo — Solutions / Value creation" mockup (Rengo Brand Drafts, Q4
 * Nov 2026), styled only with brand primitives. Kept as drawn: the status
 * chips set their label in their own fill, and the audiences title is paper
 * on the light page.
 */

const mono = { fontFamily: brandFonts.mono, fontWeight: 400 };

const KPIS = [
  {
    label: "Portfolio revenue · LTM",
    value: "$412M",
    delta: "+8.2% vs prior year",
    tone: "positive",
  },
  {
    label: "Portfolio EBITDA margin",
    value: "18.4%",
    delta: "−0.6 pts vs plan",
    tone: "negative",
  },
  {
    label: "Companies off plan",
    value: "3 of 12",
    delta: "2 flagged this month",
    tone: "neutral",
  },
  {
    label: "Tightest covenant headroom",
    value: "12%",
    delta: "Company D · leverage",
    tone: "negative",
  },
] as const;

const STATUS = {
  on: { label: "On plan", color: c.earth.lagoon },
  below: { label: "Below plan", color: c.earth.oxblood },
  watch: { label: "Watch", color: c.blue.dusk },
};

type Row = {
  company: string;
  sector: string;
  revenue: [string, boolean];
  ebitda: [string, boolean];
  cash: string;
  status: keyof typeof STATUS;
  /** EBITDA bar length on the 220px chart track. */
  bar: number;
};

const ROWS: Row[] = [
  {
    company: "Company A",
    sector: "Industrial services",
    revenue: ["+4.1%", false],
    ebitda: ["+2.3%", false],
    cash: "92%",
    status: "on",
    bar: 136,
  },
  {
    company: "Company B",
    sector: "Consumer",
    revenue: ["−2.8%", true],
    ebitda: ["−9.4%", true],
    cash: "71%",
    status: "below",
    bar: 90,
  },
  {
    company: "Company C",
    sector: "Software",
    revenue: ["+6.5%", false],
    ebitda: ["+5.0%", false],
    cash: "104%",
    status: "on",
    bar: 172,
  },
  {
    company: "Company D",
    sector: "Healthcare services",
    revenue: ["−0.9%", true],
    ebitda: ["−3.2%", true],
    cash: "78%",
    status: "watch",
    bar: 110,
  },
  {
    company: "Company E",
    sector: "Logistics",
    revenue: ["+1.2%", false],
    ebitda: ["−4.7%", true],
    cash: "84%",
    status: "below",
    bar: 101,
  },
  {
    company: "Company F",
    sector: "Business services",
    revenue: ["+3.3%", false],
    ebitda: ["+1.1%", false],
    cash: "95%",
    status: "on",
    bar: 132,
  },
];

const COLS = ["150px", "130px", "120px", "120px", "110px"];

const Cell = ({
  w,
  color,
  children,
}: {
  w: string;
  color: string;
  children: string;
}) => (
  <Text
    {...geist()}
    w={w}
    flexShrink={0}
    fontSize="13px"
    lineHeight="18px"
    color={color}
  >
    {children}
  </Text>
);

export const Dashboard = () => (
  <Surface
    data-motion="dashboard"
    elevation="floating"
    w="1200px"
    flexShrink={0}
    gap="20px"
    pt="20px"
    pb="24px"
    px="24px"
  >
    <Flex align="center" justify="space-between">
      <Flex gap="20px" align="center" whiteSpace="nowrap">
        <Text
          fontFamily={brandFonts.logo}
          fontSize="18px"
          color={brandSemantic["primary-text"]}
        >
          rengo
        </Text>
        {["Portfolio", "Value creation", "Covenants", "Reports"].map(
          (tab, i) => (
            <Text
              key={tab}
              {...geist()}
              fontSize="13px"
              lineHeight="18px"
              color={
                i === 0
                  ? brandSemantic["primary-text"]
                  : brandSemantic["tertiary-text"]
              }
            >
              {tab}
            </Text>
          ),
        )}
      </Flex>
      <Flex gap="8px">
        {["Fund II", "Q3 2026", "Export"].map((pill) => (
          <Box
            key={pill}
            px="10px"
            py="4px"
            rounded="4px"
            borderWidth="1px"
            borderColor={c.blue.mist}
          >
            <Text
              {...geist()}
              fontSize="12px"
              lineHeight="16px"
              color={brandSemantic["secondary-text"]}
              whiteSpace="nowrap"
            >
              {pill}
            </Text>
          </Box>
        ))}
      </Flex>
    </Flex>
    <Flex gap="12px">
      {KPIS.map(({ label, value, delta, tone }) => (
        <StatTile
          key={label}
          flex="1 0 0"
          label={label}
          value={value}
          delta={delta}
          deltaTone={tone}
        />
      ))}
    </Flex>
    <Flex gap="24px" align="flex-start">
      <Stack flex="1 0 0" gap="0">
        <Flex
          gap="12px"
          pb="10px"
          {...mono}
          fontSize="10px"
          lineHeight="14px"
          color={brandSemantic["tertiary-text"]}
        >
          {[
            "Company",
            "Sector",
            "Revenue vs plan",
            "EBITDA vs plan",
            "Cash conversion",
          ].map((h, i) => (
            <Text key={h} w={COLS[i]} flexShrink={0}>
              {h}
            </Text>
          ))}
          <Text>Status</Text>
        </Flex>
        {ROWS.map((row) => {
          const status = STATUS[row.status];
          const tone = ([v, down]: [string, boolean]) => (
            <Cell
              w="120px"
              color={down ? c.earth.oxblood : brandSemantic["secondary-text"]}
            >
              {v}
            </Cell>
          );
          return (
            <Flex
              key={row.company}
              gap="12px"
              h="26px"
              py="12px"
              align="center"
              borderTopWidth="1px"
              borderColor={c.blue.mist}
            >
              <Cell w={COLS[0]} color={brandSemantic["primary-text"]}>
                {row.company}
              </Cell>
              <Cell w={COLS[1]} color={brandSemantic["secondary-text"]}>
                {row.sector}
              </Cell>
              {tone(row.revenue)}
              {tone(row.ebitda)}
              <Cell w={COLS[4]} color={brandSemantic["secondary-text"]}>
                {row.cash}
              </Cell>
              <Box px="8px" py="3px" rounded="4px" bg={status.color}>
                <Text
                  {...geist()}
                  fontSize="11px"
                  lineHeight="16px"
                  color={status.color}
                  whiteSpace="nowrap"
                >
                  {status.label}
                </Text>
              </Box>
            </Flex>
          );
        })}
      </Stack>
      <Stack
        w="300px"
        flexShrink={0}
        gap="14px"
        p="16px"
        bg={c.neutral.paper}
        rounded="4px"
      >
        <Text
          {...geist()}
          fontSize="12px"
          lineHeight="16px"
          color={brandSemantic["tertiary-text"]}
        >
          EBITDA vs plan · YTD
        </Text>
        {ROWS.map((row) => (
          <Flex key={row.company} gap="10px" align="center">
            <Text
              {...mono}
              fontSize="10px"
              lineHeight="14px"
              color={brandSemantic["tertiary-text"]}
            >
              {row.company.slice(-1)}
            </Text>
            <Box position="relative" w="220px" h="10px">
              <Box
                position="absolute"
                left="0"
                top="0"
                h="10px"
                w={`${row.bar}px`}
                rounded="2px"
                bg={row.ebitda[1] ? c.earth.oxblood : c.blue.dusk}
              />
              <Box
                position="absolute"
                left="121px"
                top="-3px"
                w="1.5px"
                h="16px"
                bg={c.blue.ink}
              />
            </Box>
          </Flex>
        ))}
        <Text
          {...geist()}
          fontSize="11px"
          lineHeight="16px"
          color={brandSemantic["tertiary-text"]}
        >
          Line marks plan. Figures link to each company’s monthly pack.
        </Text>
      </Stack>
    </Flex>
  </Surface>
);

/**
 * `dashboard: false` leaves the hero's dashboard out, and `display1` sets
 * the title in Display 1 as an `<h1>`, as version C does.
 */
export const Hero = ({
  dashboard = true,
  display1,
}: {
  dashboard?: boolean;
  display1?: boolean;
}) => (
  <Section
    name="hero"
    pad="none"
    gutter="none"
    align="center"
    // Without the dashboard, only a little below the intro's own padding.
    pb={dashboard ? { base: "96px", lg: "380px" } : "24px"}
    bgImage={`linear-gradient(180deg, ${c.neutral.white} 0%, ${c.blue.frost} 42.592%, ${c.blue.cloud} 80%, ${c.neutral.paper} 100%)`}
  >
    <HeroIntro
      title="Value creation"
      titleSpacing="-0.72px"
      lede="Portfolio intelligence for value creation. Rengo turns every monthly pack, model, and board deck into reconciled data — so you can see where each company stands against plan and act while there’s still time."
      ledeW="420px"
      display1={display1}
    />
    {/* The dashboard keeps its drawn 1200px; narrower viewports scroll it. */}
    {dashboard && (
      <RevealBlock
        immediate
        delay={0.5}
        w="full"
        maxW="1200px"
        overflowX="auto"
        px={{ base: brandSpace.margin, lg: "0" }}
      >
        <Dashboard />
      </RevealBlock>
    )}
  </Section>
);

const PROBLEMS = [
  {
    title: "Fix fragmented reporting",
    problem:
      "Every company sends a different pack — PDFs, spreadsheets, board decks — and deal teams spend days each month re-keying them before any analysis starts.",
  },
  {
    title: "Resolve inconsistent definitions",
    problem:
      "Adjusted EBITDA, ARR, and working capital mean something different at each company, so the portfolio can’t be compared or rolled up with confidence.",
  },
  {
    title: "Catch signals before it’s too late",
    problem:
      "By the time numbers are consolidated the quarter has closed, and a missed plan or a tightening covenant surfaces after the window to act.",
  },
];

const Problem = () => (
  <Section
    name="problem"
    pt={brandSpace.sectionY}
    gap={{ base: "56px", lg: "120px" }}
  >
    <RevealGroup>
      <RevealBox pl={{ base: "0", lg: "460px" }}>
        <Text
          {...canon(400)}
          fontSize={{ base: "24px", md: "32px" }}
          lineHeight="1.1"
          letterSpacing="-0.48px"
          color={brandSemantic["primary-text"]}
          w="905px"
          maxW="full"
        >
          Portfolio data arrives late, in different formats and definitions.
          Rengo{" "}
          <Text as="span" color={c.blue.signal}>
            reconciles it into one data layer{" "}
          </Text>
          — so you can focus on business outcomes instead of reconstructing it.
        </Text>
      </RevealBox>
      <Flex gap={brandSpace.gap.md} direction={{ base: "column", lg: "row" }}>
        {PROBLEMS.map(({ title, problem }) => (
          <RevealBox
            key={title}
            display="flex"
            flex={{ lg: "1 0 0" }}
            h={{ base: "auto", lg: "400px" }}
          >
            <Stack
              flex="1"
              gap={{ base: "24px", lg: "0" }}
              justify="space-between"
              pl="12px"
              pt="8px"
              borderLeftWidth="1px"
              borderColor={c.gray[225]}
            >
              <Box boxSize="4px" bg={c.blue.mist} />
              <Stack gap="12px">
                <Text
                  {...canon(500)}
                  fontSize="20px"
                  lineHeight="0.98"
                  letterSpacing="-0.9px"
                  color={brandSemantic["primary-text"]}
                  w="340px"
                  maxW="full"
                >
                  {title}
                </Text>
                <Text
                  {...geist()}
                  fontSize="14px"
                  lineHeight="21px"
                  color={brandSemantic["secondary-text"]}
                >
                  {problem}
                </Text>
              </Stack>
            </Stack>
          </RevealBox>
        ))}
      </Flex>
    </RevealGroup>
  </Section>
);

/* ------------------------------------------------------------------ */
/* Use cases: the work of value creation, one unit of work at a time  */
/* ------------------------------------------------------------------ */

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

const WORK: WorkItem[] = [
  {
    title: "Monthly variance, without re-keying",
    body: "Management accounts arrive around working day ten, as PDFs and spreadsheets in each company’s own format. Rengo maps every chart of accounts to the fund’s standard lines and compares actuals with budget, prior year and the underwriting case. It drafts the EBITDA bridge — volume, price, mix and cost — with each figure linked to the cell it came from.",
    Visual: VarianceThumbnail,
  },
  {
    title: "Early warnings when a KPI drifts",
    body: "Each company has thresholds on the KPIs that lead EBITDA — gross margin, DSO, churn, backlog cover — and on covenant headroom before the next test date. Rengo checks them at every close and flags drift that holds over consecutive months, not one-off noise. The deal team gets the explanation with the alert: which line moved, by how much, and why.",
    Visual: AlertThumbnail,
  },
  {
    title: "The value creation plan, measured in actuals",
    body: "Every initiative in the plan — procurement savings, pricing, add-on synergies — has an owner, a target EBITDA uplift and a date. Rengo measures the run-rate captured from monthly actuals rather than self-reported status, so a stalled initiative shows in the numbers before it reaches the board.",
    Visual: PlanThumbnail,
  },
  {
    title: "Board packs and LP updates",
    body: "Quarterly board packs and LP updates are drafted from figures that have already been reconciled. Every number is footnoted to its source document and page, so review is about judgment, not re-checking arithmetic.",
    Visual: BoardThumbnail,
  },
];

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
 * sets the title in Display 2. `title` and `work` default to value
 * creation's; the solution pages pass their own.
 */
export const UseCases = ({
  itemHeight = "72vh",
  display2,
  title: sectionTitle = "The work behind value creation",
  work = WORK,
}: {
  itemHeight?: string;
  display2?: boolean;
  title?: string;
  work?: WorkItem[];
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

const AUDIENCES = [
  {
    label: "For CFOs",
    title: "One reconciled view of every portfolio company",
    items: [
      "Consolidated portfolio financials built from reconciled source figures",
      "Monthly variance to plan, budget, and prior year — without re-keying",
      "Cash, leverage, and covenant headroom updated on every close",
      "Board and LP materials prepared from checked figures",
    ],
  },
  {
    label: "For asset managers",
    title: "Spot problems early and drive the value creation plan",
    items: [
      "Performance against plan, budget, and prior year for every company",
      "Value creation initiatives tracked against their EBITDA impact",
      "Early warnings when a KPI or covenant starts to drift",
      "Benchmarks across companies on consistent KPI definitions",
    ],
  },
];

const Audiences = () => (
  <Section
    name="audiences"
    rule
    gap={{ base: "40px", lg: "64px" }}
    bg={c.neutral.paper}
  >
    <RevealGroup>
      <RevealBox w="538px" maxW="full">
        <Text
          {...canon(300)}
          fontSize="32px"
          lineHeight="0.98"
          letterSpacing="-1.44px"
          color={c.neutral.paper}
        >
          Built for CFOs and asset managers
        </Text>
      </RevealBox>
      <Flex
        gap="20px"
        align="stretch"
        direction={{ base: "column", lg: "row" }}
      >
        {AUDIENCES.map(({ label, title, items }) => (
          <RevealBox key={label} display="flex" flex={{ lg: "1 0 0" }}>
            <Surface
              tone="night"
              flex="1"
              gap="20px"
              p={{ base: "24px", lg: "40px" }}
            >
              <BrandText variant="captionSm" color={c.neutral.slate}>
                {label}
              </BrandText>
              <Text
                {...geist()}
                fontSize="24px"
                lineHeight="34px"
                letterSpacing="-0.24px"
                color={c.neutral.paper}
              >
                {title}
              </Text>
              <Box h="24px" />
              <Stack gap="0">
                {items.map((item) => (
                  <Flex key={item} gap="12px" py="10px" align="flex-start">
                    <Icon src={`${IMG}/icon-check.svg`} />
                    <Text
                      {...geist()}
                      flex="1 0 0"
                      fontSize="15px"
                      lineHeight="22px"
                      color={c.neutral.paper}
                    >
                      {item}
                    </Text>
                  </Flex>
                ))}
              </Stack>
            </Surface>
          </RevealBox>
        ))}
      </Flex>
    </RevealGroup>
  </Section>
);

export const Outro = () => (
  <Section
    name="outro"
    pad="none"
    h={{ lg: "689px" }}
    gap={brandSpace.gap.lg}
    align="center"
    py={{ base: "96px", lg: "200px" }}
    bgImage={`linear-gradient(to bottom, ${c.blue.frost}, ${c.gray[250]})`}
  >
    <RevealGroup>
      <RevealBox>
        <Text
          {...canon(300)}
          fontSize={{ base: "44px", md: "60px", lg: "76px" }}
          lineHeight={{ base: "48px", md: "64px", lg: "80px" }}
          letterSpacing="-1.52px"
          color={c.blue.void}
          textAlign="center"
        >
          See your portfolio
          <br />
          on Rengo
        </Text>
      </RevealBox>
      <RevealBox pt="8px">
        <Magnetic>
          <Button variant="primary" size="sm">
            Book a call
          </Button>
        </Magnetic>
      </RevealBox>
    </RevealGroup>
  </Section>
);

export const ValueCreationPage = () => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="light" trigger={secondSection} />
      <Hero />
      <Box ref={secondSection}>
        <Problem />
      </Box>
      <UseCases />
      <Audiences />
      <Outro />
      <SiteFooter />
    </BrandPage>
  );
};
