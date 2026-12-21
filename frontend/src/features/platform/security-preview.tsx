import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { GraphicPicker, useGraphic } from "@/features/landing/graphic-picker";
import { Box, Text } from "@chakra-ui/react";
import type { LucideIcon } from "lucide-react";
import { LayerArt } from "./security-layer-art";
import { SecurityArt } from "./security-art";

const options = ["Textured", "Stack", "Glass", "Pins", "Relief"];

type Safeguard = { title: string; description: string; icon: LucideIcon };

export const SecurityPreview = ({
  heading,
  safeguards,
}: {
  heading: string;
  safeguards: readonly Safeguard[];
}) => {
  const [selected, setSelected] = useGraphic("security", options);
  return (
    <Box
      as="section"
      id="security"
      bg="site.bg.page"
      pt="gutterY"
      pb="gutterYCompact"
    >
      <Section as="div" rhythm="none" mb={{ base: "24px", lg: "48px" }}>
        <Box maxW="580px" mb="32px">
          <GraphicPicker
            label="Security artwork"
            options={options}
            selected={selected}
            setSelected={setSelected}
          />
        </Box>
        <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.bg.ink">
          {heading}
        </Text>
      </Section>
      <Section as="div" rhythm="none">
        {safeguards.map(({ title, description, icon }, index) => (
          <Box
            key={title}
            display="grid"
            position="relative"
            isolation="isolate"
            gridTemplateColumns={{ md: "1fr 24% 24%" }}
            columnGap="min(5vw, 74px)"
            rowGap="12px"
            alignItems="center"
            py={{ base: "28px", md: "clamp(32px, 3.4vw, 48px)" }}
            _before={{
              content: '""',
              position: "absolute",
              insetBlock: 0,
              insetInline: "calc(-1 * var(--site-gutter))",
              zIndex: -1,
              bg: "site.bg.haze",
              opacity: 0,
              transition: "opacity 180ms ease",
              _motionReduce: { transition: "none" },
            }}
            _hover={{ _before: { opacity: 0.28 } }}
          >
            <Text as="h3" {...CARD_TITLE} color="site.bg.ink">
              {title}
            </Text>
            <Box gridRow={{ base: 1, md: "auto" }} mb={{ base: "10px", md: 0 }}>
              {selected === "Textured" ? (
                <SecurityArt index={index} />
              ) : (
                <LayerArt index={index} variant={selected} icon={icon} />
              )}
            </Box>
            <Text
              textStyle="body.md"
              color="site.fg"
              textWrap="pretty"
              maxW="40ch"
            >
              {description}
            </Text>
          </Box>
        ))}
      </Section>
    </Box>
  );
};
