import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { PhotoFinish } from "@/components/site/photo-finish";
import { brandColor as c } from "@/brand-system";
import { CARD_TITLE } from "@/components/site/site-styles";
import { sectionTitleType } from "@/features/landing/landing-type";
import { Box, chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { SolidCta } from "@/components/site/solid-cta";
import { Link } from "react-router";

const Card = chakra(Link);

/** The French blue both cards' art is set on, shown while it loads. */
const ART_GROUND = "#445073";

const offerings = [
  {
    title: "Data Intelligence Platform",
    description: "A secure foundation for your data",
    action: "Explore the platform",
    hash: "",
    /** A cube drawn in drifting particles, light on French blue. */
    art: "/img/rebrand/what-we-do-platform-v2.webp",
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    action: "How we work",
    hash: "#how-we-work",
    /** A soft pool of light with two crosshairs, on French blue. */
    art: "/img/rebrand/what-we-do-applied-ai-v2.webp",
  },
];

const OfferingCard = ({
  offering,
}: {
  offering: (typeof offerings)[number];
}) => {
  const { title, description, action, hash, art } = offering;

  return (
    <Card
      to={{ pathname: rootRoute({}).platform({}).$, hash }}
      position="relative"
      isolation="isolate"
      overflow="hidden"
      borderRadius="12px"
      bg={ART_GROUND}
      color={c.neutral.white}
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
        backgroundImage={`url(${art})`}
        backgroundSize="cover"
        backgroundPosition="center"
      />
      <PhotoFinish />
      <Text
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
  <Section rhythm="compact" bg={c.neutral.paper}>
    <Text
      as="h2"
      {...sectionTitleType}
      fontWeight={350}
      textWrap="balance"
      color={c.blue.ink}
    >
      Our technology and expertise
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2 }}
      gap="gridGutter"
      mt={{ base: "16px", md: "40px" }}
    >
      {offerings.map((offering) => (
        <OfferingCard key={offering.title} offering={offering} />
      ))}
    </SimpleGrid>
  </Section>
);
