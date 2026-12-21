import { Section } from "@/components/layout/section";
import {
  CONTACT_HREF,
  CLOSE_BAND_MIN_H,
} from "@/components/site/site-constants";
import { colorVar } from "@/components/site/site-styles";
import { SolidCta } from "@/components/site/solid-cta";
import { Box, Text } from "@chakra-ui/react";

export const BookingBand = () => (
  <Section
    aria-labelledby="outro-heading"
    bgImage={`linear-gradient(${colorVar("site.bg.frost")}, ${colorVar("site.bg.page")})`}
    minH={CLOSE_BAND_MIN_H}
    display="flex"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    gap="28px"
  >
    <Text
      as="h2"
      id="outro-heading"
      textStyle="site.outro"
      color="site.bg.ink"
      textAlign="center"
      textWrap="balance"
    >
      Ready to change the{" "}
      <Box as="span" display={{ md: "block" }}>
        economics of how you operate?
      </Box>
    </Text>
    <SolidCta href={CONTACT_HREF} size="large" arrow>
      Book a call
    </SolidCta>
  </Section>
);
