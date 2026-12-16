import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ChartOutro } from "@/features/landing/chart-outro";
import { CustomerQuotes } from "@/features/landing/customer-quotes";
import { LandingHero } from "@/features/landing/landing-hero";
import { LandingIntro } from "@/features/landing/landing-intro";
import { SolutionsSection } from "@/features/landing/solutions-section";
import { WhatWeDoSection } from "@/features/landing/what-we-do-section";
import { Box } from "@chakra-ui/react";
import React, { useRef } from "react";

/**
 * The landing page: the dark dot hero, with the nav's light text over it
 * until the solutions reach the bar, then the light page's sections.
 */
export const LandingPage = ({
  hero,
}: {
  /** Overrides for the hero's ground and particle colours. */
  hero?: React.ComponentProps<typeof LandingHero>;
}) => {
  const afterHero = useRef<HTMLDivElement>(null);
  return (
    <>
      <SiteNav overlay darkHero={hero?.look !== "light"} trigger={afterHero} />
      <Box as="main" id="main">
        <LandingHero {...hero} />
        <SolutionsSection ref={afterHero} />
        <LandingIntro />
        <WhatWeDoSection />
        <CustomerQuotes />
        <ChartOutro />
      </Box>
      <SiteFooter outro={false} tone="light" />
    </>
  );
};
