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
    handle: { pageTitle: "Brand site · Data intelligence platform" },
    lazy: async () => {
      const { PlatformVersionCPage } =
        await import("@/features/brand-site/platform-version-c");
      return { Component: PlatformVersionCPage };
    },
  },
  {
    id: "brandSiteValueCreation",
    path: "value-creation",
    handle: { pageTitle: "Brand site · Value creation" },
    lazy: async () => {
      const { ValueCreationVersionCPage } =
        await import("@/features/brand-site/value-creation-version-c");
      return { Component: ValueCreationVersionCPage };
    },
  },
  {
    id: "brandSitePortfolioManagement",
    path: "portfolio-management",
    handle: { pageTitle: "Brand site · Portfolio management" },
    lazy: async () => {
      const { PortfolioManagementPage } =
        await import("@/features/brand-site/solution-pages");
      return { Component: PortfolioManagementPage };
    },
  },
  {
    id: "brandSiteInvestorRelations",
    path: "investor-relations",
    handle: { pageTitle: "Brand site · Investor relations" },
    lazy: async () => {
      const { InvestorRelationsPage } =
        await import("@/features/brand-site/solution-pages");
      return { Component: InvestorRelationsPage };
    },
  },
  {
    id: "brandSiteLegalCompliance",
    path: "legal-compliance",
    handle: { pageTitle: "Brand site · Legal & compliance" },
    lazy: async () => {
      const { LegalCompliancePage } =
        await import("@/features/brand-site/solution-pages");
      return { Component: LegalCompliancePage };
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
