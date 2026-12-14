import {
  brandColor as c,
  brandSpace,
  brandTypeStyle,
  Section,
} from "@/brand-system";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Text } from "@/features/brand-site/shared";
import { Box } from "@chakra-ui/react";
import { PlatformCurves } from "./platform-curves";

/** Display 2 from tablets up, Display 3 on phones. */
const D2 = brandTypeStyle("d2");
const D3 = brandTypeStyle("d3");

/**
 * The page's opening on paper: the title, then the four trajectories on a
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
        rounded="4px"
        w="full"
        aspectRatio={{ base: 342 / 400, md: 1.65 }}
        maxH={{ base: "560px", md: "none" }}
      >
        <PlatformCurves />
      </Box>
    </RevealBlock>
  </Section>
);
