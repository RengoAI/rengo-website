import { brandColor as c } from "@/brand-system";
import {
  heroGradient,
  type Solution,
  SolutionPage,
  tint,
} from "@/features/solutions/solution-sections";
import {
  AlertThumbnail,
  BoardThumbnail,
  PlanThumbnail,
  VarianceThumbnail,
} from "@/features/solutions/use-case-thumbnails";

/** Value creation's hero is frost blue; investor relations' is oxblood. */
const VALUE_CREATION: Solution = {
  title: "Value creation",
  lede: "Portfolio intelligence for value creation. Rengo turns every monthly pack, model, and board deck into reconciled data — so you can see where each company stands against plan and act while there’s still time.",
  gradient: heroGradient(c.blue.frost, c.blue.cloud),
  workTitle: "The work behind value creation",
  work: [
    {
      title: "Monthly variance, without re-keying",
      body: "Rengo maps each company’s management accounts to the fund’s standard lines and compares actuals with budget, prior year and the underwriting case. It drafts the EBITDA bridge with every figure linked to the cell it came from.",
      Visual: VarianceThumbnail,
    },
    {
      title: "Early warnings when a KPI drifts",
      body: "Rengo checks the KPIs that lead EBITDA and covenant headroom at every close, and flags drift that holds across months, not one-off noise. Each alert says which line moved, by how much and why.",
      Visual: AlertThumbnail,
    },
    {
      title: "The value creation plan, measured in actuals",
      body: "Every initiative has an owner, a target EBITDA uplift and a date. Rengo measures progress from monthly actuals rather than self-reported status, so a stalled initiative shows up before the board meeting.",
      Visual: PlanThumbnail,
    },
    {
      title: "Board packs and LP updates",
      body: "Rengo drafts quarterly board packs and LP updates from figures that already reconcile. Every number is footnoted to its source, so review is about judgment, not arithmetic.",
      Visual: BoardThumbnail,
    },
  ],
  teamsTitle: "What Rengo does for CFOs and asset managers",
  teams: [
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

export const ValueCreationPage = () => (
  <SolutionPage solution={VALUE_CREATION} />
);

export const InvestorRelationsPage = () => (
  <SolutionPage solution={INVESTOR_RELATIONS} />
);
