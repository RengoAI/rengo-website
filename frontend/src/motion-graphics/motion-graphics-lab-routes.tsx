import { RouteObject } from "react-router";

/** Hero particle prototypes at /motion-graphics-lab; hooked into app-router's STANDALONE_ROUTES. */
export const motionGraphicsLabRoutes: RouteObject = {
  id: "motionGraphicsLab",
  path: "motion-graphics-lab",
  handle: { pageTitle: "Motion graphics lab" },
  lazy: async () => {
    const { MotionGraphicsLabPage } =
      await import("@/motion-graphics/motion-graphics-lab-page");
    return { Component: MotionGraphicsLabPage };
  },
};
