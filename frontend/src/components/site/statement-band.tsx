import { drawLight, lightTint } from "@/components/site/canvas/luminous-dot";
import { DISPLAY_TYPE } from "@/components/site/site-styles";
import { Section } from "@/components/layout/section";
import {
  dotScale,
  heroDotColor,
  siteDotAt,
  DOT_FLECK,
} from "@/components/site/canvas/hero-dots";
import {
  LightField,
  type LightFieldVariant,
} from "@/components/site/light-field";
import { INK_BG, FEATURE_BAND_MIN_H } from "@/components/site/site-constants";
import { TESTIMONIAL_WASHES } from "@/components/site/split-card";
import { useScrollFrame } from "@/shared/hooks/use-scroll-frame";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { responsiveType } from "@/brand-system";
import { Box, Text } from "@chakra-ui/react";
import React from "react";

/** A word's opacity before the scroll reaches it. */
const UNLIT = 0.16;

/**
 * How far the reveal has run, 0 to 1, from where the line itself sits: it
 * starts as the line comes on screen (its middle 85% of the way down) and
 * finishes as it passes a little above the middle (40%), over nearly half
 * a screen of scrolling so the words fill at a reading pace; or, for a band
 * near the page's end that can't scroll that far, once the page is
 * scrolled to the bottom. So it all plays while the line is in view.
 */
const revealProgress = (line: DOMRect) => {
  const vh = window.innerHeight;
  const mid = line.top + line.height / 2;
  const start = vh * 0.85;
  const maxScroll = document.documentElement.scrollHeight - vh;
  const midAtBottom = mid - (maxScroll - window.scrollY);
  const end = Math.min(Math.max(vh * 0.4, midAtBottom), start - 1);
  return Math.min(Math.max((start - mid) / (start - end), 0), 1);
};

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Grid spacing of the dots, px: 1.5 × the /solutions grid's 16.8px, so
 * the settled field stays calm around one line. */
const DOT_GAP = 25.2;
/** How far a settled dot may sit off its grid point, as a share of the
 * spacing: the field ends ordered but loose, keeping a little of the
 * scatter's movement rather than locking into a rigid lattice. */
const DOT_JITTER = 0.22;
/** Share of dots in the fleck colour (DOT_FLECK). */
const ACCENT_SHARE = 0.08;

type Dot = {
  x: number;
  y: number;
  sx: number;
  sy: number;
  delay: number;
  color: string;
  depth: number;
  tint: number;
};

/**
 * Dots behind the statement: scattered at rest, pulled into an even grid as
 * `progress` goes from 0 to 1, each a little after the last so the grid
 * settles rather than snaps. Faded out behind the type.
 */
