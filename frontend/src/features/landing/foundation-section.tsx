import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, chakra, Image, Text } from "@chakra-ui/react";
import { useState } from "react";

/** The four layers of the foundation, top to bottom. */
const FOUNDATION_LAYERS = [
  "Applications",
  "Agents",
  "Ontology",
  "Infrastructure",
] as const;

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
          textWrap="balance"
        >
          Building the foundation for every AI-native organization
        </Text>
      </Box>
      <Box
        position="relative"
        overflow="hidden"
        borderRadius="12px"
        border="1px solid #48658b18"
        w="full"
        h={{
          base: "clamp(330px, 100vw, 460px)",
          md: "clamp(390px, 39vw, 640px)",
        }}
        background="radial-gradient(ellipse at 58% 42%, white, transparent 62%), linear-gradient(#f3f7fc, #e2ebf8)"
      >
        <Box
          position="absolute"
          left={{ base: "70%", sm: "66%", lg: "60%" }}
          top="50%"
          transform="translate(-50%, -50%)"
          h="86%"
          aspectRatio={1 / 1.39}
          maxW={{ base: "54%", sm: "59%", lg: "71%" }}
        >
          {FOUNDATION_LAYERS.map((title, index) => (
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
        {FOUNDATION_LAYERS.map((title, index) => (
          <chakra.button
            key={title}
            type="button"
            position="absolute"
            left={{ base: "3%", lg: "5%" }}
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
            display="flex"
            justifyContent="flex-end"
            alignItems="center"
            gap={{ base: "6px", lg: "12px" }}
            w={{ base: "106px", lg: "154px" }}
            fontSize={{ base: "13px", lg: "14px" }}
            fontWeight="400"
            color={active === index ? "#08569f" : "site.fg.muted"}
            _after={{
              content: '""',
              width: { base: "10px", lg: "38px" },
              height: "1px",
              bg: "currentColor",
              opacity: active === index ? 1 : 0.35,
            }}
            focusVisibleRing="outside"
          >
            {title}
          </chakra.button>
        ))}
      </Box>
    </Section>
  );
};
