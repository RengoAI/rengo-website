import { BrandPage, brandColor as c, Section } from "@/brand-system";
import { HeroIntro, SiteFooter, SiteNav } from "@/features/brand-site/shared";
import {
  AlertThumbnail,
  BoardThumbnail,
  PlanThumbnail,
  VarianceThumbnail,
} from "@/features/brand-site/use-case-thumbnails";
import { Outro } from "@/features/brand-site/brand-site-page";
import {
  UseCases,
  type WorkItem,
} from "@/features/brand-site/value-creation-page";
import {
  type Team,
  Teams,
} from "@/features/brand-site/value-creation-version-c";
import { Box } from "@chakra-ui/react";
import { useRef } from "react";

/**
 * The Solutions pages beside value creation: portfolio management, investor
 * relations, and legal and compliance. Each is laid out as value creation's
 * version C (a Display 1 hero, the sticky-scroll work, the teams' segmented
 * control, the landing outro) and set apart by its hero's gradient: value
 * creation's is frost blue, these are lagoon, oxblood and periwinkle tints
 * of the brand palette, each fading to paper.
 */

type Solution = {
  title: string;
  lede: string;
  /** The hero's ground, white at the top to paper at the foot. */
  gradient: string;
  workTitle: string;
  work: WorkItem[];
  teamsTitle: string;
  teams: Team[];
};

/** A brand color mixed into white: the hero's tints. */
const tint = (color: string, pct: number) =>
  `color-mix(in srgb, ${color} ${pct}%, ${c.neutral.white})`;

const heroGradient = (mid: string, low: string) =>
  `linear-gradient(180deg, ${c.neutral.white} 0%, ${mid} 42.592%, ${low} 80%, ${c.neutral.paper} 100%)`;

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

