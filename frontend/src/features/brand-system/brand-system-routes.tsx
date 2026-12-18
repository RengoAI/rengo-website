import { Navigate, RouteObject } from "react-router";

/**
 * The design system's tabbed page, on its own without the site chrome. The
 * open tab is the `tab` query parameter (`/brand-system?tab=color`).
 */
export const brandSystemRoutes: RouteObject = {
  id: "brandSystem",
  path: "brand-system",
  handle: {
    pageTitle: "Brand system",
  },
  lazy: async () => {
    const { BrandSystemPage } =
      await import("@/features/brand-system/brand-system-page");
    return { Component: BrandSystemPage };
  },
};

/** /brand-system/colors opens the design system's Color tab. */
export const brandSystemColorsRoutes: RouteObject = {
  id: "brandSystemColors",
  path: "brand-system/colors",
  element: <Navigate to="/brand-system?tab=color" replace />,
};
