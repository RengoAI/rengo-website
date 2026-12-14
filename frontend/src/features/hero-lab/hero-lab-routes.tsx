import { RouteObject } from "react-router";

/** The landing page with sliders for its hero's colours and ground. */
export const heroLabRoutes: RouteObject = {
  id: "heroLab",
  path: "hero-lab",
  handle: {
    pageTitle: "Hero lab",
  },
  lazy: async () => {
    const { HeroLabPage } = await import("@/features/hero-lab/hero-lab-page");
    return { Component: HeroLabPage };
  },
};
