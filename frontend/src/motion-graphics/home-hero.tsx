import { brandPalette } from "@/brand-system";
import { Box, Portal } from "@chakra-ui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DotTuner, type TunedHero } from "./dot-tuner";
import { type Framing, type ParticleVersion } from "./engine";
import { type ParticlePalette, particlePalette } from "./palette";
import { ParticleStage } from "./particle-stage";
import { blob, cloud, cube, sphere } from "./shapes";

/**
 * The site hero's particle graphic: a frozen copy of the lab's v4 "Shapes
 * XL", written out in full so later lab tweaks to v1 or v4 leave the
 * homepage alone. Not a lab tab.
 */
const homeHeroVersion: ParticleVersion = {
  id: "home-hero",
  label: "Home hero",
  description:
    "The site hero: v4 Shapes XL, a cube, a sphere and a moving blob, drawn over the hero's own gradient.",
  // 25% fewer than the lab's v4 (9,750).
  count: 7313,
  // Drawn over the hero's own background. Far dots fade toward the middle
  // of these stops (the dark hero's) or, on the light hero, HERO_PALETTE's
  // `fade`; the stops themselves are never painted.
  background: {
    gradient: [brandPalette.night[600], brandPalette.plum[900]],
    transparent: true,
  },
  initial: cloud(),
  stages: [
    { shape: cube(0.8), morph: 2.4, hold: 2.2 },
    { shape: sphere(1), morph: 2.4, hold: 2.2 },
    {
      shape: blob({ amplitude: 0.26, frequency: 2.4, flow: 0.55 }),
      morph: 2.6,
      hold: 2.4,
    },
  ],
  // At 0.6× pace, and the turn halved again: about 3° a second.
  pace: 0.6,
  camera: { spin: 0.09, tilt: 0.38, sway: 0.08, distance: 4.2 },
  dots: { scale: 0.65, jitter: 0.005 },
  stagger: 0.35,
  bulge: 0.14,
};

/**
 * The dark hero's version: half again as big as the mockup (FRAMING.dark),
 * and sparse: 5,400 dots, as tuned in the dot panel.
 */
const darkHeroVersion: ParticleVersion = {
  ...homeHeroVersion,
  id: "home-hero-dark",
  count: 5400,
};

const VERSION = { light: homeHeroVersion, dark: darkHeroVersion };

/**
 * The light hero's colors: a ramp of blues from DARKEST, the shade of a dot
 * facing away from the light, up to SKY, the main dots that face the light
 * and the viewer. Several dot styles at different steps of the ramp give the
 * forms depth; far dots fade toward dusk, the hero's middle.
 */
const DARKEST = "#609fbd";
const SKY = "#bfe6fa";

const HERO_PALETTE: ParticlePalette = {
  ...particlePalette,
  shadow: DARKEST,
  fade: brandPalette.blue.dusk,
  dots: [
    // Main dots: the mid blue the highlight lifts to sky.
    { color: "#7db8d4", share: 0.46, size: [2.1, 2.7], lift: 0.28 },
    // A deeper step, so the turned-away side reads as shaded.
    { color: "#6aa7c5", share: 0.38, size: [1.8, 2.3], lift: 0.18 },
    // A faint inner structure at the darkest tone.
    { color: DARKEST, share: 0.16, size: [1.6, 1.6], lift: 0.12 },
  ],
  highlight: {
    color: SKY,
    lift: 0.12,
    threshold: 0.55,
    softness: 0.3,
  },
};

/**
 * The dark hero's colors: the lab's own, with no highlight, so the forms
 * keep the lab's muted contrast. Far dots fade toward the version's own
 * night-to-plum ground.
 */
/** The dark hero's dots, as tuned in the dot panel: slate blues, fading to near-black. */
const DARK_PALETTE: ParticlePalette = {
  ...particlePalette,
  fade: "#11151d",
  dots: [
    { color: "#325671", share: 0.78, size: [2.1, 2.7], lift: 0.42 },
    { color: "#293a56", share: 0.22, size: [1.6, 1.6], lift: 0.16 },
  ],
  highlight: {
    color: "#8a9bc1",
    lift: 0.2,
    threshold: 0.55,
    softness: 0.3,
  },
};

