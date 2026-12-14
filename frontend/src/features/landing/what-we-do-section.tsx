import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { PhotoFinish } from "@/components/site/photo-finish";
import { INK_BG } from "@/components/site/site-constants";
import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { brandColor as c } from "@/brand-system";
import { CARD_TITLE } from "@/components/site/site-styles";
import { sectionTitleType } from "@/features/landing/landing-type";
import { Box, chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { SolidCta } from "@/components/site/solid-cta";
import { useRef } from "react";
import { Link } from "react-router";

import { drawSharedFold } from "./shared-fold";

const Card = chakra(Link);

/** Both cards' artwork: a dotted blue field over the card's ground. */
const CARD_ART = "/img/rebrand/what-we-do-dots.webp";

const offerings = [
  {
    title: "Data Intelligence Platform",
    description: "A secure foundation for your data",
    action: "Explore the platform",
    hash: "",
    background: "#131e31",
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    action: "How we work",
    hash: "#how-we-work",
    background: "#1c232b",
  },
];

const OfferingCard = ({
  offering,
  index,
}: {
  offering: (typeof offerings)[number];
  index: number;
}) => {
  const { title, description, action, hash, background } = offering;
  const heading = useRef<HTMLHeadingElement>(null);
  const fold = useStaticCanvas((ctx, width, height) => {
    if (!heading.current) return;
    // The heading can move up when the description wraps on narrower cards.
    const available = heading.current.offsetTop - 10;
    drawSharedFold(ctx, width, Math.min(available, height * 0.63), index);
  });

  return (
    <Card
      to={{ pathname: rootRoute({}).platform({}).$, hash }}
      position="relative"
      isolation="isolate"
      overflow="hidden"
      borderRadius="12px"
      bg={background}
      color="site.fg.onDark"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="flex-end"
      textAlign="center"
      containerType="inline-size"
      px={{ base: "16px", lg: "24px" }}
      pb={{ base: "32px", lg: "clamp(44px, 4vw, 64px)" }}
      minH={{ base: "380px", lg: "clamp(440px, 42vw, 600px)" }}
      css={{
        "&:is(:hover, :focus-visible) canvas": {
          opacity: 1,
          filter: "brightness(1.24)",
        },
        // The button appears on hover or focus; it keeps its space, so the
        // text above it doesn't move. Touch screens, with no hover, show it.
        "@media (hover: hover)": {
          "& [data-hover-reveal]": {
            opacity: 0,
            transform: "translateY(6px)",
            transition: "opacity 250ms ease, transform 250ms ease",
          },
          "&:is(:hover, :focus-visible) [data-hover-reveal]": {
            opacity: 1,
            transform: "none",
          },
        },
      }}
      _focusVisible={{
        outline: "2px solid",
        outlineOffset: "4px",
        outlineColor: "site.fg.strong",
      }}
    >
      <Box
        position="absolute"
        inset="0"
        zIndex="-1"
        backgroundImage={`url(${CARD_ART})`}
        backgroundSize="cover"
        backgroundPosition="center top"
      />
      {/* Darkens the lower half, where the title and description sit. */}
      <Box
        position="absolute"
        inset="0"
        zIndex="-1"
        bgImage="linear-gradient(180deg, transparent 35%, rgba(9, 15, 26, 0.55) 62%, rgba(9, 15, 26, 0.8) 100%)"
      />
      <PhotoFinish />
      <CanvasFill
        ref={fold}
        pointerEvents="none"
        opacity={0.87}
        transition="opacity 350ms, filter 350ms"
        _motionReduce={{ transition: "none" }}
      />
      <Text
        ref={heading}
        position="relative"
        as="h3"
        {...CARD_TITLE}
        fontWeight={300}
        fontSize={{
          base: "min(8.5cqw, 1.5rem)",
          lg: "min(8.5cqw, 1.75rem)",
        }}
        whiteSpace="nowrap"
      >
        {title}
      </Text>
      <Text
        position="relative"
        mt="12px"
        minH={{ md: "2lh", lg: "auto" }}
        fontSize="16px"
        lineHeight="25px"
        fontWeight={300}
        textWrap="balance"
      >
        {description}
      </Text>
      <SolidCta
        embedded
        tone="light"
        mt={{ base: "20px", lg: "28px" }}
        data-hover-reveal=""
      >
        {action}
      </SolidCta>
    </Card>
  );
};

export const WhatWeDoSection = () => (
  <Section rhythm="compact" data-nav-dark="" bg={INK_BG}>
    <Text
      as="h2"
      {...sectionTitleType}
      fontWeight={350}
      textWrap="balance"
      color={c.neutral.paper}
    >
      Our technology and expertise
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2 }}
      gap="gridGutter"
      mt={{ base: "16px", md: "40px" }}
    >
      {offerings.map((offering, index) => (
        <OfferingCard key={offering.title} offering={offering} index={index} />
      ))}
    </SimpleGrid>
  </Section>
);
