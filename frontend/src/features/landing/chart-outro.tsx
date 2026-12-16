import { CONTACT_HREF } from "@/components/site/site-constants";
import { SolidCta } from "@/components/site/solid-cta";
import { Box, Text } from "@chakra-ui/react";

/** The section's ground, which the chart's top edge fades into. */
const GROUND = "#dee2ea";
/** The question's and the button's blue-black ink. */
const INK = "#1b2639";

/**
 * The landing page's close: the question and a dark "Book a call" on a pale
 * blue-grey ground, over the dotted area chart of two ranges, with ring
 * markers on its peaks, that fills the band's lower part.
 */
export const ChartOutro = () => (
  <Box
    as="section"
    aria-labelledby="outro-heading"
    position="relative"
    overflow="hidden"
    bg={GROUND}
    minH={{ base: "560px", md: "640px", lg: "706px" }}
    px="gutter"
    pt={{ base: "96px", lg: "145px" }}
    display="flex"
    flexDirection="column"
    alignItems="center"
  >
    {/* The chart, 1472 × 556 at 218px down in a 1440 frame. */}
    <Box
      aria-hidden
      position="absolute"
      left="0"
      w="calc(100% + 32px)"
      top={{ base: "300px", md: "260px", lg: "218px" }}
      h={{ base: "320px", md: "460px", lg: "556px" }}
      backgroundImage="url(/img/rebrand/home/outro-chart.webp)"
      backgroundSize="cover"
      backgroundPosition="left top"
    />
    {/* A blurred strip of the ground softening the chart's top edge. */}
    <Box
      aria-hidden
      position="absolute"
      left="0"
      right="-10px"
      top={{ base: "239px", md: "199px", lg: "157px" }}
      h="97px"
      bg={GROUND}
      filter="blur(20px)"
    />
    <Text
      as="h2"
      id="outro-heading"
      position="relative"
      maxW="864px"
      textAlign="center"
      fontFamily="display"
      fontWeight={300}
      fontSize={{ base: "40px", md: "52px", lg: "60px" }}
      lineHeight="1.02"
      letterSpacing="-1.5px"
      textWrap="balance"
      color={INK}
    >
      Ready to change the economics of how you operate?
    </Text>
    <SolidCta
      tone="dark"
      href={CONTACT_HREF}
      position="relative"
      mt={{ base: "28px", lg: "40px" }}
      bg={INK}
    >
      Book a call
    </SolidCta>
  </Box>
);