const OrderingDots: React.FC<{
  progress: React.MutableRefObject<number>;
  tick: number;
  /** Furthest the dots settle, 0 to 1: under 1, they stop part-way. */
  rest: number;
  /** Share of the grid's dots drawn, 0 to 1. */
  share: number;
  luminous: boolean;
}> = ({ progress, tick, rest, share, luminous }) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const dots = React.useRef<Dot[]>([]);
  const size = React.useRef({ w: 0, h: 0 });

  const draw = React.useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { w, h } = size.current;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const half = siteDotAt(dotScale(w)) / 2;
    const p = Math.min(progress.current, rest);
    for (const d of dots.current) {
      const t = smoothstep(
        Math.min(Math.max((p - d.delay) / (1 - d.delay), 0), 1),
      );
      if (luminous) {
        drawLight(
          ctx,
          d.sx + (d.x - d.sx) * t,
          d.sy + (d.y - d.sy) * t,
          half * (0.52 + 1.72 * d.depth),
          d.tint,
          0.42 + 0.58 * d.depth,
        );
        continue;
      }
      ctx.fillStyle = d.color;
      ctx.fillRect(
        d.sx + (d.x - d.sx) * t - half,
        d.sy + (d.y - d.sy) * t - half,
        half * 2,
        half * 2,
      );
    }
    ctx.globalAlpha = 1;
  }, [progress, rest, luminous]);

  // Lay the grid out to the canvas's size, each dot with a random start.
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const layout = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      size.current = { w, h };
      const cols = Math.floor(w / DOT_GAP);
      const rows = Math.floor(h / DOT_GAP);
      const ox = (w - (cols - 1) * DOT_GAP) / 2;
      const oy = (h - (rows - 1) * DOT_GAP) / 2;
      const next: Dot[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > share) continue;
          next.push({
            x: ox + (c + (Math.random() - 0.5) * 2 * DOT_JITTER) * DOT_GAP,
            y: oy + (r + (Math.random() - 0.5) * 2 * DOT_JITTER) * DOT_GAP,
            sx: Math.random() * w,
            sy: Math.random() * h,
            delay: Math.random() * 0.35,
            depth: Math.random() ** 5,
            tint: lightTint(Math.random()),
            // The hero's palette, with its flecks.
            color: Math.random() < ACCENT_SHARE ? DOT_FLECK : heroDotColor(),
          });
        }
      }
      dots.current = next;
      draw();
    };
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [draw, share]);

  // Redraw whenever the band's progress moves.
  React.useEffect(draw, [draw, tick]);

  return (
    <Box
      as="canvas"
      ref={canvasRef}
      aria-hidden
      position="absolute"
      inset={0}
      w="full"
      h="full"
      pointerEvents="none"
      opacity={luminous ? 0.87 : 1}
      // Clear behind the statement and thinning out toward it, so the dots
      // gather at the band's edges and never touch the type.
      css={{
        maskImage:
          "radial-gradient(ellipse 60% 55% at 50% 50%, transparent 30%, black 100%)",
        ...(luminous && {
          maskImage:
            "radial-gradient(ellipse 60% 60% at center, transparent 35%, black 90%), linear-gradient(black 68%, transparent)",
          maskComposite: "intersect",
        }),
      }}
    />
  );
};

/** Sparse fallback for heroes without WebGL. */
export const StillDots = () => {
  const progress = React.useRef(0.55);
  return (
    <OrderingDots progress={progress} tick={0} rest={1} share={0.88} luminous />
  );
};

/**
 * A one-line moment: the display serif, centred in a band most of a screen
 * tall, the line in two halves, the second on its own line from
 * tablets up. As the band scrolls in, its words fill in from faint to
 * full, the second half last, while a field of scattered dots behind it
 * settles into a loose grid: information being put in order. Anything
 * passed as children (a button) sits under the line. Reduced motion shows
 * the line, and the grid, at rest.
 *
 * The landing opens on one (the problem) and closes on one (the call), so
 * the two read as a pair.
 */
