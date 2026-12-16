/**
 * This file was auto-generated, do not edit manually.
 *
 * Run `pnpm gen` to re-generate this file.
 */

import { route, stringParser } from "typesafe-routes";

export const rootRoute = route(
  "/",
  {},
  {
    landing: route("/", {}, {}),
    legacyLanding: route("/v3", {}, {}),
    platform: route("/platform", {}, {}),
    careers: route(
      "/careers",
      {},
      {
        index: route("/", {}, {}),
        softwareEngineerRedirect: route("/software-engineer", {}, {}),
        role: route(
          "/:roleId",
          {
            roleId: stringParser,
          },
          {},
        ),
      },
    ),
    blog: route(
      "/blog",
      {},
      {
        index: route("/", {}, {}),
        post: route(
          "/:slug",
          {
            slug: stringParser,
          },
          {},
        ),
      },
    ),
    legal: route(
      "/legal",
      {},
      {
        termsOfService: route("/terms-of-service", {}, {}),
        privacyPolicy: route("/privacy-policy", {}, {}),
      },
    ),
    styleguide: route("/styleguide", {}, {}),
    brandSystem: route("/brand-system", {}, {}),
    brandSystemColors: route("/brand-system/colors", {}, {}),
    motionLab: route("/motion-lab", {}, {}),
    motionGraphicsLab: route("/motion-graphics-lab", {}, {}),
    brandSite: route("/brand-site", {}, {}),
    brandSitePlatform: route("/platform", {}, {}),
    brandSiteValueCreation: route("/value-creation", {}, {}),
    brandSitePortfolioManagement: route("/portfolio-management", {}, {}),
    brandSiteInvestorRelations: route("/investor-relations", {}, {}),
    brandSiteLegalCompliance: route("/legal-compliance", {}, {}),
    brandSitePlatformRedirect: route("/brand-site/platform", {}, {}),
    brandSiteValueCreationRedirect: route("/brand-site/value-creation", {}, {}),
    companyRedirect: route("/company", {}, {}),
    notFound: route("/*", {}, {}),
  },
);
