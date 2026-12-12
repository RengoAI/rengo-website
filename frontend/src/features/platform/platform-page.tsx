import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { BookingBand } from "@/components/site/booking-band";
import { LightField } from "@/components/site/light-field";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { ApproachSection } from "@/features/landing/approach-section";
import { FoundationSection } from "@/features/landing/foundation-section";
import { Box, Text } from "@chakra-ui/react";

export const PlatformPage = () => (
  <Box bg="site.bg.page">
    <SiteNav />
    <Box as="main" id="main">
      <Section
        position="relative"
        overflow="hidden"
        rhythm="none"
        pt={{ base: "80px", lg: "144px" }}
        pb={{ base: "120px", md: "144px", lg: "416px" }}
      >
        <LightField variant="washScreen" position="absolute" inset={0} />
        <Box position="relative" color="site.fg" w="fit-content" maxW="full">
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
