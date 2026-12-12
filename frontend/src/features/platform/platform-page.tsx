import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { BookingBand } from "@/components/site/booking-band";
import { INK_BG, NAV_H } from "@/components/site/site-constants";
import { StillDots } from "@/components/site/statement-band";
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
      <Section
        position="relative"
        overflow="hidden"
        bg={INK_BG}
        data-nav-dark=""
        _before={DARK_HERO_GRAIN}
        rhythm="none"
        minH="100svh"
        display="flex"
        alignItems="center"
        pt={`calc(${NAV_H}px + clamp(32px, 8svh, 96px))`}
        pb="clamp(32px, 8svh, 96px)"
      >
        <Box
          position="absolute"
          inset="0"
          pointerEvents="none"
          css={{
            maskImage: "linear-gradient(110deg, transparent 22%, black 85%)",
          }}
        >
          <StillDots />
        </Box>
        <Box position="relative" color="white" w="fit-content" maxW="full">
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
        </Box>
      </Section>
      <FoundationSection />
      <ApproachSection />
      <SecuritySection />
      <BookingBand />
    </Box>
    <SiteFooter />
  </Box>
);
