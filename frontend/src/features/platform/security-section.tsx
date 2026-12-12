import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, SimpleGrid, Text } from "@chakra-ui/react";

import { EyeOff, Lock, ScanSearch, ShieldCheck } from "lucide-react";

const safeguards = [
  {
    icon: ShieldCheck,
    title: "SOC 2 Type II",
    description:
      "Independently audited controls for data protection and access.",
  },
  {
    icon: ScanSearch,
    title: "Pen-tested",
    description: "Tested every year by independent security firms.",
  },
  {
    icon: EyeOff,
    title: "No training on your data",
    description: "Your data is never used to train or improve models.",
  },
  {
    icon: Lock,
    title: "Encrypted everywhere",
    description:
      "Data is encrypted in transit and at rest across the platform.",
  },
];

export const SecuritySection = () => (
  <Section bg="site.bg.surface">
    <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
      Security built for your most sensitive data
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2, xl: 4 }}
      columnGap={{ base: "0", md: "32px" }}
      rowGap={{ base: "32px", md: "44px" }}
      mt={{ base: "44px", lg: "72px" }}
    >
      {safeguards.map(({ title, description, icon: Icon }) => (
        <Box
          key={title}
          borderLeftWidth="1px"
          borderColor="site.border"
          px={{ base: "20px", lg: "28px" }}
          py={{ base: "12px", md: "28px" }}
        >
          <Box color="site.fg.strong" mb={{ base: "24px", md: "52px" }}>
            <Icon aria-hidden size={26} strokeWidth={1.5} />
          </Box>
          <Text
            as="h3"
            {...CARD_TITLE}
            fontSize="20px"
            color="site.fg.strong"
            textWrap="pretty"
          >
            {title}
          </Text>
          <Text
            mt={{ base: "12px", md: "24px" }}
            maxW="340px"

            fontSize="15px"
            lineHeight="1.5"
            color="site.fg.muted"
            textWrap="pretty"
          >
            {description}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  </Section>
);
