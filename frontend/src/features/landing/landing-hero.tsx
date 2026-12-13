import { Section } from "@/components/layout/section";
import { HeroParticles } from "@/components/site/hero-particles";
import { INK_BG, CONTACT_HREF, NAV_H } from "@/components/site/site-constants";
import { DARK_HERO_GRAIN, DISPLAY_TYPE } from "@/components/site/site-styles";
import { SolidCta } from "@/components/site/solid-cta";
import { Box, Text } from "@chakra-ui/react";
import React from "react";

const HEADLINE = "Accelerating enterprise transformation through AI";

export const LandingHero: React.FC = () => (
  <Box
    as="section"
    data-nav-dark=""
    position="relative"
    overflow="hidden"
    minH="100svh"
    pt={{ base: `${NAV_H + 200}px`, lg: `${NAV_H + 280}px` }}
    display="flex"
    flexDirection="column"
    justifyContent="flex-end"
    bg={INK_BG}
    _before={DARK_HERO_GRAIN}
    isolation="isolate"
    bgImage="radial-gradient(ellipse 45% 55% at 46% 35%, rgba(172,186,187,.1), transparent)"
  >
    <HeroParticles variant="landing" />
    <Section
      as="div"
      rhythm="none"
      display="grid"
      gridTemplateColumns={{
        md: "repeat(8, minmax(0, 1fr))",
        lg: "repeat(12, minmax(0, 1fr))",
      }}
      columnGap="20px"
      rowGap="24px"
      alignItems="center"
      pt="24px"
      pb={{ base: "56px", lg: "94px" }}
    >
      <Text
        as="h1"
        {...DISPLAY_TYPE}
        fontSize={{
          base: "clamp(26px, calc(8.8vw - 3px), 36px)",
          lg: "min(56px, 4vw)",
        }}
        textWrap="balance"
        color="white"
        gridColumn={{ md: "1 / span 6" }}
      >
        {HEADLINE}
      </Text>
      <Box
        display="flex"
        flexDirection="column"
        gridColumn={{ md: "1 / span 6", lg: "8 / span 5" }}
        justifySelf={{ lg: "end" }}
        alignItems="flex-start"
        gap="16px"
      >
        <Text
          textStyle="body.md"
          fontSize="18px"
          lineHeight="28px"
          letterSpacing="normal"
          color="white"
          w="full"
        >
          Rengo helps organizations realize the full{" "}
          <Box as="span" display="block">
            potential of AI
          </Box>
        </Text>
        <SolidCta tone="light" href={CONTACT_HREF}>
          Book a call
        </SolidCta>
      </Box>
    </Section>
  </Box>
);
