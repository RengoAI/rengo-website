import { brandColor as c, brandFonts, Button } from "@/brand-system";
import { CONTACT_HREF } from "@/components/site/site-constants";
import { Box, Text } from "@chakra-ui/react";

/** The landing page's pale close, and the platform page's mid-blue one. */
export type OutroTone = "pale" | "ink";

const TONES = {
  pale: {
    ground: "#dee2ea",
    chart: "/img/rebrand/home/outro-chart.webp",
    heading: c.blue.ink,
  },
  ink: {
    ground: "#475270",
    chart: "/img/rebrand/platform/outro-chart-climb.webp",
    heading: c.neutral.white,
  },
} as const;

/**
 * A page's close: the question and a dark "Book a call" over a dotted area
 * chart with ring markers on its peaks. Pale: two ranges filling the band's
 * lower part, their top edge faded into the ground. Ink: the climbing chart,
 * in white points, filling the band from its top.
 */
export const ChartOutro = ({ tone = "pale" }: { tone?: OutroTone }) => {
  const t = TONES[tone];
  return (
    <Box
      as="section"
      aria-labelledby="outro-heading"
      position="relative"
      overflow="hidden"
      bg={t.ground}
      minH={{ base: "560px", md: "640px", lg: "706px" }}
      px="gutter"
      pt={{ base: "96px", lg: "145px" }}
      display="flex"
      flexDirection="column"
      alignItems="center"
    >
      {tone === "pale" ? (
        <>
          {/* The chart, 1472 × 556 at 218px down in the mockup's 1440 frame. */}
          <Box
            aria-hidden
            position="absolute"
            left="0"
            w="calc(100% + 32px)"
            top={{ base: "300px", md: "260px", lg: "218px" }}
            h={{ base: "320px", md: "460px", lg: "556px" }}
            backgroundImage={`url(${t.chart})`}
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
            bg={t.ground}
            filter="blur(20px)"
          />
        </>
      ) : (
        // 1680 × 840 from the top left of the mockup's 1440 frame; on narrower
        // screens, anchored to the bottom so the peaks clear the question.
        <Box
          aria-hidden
          position="absolute"
          inset="0"
          backgroundImage={`url(${t.chart})`}
          backgroundRepeat="no-repeat"
          backgroundSize={{
            base: "auto 72%",
            md: "auto 90%",
            lg: "116.67% auto",
          }}
          backgroundPosition={{ base: "left bottom", lg: "left top" }}
        />
      )}
      <Text
        as="h2"
        id="outro-heading"
        position="relative"
        maxW="864px"
        textAlign="center"
        fontFamily={brandFonts.display}
        fontWeight={300}
        fontSize={{ base: "40px", md: "52px", lg: "60px" }}
        lineHeight="1.02"
        letterSpacing="-1.5px"
        textWrap="balance"
        color={t.heading}
      >
        Ready to change the economics of how you operate?
      </Text>
      <Button
        variant="primary"
        size="lg"
        href={CONTACT_HREF}
        position="relative"
        mt={{ base: "28px", lg: "40px" }}
        h="40px"
        px="20px"
        bg={c.blue.ink}
        color={c.neutral.white}
      >
        Book a call
      </Button>
    </Box>
  );
};
