import { brandFonts } from "@/brand-system";
import { grainLayer } from "@/components/site/canvas/grain";
import {
  CONFLUENCE_DEFAULTS,
  createConfluence,
} from "@/components/site/canvas/confluence";
import { createJet, JET_DEFAULTS } from "@/components/site/canvas/jet";
import { createRanges, RANGES_DEFAULTS } from "@/components/site/canvas/ranges";
import {
  createStreams,
  STREAMS_DEFAULTS,
} from "@/components/site/canvas/streams";
import { type FieldFactory } from "@/components/site/confluence-field";
import {
  HERO_LIGHT_BG,
  HERO_LIGHT_PALETTE,
  HERO_SPIRAL,
  HERO_SPIRAL_PALETTE,
  spiralField,
} from "@/features/landing/landing-hero";
import { LandingPage } from "@/features/landing/landing-page";
import { Box, chakra, Flex, Stack, Text } from "@chakra-ui/react";
import { hsla, parseToHsla, toHex } from "color2k";
import { useMemo, useState } from "react";

/** A colour as the sliders hold it: hue 0–360, saturation and lightness 0–100. */
type Hsl = { h: number; s: number; l: number };

const toHsl = (colour: string): Hsl => {
  const [h, s, l] = parseToHsla(colour);
  // Unrounded, so the defaults come back as the exact hexes they started as.
  return { h, s: s * 100, l: l * 100 };
};
const fromHsl = ({ h, s, l }: Hsl) => toHex(hsla(h, s / 100, l / 100, 1));

type LabState = {
  far: Hsl;
  near: Hsl;
  glow: Hsl;
  top: Hsl;
  bottom: Hsl;
  angle: number;
  /** Where the bottom colour is reached, percent down the hero. */
  stop: number;
  /** The grain over the ground, 0–100. */
  noise: number;
  /**
   * v1 is the plain confluence; v2 the jet; v3 the confluence channelled
   * into parallel grid streams; v4 the confluence leaving its neck as a
   * dense cone; v5, the live hero, the confluence spiralling into a single
   * grid channel;
   * v6 the confluence gathering into a tall neck that flares into a bell
   * of grid; v7 v6 with the bell filled by more rows of the neck's grid,
   * its cells kept square and moving on in step; v8 two mountain ranges
   * along the bottom, each an area chart of dots under a swelling ridge;
   * v9 v5's spiral on a light ground, with dark copy and nav.
   */
  graphic: "v1" | "v2" | "v3" | "v4" | "v5" | "v6" | "v7" | "v8" | "v9";
  /** The jet's neck across the hero and its cone's spread and flare, 0–100. */
  neckAt: number;
  spread: number;
  flare: number;
  /** Thousands of dots, and their opacity 0–100. */
  density: number;
  dotOpacity: number;
  /** v3: where the streams have formed (0–100), their spacing and width. */
  channelAt: number;
  streamSpacing: number;
  streamWidth: number;
  /** v4: the neck across the hero (0–100), the cone's spread and flare, its dots in thousands. */
  coneNeck: number;
  coneSpread: number;
  coneFlare: number;
  coneDots: number;
  /** v5: where the channel has formed (0–100), its width, the dots' turns as they settle. */
  spiralChannelAt: number;
  spiralWidth: number;
  spiralTurns: number;
  /**
   * v6 and v7: where the neck sits (0–100), its height in pixels, and how
   * much wider it opens by the right edge.
   */
  areaChannelAt: number;
  areaHeight: number;
  areaFlare: number;
  /** v7: the lattice's cell, in neck grid cells. */
  latticeStep: number;
  /**
   * v8: the tallest peak (% of the hero), a mountain's width, peak
   * sharpness and craggedness (0–100), the dot grid's pitch, the fade below
   * each ridge (% of the hero), how far the ridges swell (% of their
   * height), the seconds a swell takes, and the seed.
   */
  rangeHeight: number;
  rangeScale: number;
  rangePeaks: number;
  rangeRough: number;
  rangeSpacing: number;
  rangeFade: number;
  rangeMotion: number;
  rangeSpeed: number;
  rangeSeed: number;
};

