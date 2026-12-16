import {
  brandColor as c,
  brandSpace,
  brandTypeStyle,
  Section,
} from "@/brand-system";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Text } from "@/features/brand-site/shared";
import { Box, Image } from "@chakra-ui/react";

/** Display 2 from tablets up, Display 3 on phones. */
const D2 = brandTypeStyle("d2");
const D3 = brandTypeStyle("d3");

/** The ink artwork's own ground, so the image's edges disappear. */
const PANEL = "#475270";

/**
 * The page's opening on paper: the title, then the halftone node graph on a
 * mid-blue panel inside the page margins.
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
        fontFamily={D2.fontFamily}
        fontWeight={D2.fontWeight}
        fontSize={{ base: D3.fontSize, md: D2.fontSize }}
        lineHeight={{ base: D3.lineHeight, md: D2.lineHeight }}
        letterSpacing={{ base: D3.letterSpacing, md: D2.letterSpacing }}
        color={c.blue.void}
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
        aspectRatio={{ base: 342 / 400, md: 1360 / 544 }}
        maxH={{ base: "560px", md: "none" }}
        bg={PANEL}
      >
        {/* An 861px square at (276, -178) in the mockup's 1360 × 544 panel;
            centered and larger on phones' taller panel. */}
        <Image
          src="/img/rebrand/home/ink-nodes.webp"
          alt=""
          aria-hidden
          position="absolute"
          maxW="none"
          w={{ base: "150%", md: "63.31%" }}
          aspectRatio={1}
          left={{ base: "50%", md: "20.29%" }}
          top={{ base: "50%", md: "-32.72%" }}
          transform={{ base: "translate(-50%, -50%)", md: "none" }}
          pointerEvents="none"
        />
      </Box>
    </RevealBlock>
  </Section>
);
