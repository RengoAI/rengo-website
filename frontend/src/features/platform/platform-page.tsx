import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ApproachSection } from "@/features/landing/approach-section";
import { ChartOutro } from "@/features/landing/chart-outro";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box } from "@chakra-ui/react";
import { useRef } from "react";
import { PlatformHero } from "./platform-hero";
import { SecuritySection } from "./security-section";

export const PlatformPage = () => {
  const afterHero = useRef<HTMLDivElement>(null);
  return (
    <>
      <SiteNav trigger={afterHero} />
      <Box as="main" id="main">
        <PlatformHero />
        <Box ref={afterHero}>
          <FoundationSection />
        </Box>
        <ApproachSection />
        <SecuritySection />
        <ChartOutro tone="ink" />
      </Box>
      <SiteFooter outro={false} tone="light" />
    </>
  );
};
