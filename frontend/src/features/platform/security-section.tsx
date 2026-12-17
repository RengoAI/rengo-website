import { brandColor } from "@/brand-system";
import { Section } from "@/components/layout/section";
import {
  BODY_COPY,
  CARD_TITLE,
  SECTION_TITLE,
} from "@/components/site/site-styles";
import { Box, Text } from "@chakra-ui/react";
import { EyeOff, LockKeyhole, ScanSearch, ShieldCheck } from "lucide-react";
import { SecurityIllustration } from "./security-illustration";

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
    icon: LockKeyhole,
    title: "Encrypted everywhere",
    description:
      "Data is encrypted in transit and at rest across the platform.",
  },
] as const;

export const SecuritySection = () => (
  <Box as="section" bg="white" pt="gutterY" pb="gutterYCompact">
    <Section as="div" rhythm="none" mb={{ base: "24px", lg: "48px" }}>
      <Text as="h2" {...SECTION_TITLE} maxW="full" color={brandColor.blue.ink}>
        Security built for your most sensitive data
      </Text>
    </Section>
    {safeguards.map(({ title, description, icon }) => (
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
        <Text as="h3" {...CARD_TITLE} color={brandColor.blue.ink}>
          {title}
        </Text>
        <Text
          gridColumn={{ md: 3 }}
          mt={{ base: "12px", md: 0 }}
          {...BODY_COPY}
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
          <SecurityIllustration icon={icon} />
        </Box>
      </Section>
    ))}
  </Box>
);