/** The live landing hero's values, which Reset returns to. */
const DEFAULTS: LabState = {
  far: toHsl(HERO_SPIRAL_PALETTE.far),
  near: toHsl(HERO_SPIRAL_PALETTE.near),
  glow: toHsl(HERO_SPIRAL_PALETTE.glow),
  top: toHsl("#12161c"),
  bottom: toHsl("#10141e"),
  angle: 180,
  stop: 82.465,
  noise: 7,
  graphic: "v5",
  neckAt: JET_DEFAULTS.neckAt * 100,
  spread: JET_DEFAULTS.spread * 100,
  flare: JET_DEFAULTS.flare * 100,
  density: JET_DEFAULTS.particles / 1000,
  dotOpacity: JET_DEFAULTS.opacity * 100,
  channelAt: STREAMS_DEFAULTS.channelAt * 100,
  streamSpacing: STREAMS_DEFAULTS.spacing * 100,
  streamWidth: STREAMS_DEFAULTS.streamPx,
  coneNeck: 50,
  coneSpread: CONFLUENCE_DEFAULTS.coneSpread * 100,
  coneFlare: CONFLUENCE_DEFAULTS.coneFlare * 100,
  coneDots: CONFLUENCE_DEFAULTS.coneParticles / 1000,
  // The live hero's spiral, which v5 shows.
  spiralChannelAt: HERO_SPIRAL.channelAt * 100,
  spiralWidth: HERO_SPIRAL.streamPx,
  spiralTurns: HERO_SPIRAL.spiral,
  areaChannelAt: 50,
  areaHeight: 140,
  // The bell's right end is 450px tall, 310px more than the 140px neck.
  areaFlare: 310,
  // Every other row and column: cells about 14px at the 140px neck.
  latticeStep: 2,
  rangeHeight: RANGES_DEFAULTS.height * 100,
  rangeScale: RANGES_DEFAULTS.scalePx,
  rangePeaks: RANGES_DEFAULTS.peaks * 100,
  rangeRough: RANGES_DEFAULTS.roughness * 100,
  rangeSpacing: RANGES_DEFAULTS.spacingPx,
  rangeFade: RANGES_DEFAULTS.fade * 100,
  rangeMotion: RANGES_DEFAULTS.motion * 100,
  rangeSpeed: RANGES_DEFAULTS.swellSeconds,
  rangeSeed: RANGES_DEFAULTS.seed,
};

/** The colours every other version shows: the live dark hero's. */
const DARK_COLOURS = {
  far: DEFAULTS.far,
  near: DEFAULTS.near,
  glow: DEFAULTS.glow,
  top: DEFAULTS.top,
  bottom: DEFAULTS.bottom,
  noise: DEFAULTS.noise,
};

const GRAPHIC_LABELS = {
  v1: "v1",
  v2: "v2 Jet",
  v3: "v3 Streams",
  v4: "v4 Cone",
  v5: "v5 Spiral",
  v6: "v6 Grid",
  v7: "v7 Lattice",
  v8: "v8 Ranges",
  v9: "v9 Spiral light",
};

/** The colours v9 switches to: the light ground and its darker dots. */
const LIGHT_COLOURS = {
  far: toHsl(HERO_LIGHT_PALETTE.far),
  near: toHsl(HERO_LIGHT_PALETTE.near),
  glow: toHsl(HERO_LIGHT_PALETTE.glow),
  top: toHsl(HERO_LIGHT_BG),
  bottom: toHsl(HERO_LIGHT_BG),
  // White grain vanishes on the light grey.
  noise: 0,
};

const gradient = (state: LabState) =>
  `linear-gradient(${state.angle}deg, ${fromHsl(state.top)} 0%, ${fromHsl(state.bottom)} ${state.stop}%)`;

/**
 * The landing page with a panel for tuning its hero: the particle field's
 * three colours and the ground's gradient. The page renders the real
 * landing components, so what it shows is what the site would.
 */
