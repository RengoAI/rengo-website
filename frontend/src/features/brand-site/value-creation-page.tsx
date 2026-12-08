import {
  BrandPage,
  Button,
  brandColor as c,
  brandFonts,
  brandSemantic,
  brandShadow,
  brandSpace,
  Section,
  StatTile,
  Surface,
} from "@/brand-system";
import {
  Art,
  canon,
  CapabilityRow,
  geist,
  Icon,
  IMG,
  NavSpacer,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import { RevealBlock, RevealBox } from "@/features/brand-site/reveal-box";
import { Magnetic, RevealGroup } from "@/motion";
import { Box, Flex, Stack } from "@chakra-ui/react";
import { useRef } from "react";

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

const Dashboard = () => (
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

const Hero = () => (
  <Section
    name="hero"
    pad="none"
    gutter="none"
    align="center"
    pb={{ base: "96px", lg: "180px" }}
    bgImage={`linear-gradient(180deg, ${c.neutral.white} 0%, ${c.blue.frost} 42.592%, ${c.blue.cloud} 80%, ${c.neutral.paper} 100%)`}
  >
    <NavSpacer />
    <Stack
      gap={brandSpace.gap.sm}
      w="full"
      pt={{ base: "72px", lg: "136px" }}
      pb={{ base: "48px", lg: "96px" }}
      px={brandSpace.margin}
    >
      <RevealBlock immediate>
        <Stack gap={brandSpace.gap.sm}>
          <Text
            {...geist()}
            fontSize="14px"
            lineHeight="1.4"
            letterSpacing="0.28px"
            textTransform="capitalize"
            color={brandSemantic["tertiary-text"]}
          >
            Solutions
          </Text>
          <Text
            {...canon(500)}
            fontSize="36px"
            lineHeight="44px"
            letterSpacing="-0.72px"
            color={c.blue.void}
          >
            Value creation
          </Text>
        </Stack>
      </RevealBlock>
      <RevealBlock immediate delay={0.3} w="420px" maxW="full">
        <Text
          {...geist(300)}
          fontSize="16px"
          lineHeight="24px"
          color={c.blue.void}
        >
          Portfolio intelligence for value creation. Rengo turns every monthly
          pack, model, and board deck into reconciled data — so you can see
          where each company stands against plan and act while there’s still
          time.
        </Text>
      </RevealBlock>
    </Stack>
    {/* The dashboard keeps its drawn 1200px; narrower viewports scroll it. */}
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
  </Section>
);

const PROBLEMS = [
  {
    title: "Fix fragmented reporting",
    problem:
      "Every company sends a different pack — PDFs, spreadsheets, board decks — and deal teams spend days each month re-keying them before any analysis starts.",
    answer:
      "Rengo ingests every pack as it arrives, maps it to one chart of accounts, and links each figure to its source.",
  },
  {
    title: "Resolve inconsistent definitions",
    problem:
      "Adjusted EBITDA, ARR, and working capital mean something different at each company, so the portfolio can’t be compared or rolled up with confidence.",
    answer:
      "A fund-level ontology defines each KPI once and applies it to every company, so comparisons are like-for-like.",
  },
  {
    title: "Catch signals before it’s too late",
    problem:
      "By the time numbers are consolidated the quarter has closed, and a missed plan or a tightening covenant surfaces after the window to act.",
    answer:
      "Rengo agents check every monthly close against plan and covenants, and flag drift while there’s still time to intervene.",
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
        {PROBLEMS.map(({ title, problem, answer }) => (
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
                <Stack
                  gap="8px"
                  pt="16px"
                  borderTopWidth="1px"
                  borderColor={c.gray[225]}
                  {...geist()}
                >
                  <Text fontSize="12px" lineHeight="16px" color={c.blue.signal}>
                    With Rengo
                  </Text>
                  <Text
                    fontSize="14px"
                    lineHeight="21px"
                    color={brandSemantic["primary-text"]}
                  >
                    {answer}
                  </Text>
                </Stack>
              </Stack>
            </Stack>
          </RevealBox>
        ))}
      </Flex>
    </RevealGroup>
  </Section>
);

const Cite = ({ n }: { n: number }) => (
  <Text as="span" color={c.blue.signal}>
    [{n}]
  </Text>
);

const TABLE = [
  { cells: ["​", "Revenue", "EBITDA", "vs plan"], head: true },
  { cells: ["Company A", "$96.4M", "$22.1M", "+2.3%"] },
  { cells: ["Company B", "$61.0M", "$8.2M", "−9.4%"], down: true },
  { cells: ["Company C", "$54.7M", "$15.9M", "+5.0%"] },
];

/** The draft board report on the use-cases panel. */
const ReportDraft = () => (
  <Surface
    data-motion="report-draft"
    w="498px"
    maxW="full"
    gap="11.718px"
    px="26.365px"
    py="23.435px"
    rounded="2.929px"
    boxShadow={brandShadow("0px 14.647px 35.153px -7.324px", 10)}
  >
    <Flex align="center" justify="space-between">
      <Text
        {...mono}
        fontSize="8.056px"
        lineHeight="11.718px"
        color={brandSemantic["tertiary-text"]}
      >
        draft · for partner review
      </Text>
      <Box px="5.859px" py="2.197px" rounded="2.929px" bg={c.blue.signal}>
        <Text
          {...geist()}
          fontSize="8.056px"
          lineHeight="11.718px"
          color={c.blue.signal}
          whiteSpace="nowrap"
        >
          12 figures cited
        </Text>
      </Box>
    </Flex>
    <Text
      fontFamily={brandFonts.logo}
      fontWeight={300}
      fontSize="19.041px"
      lineHeight="23.435px"
      letterSpacing="-0.1904px"
      color={brandSemantic["primary-text"]}
    >
      Q3 2026 Portfolio Review — Fund II
    </Text>
    <Text
      {...geist()}
      fontSize="10.253px"
      lineHeight="16.112px"
      color={brandSemantic["secondary-text"]}
    >
      Portfolio revenue grew 8.2% year over year to $412M <Cite n={1} />. EBITDA
      margin of 18.4% was 0.6 pts below plan <Cite n={2} />, driven primarily by
      Company B, where one-off freight costs reduced gross margin <Cite n={3} />
      . Three companies are tracking below plan; Company D’s leverage covenant
      headroom narrowed to 12% <Cite n={4} />.
    </Text>
    <Stack
      gap="0"
      pt="5.859px"
      {...geist()}
      fontSize="8.788px"
      lineHeight="11.718px"
    >
      {TABLE.map(({ cells, head, down }) => (
        <Flex
          key={cells[0]}
          gap="5.859px"
          py="5.859px"
          borderTopWidth="0.732px"
          borderColor={c.blue.mist}
          color={
            head
              ? brandSemantic["tertiary-text"]
              : brandSemantic["primary-text"]
          }
        >
          {cells.map((cell, i) => (
            <Text
              key={i}
              flex="1 0 0"
              color={down && i === 3 ? c.earth.oxblood : undefined}
            >
              {cell}
            </Text>
          ))}
        </Flex>
      ))}
    </Stack>
    <Stack gap="4.394px" pt="5.859px">
      <Text
        {...mono}
        fontSize="8.056px"
        lineHeight="11.718px"
        color={brandSemantic["tertiary-text"]}
      >
        sources
      </Text>
      {[
        "[1] Portfolio consolidation · Q3 2026",
        "[2] Fund II plan v4 · EBITDA margin",
        "[3] Company B · September board pack, p.14",
        "[4] Company D · lender compliance certificate, p.3",
      ].map((source) => (
        <Text
          key={source}
          {...geist()}
          fontSize="8.788px"
          lineHeight="13.182px"
          color={c.blue.signal}
        >
          {source}
        </Text>
      ))}
    </Stack>
  </Surface>
);

const UseCases = () => (
  <Section
    name="use-cases"
    pad="none"
    rule
    py={{ base: "72px", md: "96px", lg: "140px" }}
  >
    <Flex
      direction={{ base: "column", lg: "row" }}
      gap={{ base: "40px", lg: "80px" }}
      align={{ base: "stretch", lg: "flex-start" }}
    >
      <RevealGroup>
        <RevealBox w={{ base: "full", lg: "381px" }} flexShrink={0}>
          <Stack gap={brandSpace.gap.md}>
            <Text
              {...canon(400)}
              fontSize="32px"
              lineHeight="36px"
              letterSpacing="-0.96px"
              color={brandSemantic["primary-text"]}
            >
              Use cases
            </Text>
            <Text
              {...geist(300)}
              fontSize="16px"
              lineHeight="24px"
              color={brandSemantic["secondary-text"]}
            >
              Assemble board packs and investor updates from figures that have
              already been reconciled and checked — with every number cited, so
              review is about judgment, not re-checking arithmetic.
            </Text>
            <Stack gap="0" pt="16px">
              <CapabilityRow
                title="Board packs from checked figures"
                body="Portfolio summaries, company pages, and variance commentary built on the same reconciled data."
                rule={brandSemantic["hairline-divider"]}
                py="16px"
                titleWeight={500}
              />
              {[
                "Consistent data definitions quarter to quarter",
                "Every figure cited",
                "Drafted for your review",
              ].map((title) => (
                <CapabilityRow
                  key={title}
                  title={title}
                  rule={brandSemantic["hairline-divider"]}
                  py="16px"
                  titleWeight={500}
                />
              ))}
            </Stack>
          </Stack>
        </RevealBox>
        <RevealBox
          display="flex"
          flex={{ lg: "1 0 0" }}
          h={{ base: "auto", lg: "640px" }}
        >
          <Surface
            tone="panel"
            position="relative"
            flex="1"
            p={{ base: "16px", lg: "40px" }}
            align="center"
            justify="center"
          >
            <ReportDraft />
            <Art
              src={`${IMG}/report-pager.svg`}
              left="424px"
              top="612px"
              display={{ base: "none", lg: "block" }}
            />
          </Surface>
        </RevealBox>
      </RevealGroup>
    </Flex>
  </Section>
);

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
              <Text
                {...canon(400)}
                fontSize="12px"
                lineHeight="16px"
                color={c.neutral.slate}
              >
                {label}
              </Text>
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

const Outro = () => (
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
