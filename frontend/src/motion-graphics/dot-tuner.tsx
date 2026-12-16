import { brandColor, brandFonts, brandPalette } from "@/brand-system";
import { Box, chakra } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import {
  type DotStyle,
  hexToRgb,
  mix,
  type ParticlePalette,
  toHex,
} from "./palette";

/**
 * A development-only panel for tuning a hero's dot colors live: each dot
 * style's color, lift and share, the highlight, `shadow` and `fade`, and the
 * hero's background gradient (stops, positions, angle; one stop is a solid
 * color). The page's ParticleStage takes the edited palette through
 * `onChange` and redraws without restarting; HomeHeroGraphic lays the edited
 * background over the hero and its veil. "Copy" puts the palette on the
 * clipboard as a TS object literal for the hero's palette constant, with the
 * background as a CSS gradient string (or shows them to copy by hand if the
 * clipboard is blocked); "Reset" goes back to the code's. Edits are kept per
 * look in localStorage, until the code's palette or background changes.
 *
 * Stops marked "drift" move with the light hero's --hero-drift animation,
 * as the code's two blues do, so drift keeps running while you edit.
 *
 * Mount it only under `import.meta.env.DEV`. Opens with `?dots=1` or its
 * toggle button.
 */

type Highlight = NonNullable<ParticlePalette["highlight"]>;

type Stop = {
  color: string;
  /** Position along the gradient, 0–100%. */
  pos: number;
  /** Moves with the hero's --hero-drift animation. */
  drift: boolean;
};

type Background = { angle: number; stops: Stop[] };

type Draft = {
  dots: DotStyle[];
  shadow: { on: boolean; color: string };
  /** `match` takes the edited background's color at its middle. */
  fade: { on: boolean; color: string; match?: boolean };
  highlight: { on: boolean } & Highlight;
  background: Background;
  /** Dots on a wide stage (phones draw the version's mobile share of it). */
  count: number;
};

/** What the tuner hands the hero: its palette and background. */
export type TunedHero = {
  palette: ParticlePalette;
  background: string;
  /** The version's dot count, when it differs from the code's. */
  count?: number;
};

/** The density slider's range, as shares of the code's count. */
const DENSITY = { min: 0.25, max: 2 };
/** How long the count waits after the last change before the dots rebuild. */
const COUNT_DEBOUNCE_MS = 300;

const DRIFT = "--hero-drift";

/** Brand CSS variables back to their hexes, to read the code's gradients. */
const TOKEN_HEX = new Map(
  Object.entries(brandColor).flatMap(([hue, steps]) =>
    Object.entries(steps).map(([step, cssVar]) => [
      cssVar,
      (brandPalette as Record<string, Record<string, string>>)[hue][step],
    ]),
  ),
);

