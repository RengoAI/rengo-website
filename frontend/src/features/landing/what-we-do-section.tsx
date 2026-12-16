import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { brandColor as c } from "@/brand-system";
import { sectionTitleType } from "@/features/landing/landing-type";
import { Box, chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { Link } from "react-router";

const Card = chakra(Link);
const Img = chakra("img");

const ART = "/img/rebrand/home";

/**
 * Each card's art: an Ink halftone study, light dots on mid blue, set high
 * in the card as the mockup places it (544px square at (78, -82) in a
 * 670 × 495 card; the ellipse 548px at (62, -78)).
 */
const offerings = [
  {
    title: "Data infrastructure",
    description: "A secure foundation for your data",
    hash: "",
    art: `${ART}/ink-nodes.webp`,
    ground: "#434d6b",
    place: { left: "11.64%", top: "-16.57%", w: "81.19%" },
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    hash: "#how-we-work",
    art: `${ART}/ink-ellipse.webp`,
    ground: "#444e6b",
    place: { left: "9.25%", top: "-15.76%", w: "81.79%" },
  },
];

const OfferingCard = ({
  offering,
}: {
  offering: (typeof offerings)[number];
}) => {
  const { title, description, hash, art, ground, place } = offering;

  return (
    <Card
      to={{ pathname: rootRoute({}).platform({}).$, hash }}
      position="relative"
      isolation="isolate"
      overflow="hidden"
      borderRadius="8px"
      bg={ground}
      color={c.neutral.white}
      display="block"
      aspectRatio={{ base: "670 / 560", md: "670 / 495" }}
      _focusVisible={{
        outline: "2px solid",
        outlineOffset: "4px",
        outlineColor: "site.fg.strong",
      }}
    >
      <Img
        src={art}
        alt=""
        loading="lazy"
        position="absolute"
        left={place.left}
        top={place.top}
        w={place.w}
        aspectRatio="1"
        maxW="none"
      />
      {/* A soft navy band under the text, as the mockup's blurred rectangle. */}
      <Box
        aria-hidden
        position="absolute"
        left="-1.5%"
        right="-1.5%"
        bottom="-6%"
        h="29%"
        bg="#1a345380"
        filter="blur(50px)"
      />
      <Box
        position="absolute"
        left={{ base: "20px", md: "34px" }}
        right={{ base: "20px", md: "34px" }}
        bottom={{ base: "24px", md: "33px" }}
        display="flex"
        flexDirection="column"
        gap="4px"
      >
        <Text
          as="h3"
          fontSize="24px"
          lineHeight="33px"
          fontWeight={450}
          letterSpacing="-0.32px"
        >
          {title}
        </Text>
        <Text
          fontSize="16px"
          lineHeight="1.2"
          letterSpacing="-0.31px"
          color={c.neutral.paper}
          textWrap="balance"
        >
          {description}
        </Text>
      </Box>
    </Card>
  );
};

export const WhatWeDoSection = () => (
  <Section rhythm="compact" bg={c.neutral.paper}>
    <Text
      as="h2"
      {...sectionTitleType}
      fontSize={{ base: "32px", md: "40px" }}
      lineHeight={{ base: "38px", md: "46px" }}
      letterSpacing="-0.88px"
      fontWeight={400}
      textWrap="balance"
      color={c.blue.ink}
    >
      Our technology and expertise
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2 }}
      gap="20px"
      mt={{ base: "16px", md: "40px" }}
    >
      {offerings.map((offering) => (
        <OfferingCard key={offering.title} offering={offering} />
      ))}
    </SimpleGrid>
  </Section>
);
