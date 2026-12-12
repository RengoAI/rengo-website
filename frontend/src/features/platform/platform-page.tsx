import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { BookingBand } from "@/components/site/booking-band";
import { CHARCOAL_BG } from "@/components/site/site-constants";
import { StillDots } from "@/components/site/statement-band";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { DARK_HERO_GRAIN } from "@/components/site/site-styles";
import { ApproachSection } from "@/features/landing/approach-section";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box, Text } from "@chakra-ui/react";

export const PlatformPage = () => (
  <Box bg="site.bg.page">
    <SiteNav darkHero />
    <Box as="main" id="main">
      <Section
        position="relative"
        overflow="hidden"
        bg={CHARCOAL_BG}
        _before={DARK_HERO_GRAIN}
        rhythm="none"
        pt={{ base: "80px", lg: "144px" }}
        pb={{ base: "120px", md: "144px", lg: "288px" }}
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
            fontFamily="display"
            fontWeight="400"
            fontSize={{ base: "36px", md: "44px" }}
            lineHeight={{ base: "40px", md: "48px" }}
            letterSpacing="-0.36px"
          >
            Data Intelligence Platform
          </Text>
          <Text
            fontFamily="body"
            fontSize="16px"
            fontWeight="300"
            lineHeight="24px"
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
      <BookingBand />
    </Box>
    <SiteFooter />
  </Box>
);
