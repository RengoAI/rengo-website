import { RouteObject } from "react-router";

/** Isolated motion demo at /motion-lab; hook into app-router's STANDALONE_ROUTES. */
export const motionLabRoutes: RouteObject = {
  id: "motionLab",
  path: "motion-lab",
  handle: { pageTitle: "Motion lab" },
  lazy: async () => {
    const { MotionLabPage } = await import("@/motion/motion-lab-page");
    return { Component: MotionLabPage };
  },
};
