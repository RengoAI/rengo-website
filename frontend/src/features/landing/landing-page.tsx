import { Section } from "@/components/layout/section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import {
  CONTACT_HREF,
  CLOSE_BAND_MIN_H,
} from "@/components/site/site-constants";
import { SolidCta } from "@/components/site/solid-cta";
import { StatementBand } from "@/components/site/statement-band";
import { ApproachSection } from "@/features/landing/approach-section";
import { CustomerQuotes } from "@/features/landing/customer-quotes";
import { FoundationSection } from "@/features/landing/foundation-section";
import { LandingHero } from "@/features/landing/landing-hero";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, Text } from "@chakra-ui/react";
import React from "react";

const LEAD =
  "We combine our platform, engineering, and strategic expertise to change";
const POINT = "the economics of how organizations operate";

const LandingIntro = () => {
  const heading = React.useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    const element = heading.current;
    if (!element || reduced) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.querySelectorAll("[data-letter]").forEach((letter, i) => {
        // Scatter the reveal in a stable order on each visit.
        const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
        letter.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 600,
          delay: (seed - Math.floor(seed)) * 900,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        });
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const reveal = (text: string) =>
    reduced
      ? text
      : text.split(" ").map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && " "}
            <span aria-hidden style={{ whiteSpace: "nowrap" }}>
              {[...word].map((letter, j) => (
                <span data-letter key={j}>
                  {letter}
                </span>
              ))}
            </span>
          </React.Fragment>
        ));

  return (
    <Section
      display="grid"
      placeItems="center"
      minH={{ base: "420px", lg: "554px" }}
    >
      <Text
        as="h2"
        ref={heading}
        aria-label={`${LEAD} ${POINT}`}
        textStyle="d1"
        fontSize={{ base: "1.75rem", md: "2.25rem", lg: "2.75rem" }}
        lineHeight="1.1"
        color="site.fg.heading"
        textWrap="balance"
        textAlign="center"
        maxW={{ md: "75%", lg: "66.667%" }}
      >
        {reveal(LEAD)}{" "}
        <Box as="span" color="site.highlight">
          {reveal(POINT)}
        </Box>
      </Text>
    </Section>
  );
};

export const LandingPage: React.FC = () => (
  <Box bg="site.bg.page">
    <SiteNav overlay />

    <Box as="main" id="main">
      {/* --- Hero ---------------------------------------------------------- */}
      {/* Scattered dots are pulled into the data layer under the CTA, where
        each line rolls in its own gentle wave. */}
      <LandingHero />

      <LandingIntro />

      {/* --- Solution ------------------------------------------------------- */}
      {/* Light band, static: the foundation's layers. */}
      <FoundationSection />

      {/* --- How we work ---------------------------------------------- */}
      <ApproachSection />

      {/* --- Customer stories ------------------------------------------- */}
      <CustomerQuotes />

      {/* The closing statement shares the footer’s light grey background. */}
      <StatementBand
        id="outro-heading"
        lead="Ready to change the"
        point="economics of how you operate?"
        tone="plain"
        // Held part-way: the dots scattered loosely round the line.
        still={0.55}
        // With the footer under it, one screen.
        minH={CLOSE_BAND_MIN_H}
      >
        <SolidCta h="27px" href={CONTACT_HREF} labelProps={{ gap: "8px" }}>
          Book a call
        </SolidCta>
      </StatementBand>
    </Box>

    <SiteFooter />
  </Box>
);
