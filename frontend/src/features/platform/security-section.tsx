import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Text } from "@chakra-ui/react";
import { EyeOff, LockKeyhole, ScanSearch, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { SecurityIllustration, type ArtStyle } from "./security-illustration";

const safeguards = [
  {
    icon: ShieldCheck,
    kind: "controls",
    title: "SOC 2 Type II",
    description:
      "Independently audited controls for data protection and access.",
  },
  {
    icon: ScanSearch,
    kind: "scan",
    title: "Pen-tested",
    description: "Tested every year by independent security firms.",
  },
  {
    icon: EyeOff,
    kind: "separation",
    title: "No training on your data",
    description: "Your data is never used to train or improve models.",
  },
  {
    icon: LockKeyhole,
    kind: "weave",
    title: "Encrypted everywhere",
    description:
      "Data is encrypted in transit and at rest across the platform.",
  },
] as const;

const Picker = <T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (option: T) => void;
}) => (
  <Box
    role="group"
    aria-label={label}
    display="flex"
    p="3px"
    bg="site.bg.haze"
    borderRadius="6px"
  >
    {options.map((option) => (
      <Box
        key={option}
        as="button"
        aria-pressed={option === value}
        onClick={() => onChange(option)}
        bg={option === value ? "white" : "transparent"}
        color="site.bg.ink"
        borderRadius="4px"
        fontSize="14px"
        px="12px"
        py="6px"
        cursor="pointer"
      >
        {option}
      </Box>
    ))}
  </Box>
);
export const SecuritySection = () => {
  const [style, setStyle] = useState<ArtStyle>("Abstract");
  const [tone, setTone] = useState<"Light" | "Dark">("Light");
  return (
    <Box as="section" id="security" bg="white" pt="gutterY" pb="gutterYCompact">
      <Section as="div" rhythm="none" mb={{ base: "24px", lg: "48px" }}>
        <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
          Security built for your most sensitive data
        </Text>
        <Box mt="24px" display="flex" gap="12px" flexWrap="wrap">
          <Picker
            label="Artwork"
            options={["Current", "Symbols", "Abstract"] as const}
            value={style}
            onChange={setStyle}
          />
          {style !== "Current" && (
            <Picker
              label="Background"
              options={["Light", "Dark"] as const}
              value={tone}
              onChange={setTone}
            />
          )}
        </Box>
      </Section>
      {safeguards.map(({ title, description, icon, kind }) => (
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
            <SecurityIllustration
              key={style}
              icon={icon}
              kind={kind}
              style={style}
              light={tone === "Light"}
            />
          </Box>
        </Section>
      ))}
    </Box>
  );
};
