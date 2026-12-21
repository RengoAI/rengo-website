import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { PhotoFinish } from "@/components/site/photo-finish";
import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { CARD_TITLE } from "@/components/site/site-styles";
import { Box, chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { SolidCta } from "@/components/site/solid-cta";
import { useRef } from "react";
import { Link } from "react-router";

import { GraphicPicker, useGraphic } from "./graphic-picker";
import { drawStudy, studies } from "./offering-art";
import { drawSharedFold } from "./shared-fold";

const Card = chakra(Link);

const offerings = [
  {
    title: "Data Intelligence Platform",
    description: "A secure foundation for your data",
    action: "Explore the platform",
    hash: "",
    photo: "investor-relations",
    background: "#131e31",
    scale: "scale(3, 1.12)",
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    action: "How we work",
    hash: "#how-we-work",
    photo: "legal-compliance",
    background: "#1c232b",
    scale: "scale(1.08)",
  },
];

const OfferingCard = ({
  offering,
  index,
  study,
}: {
  study?: (typeof studies)[number][number];
  offering: (typeof offerings)[number];
  index: number;
}) => {
  const { title, description, action, hash, photo, background, scale } =
    offering;
  const heading = useRef<HTMLHeadingElement>(null);
  const fold = useStaticCanvas((ctx, width, height) => {
    if (!heading.current) return;
    // The heading can move up when the description wraps on narrower cards.
    const available = heading.current.offsetTop - 10;
    const artHeight = Math.min(available, height * 0.63);
    if (import.meta.env.DEV && study)
      drawStudy(ctx, width, artHeight, study.draw);
    else drawSharedFold(ctx, width, artHeight, index);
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
      }}
      _focusVisible={{
        outline: "2px solid",
        outlineOffset: "4px",
        outlineColor: "site.fg.strong",
      }}
    >
      {study ? (
        <Box
          position="absolute"
          inset="0"
          zIndex="-1"
          bgImage="radial-gradient(ellipse at 50% 30%, #4b76a32b, transparent 65%)"
        />
      ) : (
        <Box
          position="absolute"
          inset="0"
          zIndex="-1"
          backgroundImage={`url(/img/rebrand/use-case-${photo}.webp)`}
          backgroundSize="cover"
          backgroundPosition="center top"
          filter="blur(20px) saturate(0.59)"
          opacity={0.36}
          transform={scale}
          css={{
            maskImage:
              "linear-gradient(180deg, black 18%, rgba(0,0,0,0.2) 48%, transparent 78%)",
          }}
        />
      )}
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

const StudyPicker = ({ index }: { index: number }) => {
  const offering = offerings[index];
  const field = index === 0 ? "platform" : "applied";
  const options = [...studies[index].map(({ name }) => name), "Dots"];
  const [selected, setSelected] = useGraphic(field, options);
  return (
    <Box minW="0">
      <Box mb="14px">
        <GraphicPicker
          label={offering.title + " graphic"}
          options={options}
          selected={selected}
          setSelected={setSelected}
        />
      </Box>
      <OfferingCard
        key={selected}
        index={index}
        offering={offering}
        study={studies[index].find(({ name }) => name === selected)}
      />
    </Box>
  );
};

export const WhatWeDoSection = () => (
  <Section id="technology" rhythm="compact" data-nav-dark="" bg="site.bg.ink">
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
      {offerings.map((offering, index) =>
        import.meta.env.DEV ? (
          <StudyPicker key={offering.title} index={index} />
        ) : (
          <OfferingCard
            key={offering.title}
            offering={offering}
            index={index}
          />
        ),
      )}
    </SimpleGrid>
  </Section>
);
