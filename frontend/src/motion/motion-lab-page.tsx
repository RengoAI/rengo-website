import {
  BrandPage,
  BrandText,
  Section,
  SectionHeader,
  Surface,
} from "@/brand-system";
import {
  AmbientField,
  HoverLift,
  Magnetic,
  RevealGroup,
  RevealItem,
  RevealText,
  UnderlineLink,
  useMotionEnabled,
  usePageProgress,
  useParallax,
} from "@/motion";
import { Box, SimpleGrid } from "@chakra-ui/react";
import { motion } from "motion/react";

const CARDS = [
  ["Ingest", "Every source, one pipeline."],
  ["Understand", "Structure from messy documents."],
  ["Act", "Answers and actions in context."],
];

/**
 * Isolated demo of the motion primitives composed with the brand-system
 * layout (BrandPage, Section, SectionHeader, Surface). Not linked from the site.
 */
export const MotionLabPage = () => {
  const progress = usePageProgress();
  const parallax = useParallax<HTMLDivElement>(80);
  const enabled = useMotionEnabled();
  return (
    <BrandPage>
      <motion.div
        aria-hidden
        style={{
          scaleX: progress,
          transformOrigin: "left",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "currentColor",
          zIndex: 50,
        }}
      />
      <Section
        name="hero"
        position="relative"
        overflow="hidden"
        minH="70vh"
        justify="center"
      >
        <AmbientField />
        <Box position="relative">
          <BrandText variant="bodyMd">
            Motion lab · {enabled ? "motion on" : "reduced motion"}
          </BrandText>
          <RevealText text="Motion that earns its place" as="h1" immediate />
        </Box>
      </Section>

      <Section name="cards" rule gap="48px">
        <RevealGroup>
          <RevealItem>
            <SectionHeader
              eyebrow="Scroll group"
              title="Staggered on the brand Section"
              body="RevealGroup observes its parent Section and staggers the items; no extra layout element."
            />
          </RevealItem>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap="24px">
            {CARDS.map(([title, body]) => (
              <RevealItem key={title} style={{ height: "100%" }}>
                <Surface
                  tone="white"
                  elevation="raised"
                  p="24px"
                  gap="8px"
                  h="full"
                >
                  <BrandText variant="bodyMd">{title}</BrandText>
                  <BrandText variant="bodyMd">{body}</BrandText>
                </Surface>
              </RevealItem>
            ))}
          </SimpleGrid>
        </RevealGroup>
      </Section>

      <Section name="hover" rule gap="32px">
        <RevealGroup>
          <RevealItem>
            <SectionHeader
              eyebrow="Interactions"
              title="Hover and nav micro-interactions"
            />
          </RevealItem>
          <RevealItem>
            <Box display="flex" gap="32px" flexWrap="wrap" alignItems="center">
              <UnderlineLink href="#lab" id="lab-link">
                Underline link
              </UnderlineLink>
              <Magnetic>
                <button
                  type="button"
                  id="lab-magnetic"
                  style={{
                    padding: "14px 28px",
                    border: "1px solid currentColor",
                    borderRadius: 4,
                  }}
                >
                  Magnetic button
                </button>
              </Magnetic>
              <HoverLift
                id="lab-lift"
                style={{
                  padding: 24,
                  border: "1px solid currentColor",
                  borderRadius: 4,
                }}
              >
                Hover lift card
              </HoverLift>
            </Box>
          </RevealItem>
        </RevealGroup>
      </Section>

      <Section name="parallax" rule gap="32px">
        <RevealGroup>
          <RevealItem>
            <SectionHeader eyebrow="Parallax" title="Scroll-linked drift" />
          </RevealItem>
          <RevealItem>
            <Surface tone="subtle" h="320px" position="relative">
              <motion.div
                ref={parallax.ref}
                style={{
                  y: parallax.y,
                  position: "absolute",
                  inset: "-80px 0",
                }}
              >
                <AmbientField lines={10} />
              </motion.div>
            </Surface>
          </RevealItem>
        </RevealGroup>
      </Section>
      <Box h="240px" />
    </BrandPage>
  );
};
