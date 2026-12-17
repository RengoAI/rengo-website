import {
  Button,
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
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
import { useScrollFade } from "@/motion";
import { Box, chakra } from "@chakra-ui/react";
import { motion } from "motion/react";

import { responsiveType } from "./landing-type";

/** The dark hero's gradient: near-black, cooling to blue. */
export const HERO_GRADIENT =
  "linear-gradient(180deg, #12161c 0%, #10141e 82.465%)";

/** The particle heroes' ground: their gradient under a 7% grain. */
export const HERO_BG = `${grainLayer(7)}, ${HERO_GRADIENT}`;

/** The homepage hero's ground: the v6 frame's #0a1320, darker than ink, under a 7% grain. */
export const HERO_BAND_BG = `${grainLayer(7)}, linear-gradient(#0a1320, #0a1320)`;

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
 * GT Canon Light, stepping from Display 3 on phones to Display 1, then up to
 * 60px on desktop, a step past the display scale, at the scale's -2%
 * tracking.
 */
const TITLE_SCALE = responsiveType({ base: "d3", md: "d2", lg: "d1" }, "dark");
const TITLE_TYPE = {
  ...TITLE_SCALE,
  fontSize: { ...TITLE_SCALE.fontSize, lg: "60px" },
  lineHeight: { ...TITLE_SCALE.lineHeight, lg: "1" },
  letterSpacing: { ...TITLE_SCALE.letterSpacing, lg: "-0.02em" },
};

/** The lede's leading, tighter than Body LG's. */
const LEDE_LINE_H = 22;

/**
 * The hero fills the viewport (100svh, 100vh where svh is unsupported); the
 * fixed nav lies over it. Below this it stops shrinking and the page
 * scrolls, so the copy never runs into the nav.
 */
const HERO_MIN_H = { base: "520px", lg: "560px" };

const MotionFlex = chakra(motion.div);

/**
 * The v6 hero's band of light: one blurred, grained ellipse, sky blue to teal
 * fading to slate leftward, lightening the ground. From desktop up it sits as
 * in the 1446 × 849 frame (Figma 521:7326): its 2909 × 196 ellipse centred
 * 522.5px right of the middle and 352px down, 41.5% of the frame (the SVG
 * carries its blur's margin, 2989 × 276). Smaller and nearer the middle
 * below that, so its bright end stays on screen.
 */
const LightBand = () => (
  <chakra.img
    src="/img/rebrand/home/hero-band.svg"
    alt=""
    aria-hidden
    position="absolute"
    maxW="none"
    w={{ base: "1500px", md: "2200px", lg: "2989px" }}
    h={{ base: "182px", md: "228px", lg: "276px" }}
    left={{
      base: "calc(50% + 120px)",
      md: "calc(50% + 330px)",
      lg: "calc(50% + 522.5px)",
    }}
    top={{ base: "18%", lg: "calc(41.46% - 138px)" }}
    transform="translateX(-50%)"
    mixBlendMode="lighten"
    pointerEvents="none"
  />
);

/**
 * The dark hero: the v6 band of light by default, or a confluence particle
 * field when one is given (the Hero lab's). The copy runs along the bottom,
 * the title left and the lede and button right; stacked on phones. Only the
 * copy fades: in on load, and out, lifting, as the hero scrolls off.
 */
export const LandingHero = ({
  background,
  palette = HERO_SPIRAL_PALETTE,
  field,
  look = "dark",
}: {
  /** The hero's ground, any CSS background image. */
  background?: string;
  /** The particle field's colours; the spiral's blues by default. */
  palette?: ConfluencePalette;
  /** A particle field in place of the band of light. */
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
      bgImage={background ?? (field ? HERO_BG : HERO_BAND_BG)}
    >
      {field ? (
        // The confluence field: its own canvas, above the copy.
        <ConfluenceField palette={palette} create={field} />
      ) : (
        <LightBand />
      )}
      <MotionFlex
        data-motion-part="hero-content"
        style={{ opacity: fade.opacity, y: fade.y }}
        position="relative"
        display="flex"
        flex="1"
        flexDirection="column"
        justifyContent="flex-end"
        pt="136px"
        pb={{ base: "56px", lg: "111px" }}
        px={brandSpace.margin}
        color={light ? brandSemantic["primary-text"] : c.neutral.paper}
      >
        {/*
         * The v6 hero (Figma 521:7326) on its 16-column grid, 20px gutters:
         * the title set right across the first ten columns, so it ends at
         * the tenth's edge, and the lede and button set left 53px past it
         * (a 33px inset into the eleventh). The lede aligns on the
         * title's first baseline, then rises one of its lines, so its
         * second line sits on the title's first at any title size; the
         * button stands on the title's last. Stacked and set left below
         * desktop.
         */}
        <Box
          display={{ base: "flex", lg: "grid" }}
          flexDirection="column"
          gridTemplateColumns="repeat(16, minmax(0, 1fr))"
          columnGap="20px"
          rowGap={brandSpace.gap.md}
          alignItems={{ base: "start", lg: "baseline" }}
        >
          <Box
            gridColumn={{ lg: "1 / span 10" }}
            maxW={{ md: "640px", lg: "none" }}
          >
            <RevealBlock immediate>
              <Text
                as="h1"
                {...TITLE_TYPE}
                textAlign={{ lg: "right" }}
                css={{
                  textBoxTrim: "trim-end",
                  textBoxEdge: "text alphabetic",
                }}
              >
                Accelerating enterprise transformation with AI
              </Text>
            </RevealBlock>
          </Box>
          <Box
            gridColumn={{ lg: "11 / span 4" }}
            gridRow={{ lg: "1" }}
            pl={{ lg: "33px" }}
            position="relative"
            top={{ lg: `-${LEDE_LINE_H}px` }}
          >
            <RevealBlock immediate delay={0.4}>
              <Text
                {...brandTypeStyle("bodyLg", light ? "light" : "dark")}
                lineHeight={`${LEDE_LINE_H}px`}
                color={
                  light ? brandSemantic["secondary-text"] : c.neutral.slate
                }
                maxW="257px"
              >
                Rengo helps organizations realize the full potential of AI
              </Text>
            </RevealBlock>
          </Box>
          {/*
           * The button's foot on the title's last baseline: the title's box
           * ends at that baseline (text-box trim), and the button sits at
           * the row's end.
           */}
          <Box
            gridColumn={{ lg: "11 / span 4" }}
            gridRow={{ lg: "1" }}
            alignSelf={{ lg: "end" }}
            pl={{ lg: "33px" }}
          >
            <RevealBlock immediate delay={0.4}>
              {/* Figma 515:7178's size: 170 × 40 with a 6px radius, between
                  the DS's md and lg heights. */}
              <Button
                variant={light ? "primary" : "secondary"}
                size="md"
                h="40px"
                w="170px"
                rounded="6px"
                href={CONTACT_HREF}
              >
                Book a call
              </Button>
            </RevealBlock>
          </Box>
        </Box>
      </MotionFlex>
    </Section>
  );
};
