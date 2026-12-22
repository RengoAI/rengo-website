import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Text } from "@chakra-ui/react";
import { SecurityIllustration } from "./security-illustration";

const safeguards = [
  {
    kind: "controls",
    title: "SOC 2 Type II",
    description:
      "Independently audited controls for data protection and access.",
  },
  {
    kind: "separation",
    title: "No training on your data",
    description: "Your data is never used to train or improve models.",
  },
  {
    kind: "encryption",
    title: "Encrypted everywhere",
    description:
      "Data is encrypted in transit and at rest across the platform.",
  },
] as const;

export const SecuritySection = () => (
  <Box as="section" id="security" bg="white" pt="gutterY" pb="gutterYCompact">
    <Section as="div" rhythm="none" mb={{ base: "24px", lg: "48px" }}>
      <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
        Security built for your most sensitive data
      </Text>
    </Section>
    {safeguards.map(({ title, description, kind }) => (
      <Section
        as="div"
        key={title}
        rhythm="none"
        display="grid"
        gridTemplateColumns={{ md: "1fr 24% 24%" }}
        columnGap="min(5vw, 74px)"
        py={{ base: "32px", md: "clamp(40px, 4.2vw, 60px)" }}
        alignItems="start"
        transition="background-color 180ms ease"
        _motionReduce={{ transition: "none" }}
        _hover={{ bg: "site.bg.footer" }}
      >
        <Text as="h3" {...CARD_TITLE} color="site.fg.strong">
          {title}
        </Text>
        <Text
          gridColumn={{ md: 3 }}
          mt={{ base: "12px", md: 0 }}
          textStyle="body.md"
          color="site.fg"
          textWrap="pretty"
        >
          {description}
        </Text>
        <Box
          gridColumn={{ md: 2 }}
          gridRow={{ md: 1 }}
          mt={{ base: "24px", md: 0 }}
        >
          <SecurityIllustration kind={kind} />
        </Box>
      </Section>
    ))}
  </Box>
);
