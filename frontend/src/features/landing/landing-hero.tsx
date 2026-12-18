import {
  Button,
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  responsiveType,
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
import { useMotionEnabled, useScrollFade } from "@/motion";
import { Box, chakra } from "@chakra-ui/react";
import { motion } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";

import heroBandSvg from "./hero-band.svg?raw";

/** The dark hero's gradient: near-black, cooling to blue. */
const HERO_GRADIENT = "linear-gradient(180deg, #12161c 0%, #10141e 82.465%)";

/** The particle heroes' ground: their gradient under a 7% grain. */
const HERO_BG = `${grainLayer(7)}, ${HERO_GRADIENT}`;

/** The homepage hero's ground: the v6 frame's #0a1320, darker than ink, under a 7% grain. */
const HERO_BAND_BG = `${grainLayer(7)}, linear-gradient(#0a1320, #0a1320)`;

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
type HeroLook = "dark" | "light";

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

/** The lede's leading (Body MD's), which also lifts its column one line. */
const LEDE_LINE_H = 22;

/**
 * The hero fills the viewport (100svh, 100vh where svh is unsupported); the
 * fixed nav lies over it. Below this it stops shrinking and the page
 * scrolls, so the copy never runs into the nav.
 */
const HERO_MIN_H = { base: "520px", lg: "560px" };

const MotionFlex = chakra(motion.div);

/** How far the gradient's stops spread outward at the band's largest. */
const BAND_SPREAD = 1.5;
/** The furthest a stop may reach, short of the rim at 1. */
const BAND_STOP_MAX = 0.97;
/**
 * The least room between neighbouring stops (share of the radius), so each
 * colour always fades into the next; closer, the dark rim meets the slate band
 * as a hard edge, a black line across the band's ends.
 */
const BAND_STOP_GAP = 0.16;
/** How much wider the band is at its largest; it mostly grows taller. */
const BAND_WIDEN = 0.15;
/** The band's largest size, as a multiple of its resting height (a cap). */
const BAND_PEAK = 2;
/** One pulse of the colour bands, and how far each swells (share of offset). */
const BAND_PULSE_S = 4.5;
const BAND_PULSE_AMP = 0.22;
/** The wait, once the hero is in view, before the loop runs (or resumes). */
const BAND_START_DELAY_MS = 2000;
/**
 * At rest the ice-blue core enlarges by `BAND_CORE_GROW` and circles inside
 * the band once every `BAND_ORBIT_S`, on an ellipse of `BAND_ORBIT_RX/RY`
 * canvas units around the gradient's centre. It fades in over
 * `BAND_IDLE_IN_S` once the hero is first seen, and fades out as the band
 * grows.
 */
const BAND_CORE_GROW = 0.6;
const BAND_ORBIT_S = 6;
const BAND_ORBIT_RX = 220;
const BAND_ORBIT_RY = 34;
const BAND_IDLE_IN_S = 1.2;

/** Smoothstep: a gentle start and a gentle arrival. */
const easeInOut = (x: number) => x * x * (3 - 2 * x);

/**
 * The return from the peak: a hard first fifth (45% of the way, slowing as
 * it goes) that hands over, at the same speed, to a steady linear glide for
 * the rest. Solved so position and slope meet at x = 0.2.
 */
const shrinkBack = (x: number) =>
  x < 0.2 ? 3.8125 * x - 7.8125 * x * x : 0.45 + 0.6875 * (x - 0.2);

/**
 * The loop, as the band's size (1 = rest) over time: grow, ease back 20%,
 * grow, ease back 10%, grow to `BAND_PEAK`, shrink back to rest, rest.
 */
const BAND_LOOP: { to: number; s: number; ease: (x: number) => number }[] = [
  { to: 1.5, s: 3.2, ease: easeInOut },
  { to: 1.5 * 0.8, s: 1.6, ease: easeInOut },
  { to: 1.8, s: 3.2, ease: easeInOut },
  { to: 1.8 * 0.9, s: 1.4, ease: easeInOut },
  { to: BAND_PEAK, s: 3.6, ease: easeInOut },
  { to: 1, s: 5, ease: shrinkBack },
  { to: 1, s: 2, ease: easeInOut },
];
const BAND_LOOP_S = BAND_LOOP.reduce((sum, k) => sum + k.s, 0);

/** The band's size `t` seconds into the loop. */
const bandSizeAt = (t: number) => {
  let from = 1;
  let at = t % BAND_LOOP_S;
  for (const k of BAND_LOOP) {
    if (at < k.s) return from + (k.to - from) * k.ease(at / k.s);
    at -= k.s;
    from = k.to;
  }
  return 1;
};

/**
 * Moves the band while the hero is in view, pausing where it is when it
 * leaves. At rest its ice-blue core is enlarged and circles inside it. The
 * loop (`BAND_LOOP`) starts `BAND_START_DELAY_MS` after the hero comes into
 * view. As the band grows (mostly in height) its gradient's stops spread
 * outward and its colour bands pulse, each a step behind the one inside it,
 * both strongest at the peak, while the resting motion fades out. Never runs
 * when motion is reduced.
 */
const useBandMotion = (
  box: RefObject<HTMLDivElement | null>,
  motionOn: boolean,
) => {
  useEffect(() => {
    const node = box.current;
    const hero = node?.parentElement;
    const stops = node ? [...node.querySelectorAll("stop")] : [];
    if (!node || !hero || !stops.length || !motionOn) return;
    const base = stops.map((s) => Number(s.getAttribute("offset")));
    const gradient = node.querySelector("radialGradient");
    const matrix = gradient
      ?.getAttribute("gradientTransform")
      ?.match(/-?[\d.]+/g)
      ?.map(Number);
    if (!gradient || !matrix || matrix.length !== 6) return;
    const [ma, mb, mc, md, cx, cy] = matrix;
    // The band grows inside the SVG, not by stretching its box: the ellipse
    // scales about its centre and the blur widens with it, while the grain
    // is drawn afresh at its own size. A CSS scale would stretch the drawn
    // blur and grain, which smear into vertical streaks as it grows.
    const ellipse = node.querySelector("ellipse");
    const blur = node.querySelector<SVGElement>(
      "feGaussianBlur[result^=effect2]",
    );
    if (!ellipse || !blur) return;
    const ex = Number(ellipse.getAttribute("cx"));
    const ey = Number(ellipse.getAttribute("cy"));
    const blurBase = Number(blur.getAttribute("stdDeviation"));

    const apply = (
      size: number,
      loopT: number,
      idleT: number,
      idle: number,
    ) => {
      const g = (size - 1) / (BAND_PEAK - 1);
      const sx = 1 + BAND_WIDEN * g;
      ellipse.setAttribute(
        "transform",
        `translate(${ex} ${ey}) scale(${sx} ${size}) translate(${-ex} ${-ey})`,
      );
      blur.setAttribute("stdDeviation", `${blurBase * sx} ${blurBase * size}`);
      // The resting motion's weight: full at rest, gone as the band grows.
      const rest = idle * (1 - Math.min(1, g * 3));
      const turn = (idleT / BAND_ORBIT_S) * 2 * Math.PI;
      const ox = cx + BAND_ORBIT_RX * rest * Math.cos(turn);
      const oy = cy + BAND_ORBIT_RY * rest * Math.sin(turn);
      gradient.setAttribute(
        "gradientTransform",
        `matrix(${ma} ${mb} ${mc} ${md} ${ox} ${oy})`,
      );
      const offsets = stops.map((_, i) => {
        if (base[i] >= 1) return base[i];
        const spread = Math.min(base[i] * BAND_SPREAD, BAND_STOP_MAX);
        const core = i === 0 ? 1 + BAND_CORE_GROW * rest : 1;
        const at = (base[i] + (spread - base[i]) * g) * core;
        const swell =
          1 +
          BAND_PULSE_AMP *
            g *
            Math.sin((loopT / BAND_PULSE_S) * 2 * Math.PI - i * 0.9);
        return at * swell;
      });
      // Each band keeps BAND_STOP_GAP inside the one after it (the rim stays
      // at 1), then BAND_STOP_GAP outside the one before it.
      for (let i = offsets.length - 2; i >= 0; i--) {
        offsets[i] = Math.min(offsets[i], offsets[i + 1] - BAND_STOP_GAP);
      }
      offsets.forEach((offset, i) => {
        const at =
          i === 0 ? Math.max(offset, 0) : Math.max(offset, offsets[i - 1]);
        offsets[i] = at;
        stops[i].setAttribute("offset", String(at));
      });
    };

    /** Loop time, which waits out the start delay; and resting time. */
    let loopT = 0;
    let idleT = 0;
    let idle = 0;
    let waitUntil = 0;
    let last = 0;
    let frame = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      idleT += dt;
      idle = Math.min(1, idle + dt / BAND_IDLE_IN_S);
      if (now >= waitUntil) loopT += dt;
      apply(bandSizeAt(loopT), loopT, idleT, easeInOut(idle));
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        stop();
        if (entry.isIntersecting) {
          waitUntil = performance.now() + BAND_START_DELAY_MS;
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 },
    );
    seen.observe(hero);
    return () => {
      seen.disconnect();
      stop();
      stops.forEach((s, i) => s.setAttribute("offset", String(base[i])));
      gradient.setAttribute(
        "gradientTransform",
        `matrix(${ma} ${mb} ${mc} ${md} ${cx} ${cy})`,
      );
      ellipse.removeAttribute("transform");
      blur.setAttribute("stdDeviation", String(blurBase));
    };
  }, [box, motionOn]);
};

