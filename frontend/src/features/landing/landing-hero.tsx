import {
  Button,
  brandColor as c,
  BrandText,
  brandSpace,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { CONTACT_HREF } from "@/components/site/site-constants";
import { type ConfluencePalette } from "@/components/site/canvas/confluence";
import {
  ConfluenceField,
  type FieldFactory,
} from "@/components/site/confluence-field";
import { Text } from "@/features/brand-site/shared";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Magnetic, useScrollFade } from "@/motion";
import { chakra, Flex, Stack } from "@chakra-ui/react";
import { motion } from "motion/react";

import { responsiveType } from "./landing-type";

/** The dark hero's ground: near-black, cooling to blue. */
export const HERO_BG = "linear-gradient(180deg, #12161c 0%, #10141e 82.465%)";

/** Geist Header 1, Header 3 on phones, at 300. */
const TITLE_TYPE = {
  ...responsiveType({ base: "h3", lg: "h1" }, "dark"),
  fontWeight: 300,
};

/**
 * The hero fills the viewport (100svh, 100vh where svh is unsupported); the
 * fixed nav lies over it. Below this it stops shrinking and the page
 * scrolls, so the copy never runs into the nav.
 */
const HERO_MIN_H = { base: "520px", lg: "560px" };

const MotionFlex = chakra(motion.div);

/**
 * The dark hero, with the confluence particle field: the copy along the bottom, the
 * title left and the lede and button right; stacked on phones. Only the copy
 * fades: in on load, and out, lifting, as the hero scrolls off.
 */
export const LandingHero = ({
  background = HERO_BG,
  palette,
  field,
}: {
  /** The hero's ground, any CSS background image. */
  background?: string;
  /** The particle field's colours; the hero's blues by default. */
  palette?: ConfluencePalette;
  /** Another particle field in place of the confluence. */
  field?: FieldFactory;
} = {}) => {
  const fade = useScrollFade<HTMLDivElement>();
  return (
    <Section
      ref={fade.ref}
      name="hero"
      pad="none"
      gutter="none"
      position="relative"
      css={{
        height: "100vh",
        "@supports (height: 100svh)": { height: "100svh" },
      }}
      minH={HERO_MIN_H}
      overflow="hidden"
      isolation="isolate"
      bgImage={background}
    >
      {/* The confluence field: its own canvas, above the copy. */}
      <ConfluenceField palette={palette} create={field} />
      <MotionFlex
        data-motion-part="hero-content"
        style={{ opacity: fade.opacity, y: fade.y }}
        position="relative"
        display="flex"
        flex="1"
        flexDirection="column"
        justifyContent="flex-end"
        pt="136px"
        pb={{ base: "56px", lg: "94px" }}
        px={brandSpace.margin}
        color={c.neutral.paper}
      >
        {/* Title 1–5 / 1–6 / 1–4; lede and button 9–12 / 1–6 / 1–4. */}
        <Grid12 alignItems="end" rowGap={brandSpace.gap.md}>
          <GridCol span={{ base: "full", md: 6, lg: 5 }}>
            <RevealBlock immediate>
              <Text as="h1" {...TITLE_TYPE} pb={{ lg: "11px" }}>
                Accelerating enterprise transformation through AI
              </Text>
            </RevealBlock>
          </GridCol>
          <GridCol
            start={{ base: 1, lg: 9 }}
            span={{ base: "full", md: 6, lg: 4 }}
          >
            <RevealBlock immediate delay={0.4}>
              <Stack gap={brandSpace.gap.lg} align="flex-start">
                <BrandText
                  variant="lead"
                  tone="dark"
                  color={c.neutral.paper}
                  css={{ textWrap: "balance" }}
                >
                  Rengo helps organizations realize the full potential of AI
                </BrandText>
                <Flex gap="12px" wrap="wrap">
                  <Magnetic>
                    <Button variant="secondary" size="sm" href={CONTACT_HREF}>
                      Book a call
                    </Button>
                  </Magnetic>
                </Flex>
              </Stack>
            </RevealBlock>
          </GridCol>
        </Grid12>
      </MotionFlex>
    </Section>
  );
};
