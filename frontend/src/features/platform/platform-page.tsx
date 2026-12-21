import "@/components/site/editorial.css";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ApproachSection } from "@/features/landing/approach-section";
import { HeroPreview } from "@/features/landing/hero-preview";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box, chakra } from "@chakra-ui/react";
import { PlatformCurves } from "./platform-curves";
import { SecuritySection } from "./security-section";

export const PlatformPage = () => (
  <Box bg="site.bg.page">
    <SiteNav />
    <Box as="main" id="main">
      <header className="page-intro">
        <chakra.h1 textStyle="site.page">Data Intelligence Platform</chakra.h1>
        {import.meta.env.DEV ? (
          <HeroPreview panel>
            <PlatformCurves />
          </HeroPreview>
        ) : (
          <PlatformCurves />
        )}
      </header>
      <FoundationSection />
      <ApproachSection />
      <SecuritySection />
    </Box>
    <SiteFooter />
  </Box>
);