/**
 * Half again the mockup's size (Brand Drafts, node 311:1826), centred above
 * the copy that runs along the hero's bottom; on phones, in the space above
 * the stacked copy. On wide screens both are lowered so the top clears the
 * nav.
 */
const FRAMING = {
  light: {
    wide: { x: 0.5, y: 0.62, scale: 1.5 },
    narrow: { x: 0.5, y: 0.34, scale: 1.425 },
  },
  dark: {
    wide: { x: 0.5, y: 0.62, scale: 1.5 },
    narrow: { x: 0.5, y: 0.34, scale: 1.425 },
  },
} satisfies Record<string, Framing>;

const PALETTE = { light: HERO_PALETTE, dark: DARK_PALETTE };

/** Fades the dots out just above the hero's bottom edge. */
const FADE = "linear-gradient(180deg, black 0%, black 82%, transparent 98%)";

/**
 * A veil of the hero's own background over the dots, behind the copy: it
 * rises from the hero's bottom edge, where the copy sits, and leaves the
 * graphic above it clear.
 */
const SCRIM = {
  base: "linear-gradient(180deg, transparent 0%, transparent 42%, rgba(0,0,0,0.9) 66%, rgba(0,0,0,0.96) 100%)",
  lg: "linear-gradient(180deg, transparent 0%, transparent 58%, rgba(0,0,0,0.9) 76%, rgba(0,0,0,0.96) 100%)",
};

/**
 * The hero's animated graphic and the veil that keeps its copy readable.
 * Lay it inside the hero, before the copy; `background` is the hero's own
 * background, which the veil repeats, and `look` the hero's ground.
 */
export const HomeHeroGraphic = ({
  background,
  look = "light",
}: {
  background: string;
  look?: "light" | "dark";
}) => {
  // A development-only dot color panel (?dots=1) swaps in its edits here:
  // the dots' palette, and the background under the hero and in its veil.
  const [tuned, setTuned] = useState<TunedHero | null>(null);
  const veil = useRef<HTMLDivElement>(null);
  // A tuned count is a new version, which rebuilds the dots (the loop restarts).
  const count = tuned?.count;
  const version = useMemo(
    () => (count ? { ...VERSION[look], count } : VERSION[look]),
    [look, count],
  );
  useEffect(() => {
    if (!import.meta.env.DEV || !tuned) return;
    // The hero is the nearest ancestor that paints a background.
    let hero = veil.current?.parentElement ?? null;
    while (hero && getComputedStyle(hero).backgroundImage === "none")
      hero = hero.parentElement;
    if (!hero) return;
    const before = hero.style.backgroundImage;
    hero.style.backgroundImage = tuned.background;
    return () => {
      hero.style.backgroundImage = before;
    };
  }, [tuned]);
  return (
    <>
      <Box
        data-motion="home-hero"
        aria-hidden
        position="absolute"
        inset="0"
        pointerEvents="none"
        maskImage={FADE}
      >
        <ParticleStage
          version={version}
          palette={tuned?.palette ?? PALETTE[look]}
          framing={FRAMING[look]}
        />
      </Box>
      <Box
        ref={veil}
        aria-hidden
        position="absolute"
        inset="0"
        pointerEvents="none"
        bgImage={tuned?.background ?? background}
        maskImage={SCRIM}
      />
      {import.meta.env.DEV && (
        <Portal>
          <DotTuner
            key={look}
            look={look}
            base={PALETTE[look]}
            baseBackground={background}
            baseCount={VERSION[look].count}
            versionName={
              look === "dark" ? "darkHeroVersion" : "homeHeroVersion"
            }
            onChange={setTuned}
          />
        </Portal>
      )}
    </>
  );
};
