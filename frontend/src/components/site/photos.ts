/** Keep each subject in focus wherever the same photo appears. */
export type SitePhoto = {
  src: string;
  focus: string;
  position?: string;
  background?: string;
  opacity?: number;
};

export const photos = {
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
