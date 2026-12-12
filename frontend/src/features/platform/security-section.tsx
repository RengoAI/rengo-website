import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, SimpleGrid, Text } from "@chakra-ui/react";

const safeguards = [
  {
    title: "SOC 2 Type II",
    description:
      "Independently audited controls for data protection and access.",
  },
  {
    title: "Pen-tested",
    description: "Tested every year by independent security firms.",
  },
  {
    title: "No training on your data",
    description: "Your data is never used to train or improve models.",
  },
  {
    title: "Encrypted everywhere",
    description:
      "Data is encrypted in transit and at rest across the platform.",
  },
];

export const SecuritySection = () => (
  <Section bg="site.bg.surface" textAlign="center">
    <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
      Security built for your most sensitive data
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2, xl: 4 }}
      columnGap="32px"
      rowGap={{ base: "36px", md: "48px" }}
      mt={{ base: "44px", lg: "72px" }}
      maxW="1360px"
      mx="auto"
    >
      {safeguards.map(({ title, description }) => (
        <Box key={title}>
          <Text
            as="h3"
            {...CARD_TITLE}
            fontSize={{ base: "22px", md: "clamp(21px, 1.7vw, 24px)" }}
            color="site.fg.strong"
            textWrap="balance"
          >
            {title}
          </Text>
          <Text
            mt="12px"
            maxW="340px"
            mx="auto"
            fontSize="16px"
            lineHeight="25px"
            color="site.fg"
            textWrap="balance"
          >
            {description}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  </Section>
);