export const StatementBand: React.FC<{
  /** The plain first half. */
  lead: string;
  /** The second half, highlighted on the wash. */
  point: string;
  /**
   * Run the second half on inline and balance the whole line, at most this
   * wide from tablets up, for a long statement whose halves would otherwise
   * set as uneven rows.
   */
  measure?: string;
  /** The heading's id, for a band labelled by it. */
  id?: string;
  /** The dark close shares its ground with the footer. */
  tone?: "wash" | "dark";
  /** Supply static artwork and show the full statement without a scroll reveal. */
  staticBackground?: React.ReactElement;
  /**
   * How far the dots settle as the band scrolls in, 0 to 1, and the share
   * of them drawn. Below 1, the field stops part-way, loose rather than a
   * grid, and thinner.
   */
  dots?: { rest?: number; share?: number };
  /**
   * Light instead of dots: a LightField variant filling the band, fading
   * in as the words fill.
   */
  light?: LightFieldVariant;
  /**
   * A sentence under the line, in body type: the line is the tagline, this
   * describes it. With one, the line stays on one row from tablets up
   * instead of breaking before the second half.
   */
  description?: string;
  /**
   * Dissolve the light into the page at the band's top and bottom, so it
   * runs on from the section above and into the one below with no edge.
   */
  fade?: boolean;
  /** The band's minimum height; the shared feature height by default. */
  minH?: string | Record<string, string>;
  /** The line's typeface and weight, in place of the display type's. */
  titleFont?: { fontFamily: string; fontWeight: number };
  children?: React.ReactNode;
}> = ({
  lead,
  point,
  measure,
  id,
  tone = "wash",
  staticBackground,
  dots,
  light,
  description,
  fade,
  minH = FEATURE_BAND_MIN_H,
  titleFont,
  children,
}) => {
  // The line, whose place on screen drives the reveal.
  const ref = React.useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();
  const animated = staticBackground === undefined && !reduced;
  const progress = React.useRef(animated ? 0 : 1);
  // Re-renders only when the progress moves, to restyle the words.
  const [tick, setTick] = React.useState(0);

  const update = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const next = revealProgress(el.getBoundingClientRect());
    if (Math.abs(next - progress.current) > 0.001) {
      progress.current = next;
      setTick((t) => t + 1);
    }
  }, []);
  useScrollFrame(animated ? update : null);
  React.useEffect(() => {
    if (!animated) {
      progress.current = 1;
      setTick((t) => t + 1);
    }
  }, [animated]);

  const words = [
    ...lead.split(" ").map((w) => ({ w, blue: false })),
    ...point.split(" ").map((w) => ({ w, blue: true })),
  ];
  // Each word fills over its own slice of the scroll, overlapping the next.
  const lit = (i: number) => {
    if (!animated) return 1;
    // Done by 90% of the scroll, so the last word lands at full strength.
    const p = Math.min(progress.current / 0.9, 1);
    const t = p * (words.length + 2) - i;
    return UNLIT + (1 - UNLIT) * Math.min(Math.max(t / 3, 0), 1);
  };
  const leadCount = lead.split(" ").length;

  return (
    <Section
      data-nav-dark={!fade && tone === "dark" ? "" : undefined}
      position="relative"
      overflow="hidden"
      {...(fade
        ? // The page's own ground, which the light dissolves into.
          { bg: "site.bg.page", bgImage: "none" }
        : tone === "dark"
          ? { bg: INK_BG, bgImage: "none" }
          : TESTIMONIAL_WASHES.mid)}
      // Most of a screen, not all of it.
      minH={minH}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap="28px"
      aria-labelledby={id}
    >
      {staticBackground ? (
        staticBackground
      ) : light ? (
        <LightField
          variant={light}
          position="absolute"
          inset={0}
          // From a faint glow to full as the words fill.
          style={{ opacity: 0.3 + 0.7 * progress.current }}
          css={
            fade
              ? {
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 22%, black 58%, transparent 100%)",
                }
              : undefined
          }
        />
      ) : (
        <OrderingDots
          luminous={tone === "dark"}
          progress={progress}
          tick={tick}
          rest={dots?.rest ?? 1}
          share={dots?.share ?? 1}
        />
      )}
      <Text
        ref={ref}
        as="h2"
        id={id}
        position="relative"
        {...DISPLAY_TYPE}
        // A step over the section headings: Display 4 to Display 1 on
        // dark, Display 4 to Display 2 on light.
        {...responsiveType(
          tone === "dark"
            ? { base: "d4", md: "d2", lg: "d1" }
            : { base: "d4", md: "d3", lg: "d2" },
          tone === "dark" ? "dark" : "light",
        )}
        {...titleFont}
        color={tone === "dark" ? "white" : "site.fg.heading"}
        textAlign="center"
        textWrap="balance"
        maxW={measure ? { md: measure } : undefined}
        aria-label={`${lead} ${point}`}
      >
        {words.slice(0, leadCount).map(({ w }, i) => (
          <Box as="span" key={i} aria-hidden style={{ opacity: lit(i) }}>
            {w}{" "}
          </Box>
        ))}
        {/* Its own line from tablets up: the statement in two halves.
          Inline when a description follows, so the tagline reads as one
          sentence. */}
        <Box
          as="span"
          display={description || measure ? undefined : { md: "block" }}
          color={tone === "dark" ? "inherit" : "site.highlight"}
        >
          {words.slice(leadCount).map(({ w }, j) => (
            <Box
              as="span"
              key={j}
              aria-hidden
              style={{ opacity: lit(leadCount + j) }}
            >
              {w}
              {j < words.length - leadCount - 1 ? " " : ""}
            </Box>
          ))}
        </Box>
      </Text>
      {description && (
        <Text
          position="relative"
          textStyle="body.md"
          color="site.fg"
          textAlign="center"
          maxW="480px"
          textWrap="balance"
          // Fills in last, after the line's final word.
          style={{ opacity: lit(words.length) }}
        >
          {description}
        </Text>
      )}
      {children && (
        <Box position="relative" zIndex={1}>
          {children}
        </Box>
      )}
    </Section>
  );
};
