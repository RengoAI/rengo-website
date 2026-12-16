import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { brandColor as c } from "@/brand-system";
import { sectionTitleType } from "@/features/landing/landing-type";
import { Box, chakra, SimpleGrid, Text } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router";

const Card = chakra(Link);
const Img = chakra("img");

const ART = "/img/rebrand/home";

/** The band behind the two cards. */
const BAND_BG = "#1d2837";

/**
 * The cards' art is placed in `cqw`, against the card's own width (672px in
 * the mockup), so it keeps its crop at every size. The card is its own
 * container, so `cqw` never resolves against the grid around it.
 */
const cq = (px: number) => `${((px / 672) * 100).toFixed(3)}cqw`;

/** The muted collage of blue blocks, 908 × 553 at (-89, 0). */
const DataInfrastructureArt = () => (
  <Img
    src={`${ART}/tech-data-infrastructure.webp`}
    alt=""
    loading="lazy"
    position="absolute"
    left={cq(-89)}
    top="0"
    w={cq(908)}
    h={cq(553)}
    maxW="none"
    objectFit="cover"
  />
);

/**
 * One of the Applied AI ellipses, drawn rotated 54.34° about its centre.
 * `centre` is in the card's px; `inset` is how far the SVG's filter bleeds
 * past the ellipse's box.
 */
const Ellipse = ({
  src,
  centre,
  size,
  inset,
  blend,
}: {
  src: string;
  centre: [number, number];
  size: [number, number];
  inset: string;
  blend?: React.CSSProperties["mixBlendMode"];
}) => (
  <Box
    aria-hidden
    position="absolute"
    left={cq(centre[0] - size[0] / 2)}
    top={cq(centre[1] - size[1] / 2)}
    w={cq(size[0])}
    h={cq(size[1])}
    transform="rotate(54.34deg)"
    mixBlendMode={blend}
  >
    <Box position="absolute" inset={inset}>
      <Img src={src} alt="" display="block" w="full" h="full" maxW="none" />
    </Box>
  </Box>
);

/** A pale ring with a soft cyan glow hard-lit over it, on light grey. */
const AppliedAiArt = () => (
  <>
    <Ellipse
      src={`${ART}/tech-applied-ai-ring.svg`}
      centre={[417.2, 0.9]}
      size={[684.426, 695.921]}
      inset="-1.44% -1.75% -2.01% -1.75%"
    />
    <Ellipse
      src={`${ART}/tech-applied-ai-glow.svg`}
      centre={[347, 28.31]}
      size={[653.029, 641.616]}
      inset="-15.59% -15.31%"
      blend="hard-light"
    />
  </>
);

const offerings = [
  {
    title: "Data infrastructure",
    description: "Hands-on expertise from strategy through deployment",
    hash: "",
    ground: "#e9edf6",
    Art: DataInfrastructureArt,
    // 28px over 16px, 34px in and 33px up.
    type: {
      inset: { base: "20px", md: "34px" },
      bottom: { base: "22px", md: "33px" },
      gap: "4px",
      title: { fontSize: { base: "24px", md: "28px" }, fontWeight: 400 },
      body: { fontSize: "16px", lineHeight: "1.2" },
    },
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    hash: "#how-we-work",
    ground: "#f1f1f1",
    Art: AppliedAiArt,
    // 32px over 20px, 29px in and 32px up.
    type: {
      inset: { base: "20px", md: "29px" },
      bottom: { base: "22px", md: "32px" },
      gap: { base: "6px", md: "13px" },
      title: { fontSize: { base: "26px", md: "32px" }, fontWeight: 450 },
      body: { fontSize: { base: "16px", md: "20px" }, lineHeight: "25px" },
    },
  },
] as const;

const OfferingCard = ({
  offering,
}: {
  offering: (typeof offerings)[number];
}) => {
  const { title, description, hash, ground, Art, type } = offering;

  return (
    <Card
      to={{ pathname: rootRoute({}).platform({}).$, hash }}
      position="relative"
      isolation="isolate"
      overflow="hidden"
      borderRadius="8px"
      bg={ground}
      color={c.blue.ink}
      display="block"
      aspectRatio="672 / 495"
      containerType="inline-size"
      _focusVisible={{
        outline: "2px solid",
        outlineOffset: "4px",
        outlineColor: c.neutral.white,
      }}
    >
      <Art />
      <Box
        position="absolute"
        left={type.inset}
        right={type.inset}
        bottom={type.bottom}
        display="flex"
        flexDirection="column"
        gap={type.gap}
      >
        <Text as="h3" {...type.title} lineHeight="33px" letterSpacing="-0.32px">
          {title}
        </Text>
        <Text {...type.body} letterSpacing="-0.31px" textWrap="balance">
          {description}
        </Text>
      </Box>
    </Card>
  );
};

/** The two things Rengo brings, as two art cards on a navy band. */
export const WhatWeDoSection = () => (
  <Section rhythm="compact" bg={BAND_BG}>
    <Text
      as="h2"
      {...sectionTitleType}
      fontSize={{ base: "32px", md: "40px" }}
      lineHeight={{ base: "38px", md: "46px" }}
      letterSpacing="-0.88px"
      fontWeight={400}
      textWrap="balance"
      color={c.neutral.white}
    >
      Our technology and expertise
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2 }}
      gap="16px"
      mt={{ base: "24px", md: "40px" }}
    >
      {offerings.map((offering) => (
        <OfferingCard key={offering.title} offering={offering} />
      ))}
    </SimpleGrid>
  </Section>
);
