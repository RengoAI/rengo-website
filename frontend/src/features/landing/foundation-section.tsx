import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { PLATFORM_CARD_BG } from "@/components/site/site-constants";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, chakra, Image, Text } from "@chakra-ui/react";
import { useState } from "react";

// Left corner coordinates in each layer's original WebP, in pixels.
const FOUNDATION_LAYERS = [
  { title: "Applications", x: 0, y: 402, height: 782 },
  { title: "Agents", x: 0, y: 400, height: 782 },
  { title: "Ontology", x: 18, y: 437, height: 872 },
  { title: "Infrastructure", x: 9, y: 440, height: 872 },
] as const;
const ART_WIDTH = 1297;
const LAYER_STEP = 17.2; // Percentage of the stack height between corners.

export const FoundationSection = () => {
  const [active, setActive] = useState(0);

  return (
    <Section
      bg="white"
      display="grid"
      gridTemplateColumns={{ md: "42fr 56fr" }}
      alignItems="center"
      alignContent="center"
      columnGap="gridGutter"
      rowGap="32px"
      py={{ base: "52px", md: "96px", lg: "120px" }}
      minH={{ md: "760px", lg: "clamp(780px, 58.5vw, 880px)" }}
    >
      <Box maxW="480px">
        <Text as="h2" {...SECTION_TITLE} color="site.fg.strong">
          The operating layer for enterprise AI
        </Text>
        <Text
          mt="16px"
          fontSize={{ base: "16px", lg: "18px" }}
          lineHeight="1.5"
          color="site.fg"
          textWrap="pretty"
        >
          {PLATFORM_DESCRIPTION}
        </Text>
      </Box>
      <Box
        position="relative"
        overflow="hidden"
        borderRadius="12px"
        w="full"
        h={{
          base: "clamp(330px, 100vw, 460px)",
          md: "clamp(390px, 39vw, 640px)",
        }}
        bg={PLATFORM_CARD_BG}
        display="flex"
        alignItems="center"
        justifyContent="center"
        containerType="inline-size"
      >
        <Box
          position="relative"
          h="91%"
          aspectRatio={1 / 1.39}
          css={{
            "--leader": "clamp(22px, 10cqw, 80px)",
            "--labels": "calc(100px + var(--leader))",
          }}
          ml="var(--labels)"
          maxW="calc(94% - var(--labels))"
        >
          {FOUNDATION_LAYERS.map(({ title, x, y, height }, index) => (
            <Box
              key={title}
              position="absolute"
              // Center the four corners even when width limits the artwork.
              top={`${50 + (index - (FOUNDATION_LAYERS.length - 1) / 2) * LAYER_STEP}%`}
              transform={`translateY(-${(y / height) * 100}%)`}
              zIndex={FOUNDATION_LAYERS.length - index}
              // Transparent corners overlap the controls of the layer below.
              pointerEvents="none"
              w="full"
              aspectRatio={ART_WIDTH / height}
            >
              <Image
                src={`/img/rebrand/foundation-layer-${index + 1}.webp`}
                alt=""
                position="absolute"
                w="full"
                filter={
                  active === index ? "drop-shadow(0 0 10px #92bcff55)" : "none"
                }
                transition="filter 180ms ease"
                _motionReduce={{ transition: "none" }}
              />
              <chakra.button
                type="button"
                position="absolute"
                right={`${100 - (x / ART_WIDTH) * 100}%`}
                top={`${(y / height) * 100}%`}
                transform="translateY(-50%)"
                aria-pressed={active === index}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                pointerEvents="auto"
                cursor="pointer"
                minH="44px"
                display="flex"
                alignItems="center"
                gap="8px"
                fontSize={{ base: "13px", lg: "14px" }}
                fontWeight="400"
                color={active === index ? "sky" : "whiteAlpha.800"}
                focusRingColor="white"
                focusVisibleRing="outside"
              >
                {title}
                <Box
                  as="span"
                  aria-hidden
                  position="relative"
                  w="var(--leader)"
                  h="1px"
                  bg="currentColor"
                  opacity={active === index ? 1 : 0.45}
                  _after={{
                    content: '""',
                    position: "absolute",
                    right: 0,
                    top: "50%",
                    transform: "translate(50%, -50%)",
                    boxSize: "6px",
                    borderRadius: "full",
                    bg: "currentColor",
                  }}
                />
              </chakra.button>
            </Box>
          ))}
        </Box>
      </Box>
    </Section>
  );
};
