import { brandColor as c, brandSpace, Button } from "@/brand-system";
import { responsiveType } from "@/features/landing/landing-type";
import { CONTACT_HREF } from "@/components/site/site-constants";
import { FOOTER_LIGHT_BG } from "@/features/brand-site/shared";
import { Box, Text } from "@chakra-ui/react";

/** The landing page's pale close, and the platform page's mid-blue one. */
export type OutroTone = "pale" | "ink";

const TONES = {
  pale: {
    ground: `linear-gradient(${c.blue.frost}, ${FOOTER_LIGHT_BG})`,
    heading: c.blue.ink,
  },
  ink: {
    ground: "#475270",
    heading: c.neutral.white,
  },
} as const;

/** The ink close's chart, 1680 × 840 from the band's top left. */
const INK_CHART = "/img/rebrand/platform/outro-chart-climb.webp";

/**
 * A page's close: the question and a dark "Book a call". Pale: on a fade
 * from pale blue down to the page's off-white. Ink: over the climbing
 * dotted chart, in white points, filling the band from its top.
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
      minH={
        tone === "pale"
          ? { base: "440px", md: "520px", lg: "580px" }
          : { base: "560px", md: "640px", lg: "706px" }
      }
      px="gutter"
      pt={
        tone === "pale"
          ? { base: "120px", lg: "207px" }
          : { base: "96px", lg: "145px" }
      }
      display="flex"
      flexDirection="column"
      alignItems="center"
    >
      {tone === "ink" && (
        // On narrower screens, anchored to the bottom so the peaks clear
        // the question.
        <Box
          aria-hidden
          position="absolute"
          inset="0"
          backgroundImage={`url(${INK_CHART})`}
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
        {...responsiveType(
          { base: "d3", md: "d1" },
          tone === "pale" ? "light" : "dark",
        )}
        textWrap="balance"
        color={t.heading}
      >
        Ready to change the economics of how you operate?
      </Text>
      <Button
        variant="primary"
        size="md"
        href={CONTACT_HREF}
        position="relative"
        mt={brandSpace.gap.lg}
      >
        Book a call
      </Button>
    </Box>
  );
};
