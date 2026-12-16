import { SiteShell } from "@/app/site-shell";
import NotFoundPage from "@/components/empty/app-not-found-page";
import { RouteErrorPage } from "@/components/error/route-error-page";
import {
  brandSystemColorsRoutes,
  brandSystemRoutes,
} from "@/features/brand-system/brand-system-routes";
import { blogRoutes } from "@/features/blog/blog-routes";
import { careersRoutes } from "@/features/careers/careers-routes";
import { heroLabRoutes } from "@/features/hero-lab/hero-lab-routes";
import {
  landingRoutes,
  legacyLandingRedirect,
} from "@/features/landing/landing-routes";
import { legalRoutes } from "@/features/legal/legal-routes";
import { styleguideRoutes } from "@/features/styleguide/styleguide-routes";
import { createBrowserRouter, Navigate, RouteObject } from "react-router";

/**
 * The site's pages. Each ships SiteNav and SiteFooter itself.
 */
const STANDALONE_ROUTES: RouteObject[] = [
  landingRoutes,
  legacyLandingRedirect,
  {
    id: "platform",
    path: "platform",
    lazy: async () => {
      const { PlatformPage } =
        await import("@/features/platform/platform-page");
      return { Component: PlatformPage };
    },
  },
  {
    id: "valueCreation",
    path: "value-creation",
    lazy: async () => {
      const { ValueCreationPage } =
        await import("@/features/solutions/solution-pages");
      return { Component: ValueCreationPage };
    },
  },
  {
    id: "investorRelations",
    path: "investor-relations",
    lazy: async () => {
      const { InvestorRelationsPage } =
        await import("@/features/solutions/solution-pages");
      return { Component: InvestorRelationsPage };
    },
  },
  careersRoutes,
  blogRoutes,
  legalRoutes,
  styleguideRoutes,
  brandSystemRoutes,
  brandSystemColorsRoutes,
  heroLabRoutes,
  {
    id: "companyRedirect",
    path: "company",
    element: <Navigate to="/careers" replace />,
  },
];

export const appRouter = createBrowserRouter([
  {
    element: <SiteShell />,
    // A failed page shows the site's error page, not the router's
    // developer screen; a stale build reloads itself (see stale-chunks).
    errorElement: <RouteErrorPage />,
    children: STANDALONE_ROUTES,
  },
  {
    id: "notFound",
    path: "*",
    element: <NotFoundPage />,
    errorElement: <RouteErrorPage />,
  },
]);
