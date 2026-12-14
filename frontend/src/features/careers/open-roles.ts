import { photos, type SitePhoto } from "@/components/site/photos";

export type JobContentBlock =
  { type: "paragraph"; text: string } | { type: "list"; items: string[] };

export type JobSection = {
  heading: string;
  blocks: JobContentBlock[];
};

/**
 * The two groups every role belongs to, like "Member of Technical Staff":
 * broad on purpose. Technical Staff build (engineering, research, design,
 * product, implementation); Operating Staff run the business and its
 * relationships (sales, partnerships, operations, finance, people).
 */
export const STAFF_GROUPS = ["Technical Staff", "Operating Staff"] as const;
export type StaffGroup = (typeof STAFF_GROUPS)[number];

export type OpenRole = {
  id: string;
  /** The role's full title, "Member of Technical Staff, Applied AI": for the
   * tab title, page meta and the application email. */
  title: string;
  /** The team within the group, "Applied AI": what the careers list and the
   * role page's byline show, under the group's own name. */
  team: string;
  image: SitePhoto;
  location: string;
  group: StaffGroup;
  employmentType: string;
  summary: string;
  sections: JobSection[];
};

/** The Business Overview's "About Rengo" (p.9), word for word. */
const ABOUT_RENGO: JobSection = {
  heading: "About Rengo",
  blocks: [
    {
      type: "paragraph",
      text: "Rengo AI provides a managed data and AI platform, combining software with the engineering expertise to build and maintain the infrastructure behind it. Our team has experience building data and AI systems at some of the world's largest financial institutions, as well as developing enterprise software for complex business workflows.",
    },
    {
      type: "paragraph",
      text: "We founded Rengo to make institutional-grade infrastructure accessible to organizations of all sizes. Our platform provides the underlying technology, while our engineers work directly with each client to adapt it to their data, reporting requirements and workflows. This gives organizations access to dedicated engineering expertise without the cost and complexity of building an internal team.",
    },
  ],
};

/** Benefits, with the role's salary range on the compensation line: New
 * York City requires a pay range on every posting for a role based there. */
const benefits = (salaryRange: string): JobSection => ({
  heading: "Benefits",
  blocks: [
    {
      type: "list",
      items: [
        `Competitive Compensation Package: Attractive salary aligned with your experience and skills. The salary range for this role is ${salaryRange}.`,
        "Unlimited PTO: Take the time you need to relax and rejuvenate.",
        "Exceptional Medical, Dental, and Vision Coverage: Comprehensive health benefits to keep you and your family healthy.",
        "Commuter Benefits: Make your travel to work easier and more affordable.",
        "Life Insurance: Providing peace of mind for you and your loved ones.",
      ],
    },
  ],
});

const HOW_RENGO_IS_DIFFERENT: JobSection = {
  heading: "How Rengo is different",
  blocks: [
    {
      type: "paragraph",
      text: "Here, you'll own work that would normally take an entire team. You'll have outsized autonomy over the products and features you build, and you'll be working at the frontier of what it means to design a product entirely around AI.",
    },
    {
      type: "paragraph",
      text: "This is one of the most transformative moments in the history of technology. We're leaning into it fully. If you join us, you will too.",
    },
  ],
};

/** Both Member of Technical Staff roles' salary range. */
const SALARY_RANGE = "$165,000 - $290,000";

const technicalStaffRole = ({
  id,
  team,
  image,
  summary,
  roleFocus,
  whatYoullDo,
  qualifications,
}: {
  id: string;
  team: string;
  image: SitePhoto;
  summary: string;
  roleFocus: string;
  whatYoullDo: string[];
  qualifications: string[];
}): OpenRole => ({
  id,
  title: `Member of Technical Staff, ${team}`,
  team,
  image,
  location: "New York",
  group: "Technical Staff",
  employmentType: "Full-time",
  summary,
  sections: [
    ABOUT_RENGO,
    {
      heading: "The role",
      blocks: [{ type: "paragraph", text: roleFocus }],
    },
    {
      heading: "What you'll do",
      blocks: [{ type: "list", items: whatYoullDo }],
    },
    {
      heading: "What you bring",
      blocks: [
        {
          type: "list",
          items: [
            ...qualifications,
            "You take responsibility for a problem from the first conversation through launch and follow up to see whether you solved it.",
          ],
        },
      ],
    },
    benefits(SALARY_RANGE),
    HOW_RENGO_IS_DIFFERENT,
  ],
});

export const OPEN_ROLES: readonly OpenRole[] = [
  technicalStaffRole({
    id: "member-of-technical-staff-data-infrastructure",
    team: "Data Infrastructure",
    image: photos.dataInfrastructure,
    summary:
      "Design the systems that make enterprise data reliable enough to power decisions, applications, and AI agents.",
    roleFocus:
      "You'll work on a small, high-caliber team building Rengo's data foundation: ingestion, structured context, permissions, and lineage. You'll set technical direction, write code, and be the person the team looks to when something is hard.",
    whatYoullDo: [
      "Design and ship production systems for ingestion, structured context, and the governed foundation applications run on.",
      "Turn meetings, documents, spreadsheets, and ledgers into typed, related records with lineage and permissions from the start.",
      "Own problems end-to-end, from an ambiguous brief to something a business runs every day.",
      "Work close to the workflows we're automating when that's what it takes to get the product right.",
    ],
    qualifications: [
      "You've shipped complete products end-to-end and write production-ready code across multiple disciplines.",
      "You care about how data is structured, where it came from, and who can access it.",
    ],
  }),
  technicalStaffRole({
    id: "member-of-technical-staff-applied-ai",
    team: "Applied AI",
    image: photos.appliedAI,
    summary:
      "Work alongside customers to understand their day-to-day work and build AI tools that take repetitive tasks off their hands.",
    roleFocus:
      "You'll work alongside the people who use our products. You'll learn how they make decisions, build a first version with them, and refine it as they put it to work.",
    whatYoullDo: [
      "Follow a task from start to finish with a customer and identify where AI could save time or improve a decision.",
      "Build and test applications and agents using the customer's own data.",
      "Check answers against their sources and make sure people only see information they have permission to access.",
      "Stay involved after launch to see what works and what still needs attention.",
    ],
    qualifications: [
      "You can take a problem someone describes in a conversation and turn it into a working prototype.",
      "You know how to test an AI tool on real examples, spot where it falls short, and explain the tradeoffs to the people using it.",
    ],
  }),
] as const;

export const getOpenRoleById = (id: string): OpenRole | undefined =>
  OPEN_ROLES.find((role) => role.id === id);

/**
 * Roles' earlier addresses, so old links still land on the role: the
 * "Software Engineer - …" titles before they became Member of Technical
 * Staff.
 */
export const PREVIOUS_ROLE_IDS: Readonly<Record<string, string>> = {
  "software-engineer-data-infrastructure":
    "member-of-technical-staff-data-infrastructure",
  "software-engineer-applied-ai": "member-of-technical-staff-applied-ai",
};

export const roleMailto = (title: string) =>
  `mailto:careers@rengoai.com?subject=${encodeURIComponent(`Application: ${title}`)}`;
