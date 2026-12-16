import { brandColor as c } from "@/brand-system";
import { Box, type BoxProps } from "@chakra-ui/react";
import type { ReactNode } from "react";

/**
 * Gradient thumbnails for "The work behind value creation", siblings of the
 * landing page's pillar graphics (the platform's panes, the AI services'
 * orbs): a dark gradient ground with blurred, layered gradient geometry.
 * Each fills its stage and runs in its own direction, and loosely suggests
 * its unit of work without drawing any UI. Sizes and positions are
 * percentages, so one drawing serves the desktop and phone stages alike.
 */

/** The ground: fills its stage, clips what runs off it. */
const Ground = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <Box position="absolute" inset="0" overflow="hidden" bgImage={bg} aria-hidden>
    {children}
  </Box>
);

/** One blurred layer of geometry. */
const Layer = (props: BoxProps) => (
  <Box position="absolute" filter="blur(8px)" {...props} />
);

/**
 * Monthly variance: bars stepping right, up and down like a bridge from
 * budget to actual, frost into harbor on a night ground.
 */
const BARS = [
  { left: 6, top: 30, h: 58 },
  { left: 21, top: 22, h: 30 },
  { left: 36, top: 14, h: 22 },
  { left: 51, top: 24, h: 26 },
  { left: 66, top: 36, h: 36 },
  { left: 81, top: 34, h: 54 },
];

export const VarianceThumbnail = () => (
  <Ground
    bg={`linear-gradient(135deg, ${c.night[750]}, ${c.blue.ink} 60%, ${c.blue.harbor})`}
  >
    {BARS.map(({ left, top, h }) => (
      <Layer
        key={left}
        left={`${left}%`}
        top={`${top}%`}
        w="17%"
        h={`${h}%`}
        rounded="4px"
        opacity={0.9}
        bgImage={`linear-gradient(to bottom, ${c.blue.frost}, ${c.blue.periwinkle} 45%, ${c.blue.harbor})`}
      />
    ))}
  </Ground>
);

/**
 * Early warnings: concentric rings sweeping left from the right edge, as a
 * signal spreads, dusk into oxblood on a near-black ground.
 */
const RINGS = [150, 118, 88, 60, 34];

export const AlertThumbnail = () => (
  <Ground
    bg={`linear-gradient(to left, ${c.earth.oxblood}, ${c.gray[900]} 70%)`}
  >
    {RINGS.map((size, i) => (
      <Layer
        key={size}
        right="0"
        top="50%"
        w={`${size}%`}
        aspectRatio="1"
        rounded="full"
        transform="translate(50%, -50%)"
        opacity={0.55 + i * 0.1}
        bgImage={`linear-gradient(to left, ${c.blue.frost}, ${c.blue.dusk} 35%, ${c.plum[800]} 75%, ${c.earth.oxblood})`}
      />
    ))}
  </Ground>
);

/**
 * The value creation plan: panes rising diagonally from bottom left to top
 * right, one initiative on the next, ice into lagoon.
 */
const PANES = [
  { left: -18, top: 58 },
  { left: 4, top: 40 },
  { left: 26, top: 22 },
  { left: 48, top: 4 },
];

export const PlanThumbnail = () => (
  <Ground bg={`linear-gradient(to bottom, ${c.night[650]}, ${c.earth.lagoon})`}>
    {PANES.map(({ left, top }) => (
      <Layer
        key={left}
        left={`${left}%`}
        top={`${top}%`}
        w="70%"
        h="62%"
        rounded="4px"
        bgImage={`linear-gradient(to top right, ${c.earth.lagoon}, ${c.blue.dusk} 50%, ${c.blue.ice})`}
      />
    ))}
  </Ground>
);

/**
 * Board packs and LP updates: sheets fanning down from a point above the
 * stage, like pages spread on a table, ice through grey into plum.
 */
const SHEETS = [-36, -18, 0, 18, 36];

export const BoardThumbnail = () => (
  <Ground
    bg={`linear-gradient(to top, ${c.plum[900]}, ${c.night[600]} 70%, ${c.blue.harbor})`}
  >
    {SHEETS.map((deg) => (
      <Layer
        key={deg}
        left="34%"
        top="-20%"
        w="32%"
        h="100%"
        rounded="4px"
        transformOrigin="50% 0"
        transform={`rotate(${deg}deg)`}
        opacity={0.85}
        bgImage={`linear-gradient(to bottom, ${c.plum[850]}, ${c.gray[400]} 55%, ${c.blue.ice})`}
      />
    ))}
  </Ground>
);
