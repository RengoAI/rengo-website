import { RouteObject } from "react-router";

/** The brand system's type specimen, on its own without the site chrome. */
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

/** Every color primitive and semantic token, with copyable token names. */
export const brandSystemColorsRoutes: RouteObject = {
  id: "brandSystemColors",
  path: "brand-system/colors",
  handle: {
    pageTitle: "Brand colors",
  },
  lazy: async () => {
    const { BrandColorsPage } =
      await import("@/features/brand-system/brand-colors-page");
    return { Component: BrandColorsPage };
  },
};
