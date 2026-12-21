import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { PhotoFinish } from "@/components/site/photo-finish";
import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import {
  arc,
  drawOfferingArt,
  steps,
} from "@/components/site/canvas/offering-art";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { CARD_TITLE } from "@/components/site/site-styles";
import { chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { SolidCta } from "@/components/site/solid-cta";
import { useRef } from "react";
import { Link } from "react-router";

const Card = chakra(Link);

const offerings = [
  {
    title: "Data Intelligence Platform",
    description: "A secure foundation for your data",
    action: "Explore the platform",
    hash: "",
    draw: steps,
    background: "#131e31",
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    action: "How we work",
    hash: "#how-we-work",
    draw: arc,
    background: "#1c232b",
  },
];

const OfferingCard = ({
  offering,
}: {
  offering: (typeof offerings)[number];
}) => {
  const { title, description, action, hash, draw, background } = offering;
  const heading = useRef<HTMLHeadingElement>(null);
  const artwork = useStaticCanvas((ctx, width, height) => {
    if (!heading.current) return;
    // The heading can move up when the description wraps on narrower cards.
    const available = heading.current.offsetTop - 10;
    drawOfferingArt(ctx, width, Math.min(available, height * 0.63), draw);
  });

  return (
    <Card
      to={{ pathname: rootRoute({}).platform({}).$, hash }}
      position="relative"
      isolation="isolate"
      overflow="hidden"
      borderRadius="12px"
      bg={background}
      bgImage="radial-gradient(ellipse at 50% 30%, #4b76a32b, transparent 65%)"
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
      }}
      _focusVisible={{
        outline: "2px solid",
        outlineOffset: "4px",
        outlineColor: "site.fg.strong",
      }}
    >
      <PhotoFinish />
      <CanvasFill
        ref={artwork}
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
        fontSize="14px"
        fontWeight={350}
        lineHeight="18px"
        textWrap="balance"
      >
        {description}
      </Text>
      <SolidCta embedded tone="light" mt={{ base: "20px", lg: "28px" }}>
        {action}
      </SolidCta>
    </Card>
  );
};

export const WhatWeDoSection = () => (
  <Section rhythm="compact" data-nav-dark="" bg="site.bg.ink">
    <Text
      as="h2"
      textStyle="site.feature"
      fontWeight={300}
      fontSize={{ base: "36px", md: "44px" }}
      lineHeight={{ base: "38px", md: "44px" }}
      letterSpacing={{ base: "-0.88px", md: "-1px" }}
      color="site.fg.onDark"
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
