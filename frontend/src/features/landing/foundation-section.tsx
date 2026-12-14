import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, chakra, Image, Text } from "@chakra-ui/react";
import { useState } from "react";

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
  const [active, setActive] = useState(0);
  const layer = FOUNDATION_LAYERS[active];

  return (
    <Section
      bg="white"
      display="grid"
      gridTemplateColumns={{ md: "42fr 56fr" }}
      gridTemplateRows={{ md: "1fr 1fr" }}
      alignContent="center"
      columnGap="gridGutter"
      rowGap={{ base: "28px", md: "56px" }}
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
        gridRow={{ md: "1 / 3" }}
        gridColumn={{ md: "2" }}
        alignSelf="center"
        position="relative"
        overflow="hidden"
        borderRadius="12px"
        border="1px solid #48658b18"
        w="full"
        h={{
          base: "clamp(330px, 100vw, 460px)",
          md: "clamp(390px, 39vw, 640px)",
        }}
        background="radial-gradient(ellipse at 42% 42%, white, transparent 62%), linear-gradient(#f3f7fc, #e2ebf8)"
      >
        <Box
          position="absolute"
          left={{ base: "30%", sm: "34%", lg: "40%" }}
          top="50%"
          transform="translate(-50%, -50%)"
          h="86%"
          aspectRatio={1 / 1.39}
          maxW={{ base: "54%", sm: "59%", lg: "71%" }}
        >
          {FOUNDATION_LAYERS.map(({ title }, index) => (
            <Image
              key={title}
              src={`/img/rebrand/foundation-layer-${index + 1}.webp`}
              alt=""
              position="absolute"
              top={`${index * 17.2}%`}
              zIndex={FOUNDATION_LAYERS.length - index}
              w="full"
              opacity={active === index ? 1 : 0.72}
              filter={
                active === index
                  ? "brightness(.88) sepia(.3) hue-rotate(175deg) saturate(2.5)"
                  : "brightness(.96)"
              }
              transition="opacity 180ms ease, filter 180ms ease"
              _motionReduce={{ transition: "none" }}
            />
          ))}
        </Box>
        {FOUNDATION_LAYERS.map(({ title }, index) => (
          <chakra.button
            key={title}
            type="button"
            position="absolute"
            right={{ base: "3%", lg: "5%" }}
            top={`${26 + index * 15.5}%`}
            transform="translateY(-50%)"
            aria-pressed={active === index}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            cursor="pointer"
            minH="44px"
            w={{ base: "112px", lg: "144px" }}
            fontSize={{ base: "14px", lg: "16px" }}
            borderRadius="8px"
            border="1px solid #17467725"
            bg={active === index ? "#08569f" : "white"}
            color={active === index ? "white" : "site.fg.strong"}
            boxShadow="0 2px 8px #1746770d"
            focusVisibleRing="outside"
          >
            {title}
          </chakra.button>
        ))}
      </Box>
      <Box
        alignSelf="start"
        maxW="375px"
        minH="100px"
        aria-live="polite"
        aria-atomic="true"
      >
        <Text
          as="h3"
          {...CARD_TITLE}
          fontSize={{ base: "24px", lg: "28px" }}
          color="site.fg.strong"
        >
          {layer.title}
        </Text>
        <Text mt="12px" fontSize="16px" lineHeight="1.5" color="site.fg">
          {layer.description}
        </Text>
      </Box>
    </Section>
  );
};
