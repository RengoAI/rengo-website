/** Keep each subject in focus wherever the same photo appears. */
export type SitePhoto = {
  src: string;
  focus: string;
  position?: string;
  background?: string;
  opacity?: number;
};

export const photos = {
  valueCreation: {
    src: "/img/rebrand/use-case-value-creation.webp",
    focus: "39% 26%",
    position: "62% center",
  },
  portfolioManagement: {
    src: "/img/rebrand/use-case-portfolio-management.webp",
    focus: "32% 57%",
    background: "#1c232b",
    opacity: 0.56,
  },
  investorRelations: {
    src: "/img/rebrand/use-case-investor-relations.webp",
    focus: "47% 50%",
  },
  legalCompliance: {
    src: "/img/rebrand/use-case-legal-compliance.webp",
    focus: "53% 42%",
    position: "center 55%",
    background: "#1c232b",
  },
  newYork: {
    src: "/img/careers/new-york.webp",
    focus: "55% 49%",
    background: "#1c232b",
  },
  dataInfrastructure: {
    src: "/img/careers/data-infrastructure.webp",
    focus: "43% 35%",
  },
  appliedAI: {
    src: "/img/careers/applied-ai.webp",
    focus: "57% 47%",
    background: "#1c232b",
  },
} satisfies Record<string, SitePhoto>;
