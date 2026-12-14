import "@/components/site/editorial.css";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ApproachSection } from "@/features/landing/approach-section";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box } from "@chakra-ui/react";
import { PlatformCurves } from "./platform-curves";
import { SecuritySection } from "./security-section";

export const PlatformPage = () => (
  <Box bg="white">
    <SiteNav />
    <Box as="main" id="main">
      <header className="page-intro">
        <h1>Data Intelligence Platform</h1>
        <PlatformCurves />
      </header>
      <FoundationSection />
      <ApproachSection />
      <SecuritySection />
    </Box>
    <SiteFooter />
  </Box>
);
