import { brandFonts } from "@/brand-system";
import { grainLayer } from "@/components/site/canvas/grain";
import {
  CONFLUENCE_DEFAULTS,
  createConfluence,
} from "@/components/site/canvas/confluence";
import { createJet, JET_DEFAULTS } from "@/components/site/canvas/jet";
import {
  createStreams,
  STREAMS_DEFAULTS,
} from "@/components/site/canvas/streams";
import {
  type FieldFactory,
  HERO_PALETTE,
} from "@/components/site/confluence-field";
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
   * v1 is the live confluence; v2 the jet; v3 the confluence channelled
   * into parallel grid streams; v4 the confluence leaving its neck as a
   * dense cone; v5 the confluence spiralling into a single grid channel;
   * v6 v3's settle into one large grid area.
   */
  graphic: "v1" | "v2" | "v3" | "v4" | "v5" | "v6";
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
   * v6: where the grid has formed (0–100), its height in pixels, and how
   * much wider it opens by the right edge.
   */
  areaChannelAt: number;
  areaHeight: number;
  areaFlare: number;
};

/** The live landing hero's values, which Reset returns to. */
const DEFAULTS: LabState = {
  far: toHsl(HERO_PALETTE.far),
  near: toHsl(HERO_PALETTE.near),
  glow: toHsl(HERO_PALETTE.glow),
  top: toHsl("#12161c"),
  bottom: toHsl("#10141e"),
  angle: 180,
  stop: 82.465,
  noise: 7,
  graphic: "v6",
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
  spiralChannelAt: 75,
  spiralWidth: 24,
  spiralTurns: 0.25,
  // The neck sits a quarter of the settle span (0.3) before full
  // settling, so 87.5 puts it at 80% of the width.
  areaChannelAt: 87.5,
  areaHeight: 180,
  // About twice the neck's height, so the bell ends three times as wide.
  areaFlare: 360,
};

const GRAPHIC_LABELS = {
  v1: "v1",
  v2: "v2 Jet",
  v3: "v3 Streams",
  v4: "v4 Cone",
  v5: "v5 Spiral",
  v6: "v6 Grid",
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
  const { areaChannelAt, areaHeight, areaFlare } = state;
  const field = useMemo<FieldFactory | undefined>(() => {
    if (graphic === "v1") return undefined;
    if (graphic === "v6") {
      const config = {
        streams: 1,
        streamPx: areaHeight,
        // Half v3's density: a 7px pitch puts about half as many dots in
        // each patch of grid as its 5px one.
        gapPx: 7,
        channelAt: areaChannelAt / 100,
        flarePx: areaFlare,
      };
      return (canvas, colours) => createStreams(canvas, colours, config);
    }
    if (graphic === "v5") {
      const config = {
        streams: 1,
        streamPx: spiralWidth,
        gapPx: 4,
        channelAt: spiralChannelAt / 100,
        spiral: spiralTurns,
        // A longer run in than v3's, so the turn is spread out and gentle.
        settleSpan: 0.42,
      };
      return (canvas, colours) => createStreams(canvas, colours, config);
    }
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
  ]);
  const hero = useMemo(
    () => ({ palette, background, field }),
    [palette, background, field],
  );

  const set = <K extends keyof LabState>(key: K, value: LabState[K]) =>
    setState((prev) => ({ ...prev, [key]: value }));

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
            `v6: one grid ${areaHeight}px tall, formed by ${areaChannelAt}%, opening ${areaFlare}px wider`,
          ]
        : []),
      ...(graphic === "v5"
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
                {(["v1", "v2", "v3", "v4", "v5", "v6"] as const).map((v) => (
                  <PanelButton
                    key={v}
                    flex="1"
                    px="4px"
                    whiteSpace="nowrap"
                    aria-pressed={graphic === v}
                    bg={graphic === v ? "rgba(255,255,255,0.22)" : undefined}
                    onClick={() => set("graphic", v)}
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
              {graphic === "v6" && (
                <>
                  <Slider
                    label="Formed by"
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
                </>
              )}
              {graphic === "v5" && (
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
