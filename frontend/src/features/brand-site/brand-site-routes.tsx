import { Navigate, RouteObject } from "react-router";

/** The brand system's site mockups, each on its own without the site chrome. */
export const brandSiteRoutes: RouteObject[] = [
  {
    id: "brandSite",
    path: "brand-site",
    handle: { pageTitle: "Brand site" },
    lazy: async () => {
      const { BrandSitePage } =
        await import("@/features/brand-site/brand-site-page");
      return { Component: BrandSitePage };
    },
  },
  {
    id: "brandSitePlatform",
    path: "platform",
    handle: { pageTitle: "Brand site · Platform" },
    lazy: async () => {
      const { PlatformPage } =
        await import("@/features/brand-site/platform-page");
      return { Component: PlatformPage };
    },
  },
  {
    id: "brandSiteValueCreation",
    path: "value-creation",
    handle: { pageTitle: "Brand site · Value creation" },
    lazy: async () => {
      const { ValueCreationPage } =
        await import("@/features/brand-site/value-creation-page");
      return { Component: ValueCreationPage };
    },
  },
  // The pages' first addresses, kept working for links already shared.
  {
    id: "brandSitePlatformRedirect",
    path: "brand-site/platform",
    element: <Navigate to="/platform" replace />,
  },
  {
    id: "brandSiteValueCreationRedirect",
    path: "brand-site/value-creation",
    element: <Navigate to="/value-creation" replace />,
  },
];