/**
 * The v6 hero's band of light: one blurred, grained ellipse, sky blue to teal
 * fading to slate leftward, lightening the ground. From desktop up it sits as
 * in the 1446 × 849 frame (Figma 521:7326): its 2909 × 196 ellipse centred
 * 522.5px right of the middle and 352px down, 41.5% of the frame (the SVG
 * carries its 32px blur's margin, 3133 × 420). Smaller and nearer the middle
 * below that, so its bright end stays on screen. In view, it loops through
 * growing, spreading and pulsing (`useBandMotion`).
 */
const LightBand = () => {
  const ref = useRef<HTMLDivElement>(null);
  useBandMotion(ref, useMotionEnabled());
  return (
    <chakra.div
      ref={ref}
      aria-hidden
      position="absolute"
      // Each step keeps the band where the 2989 × 276 canvas put it: the
      // canvas grew by 72 units a side, scaled as the band is at that width.
      w={{ base: "1572px", md: "2306px", lg: "3133px" }}
      h={{ base: "277px", md: "347px", lg: "420px" }}
      left={{
        base: "calc(50% + 120px)",
        md: "calc(50% + 330px)",
        lg: "calc(50% + 522.5px)",
      }}
      top={{
        base: "calc(18% - 47.5px)",
        md: "calc(18% - 59.5px)",
        lg: "calc(41.46% - 210px)",
      }}
      transform="translateX(-50%)"
      mixBlendMode="lighten"
      pointerEvents="none"
      // Inline, not an <img>, so useBandMotion can move its ellipse, blur
      // and gradient.
      dangerouslySetInnerHTML={{ __html: heroBandSvg }}
    />
  );
};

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
                {...brandTypeStyle("bodyMd", light ? "light" : "dark")}
                lineHeight={`${LEDE_LINE_H}px`}
                fontWeight={300}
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
              {/* Figma 515:7178's 40px height and 6px radius, between the
                  DS's md and lg heights; 20px narrower than its 170px. */}
              <Button
                variant={light ? "primary" : "secondary"}
                size="md"
                h="40px"
                w="150px"
                rounded="6px"
                arrow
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