const SolutionPage = ({ solution }: { solution: Solution }) => {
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

const PORTFOLIO_MANAGEMENT: Solution = {
  title: "Portfolio management",
  lede: "Every company’s numbers, reconciled and in one place. Rengo reads each monthly pack, maps it to the fund’s standard lines and keeps the portfolio view current, so the team spends the month on decisions, not data collection.",
  gradient: heroGradient(tint(c.earth.lagoon, 24), tint(c.earth.lagoon, 10)),
  workTitle: "The work behind portfolio management",
  work: [
    {
      title: "Monthly packs, collected and read",
      body: "Rengo collects each company’s pack as it lands, by email or data room, and reads every statement and KPI table. It chases what is missing before the close, so nobody spends the second week of the month in an inbox.",
      Visual: BoardThumbnail,
    },
    {
      title: "One chart of accounts across the portfolio",
      body: "Each company’s ledger is mapped once to the fund’s standard lines, and the mapping holds as accounts change. Revenue, EBITDA and net debt mean the same thing in every company, so roll-ups need no manual adjustment.",
      Visual: VarianceThumbnail,
    },
    {
      title: "KPIs tracked against plan",
      body: "Rengo tracks the operating KPIs that lead each business against budget and prior year at every close. It flags a trend before it reaches the P&L.",
      Visual: AlertThumbnail,
    },
    {
      title: "Portfolio reviews, prepared from source",
      body: "Quarterly reviews start from figures that already reconcile, each linked to the page it came from. The time goes on what the numbers mean, not whether they are right.",
      Visual: PlanThumbnail,
    },
  ],
  teamsTitle: "What Rengo does for deal teams and portfolio operations",
  teams: [
    {
      tab: "Deal teams",
      title: "Know where every company stands before the board meeting",
      items: [
        {
          head: "Company dashboards",
          body: "Financials and KPIs for each company, updated every close.",
        },
        {
          head: "Variance commentary",
          body: "What moved against plan, and why, drafted from the pack.",
        },
        {
          head: "Covenant headroom",
          body: "Leverage and interest cover tested at every close.",
        },
        {
          head: "Board preparation",
          body: "Questions for management drawn from the latest numbers.",
        },
      ],
    },
    {
      tab: "Portfolio operations",
      title: "Run the monthly close across the portfolio, not by company",
      items: [
        {
          head: "Pack collection",
          body: "Every company’s submission received, read and checked.",
        },
        {
          head: "Standard definitions",
          body: "One chart of accounts and one set of KPI definitions.",
        },
        {
          head: "Data quality checks",
          body: "Balance and cross-statement checks before anything rolls up.",
        },
        {
          head: "Portfolio roll-ups",
          body: "Fund-level views built from reconciled company figures.",
        },
      ],
    },
  ],
};

const INVESTOR_RELATIONS: Solution = {
  title: "Investor relations",
  lede: "LP reporting from figures you can stand behind. Rengo drafts quarterly letters, capital account statements and due diligence answers from reconciled portfolio data, each figure cited to its source.",
  gradient: heroGradient(tint(c.earth.oxblood, 20), tint(c.earth.oxblood, 9)),
  workTitle: "The work behind investor relations",
  work: [
    {
      title: "Quarterly LP letters",
      body: "Rengo drafts each letter from the quarter’s reconciled figures, in the house style of the letters before it. Every number is footnoted to its source, so review is about the story, not the arithmetic.",
      Visual: BoardThumbnail,
    },
    {
      title: "Fund performance, calculated once",
      body: "IRR, TVPI, DPI and RVPI are calculated once from the fund’s cash flows and latest valuations. The same figures feed every letter, report and questionnaire, so they never disagree.",
      Visual: VarianceThumbnail,
    },
    {
      title: "DDQs and investor requests",
      body: "Rengo answers DDQs and LP requests from the fund’s documents and past responses, each answer with its source. It flags where a previous answer no longer matches the data.",
      Visual: PlanThumbnail,
    },
    {
      title: "Fundraising materials",
      body: "Track records and case studies are built from the same reconciled figures as LP reporting. What a prospective investor reads matches what existing investors receive.",
      Visual: AlertThumbnail,
    },
  ],
  teamsTitle: "What Rengo does for investor relations and fund finance",
  teams: [
    {
      tab: "Investor relations",
      title: "Answer every LP with figures that agree everywhere",
      items: [
        {
          head: "Quarterly letters",
          body: "Drafted from reconciled figures, each cited to its source.",
        },
        {
          head: "DDQ responses",
          body: "Answers drawn from the fund’s documents and past responses.",
        },
        {
          head: "Investor requests",
          body: "Ad hoc questions answered in hours rather than days.",
        },
        {
          head: "Consistent messaging",
          body: "One set of figures across every report and questionnaire.",
        },
      ],
    },
    {
      tab: "Fund finance",
      title: "Close the quarter with reporting already reconciled",
      items: [
        {
          head: "Performance metrics",
          body: "IRR, TVPI and DPI calculated from cash flows and valuations.",
        },
        {
          head: "Capital account statements",
          body: "Investor-level statements checked against the fund’s books.",
        },
        {
          head: "Valuation support",
          body: "Each mark linked to the company figures behind it.",
        },
        {
          head: "Audit trail",
          body: "Every reported figure traced back to its source document.",
        },
      ],
    },
  ],
};

const LEGAL_COMPLIANCE: Solution = {
  title: "Legal & compliance",
  lede: "Every obligation in every agreement, tracked. Rengo reads the fund’s LPAs, side letters and credit agreements, and turns their terms into obligations with owners and dates, checked against the portfolio’s data.",
  gradient: heroGradient(tint(c.blue.periwinkle, 34), tint(c.blue.periwinkle, 14)),
  workTitle: "The work behind legal and compliance",
  work: [
    {
      title: "Side letter obligations, in one register",
      body: "MFN terms, reporting rights and excusal provisions from every side letter go into one register. Each obligation has an owner, a due date and the investors it applies to.",
      Visual: BoardThumbnail,
    },
    {
      title: "Covenants tested at every close",
      body: "Rengo reads each credit agreement’s definitions and test dates, then tests the covenants from the monthly figures. Headroom is visible months before a test, not the week of it.",
      Visual: AlertThumbnail,
    },
    {
      title: "Investment restrictions, checked before the deal",
      body: "LPA limits on concentration, sector and geography are checked against the portfolio as it is and as it would be after a new deal. Any conflict shows in the investment committee memo.",
      Visual: PlanThumbnail,
    },
    {
      title: "Regulatory filings from reconciled data",
      body: "Form PF, Annex IV and other filings are drafted from the same reconciled data as investor reporting. Each figure is cited, so compliance reviews the filing rather than rebuilding it.",
      Visual: VarianceThumbnail,
    },
  ],
  teamsTitle: "What Rengo does for general counsel and compliance",
  teams: [
    {
      tab: "General counsel",
      title: "Every term in every agreement, searchable and cited",
      items: [
        {
          head: "Agreement library",
          body: "LPAs, side letters and credit agreements, read and indexed.",
        },
        {
          head: "Clause search",
          body: "Find every MFN or key person clause across the funds.",
        },
        {
          head: "Obligation register",
          body: "Each obligation with an owner, a date and its source clause.",
        },
        {
          head: "Change tracking",
          body: "Amendments reflected in the register as they are signed.",
        },
      ],
    },
    {
      tab: "Compliance",
      title: "Catch a breach before it happens, not after",
      items: [
        {
          head: "Covenant monitoring",
          body: "Financial covenants tested from every monthly close.",
        },
        {
          head: "Restriction checks",
          body: "Concentration and exclusion limits checked before each deal.",
        },
        {
          head: "Filing preparation",
          body: "Regulatory filings drafted from reconciled, cited data.",
        },
        {
          head: "Deadline calendar",
          body: "Reporting and filing dates across funds, in one calendar.",
        },
      ],
    },
  ],
};

export const PortfolioManagementPage = () => (
  <SolutionPage solution={PORTFOLIO_MANAGEMENT} />
);

export const InvestorRelationsPage = () => (
  <SolutionPage solution={INVESTOR_RELATIONS} />
);

export const LegalCompliancePage = () => (
  <SolutionPage solution={LEGAL_COMPLIANCE} />
);
