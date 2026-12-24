import { LegalLayout } from "@/features/legal/legal-layout";
import { RouteObject } from "react-router";

export const legalRoutes: RouteObject = {
  id: "legal",
  path: "legal",
  element: <LegalLayout />,
  children: [
    {
      id: "legalTermsOfService",
      path: "terms-of-service",
      lazy: async () => {
        const { TermsOfServicePage } =
          await import("@/features/legal/terms-of-service-page");
        return { Component: TermsOfServicePage };
      },
    },
    {
      id: "privacyPolicy",
      path: "privacy-policy",
      lazy: async () => {
        const { PrivacyPolicyPage } =
          await import("@/features/legal/privacy-policy-page");
        return { Component: PrivacyPolicyPage };
      },
    },
  ],
};
