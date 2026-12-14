import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Image, Text } from "@chakra-ui/react";
import { useState } from "react";

const ART = "/img/rebrand/";

/** The four layers of the foundation, top to bottom. */
const FOUNDATION_LAYERS = [
  {
    title: "Applications",
    description: "Software built around how your business works",
  },
  {
    title: "Agents",
    description: "AI that handles work across systems",
  },
  {
    title: "Ontology",
    description: "A map of your data and how it’s used",
  },
  {
    title: "Infrastructure",
    description: "A secure foundation that connects data and powers AI",
  },
] as const;

export const FoundationSection = () => {
  const [highlight, setHighlight] = useState<number | null>(null);

  return (
    <Section
      bg="white"
      display="grid"
      gridTemplateColumns={{ md: "1fr 1fr" }}
      alignContent="center"
      columnGap="gridGutter"
      rowGap={{ base: "24px", md: "48px" }}
      py={{ base: "52px", md: "96px", lg: "120px" }}
      minH={{ md: "760px", lg: "clamp(780px, 58.5vw, 880px)" }}
    >
      <Text
        as="h2"
        {...SECTION_TITLE}
        color="site.fg.strong"
        alignSelf="end"
        maxW="480px"
      >
        The operating layer for enterprise AI
      </Text>
      <Box
        as="ul"
        alignSelf="start"
        listStyleType="none"
        display="grid"
        gap={{ base: "20px", md: "24px", lg: "28px" }}
      >
        {FOUNDATION_LAYERS.map(({ title, description }, index) => (
          <Box
            as="li"
            key={title}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setHighlight(index);
            }}
            onPointerLeave={() => setHighlight(null)}
          >
            <Text
              as="h3"
              {...CARD_TITLE}
              fontSize={{ base: "21px", lg: "26px" }}
              color={highlight === index ? "rengo.600" : "site.fg.strong"}
            >
              {title}
            </Text>
            <Text mt="6px" fontSize="16px" lineHeight="1.5" color="site.fg">
              {description}
            </Text>
          </Box>
        ))}
      </Box>
      {/* Overlap the planes in a single stack independent of the copy height. */}
      <Box
        aria-hidden
        gridRow={{ base: "2", md: "1 / 3" }}
        gridColumn={{ md: "2" }}
        placeSelf="center"
        position="relative"
        isolation="isolate"
        w="full"
        maxW={{ base: "210px", md: "340px", lg: "clamp(360px, 29vw, 440px)" }}
        aspectRatio={1 / 1.39}
      >
        {FOUNDATION_LAYERS.map(({ title }, index) => (
          <Image
            key={title}
            src={`${ART}foundation-layer-${index + 1}.webp`}
            alt=""
            position="absolute"
            top={`${index * 17.2}%`}
            zIndex={FOUNDATION_LAYERS.length - index}
            w="full"
            opacity={highlight === null || highlight === index ? 1 : 0.55}
            filter={
              highlight === index
                ? "brightness(.86) sepia(.24) hue-rotate(174deg) saturate(2)"
                : "brightness(.97)"
            }
            transition="opacity 200ms ease, filter 200ms ease"
            _motionReduce={{ transition: "none" }}
          />
        ))}
      </Box>
    </Section>
  );
};
