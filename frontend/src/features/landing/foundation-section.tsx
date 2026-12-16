import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Text } from "@chakra-ui/react";

/** The platform page's statement, alone on the page's ground. */
export const FoundationSection = () => (
  <Section
    display="flex"
    alignItems="center"
    py={{ base: "52px", md: "96px", lg: "120px" }}
    minH={{ md: "640px", lg: "842px" }}
  >
    <Box maxW="480px">
      <Text as="h2" {...SECTION_TITLE} color="site.fg.strong">
        The operating layer for enterprise AI
      </Text>
      <Text mt="16px" textStyle="site.lead" color="site.fg" textWrap="pretty">
        {PLATFORM_DESCRIPTION}
      </Text>
    </Box>
  </Section>
);
