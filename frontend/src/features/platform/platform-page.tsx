import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { BookingBand } from "@/components/site/booking-band";
import { INK_BG, NAV_H } from "@/components/site/site-constants";
import { HeroParticles } from "@/components/site/hero-particles";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { DARK_HERO_GRAIN, DISPLAY_TYPE } from "@/components/site/site-styles";
import { ApproachSection } from "@/features/landing/approach-section";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box, Text } from "@chakra-ui/react";
import { SecuritySection } from "./security-section";

export const PlatformPage = () => (
  <Box bg="site.bg.page">
    <SiteNav overlay darkHero />
    <Box as="main" id="main">
      <Box
        as="section"
        position="relative"
        overflow="hidden"
        bg={INK_BG}
        data-nav-dark=""
        _before={DARK_HERO_GRAIN}
        minH="100svh"
        display="flex"
        flexDirection={{ base: "column", lg: "row" }}
        justifyContent={{ base: "flex-end", lg: "flex-start" }}
        alignItems={{ lg: "center" }}
        isolation="isolate"
        bgImage="radial-gradient(ellipse 45% 55% at 75% 36%, rgba(172,186,187,.1), transparent)"
        pt={{
          base: `${NAV_H + 200}px`,
          lg: `calc(${NAV_H}px + clamp(32px, 8svh, 96px))`,
        }}
        pb="clamp(68px, 10svh, 96px)"
      >
        <HeroParticles variant="platform" />
        <Section
          as="div"
          rhythm="none"
          position="relative"
          color="white"
          w="fit-content"
          maxW="full"
          pt={{ base: "24px", lg: 0 }}
        >
          <Text
            as="h1"
            {...DISPLAY_TYPE}
            fontSize={{
              base: "36px",
              md: "44px",
              lg: "clamp(44px, 4vw, 56px)",
            }}
          >
            Data Intelligence Platform
          </Text>
          <Text
            fontFamily="body"
            fontSize={{ base: "16px", lg: "18px" }}
            fontWeight="400"
            lineHeight={{ base: "25px", lg: "28px" }}
            mt="16px"
            // Let the heading determine the width of the whole block.
            css={{ contain: "inline-size" }}
          >
            {PLATFORM_DESCRIPTION}
          </Text>
        </Section>
      </Box>
      <FoundationSection />
      <SecuritySection />
      <ApproachSection />
      <BookingBand />
    </Box>
    <SiteFooter />
  </Box>
);
