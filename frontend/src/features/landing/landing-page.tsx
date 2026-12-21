import { Section } from "@/components/layout/section";
import { INTRO_MIN_H } from "@/components/site/site-constants";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ChartOutro } from "@/features/landing/chart-outro";
import { CustomerQuotes } from "@/features/landing/customer-quotes";
import { LandingHero } from "@/features/landing/landing-hero";
import { SolutionsSection } from "@/features/landing/solutions-section";
import { Statement } from "@/features/landing/statement";
import { WhatWeDoSection } from "@/features/landing/what-we-do-section";
import { Box } from "@chakra-ui/react";
import React from "react";

const INTRO =
  "We combine our platform, engineering, and strategic expertise to change the economics of how organizations operate";

const LandingIntro = () => (
  <Section display="grid" placeItems="center" minH={INTRO_MIN_H}>
    <Statement
      color="site.fg.strong"
      textAlign="center"
      maxW={{ md: "75%", lg: "66.667%" }}
    >
      {INTRO}
    </Statement>
  </Section>
);

export const LandingPage: React.FC = () => (
  <Box bg="site.bg.page">
    <SiteNav overlay darkHero />

    <Box as="main" id="main">
      {/* --- Hero ---------------------------------------------------------- */}
      <LandingHero />

      <SolutionsSection />
      <LandingIntro />
      <WhatWeDoSection />

      {/* --- Customer stories ------------------------------------------- */}
      <CustomerQuotes />
      <ChartOutro />
    </Box>

    <SiteFooter outro={false} />
  </Box>
);
