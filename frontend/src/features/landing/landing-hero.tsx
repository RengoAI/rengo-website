import {
  Button,
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { CONTACT_HREF } from "@/components/site/site-constants";
import { type ConfluencePalette } from "@/components/site/canvas/confluence";
import { grainLayer } from "@/components/site/canvas/grain";
import { createStreams } from "@/components/site/canvas/streams";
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

/** The dark hero's gradient: near-black, cooling to blue. */
export const HERO_GRADIENT =
  "linear-gradient(180deg, #12161c 0%, #10141e 82.465%)";

/** The hero's ground: its gradient under a 7% grain. */
export const HERO_BG = `${grainLayer(7)}, ${HERO_GRADIENT}`;

/**
 * The hero's spiral, the Hero lab's v5: the field spiralling into one grid
 * channel `streamPx` wide, formed `channelAt` across the hero, its dots
 * turning `spiral` times as they settle.
 */
export const HERO_SPIRAL = { channelAt: 0.85, streamPx: 40, spiral: 1.1 };

/**
 * The spiral's dots: a saturated Rengo blue far, near-white near, and a
 * pale sky blue where the channel forms.
 */
export const HERO_SPIRAL_PALETTE: ConfluencePalette = {
  far: "#195bb8",
  near: "#dfeafb",
  glow: "#b1c8ec",
};

/** The hero's field: one channel, 4px between its dots, settling gently. */
export const spiralField = (spiral: typeof HERO_SPIRAL): FieldFactory => {
  const config = {
    streams: 1,
    gapPx: 4,
    // A longer run in than the parallel streams', so the turn is gentle.
    settleSpan: 0.42,
    ...spiral,
  };
  return (canvas, colours) => createStreams(canvas, colours, config);
};

export const HERO_FIELD = spiralField(HERO_SPIRAL);

/** The light hero's ground: a flat light grey. */
export const HERO_LIGHT_BG = "#F7F7F7";

/**
 * The light hero's dots: pale blue far, Rengo blue near, and a deep navy
 * where the channel forms, so the dots read on the grey.
 */
export const HERO_LIGHT_PALETTE: ConfluencePalette = {
  far: "#9db0c9",
  near: "#4a6a96",
  glow: "#1f3a5f",
};

/** The hero's look: light copy over a dark ground, or dark over light. */
export type HeroLook = "dark" | "light";

/**
 * Geist Light at 48px with -1px tracking from desktop up, as in the Brand
 * Drafts hero (Figma 421:2660); Header 3 on phones and tablets.
 */
const TITLE_TYPE = {
  ...responsiveType({ base: "h3" }, "dark"),
  fontWeight: 300,
  fontSize: { base: "36px", lg: "48px" },
  lineHeight: { base: "38px", lg: "1.05" },
  letterSpacing: { base: "-0.44px", lg: "-1px" },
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
  palette = HERO_SPIRAL_PALETTE,
  field = HERO_FIELD,
  look = "dark",
}: {
  /** The hero's ground, any CSS background image. */
  background?: string;
  /** The particle field's colours; the spiral's blues by default. */
  palette?: ConfluencePalette;
  /** Another particle field in place of the spiral. */
  field?: FieldFactory;
  /** Light copy over a dark ground (the default), or dark over light. */
  look?: HeroLook;
} = {}) => {
  const fade = useScrollFade<HTMLDivElement>();
  const light = look === "light";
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
        color={light ? brandSemantic["primary-text"] : c.neutral.paper}
      >
        {/*
         * The Brand Drafts hero (Figma 421:2660) on the 12-column grid: the
         * title 3–7, the lede and button 8–10 set right, both from the
         * row's top. Stacked and set left below desktop.
         */}
        <Grid12 alignItems="start" rowGap={brandSpace.gap.md}>
          <GridCol
            start={{ base: 1, lg: 3 }}
            span={{ base: "full", md: 6, lg: 5 }}
          >
            <RevealBlock immediate>
              <Text as="h1" {...TITLE_TYPE}>
                Accelerating enterprise transformation through AI
              </Text>
            </RevealBlock>
          </GridCol>
          <GridCol
            start={{ base: 1, lg: 8 }}
            span={{ base: "full", md: 6, lg: 3 }}
          >
            <RevealBlock immediate delay={0.4}>
              <Stack
                gap="20px"
                py={{ lg: "6px" }}
                align={{ base: "flex-start", lg: "flex-end" }}
              >
                <Text
                  {...brandTypeStyle("bodyMd", light ? "light" : "dark")}
                  fontWeight={300}
                  fontSize="16px"
                  lineHeight="1.25"
                  letterSpacing="0"
                  color={
                    light ? brandSemantic["secondary-text"] : c.neutral.slate
                  }
                  textAlign={{ base: "left", lg: "right" }}
                  maxW="232px"
                >
                  Rengo helps organizations realize the full potential of AI
                </Text>
                <Flex gap="12px" wrap="wrap">
                  <Magnetic>
                    <Button
                      variant={light ? "primary" : "secondary"}
                      size="sm"
                      href={CONTACT_HREF}
                    >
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