/** Splits on commas outside parentheses. */
const splitTop = (s: string) => {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") depth++;
    else if (s[i] === ")") depth--;
    else if (s[i] === "," && depth === 0) {
      out.push(s.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(s.slice(start).trim());
  return out;
};

/** Reads a `linear-gradient(...)` of brand tokens or hexes into stops. */
const parseBackground = (css: string): Background => {
  const inner = css.slice(css.indexOf("(") + 1, css.lastIndexOf(")"));
  const parts = splitTop(inner);
  const angle = /deg$/.test(parts[0]) ? parseFloat(parts.shift()!) : 180;
  const stops = parts.map((part, i, all) => {
    const m = /^(var\([^)]*\)|#[0-9a-f]+|rgba?\([^)]*\))\s*(.*)$/i.exec(part);
    const token = m?.[1] ?? "#888888";
    const color = hex6(
      token.startsWith("#") ? token : (TOKEN_HEX.get(token) ?? "#888888"),
    );
    const at = /(-?[\d.]+)%/.exec(m?.[2] ?? "");
    const pos = at
      ? parseFloat(at[1])
      : (i / Math.max(all.length - 1, 1)) * 100;
    return { color, pos, drift: part.includes(DRIFT) };
  });
  return { angle, stops };
};

const sortStops = (stops: Stop[]) => [...stops].sort((a, b) => a.pos - b.pos);

/** The background as CSS; one stop is a solid color. */
const toCss = ({ angle, stops }: Background) => {
  if (stops.length === 1)
    return `linear-gradient(${stops[0].color}, ${stops[0].color})`;
  const at = (s: Stop) =>
    s.drift ? `calc(${round(s.pos)}% + var(${DRIFT}, 0%))` : `${round(s.pos)}%`;
  return `linear-gradient(${round(angle)}deg, ${sortStops(stops)
    .map((s) => `${s.color} ${at(s)}`)
    .join(", ")})`;
};

/** The gradient's color at `t` (0–100), with drift at rest. */
const sample = ({ stops }: Background, t: number) => {
  const sorted = sortStops(stops);
  if (t <= sorted[0].pos) return sorted[0].color;
  for (let i = 1; i < sorted.length; i++) {
    const [a, b] = [sorted[i - 1], sorted[i]];
    if (t <= b.pos)
      return toHex(
        mix(
          hexToRgb(a.color),
          hexToRgb(b.color),
          (t - a.pos) / (b.pos - a.pos || 1),
        ),
      );
  }
  return sorted[sorted.length - 1].color;
};

/** A highlight to start from when the code's palette has none. */
const NEW_HIGHLIGHT: Highlight = {
  color: "#bfe6fa",
  lift: 0.2,
  threshold: 0.55,
  softness: 0.3,
};

/** Any hex as six-digit lowercase, as color inputs need. */
const hex6 = (color: string) => toHex(hexToRgb(color));
const isHex = (s: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s);
const round = (v: number) => Math.round(v * 1000) / 1000;

const toDraft = (
  p: ParticlePalette,
  background: string,
  count: number,
): Draft => ({
  dots: p.dots.map((d) => ({ ...d, color: hex6(d.color) })),
  shadow: { on: Boolean(p.shadow), color: hex6(p.shadow ?? "#1f2a33") },
  fade: { on: Boolean(p.fade), color: hex6(p.fade ?? "#4a6e8a") },
  highlight: {
    on: Boolean(p.highlight),
    ...(p.highlight ?? NEW_HIGHLIGHT),
    color: hex6(p.highlight?.color ?? NEW_HIGHLIGHT.color),
  },
  background: parseBackground(background),
  count,
});

/** The color far dots fade toward: the background's middle, when matched. */
const fadeColor = (d: Draft) =>
  d.fade.match ? sample(d.background, 50) : d.fade.color;

const fromDraft = (
  base: ParticlePalette,
  d: Draft,
  count?: number,
): TunedHero => {
  const { on, ...highlight } = d.highlight;
  return {
    palette: {
      ...base,
      dots: d.dots,
      shadow: d.shadow.on ? d.shadow.color : undefined,
      fade: d.fade.on ? fadeColor(d) : undefined,
      highlight: on ? highlight : undefined,
    },
    background: toCss(d.background),
    count,
  };
};

/** The edited fields as a literal to paste over the hero's palette. */
const toLiteral = (d: Draft, versionName: string) => {
  const dot = (s: DotStyle) =>
    `    { color: "${s.color}", share: ${round(s.share)}, size: [${s.size.join(", ")}], lift: ${round(s.lift ?? 0.4)} },`;
  const h = d.highlight;
  return [
    "{",
    "  ...particlePalette,",
    ...(d.shadow.on ? [`  shadow: "${d.shadow.color}",`] : []),
    ...(d.fade.on ? [`  fade: "${fadeColor(d)}",`] : []),
    "  dots: [",
    ...d.dots.map(dot),
    "  ],",
    ...(h.on
      ? [
          "  highlight: {",
          `    color: "${h.color}",`,
          `    lift: ${round(h.lift ?? 0.4)},`,
          `    threshold: ${round(h.threshold)},`,
          `    softness: ${round(h.softness)},`,
          "  },",
        ]
      : []),
    "}",
    "",
    "// The hero's background (HERO_BG_LIGHT or HERO_BG_DARK):",
    `\`${toCss(d.background)}\``,
    "",
    `// ${versionName}'s dot count:`,
    `count: ${d.count},`,
  ].join("\n");
};

const storageKey = (look: string) => `dot-tuner:${look}`;

/**
 * Saved edits carry the code's palette, background and count they were made from,
 * and are dropped once the code changes, so stale edits never hide it.
 */
type Saved = { code: string; draft: Draft };

const codeOf = (base: ParticlePalette, background: string, count: number) =>
  JSON.stringify({ base, background, count });

const load = (look: string, code: string): Draft | null => {
  try {
    const raw = window.localStorage.getItem(storageKey(look));
    if (!raw) return null;
    const saved = JSON.parse(raw) as Partial<Saved>;
    if (saved.code === code && saved.draft) return saved.draft;
    window.localStorage.removeItem(storageKey(look));
    return null;
  } catch {
    return null;
  }
};

const save = (look: string, code: string, draft: Draft | null) => {
  try {
    if (draft)
      window.localStorage.setItem(
        storageKey(look),
        JSON.stringify({ code, draft } satisfies Saved),
      );
    else window.localStorage.removeItem(storageKey(look));
  } catch {
    // Storage blocked: edits last only for this visit.
  }
};

const Input = chakra("input");
const Btn = chakra("button");
const TextArea = chakra("textarea");

const btnStyle = {
  px: "2.5",
  py: "1",
  fontSize: "12px",
  borderWidth: "1px",
  borderColor: "rgba(255,255,255,0.25)",
  borderRadius: "4px",
  cursor: "pointer",
  bg: "rgba(255,255,255,0.06)",
  _hover: { bg: "rgba(255,255,255,0.14)" },
} as const;

/** A color picker and a hex field that commits only valid hexes. */
const ColorField = ({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (hex: string) => void;
  disabled?: boolean;
}) => {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <Box display="flex" gap="2" alignItems="center">
      <Input
        type="color"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        w="28px"
        h="22px"
        p="0"
        border="none"
        bg="transparent"
        cursor="pointer"
      />
      <Input
        value={text}
        disabled={disabled}
        spellCheck={false}
        onChange={(e) => {
          setText(e.target.value);
          if (isHex(e.target.value)) onChange(hex6(e.target.value));
        }}
        w="80px"
        px="1.5"
        py="0.5"
        fontFamily="mono"
        fontSize="12px"
        bg="rgba(255,255,255,0.06)"
        borderWidth="1px"
        borderColor={isHex(text) ? "rgba(255,255,255,0.2)" : "#e5484d"}
        borderRadius="3px"
        color="inherit"
      />
    </Box>
  );
};

const Slider = ({
  label,
  value,
  onChange,
  disabled,
  min = 0,
  max = 1,
  step = 0.01,
  digits = 2,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  digits?: number;
}) => (
  <Box
    as="label"
    display="grid"
    gridTemplateColumns="68px 1fr 40px"
    alignItems="center"
    gap="2"
    fontSize="12px"
    opacity={disabled ? 0.4 : 1}
  >
    <span>{label}</span>
    <Input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(Number(e.target.value))}
      w="100%"
      accentColor="#7db8d4"
    />
    <Box as="span" textAlign="right" fontFamily="mono">
      {value.toFixed(digits)}
    </Box>
  </Box>
);

