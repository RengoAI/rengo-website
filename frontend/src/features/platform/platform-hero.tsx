import {
  brandColor as c,
  brandSpace,
  responsiveType,
  Section,
} from "@/brand-system";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Text } from "@/features/brand-site/shared";
import { Box, Image } from "@chakra-ui/react";

/**
 * The page's opening on paper: the title, then the halftone platform artwork on a
 * dark panel inside the page margins.
 */
export const PlatformHero = () => (
  <Section
    name="hero"
    pad="none"
    gap={{ base: "40px", lg: "64px" }}
    pt={{ base: "72px", lg: "136px" }}
    pb={brandSpace.sectionY}
  >
    <RevealBlock immediate>
      <Text
        as="h1"
        {...responsiveType({ base: "h3", md: "h1" })}
        color={c.blue.ink}
      >
        Data Intelligence Platform
      </Text>
    </RevealBlock>
    <RevealBlock immediate delay={0.3}>
      <Box
        position="relative"
        overflow="hidden"
        rounded="8px"
        w="full"
        aspectRatio={{ base: 342 / 400, md: "auto" }}
        h={{ md: "640px" }}
        maxH={{ base: "560px", md: "none" }}
        bg={c.blue.ink}
      >
        {/* The landing's "Data intelligence platform" card picture,
            cropped to fill the panel. */}
        <Image
          src="/img/rebrand/home/data-intelligence-platform-thumbnail.webp"
          alt=""
          aria-hidden
          position="absolute"
          inset="0"
          w="full"
          h="full"
          objectFit="cover"
          pointerEvents="none"
        />
      </Box>
    </RevealBlock>
  </Section>
);