export const HeroLabPage = () => {
  const [state, setState] = useState(DEFAULTS);
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const palette = useMemo(
    () => ({
      far: fromHsl(state.far),
      near: fromHsl(state.near),
      glow: fromHsl(state.glow),
    }),
    [state.far, state.near, state.glow],
  );
  const background = state.noise
    ? `${grainLayer(state.noise)}, ${gradient(state)}`
    : gradient(state);
  const { graphic, neckAt, spread, flare, density, dotOpacity } = state;
  const { channelAt, streamSpacing, streamWidth } = state;
  const { coneNeck, coneSpread, coneFlare, coneDots } = state;
  const { spiralChannelAt, spiralWidth, spiralTurns } = state;
  const { areaChannelAt, areaHeight, areaFlare, latticeStep } = state;
  const { rangeHeight, rangeScale, rangePeaks, rangeRough } = state;
  const { rangeSpacing, rangeFade, rangeMotion, rangeSpeed, rangeSeed } = state;
  const field = useMemo<FieldFactory | undefined>(() => {
    // v1 is the plain confluence, without the neck.
    if (graphic === "v1")
      return (canvas, colours) => createConfluence(canvas, colours);
    if (graphic === "v6" || graphic === "v7") {
      // v1's field and motion, gathering into a neck areaHeight tall that
      // holds for 40px, then flares into a bell of grid.
      const config = {
        // v7 keeps the neck's cells through the bell, adding rows as it opens.
        outflow: graphic === "v7" ? ("lattice" as const) : ("bell" as const),
        neckAt: areaChannelAt / 100,
        throatPx: areaHeight,
        bellStraightPx: 40,
        bellFlarePx: areaFlare,
        latticeStep,
        gridRowsFor: "neck" as const,
        // Particles line up into the grid over 200px more than v1's.
        alignExtraPx: 200,
        // A longer loop than v1's 58 sheets, so the field reaches the left
        // edge with the neck as far right as 80%; particles and waves scale with it, so
        // density and wave speed stay v1's.
        sheets: 73,
        particles: Math.round((CONFLUENCE_DEFAULTS.particles * 73) / 58),
        waveCount: 5,
        // The taper into the neck starts 100px (125 units at 1440px) further
        // left than v1's, and runs a third longer so its slope is 25% gentler.
        leftRadius: (CONFLUENCE_DEFAULTS.leftRadius + 125) / 0.75,
      };
      return (canvas, colours) => createConfluence(canvas, colours, config);
    }
    if (graphic === "v8") {
      const config = {
        height: rangeHeight / 100,
        scalePx: rangeScale,
        peaks: rangePeaks / 100,
        roughness: rangeRough / 100,
        spacingPx: rangeSpacing,
        fade: rangeFade / 100,
        motion: rangeMotion / 100,
        swellSeconds: rangeSpeed,
        seed: rangeSeed,
      };
      return (canvas, colours) => createRanges(canvas, colours, config);
    }
    // v9 is v5's spiral, on the light ground.
    if (graphic === "v5" || graphic === "v9")
      return spiralField({
        channelAt: spiralChannelAt / 100,
        streamPx: spiralWidth,
        spiral: spiralTurns,
      });
    if (graphic === "v4") {
      const config = {
        outflow: "cone" as const,
        neckAt: coneNeck / 100,
        coneSpread: coneSpread / 100,
        coneFlare: coneFlare / 100,
        coneParticles: Math.round(coneDots * 1000),
      };
      return (canvas, colours) => createConfluence(canvas, colours, config);
    }
    if (graphic === "v3") {
      const config = {
        channelAt: channelAt / 100,
        spacing: streamSpacing / 100,
        streamPx: streamWidth,
      };
      return (canvas, colours) => createStreams(canvas, colours, config);
    }
    const config = {
      neckAt: neckAt / 100,
      spread: spread / 100,
      flare: flare / 100,
      particles: Math.round(density * 1000),
      opacity: dotOpacity / 100,
    };
    return (canvas, colours) => createJet(canvas, colours, config);
  }, [
    graphic,
    neckAt,
    spread,
    flare,
    density,
    dotOpacity,
    channelAt,
    streamSpacing,
    streamWidth,
    coneNeck,
    coneSpread,
    coneFlare,
    coneDots,
    spiralChannelAt,
    spiralWidth,
    spiralTurns,
    areaChannelAt,
    areaHeight,
    areaFlare,
    latticeStep,
    rangeHeight,
    rangeScale,
    rangePeaks,
    rangeRough,
    rangeSpacing,
    rangeFade,
    rangeMotion,
    rangeSpeed,
    rangeSeed,
  ]);
  const hero = useMemo(
    () => ({
      palette,
      background,
      field,
      look: graphic === "v9" ? ("light" as const) : ("dark" as const),
    }),
    [palette, background, field, graphic],
  );

  const set = <K extends keyof LabState>(key: K, value: LabState[K]) =>
    setState((prev) => ({ ...prev, [key]: value }));

  // Into or out of v9, the colours switch between the light and dark sets.
  const pick = (next: LabState["graphic"]) =>
    setState((prev) => {
      const crossing = (next === "v9") !== (prev.graphic === "v9");
      const colours = next === "v9" ? LIGHT_COLOURS : DARK_COLOURS;
      return { ...prev, graphic: next, ...(crossing ? colours : {}) };
    });

  const copy = async () => {
    const text = [
      `far:  ${palette.far}`,
      `near: ${palette.near}`,
      `glow: ${palette.glow}`,
      `background: ${gradient(state)}`,
      `noise: ${state.noise}%`,
      ...(graphic === "v2"
        ? [
            `v2: neck ${neckAt}%, spread ${spread}%, flare ${flare / 100}, ${density}k dots at ${dotOpacity}%`,
          ]
        : []),
      ...(graphic === "v3"
        ? [
            `v3: 4 streams ${streamWidth}px wide, ${streamSpacing}% apart, formed by ${channelAt}%`,
          ]
        : []),
      ...(graphic === "v6"
        ? [
            `v6: v1's field into a ${areaHeight}px neck at ${areaChannelAt}%, opening ${areaFlare}px wider`,
          ]
        : []),
      ...(graphic === "v7"
        ? [
            `v7: v1's field into a ${areaHeight}px neck at ${areaChannelAt}%, its grid filling a bell ${areaFlare}px wider in ${latticeStep}× cells`,
          ]
        : []),
      ...(graphic === "v8"
        ? [
            `v8: 2 ranges up to ${rangeHeight}%, ${rangeScale}px mountains, peaks ${rangePeaks}%, rough ${rangeRough}%, ${rangeSpacing}px dots, fade ${rangeFade}%, swelling ${rangeMotion}% every ${rangeSpeed}s, seed ${rangeSeed}`,
          ]
        : []),
      ...(graphic === "v5" || graphic === "v9"
        ? [
            `v5: one channel ${spiralWidth}px wide, formed by ${spiralChannelAt}%, ${spiralTurns} turns`,
          ]
        : []),
      ...(graphic === "v4"
        ? [
            `v4: neck ${coneNeck}%, cone spread ${coneSpread}%, flare ${coneFlare / 100}, ${coneDots}k dots`,
          ]
        : []),
    ].join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <>
      <LandingPage hero={hero} />
      <Box
        position="fixed"
        top="76px"
        right="16px"
        zIndex="1000"
        w="300px"
        maxH="calc(100vh - 92px)"
        overflowY="auto"
        bg="rgba(14, 18, 26, 0.88)"
        backdropFilter="blur(12px)"
        border="1px solid rgba(255,255,255,0.12)"
        borderRadius="10px"
        color="#e8edf5"
        fontFamily={brandFonts.sans}
        fontSize="12px"
        boxShadow="0 12px 40px rgba(0,0,0,0.35)"
      >
        <Flex
          align="center"
          justify="space-between"
          px="14px"
          py="10px"
          borderBottom={open ? "1px solid rgba(255,255,255,0.1)" : undefined}
        >
          <Text fontWeight="500" fontSize="13px">
            Hero lab
          </Text>
          <PanelButton onClick={() => setOpen((o) => !o)}>
            {open ? "Hide" : "Show"}
          </PanelButton>
        </Flex>
        {open && (
          <Stack gap="18px" p="14px">
            <Group title="Graphic">
              <Flex gap="6px" wrap="wrap">
                {(
                  [
                    "v1",
                    "v2",
                    "v3",
                    "v4",
                    "v5",
                    "v6",
                    "v7",
                    "v8",
                    "v9",
                  ] as const
                ).map((v) => (
                  <PanelButton
                    key={v}
                    flex="1"
                    px="4px"
                    whiteSpace="nowrap"
                    aria-pressed={graphic === v}
                    bg={graphic === v ? "rgba(255,255,255,0.22)" : undefined}
                    onClick={() => pick(v)}
                  >
                    {GRAPHIC_LABELS[v]}
                  </PanelButton>
                ))}
              </Flex>
              {graphic === "v2" && (
                <>
                  <Slider
                    label="Neck at"
                    unit="%"
                    min={5}
                    max={80}
                    value={neckAt}
                    onChange={(v) => set("neckAt", v)}
                  />
                  <Slider
                    label="Spread"
                    unit="%"
                    min={10}
                    max={70}
                    value={spread}
                    onChange={(v) => set("spread", v)}
                  />
                  <Slider
                    label="Flare"
                    min={60}
                    max={250}
                    value={flare}
                    onChange={(v) => set("flare", v)}
                  />
                  <Slider
                    label="Dots"
                    unit="k"
                    min={5}
                    max={80}
                    value={density}
                    onChange={(v) => set("density", v)}
                  />
                  <Slider
                    label="Opacity"
                    unit="%"
                    min={10}
                    max={100}
                    value={dotOpacity}
                    onChange={(v) => set("dotOpacity", v)}
                  />
                </>
              )}
              {(graphic === "v6" || graphic === "v7") && (
                <>
                  <Slider
                    label="Neck at"
                    unit="%"
                    min={30}
                    max={95}
                    value={areaChannelAt}
                    onChange={(v) => set("areaChannelAt", v)}
                  />
                  <Slider
                    label="Height"
                    unit="px"
                    min={40}
                    max={320}
                    step={10}
                    value={areaHeight}
                    onChange={(v) => set("areaHeight", v)}
                  />
                  <Slider
                    label="Cone"
                    unit="px"
                    min={0}
                    max={600}
                    step={10}
                    value={areaFlare}
                    onChange={(v) => set("areaFlare", v)}
                  />
                  {graphic === "v7" && (
                    <Slider
                      label="Cell"
                      unit="×"
                      min={1}
                      max={4}
                      value={latticeStep}
                      onChange={(v) => set("latticeStep", v)}
                    />
                  )}
                </>
              )}
              {graphic === "v8" && (
                <>
                  <Slider
                    label="Height"
                    unit="%"
                    min={15}
                    max={95}
                    value={rangeHeight}
                    onChange={(v) => set("rangeHeight", v)}
                  />
                  <Slider
                    label="Mountain width"
                    unit="px"
                    min={60}
                    max={900}
                    step={10}
                    value={rangeScale}
                    onChange={(v) => set("rangeScale", v)}
                  />
                  <Slider
                    label="Peaks"
                    unit="%"
                    min={0}
                    max={100}
                    value={rangePeaks}
                    onChange={(v) => set("rangePeaks", v)}
                  />
                  <Slider
                    label="Roughness"
                    unit="%"
                    min={0}
                    max={80}
                    value={rangeRough}
                    onChange={(v) => set("rangeRough", v)}
                  />
                  <Slider
                    label="Dot spacing"
                    unit="px"
                    min={3}
                    max={16}
                    value={rangeSpacing}
                    onChange={(v) => set("rangeSpacing", v)}
                  />
                  <Slider
                    label="Fade"
                    unit="%"
                    min={5}
                    max={100}
                    value={rangeFade}
                    onChange={(v) => set("rangeFade", v)}
                  />
                  <Slider
                    label="Motion"
                    unit="%"
                    min={0}
                    max={80}
                    value={rangeMotion}
                    onChange={(v) => set("rangeMotion", v)}
                  />
                  <Slider
                    label="Speed"
                    unit="s"
                    min={2}
                    max={30}
                    value={rangeSpeed}
                    onChange={(v) => set("rangeSpeed", v)}
                  />
                  <Slider
                    label="Seed"
                    min={1}
                    max={99}
                    value={rangeSeed}
                    onChange={(v) => set("rangeSeed", v)}
                  />
                </>
              )}
              {(graphic === "v5" || graphic === "v9") && (
                <>
                  <Slider
                    label="Formed by"
                    unit="%"
                    min={35}
                    max={95}
                    value={spiralChannelAt}
                    onChange={(v) => set("spiralChannelAt", v)}
                  />
                  <Slider
                    label="Width"
                    unit="px"
                    min={8}
                    max={80}
                    step={4}
                    value={spiralWidth}
                    onChange={(v) => set("spiralWidth", v)}
                  />
                  <Slider
                    label="Spiral"
                    unit=""
                    min={0}
                    max={1.5}
                    step={0.05}
                    value={spiralTurns}
                    onChange={(v) => set("spiralTurns", v)}
                  />
                </>
              )}
              {graphic === "v4" && (
                <>
                  <Slider
                    label="Neck at"
                    unit="%"
                    min={30}
                    max={80}
                    value={coneNeck}
                    onChange={(v) => set("coneNeck", v)}
                  />
                  <Slider
                    label="Spread"
                    unit="%"
                    min={20}
                    max={140}
                    value={coneSpread}
                    onChange={(v) => set("coneSpread", v)}
                  />
                  <Slider
                    label="Flare"
                    min={60}
                    max={250}
                    value={coneFlare}
                    onChange={(v) => set("coneFlare", v)}
                  />
                  <Slider
                    label="Dots"
                    unit="k"
                    min={5}
                    max={80}
                    value={coneDots}
                    onChange={(v) => set("coneDots", v)}
                  />
                </>
              )}
              {graphic === "v3" && (
                <>
                  <Slider
                    label="Formed by"
                    unit="%"
                    min={30}
                    max={95}
                    value={channelAt}
                    onChange={(v) => set("channelAt", v)}
                  />
                  <Slider
                    label="Spacing"
                    unit="%"
                    min={6}
                    max={30}
                    value={streamSpacing}
                    onChange={(v) => set("streamSpacing", v)}
                  />
                  <Slider
                    label="Width"
                    unit="px"
                    min={10}
                    max={60}
                    step={5}
                    value={streamWidth}
                    onChange={(v) => set("streamWidth", v)}
                  />
                </>
              )}
            </Group>
            <Group title="Particles">
              <ColourControl
                label="Far"
                value={state.far}
                onChange={(v) => set("far", v)}
              />
              <ColourControl
                label="Near & grid"
                value={state.near}
                onChange={(v) => set("near", v)}
              />
              <ColourControl
                label="Glow at the neck"
                value={state.glow}
                onChange={(v) => set("glow", v)}
              />
            </Group>
            <Group title="Background">
              <ColourControl
                label="Start colour"
                value={state.top}
                onChange={(v) => set("top", v)}
              />
              <ColourControl
                label="End colour"
                value={state.bottom}
                onChange={(v) => set("bottom", v)}
              />
              <Slider
                label="Angle"
                unit="°"
                min={0}
                max={360}
                value={state.angle}
                onChange={(v) => set("angle", v)}
              />
              <Slider
                label="End colour at"
                unit="%"
                min={0}
                max={100}
                step={0.5}
                value={state.stop}
                onChange={(v) => set("stop", v)}
              />
              <Slider
                label="Noise"
                unit="%"
                min={0}
                max={40}
                value={state.noise}
                onChange={(v) => set("noise", v)}
              />
            </Group>
            <Flex gap="8px">
              <PanelButton flex="1" onClick={copy}>
                {copied ? "Copied" : "Copy values"}
              </PanelButton>
              <PanelButton flex="1" onClick={() => setState(DEFAULTS)}>
                Reset
              </PanelButton>
            </Flex>
          </Stack>
        )}
      </Box>
    </>
  );
};