const Group = ({
  title,
  toggle,
  children,
}: {
  title: string;
  toggle?: { on: boolean; set: (on: boolean) => void };
  children: React.ReactNode;
}) => (
  <Box
    display="grid"
    gap="2"
    py="3"
    borderTopWidth="1px"
    borderColor="rgba(255,255,255,0.12)"
  >
    <Box display="flex" alignItems="center" justifyContent="space-between">
      <Box
        fontSize="11px"
        letterSpacing="0.06em"
        textTransform="uppercase"
        fontWeight="500"
      >
        {title}
      </Box>
      {toggle && (
        <Box as="label" display="flex" gap="1.5" fontSize="12px">
          <input
            type="checkbox"
            checked={toggle.on}
            onChange={(e) => toggle.set(e.target.checked)}
          />
          on
        </Box>
      )}
    </Box>
    {children}
  </Box>
);

export const DotTuner = ({
  look,
  base,
  baseBackground,
  baseCount,
  versionName,
  onChange,
}: {
  /** Which hero this tunes; edits are stored per look. */
  look: string;
  /** The code's palette, which Reset returns to. */
  base: ParticlePalette;
  /** The code's background, as CSS, which Reset returns to. */
  baseBackground: string;
  /** The code version's dot count, which Reset returns to. */
  baseCount: number;
  /** The code's name for that version, for Copy. */
  versionName: string;
  /** The edited palette and background, or null for the code's. */
  onChange: (tuned: TunedHero | null) => void;
}) => {
  const [open, setOpen] = useState(
    () => new URLSearchParams(window.location.search).get("dots") === "1",
  );
  const code = codeOf(base, baseBackground, baseCount);
  const [draft, setDraft] = useState<Draft | null>(() => load(look, code));
  // A hot reload that changes the code's palette drops edits made on the old one.
  const [codeSeen, setCodeSeen] = useState(code);
  if (codeSeen !== code) {
    setCodeSeen(code);
    setDraft(null);
  }
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState<string | null>(null);
  const shown = useMemo(
    () => draft ?? toDraft(base, baseBackground, baseCount),
    [draft, base, baseBackground, baseCount],
  );
  // A new count rebuilds the dots, so it waits until the slider settles.
  const [appliedCount, setAppliedCount] = useState(shown.count);
  useEffect(() => {
    const id = window.setTimeout(
      () => setAppliedCount(shown.count),
      COUNT_DEBOUNCE_MS,
    );
    return () => window.clearTimeout(id);
  }, [shown.count]);
  const canDrift = baseBackground.includes(DRIFT);

  useEffect(() => {
    const count = appliedCount === baseCount ? undefined : appliedCount;
    onChange(draft ? fromDraft(base, draft, count) : null);
    save(look, code, draft);
  }, [draft, base, code, look, onChange, appliedCount, baseCount]);

  const edit = (fn: (d: Draft) => Draft) => setDraft(fn(shown));
  const setDot = (i: number, patch: Partial<DotStyle>) =>
    edit((d) => ({
      ...d,
      dots: d.dots.map((s, k) => (k === i ? { ...s, ...patch } : s)),
    }));
  /** Edits the background; far dots then fade toward its middle. */
  const editBg = (fn: (b: Background) => Background) =>
    edit((d) => ({
      ...d,
      background: fn(d.background),
      fade: { ...d.fade, on: true, match: true },
    }));
  const setStop = (i: number, patch: Partial<Stop>) =>
    editBg((b) => ({
      ...b,
      stops: b.stops.map((s, k) => (k === i ? { ...s, ...patch } : s)),
    }));
  const addStop = () =>
    editBg((b) => {
      const sorted = sortStops(b.stops);
      const last = sorted[sorted.length - 1];
      const prev = sorted[sorted.length - 2];
      const pos = prev ? (prev.pos + last.pos) / 2 : 100;
      return {
        ...b,
        stops: [...b.stops, { color: sample(b, pos), pos, drift: false }],
      };
    });
  const total = shown.dots.reduce((sum, s) => sum + s.share, 0);

  const copy = async () => {
    const text = toLiteral(shown, versionName);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard blocked: show the literal to copy by hand.
      setFallback(text);
    }
  };

  const panel = {
    position: "fixed",
    zIndex: 2000,
    fontFamily: brandFonts.sans,
    color: "#eef2f5",
    bg: "rgba(16,20,26,0.92)",
    backdropFilter: "blur(8px)",
    boxShadow: "0 8px 28px rgba(0,0,0,0.35)",
  } as const;

  if (!open)
    return (
      <Btn
        {...panel}
        {...btnStyle}
        // Bottom left: the dev annotation toolbar holds the bottom right.
        left="4"
        bottom="4"
        px="3"
        py="1.5"
        data-dot-tuner="toggle"
        onClick={() => setOpen(true)}
      >
        Dots
      </Btn>
    );

  return (
    <Box
      {...panel}
      data-dot-tuner="panel"
      top="72px"
      right="3"
      w="300px"
      maxW="calc(100vw - 24px)"
      maxH="calc(100vh - 88px)"
      overflowY="auto"
      borderRadius="8px"
      px="4"
      pt="3"
      pb="1"
    >
      <Box display="flex" alignItems="center" gap="2" pb="3">
        <Box fontSize="13px" fontWeight="500" flex="1">
          Dots · {look}
          {draft && (
            <Box as="span" color="#f5a524">
              {" "}
              (edited)
            </Box>
          )}
        </Box>
        <Btn {...btnStyle} onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </Btn>
        <Btn {...btnStyle} onClick={() => setDraft(null)}>
          Reset
        </Btn>
        <Btn
          {...btnStyle}
          aria-label="Close dot tuner"
          onClick={() => setOpen(false)}
        >
          ×
        </Btn>
      </Box>

      {fallback && (
        <TextArea
          readOnly
          value={fallback}
          onFocus={(e) => e.target.select()}
          onBlur={() => setFallback(null)}
          autoFocus
          w="100%"
          h="180px"
          mb="3"
          p="2"
          fontFamily="mono"
          fontSize="11px"
          bg="rgba(0,0,0,0.4)"
          color="inherit"
          borderRadius="4px"
        />
      )}
      {shown.dots.map((s, i) => (
        <Group key={i} title={i === 0 ? "Dots 1 · main" : `Dots ${i + 1}`}>
          <ColorField
            value={s.color}
            onChange={(color) => setDot(i, { color })}
          />
          <Slider
            label="lift"
            value={s.lift ?? 0.4}
            onChange={(lift) => setDot(i, { lift })}
          />
          <Slider
            label="share"
            value={s.share}
            onChange={(share) => setDot(i, { share })}
          />
        </Group>
      ))}
      <Box
        fontSize="11px"
        pb="2"
        color={
          Math.abs(total - 1) > 0.005 ? "#f5a524" : "rgba(255,255,255,0.6)"
        }
      >
        Shares sum to {total.toFixed(2)}
        {Math.abs(total - 1) > 0.005 &&
          " (should be 1; the last style takes up the rest)"}
      </Box>

      <Group title="Density">
        <Slider
          label="dots %"
          value={(shown.count / baseCount) * 100}
          min={DENSITY.min * 100}
          max={DENSITY.max * 100}
          step={1}
          digits={0}
          onChange={(pct) =>
            edit((d) => ({ ...d, count: Math.round((baseCount * pct) / 100) }))
          }
        />
        <Box
          as="label"
          display="flex"
          alignItems="center"
          gap="2"
          fontSize="12px"
        >
          <span>count</span>
          <Input
            type="number"
            data-dot-tuner="count"
            min={1}
            max={baseCount * 4}
            step={1}
            value={shown.count}
            onChange={(e) => {
              const n = Math.round(Number(e.target.value));
              if (n >= 1 && n <= baseCount * 4)
                edit((d) => ({ ...d, count: n }));
            }}
            w="88px"
            px="1.5"
            py="0.5"
            fontFamily="mono"
            fontSize="12px"
            bg="rgba(255,255,255,0.06)"
            borderWidth="1px"
            borderColor="rgba(255,255,255,0.2)"
            borderRadius="3px"
            color="inherit"
          />
          <Box as="span" color="rgba(255,255,255,0.6)">
            of {baseCount.toLocaleString("en-US")} in code
          </Box>
        </Box>
      </Group>

      <Group title="Background">
        <Box
          h="18px"
          borderRadius="3px"
          bgImage={toCss({ ...shown.background, angle: 90 })}
          borderWidth="1px"
          borderColor="rgba(255,255,255,0.2)"
        />
        <Slider
          label="angle°"
          value={shown.background.angle}
          min={0}
          max={360}
          step={0.5}
          digits={1}
          disabled={shown.background.stops.length === 1}
          onChange={(angle) => editBg((b) => ({ ...b, angle }))}
        />
        {shown.background.stops.map((stop, i) => (
          <Box key={i} display="grid" gap="1.5" pt="2" data-dot-tuner="stop">
            <Box display="flex" alignItems="center" gap="2">
              <ColorField
                value={stop.color}
                onChange={(color) => setStop(i, { color })}
              />
              {canDrift && (
                <Box as="label" display="flex" gap="1" fontSize="12px">
                  <input
                    type="checkbox"
                    checked={stop.drift}
                    onChange={(e) => setStop(i, { drift: e.target.checked })}
                  />
                  drift
                </Box>
              )}
              <Btn
                {...btnStyle}
                ml="auto"
                px="2"
                py="0"
                aria-label={`Remove stop ${i + 1}`}
                disabled={shown.background.stops.length === 1}
                opacity={shown.background.stops.length === 1 ? 0.4 : 1}
                onClick={() =>
                  editBg((b) => ({
                    ...b,
                    stops: b.stops.filter((_, k) => k !== i),
                  }))
                }
              >
                −
              </Btn>
            </Box>
            {shown.background.stops.length > 1 && (
              <Slider
                label="position %"
                value={stop.pos}
                min={0}
                max={100}
                step={0.5}
                digits={1}
                onChange={(pos) => setStop(i, { pos })}
              />
            )}
          </Box>
        ))}
        <Box display="flex" gap="2" pt="1">
          <Btn {...btnStyle} onClick={addStop}>
            Add stop
          </Btn>
          <Btn
            {...btnStyle}
            onClick={() =>
              editBg((b) => ({
                ...b,
                stops: [{ ...sortStops(b.stops)[0], pos: 0 }],
              }))
            }
          >
            Solid
          </Btn>
        </Box>
      </Group>

      <Group
        title="Highlight"
        toggle={{
          on: shown.highlight.on,
          set: (on) =>
            edit((d) => ({ ...d, highlight: { ...d.highlight, on } })),
        }}
      >
        <ColorField
          value={shown.highlight.color}
          disabled={!shown.highlight.on}
          onChange={(color) =>
            edit((d) => ({ ...d, highlight: { ...d.highlight, color } }))
          }
        />
        {(["lift", "threshold", "softness"] as const).map((key) => (
          <Slider
            key={key}
            label={key}
            value={shown.highlight[key] ?? 0.4}
            disabled={!shown.highlight.on}
            onChange={(v) =>
              edit((d) => ({ ...d, highlight: { ...d.highlight, [key]: v } }))
            }
          />
        ))}
      </Group>

      {(["shadow", "fade"] as const).map((key) => (
        <Group
          key={key}
          title={key === "shadow" ? "Shadow (darkest tone)" : "Fade (far dots)"}
          toggle={{
            on: shown[key].on,
            set: (on) => edit((d) => ({ ...d, [key]: { ...d[key], on } })),
          }}
        >
          <ColorField
            value={key === "fade" ? fadeColor(shown) : shown[key].color}
            disabled={!shown[key].on || (key === "fade" && shown.fade.match)}
            onChange={(color) =>
              edit((d) => ({ ...d, [key]: { ...d[key], color } }))
            }
          />
          {key === "fade" && (
            <Box as="label" display="flex" gap="1.5" fontSize="12px">
              <input
                type="checkbox"
                checked={Boolean(shown.fade.match)}
                disabled={!shown.fade.on}
                onChange={(e) =>
                  edit((d) => ({
                    ...d,
                    fade: {
                      ...d.fade,
                      match: e.target.checked,
                      color: fadeColor(d),
                    },
                  }))
                }
              />
              match background (its middle)
            </Box>
          )}
        </Group>
      ))}
    </Box>
  );
};
