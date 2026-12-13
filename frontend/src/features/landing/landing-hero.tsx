import { Section } from "@/components/layout/section";
import { MotionToggle, useHeroMotion } from "@/components/site/hero-motion";
import { INK_BG, CONTACT_HREF, NAV_H } from "@/components/site/site-constants";
import { DARK_HERO_GRAIN, DISPLAY_TYPE } from "@/components/site/site-styles";
import { SolidCta } from "@/components/site/solid-cta";
import { Box, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";

const HEADLINE = "Accelerating enterprise transformation through AI";
const POSTER = "/media/landing.webp";
const SHADE =
  "linear-gradient(to bottom, rgba(10,19,33,.7), rgba(10,19,33,.04) 24%, rgba(10,19,33,.06) 42%, rgba(10,19,33,.78) 79%, rgba(10,19,33,.95))";

export const LandingHero = () => {
  const video = useRef<HTMLVideoElement>(null);
  const { running, reduced, paused, setPaused } = useHeroMotion(video);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (!running || failed) {
      el.pause();
      return;
    }
    // Autoplay restrictions can leave the poster visible until the first tap.
    let active = true;
    el.play().catch(() => {
      if (active) setPaused(true);
    });
    return () => {
      active = false;
    };
  }, [running, failed, setPaused]);

  return (
    <Box
      as="section"
      data-nav-dark=""
      position="relative"
      overflow="hidden"
      minH="100svh"
      pt={`${NAV_H}px`}
      display="flex"
      flexDirection="column"
      bg={INK_BG}
      _before={{ ...DARK_HERO_GRAIN, zIndex: 1 }}
    >
      <Box
        position="absolute"
        inset="0"
        pointerEvents="none"
        aria-hidden
        bgImage={`url(${POSTER})`}
        bgSize="cover"
        backgroundPosition="center"
        _after={{
          content: '""',
          position: "absolute",
          inset: 0,
          bgImage: SHADE,
        }}
      >
        <video
          ref={video}
          muted
          playsInline
          loop
          poster={POSTER}
          preload="none"
          onError={() => setFailed(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: failed || reduced ? 0 : 1,
          }}
        >
          {!reduced && (
            <>
              <source
                src="/media/landing-mobile.mp4"
                media="(max-width: 740px) and (orientation: portrait)"
                type="video/mp4"
              />
              <source
                src="/media/landing.mp4"
                type="video/mp4"
                onError={() => setFailed(true)}
              />
            </>
          )}
        </video>
      </Box>
      <Box flex="1" minH={{ base: "200px", lg: "280px" }} />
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
        position="relative"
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
            <Box as="span" display={{ base: "inline", md: "block" }}>
              potential of AI
            </Box>
          </Text>
          <SolidCta tone="light" href={CONTACT_HREF}>
            Book a call
          </SolidCta>
        </Box>
      </Section>
      {!reduced && !failed && (
        <MotionToggle paused={paused} onToggle={() => setPaused(!paused)} />
      )}
    </Box>
  );
};