const PanelButton = chakra("button", {
  base: {
    px: "10px",
    py: "5px",
    borderRadius: "6px",
    bg: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "inherit",
    fontSize: "12px",
    cursor: "pointer",
    _hover: { bg: "rgba(255,255,255,0.14)" },
  },
});

const Group = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <Stack gap="12px">
    <Text
      fontSize="10px"
      letterSpacing="0.08em"
      textTransform="uppercase"
      color="rgba(232,237,245,0.55)"
    >
      {title}
    </Text>
    {children}
  </Stack>
);

/** A colour's hue, saturation and lightness sliders, with a picker and its hex. */
const ColourControl = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Hsl;
  onChange: (value: Hsl) => void;
}) => {
  const hex = fromHsl(value);
  return (
    <Stack gap="4px">
      <Flex align="center" justify="space-between">
        <Text fontWeight="500">{label}</Text>
        <Flex align="center" gap="6px">
          <Text fontFamily="mono" color="rgba(232,237,245,0.7)">
            {hex}
          </Text>
          <chakra.input
            type="color"
            aria-label={`${label} colour`}
            value={hex}
            onChange={(e) => onChange(toHsl(e.target.value))}
            w="22px"
            h="22px"
            p="0"
            border="1px solid rgba(255,255,255,0.25)"
            borderRadius="4px"
            bg="transparent"
            cursor="pointer"
          />
        </Flex>
      </Flex>
      <Slider
        label="Hue"
        min={0}
        max={360}
        value={value.h}
        track={`linear-gradient(90deg, ${[0, 60, 120, 180, 240, 300, 360]
          .map((h) => `hsl(${h} ${value.s}% ${value.l}%)`)
          .join(", ")})`}
        onChange={(h) => onChange({ ...value, h })}
      />
      <Slider
        label="Saturation"
        min={0}
        max={100}
        value={value.s}
        track={`linear-gradient(90deg, hsl(${value.h} 0% ${value.l}%), hsl(${value.h} 100% ${value.l}%))`}
        onChange={(s) => onChange({ ...value, s })}
      />
      <Slider
        label="Lightness"
        min={0}
        max={100}
        value={value.l}
        track={`linear-gradient(90deg, #000, hsl(${value.h} ${value.s}% 50%), #fff)`}
        onChange={(l) => onChange({ ...value, l })}
      />
    </Stack>
  );
};

const Slider = ({
  label,
  unit = "",
  min,
  max,
  step = 1,
  value,
  track,
  onChange,
}: {
  label: string;
  unit?: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  /** A CSS background for the track, previewing the range. */
  track?: string;
  onChange: (value: number) => void;
}) => (
  <Flex align="center" gap="8px">
    <Text
      w="70px"
      flexShrink={0}
      whiteSpace="nowrap"
      color="rgba(232,237,245,0.7)"
    >
      {label}
    </Text>
    <chakra.input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      flex="1"
      minW="0"
      h="6px"
      borderRadius="3px"
      appearance="none"
      bg={track ?? "rgba(255,255,255,0.18)"}
      cursor="pointer"
      css={{
        "&::-webkit-slider-thumb": {
          appearance: "none",
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.4)",
        },
        "&::-moz-range-thumb": {
          width: "12px",
          height: "12px",
          border: "none",
          borderRadius: "50%",
          background: "#fff",
        },
      }}
    />
    <Text w="40px" textAlign="right" whiteSpace="nowrap" fontFamily="mono">
      {step < 1 ? value.toFixed(2) : Math.round(value)}
      {unit}
    </Text>
  </Flex>
);
