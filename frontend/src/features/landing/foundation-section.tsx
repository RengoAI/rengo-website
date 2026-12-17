import { brandColor, brandSpace, Grid12, GridCol } from "@/brand-system";
import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { SECTION_LEDE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Image, Text } from "@chakra-ui/react";

/**
 * The platform page's statement on the left, with the layered-stack artwork
 * beside it on the right (below it on phones and tablets).
 */
export const FoundationSection = () => (
  <Section
    display="flex"
    alignItems="center"
    py={{ base: "52px", md: "96px", lg: "120px" }}
    minH={{ md: "640px", lg: "842px" }}
  >
    <Grid12 w="full" rowGap={brandSpace.gap.lg} alignItems="center">
      <GridCol span={{ base: "full", lg: 5 }}>
        <Box maxW="480px">
          <Text as="h2" {...SECTION_TITLE} color={brandColor.blue.ink}>
            The operating layer for enterprise AI
          </Text>
          <Text mt="16px" {...SECTION_LEDE} color="site.fg" textWrap="pretty">
            {PLATFORM_DESCRIPTION}
          </Text>
        </Box>
      </GridCol>
      <GridCol start={{ base: 1, lg: 7 }} span={{ base: "full", lg: 6 }}>
        <Image
          src="/img/rebrand/platform/operating-layer-stack.webp"
          alt=""
          aria-hidden
          loading="lazy"
          display="block"
          mx="auto"
          w="full"
          maxW={{ base: "420px", lg: "600px" }}
          aspectRatio={1}
        />
      </GridCol>
    </Grid12>
  </Section>
);
