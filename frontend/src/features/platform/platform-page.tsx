import "@/components/site/editorial.css";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ApproachSection } from "@/features/landing/approach-section";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box, chakra } from "@chakra-ui/react";
import { PlatformSteps } from "./platform-steps";
import { SecuritySection } from "./security-section";

export const PlatformPage = () => (
  <Box bg="site.bg.page">
    <SiteNav />
    <Box as="main" id="main">
      <header className="page-intro">
        <chakra.h1 textStyle="site.page">Data Intelligence Platform</chakra.h1>
        <PlatformSteps />
      </header>
      <FoundationSection />
      <ApproachSection />
      <SecuritySection />
    </Box>
    <SiteFooter />
  </Box>
);
