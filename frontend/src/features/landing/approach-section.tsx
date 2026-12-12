import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, SimpleGrid, Text } from "@chakra-ui/react";
import { PhotoCard } from "./photo-card";

const HOW_WE_WORK = [
  {
    title: "Understand your business",
    photo: "value-creation",
    body: "We work with your team to understand how decisions are made, where work slows down, and what’s missing from the data.",
  },
  {
    title: "Set priorities",
    photo: "legal-compliance",
    body: "We identify where better data and tools can make the biggest difference, then build a roadmap around your business priorities and existing systems.",
  },
  {
    title: "Build and implement",
    photo: "portfolio-management",
    body: "We connect your systems, organize your data, and build the tools your team needs to put it to work.",
  },
  {
    title: "Support and grow",
    photo: "investor-relations",
    body: "We maintain the systems we build and work with your team to bring new departments, data sources, and workflows onto the platform.",
  },
] as const;

export const ApproachSection = () => (
  <Section id="how-we-work" bg="site.bg.surface">
    <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
      A partner from strategy to deployment
    </Text>
    <SimpleGrid
      as="ol"
      columns={{ base: 1, md: 2, lg: 4 }}
      columnGap="gridGutter"
      rowGap="36px"
      mt={{ base: "16px", md: "40px" }}
      listStyleType="none"
    >
      {HOW_WE_WORK.map(({ title, photo, body }) => (
        <Box as="li" key={title}>
          <PhotoCard photo={photo} title={title} compact />
          <Text mt="16px" fontSize="16px" lineHeight="1.5" color="site.fg">
            {body}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  </Section>
);
