import { Section } from "@/components/layout/section";
import { INK_BG } from "@/components/site/site-constants";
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
  <Section
    bg={INK_BG}
    data-nav-dark=""
    minH={{ xl: "clamp(680px, 74svh, 760px)" }}
    display="flex"
    flexDirection="column"
    justifyContent="center"
    py={{ base: "gutterYTight", xl: "gutterY" }}
  >
    <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.onDark">
      Security built for your most sensitive data
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2, xl: 4 }}
      columnGap={{ base: "0", md: "32px" }}
      rowGap={{ base: "32px", md: "44px" }}
      mt={{ base: "48px", md: "56px", xl: "100px" }}
    >
      {safeguards.map(({ title, description, icon: Icon }) => (
        <Box
          key={title}
          borderLeftWidth="1px"
          borderColor="whiteAlpha.300"
          px={{ base: "20px", lg: "28px" }}
          py={{ base: "16px", md: "20px", xl: "36px" }}
        >
          <Box
            color="site.fg.onDark"
            mb={{ base: "24px", md: "36px", xl: "64px" }}
          >
            <Icon aria-hidden size={30} strokeWidth={1.5} />
          </Box>
          <Text
            as="h3"
            {...CARD_TITLE}
            fontSize="22px"
            color="site.fg.onDark"
            textWrap="pretty"
          >
            {title}
          </Text>
          <Text
            mt={{ base: "12px", md: "24px" }}
            maxW="340px"
            fontSize="16px"
            lineHeight="1.5"
            color="whiteAlpha.800"
            textWrap="pretty"
          >
            {description}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  </Section>
);
