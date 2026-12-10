import { brandColor as c, brandFonts } from "@/brand-system";
import { duration, ease, useMotionEnabled } from "@/motion";
import { motion } from "motion/react";

/**
 * The platform's four layers as an isometric stack of panes, drawn in SVG:
 * data at the bottom, applications on top. Each pane carries a glyph for its
 * layer (sources, an entity graph, agent flows, application windows).
 *
 * `active` lights one pane and pales the rest (a sticky-scroll diagram);
 * without it every pane is lit in its own blue. `assemble` lifts the panes
 * apart on mount, `float` keeps them gently bobbing. Decorative: the layers
 * are always named in the page's own text.
 */

/** Half-width and half-depth of a pane on screen, in viewBox units. */
const A = 160;
const B = 92;
/** A pane's thickness. */
const T = 7;
const PANES = 4;

type Tone = "light" | "dark";

/** Lit pane fills, bottom to top, per ground. */
const FILL: Record<Tone, string[]> = {
  light: [c.blue.ink, c.blue.harbor, c.blue.dusk, c.blue.frost],
  dark: [c.blue.harbor, c.blue.periwinkle, c.blue.dusk, c.blue.frost],
};
/** Glyph ink on each lit pane. */
const GLYPH = [c.neutral.paper, c.neutral.paper, c.neutral.paper, c.blue.ink];

type Props = {
  /** The lit pane, 0 (data) to 3 (applications); omit to light all. */
  active?: number | null;
  /** Names beside the panes, bottom to top. */
  labels?: readonly string[];
  /** Vertical distance between panes, in viewBox units. */
  spread?: number;
  tone?: Tone;
  assemble?: boolean;
  float?: boolean;
};

/** A point on a pane centred at (cx, cy): u runs to the lower right, v to the lower left, both -1 to 1. */
const iso = (cx: number, cy: number) => (u: number, v: number) =>
  [cx + ((u - v) / 2) * A, cy + ((u + v) / 2) * B] as const;

const pts = (list: (readonly [number, number])[]) =>
  list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** The marks on a pane's top face, one set per layer. */
const Glyph = ({
  layer,
  at,
  color,
}: {
  layer: number;
  at: ReturnType<typeof iso>;
  color: string;
}) => {
  const line = { stroke: color, strokeWidth: 1.2, fill: "none" } as const;
  if (layer === 0) {
    // Data: an even grid of sources.
    const steps = [-0.72, -0.48, -0.24, 0, 0.24, 0.48, 0.72];
    return (
      <g style={{ fill: color }}>
        {steps.flatMap((u) =>
          steps.map((v) => {
            const [x, y] = at(u, v);
            return <circle key={`${u},${v}`} cx={x} cy={y} r={1.9} />;
          }),
        )}
      </g>
    );
  }
  if (layer === 1) {
    // Ontology: entities and the relations between them.
    const nodes: [number, number][] = [
      [-0.6, -0.45],
      [0.05, -0.68],
      [0.6, -0.2],
      [-0.15, 0.1],
      [0.5, 0.55],
      [-0.62, 0.55],
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 3],
      [3, 4],
      [3, 5],
      [2, 4],
    ];
    return (
      <g>
        {edges.map(([a, b]) => {
          const [x1, y1] = at(...nodes[a]);
          const [x2, y2] = at(...nodes[b]);
          return (
            <line
              key={`${a}-${b}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              style={line}
            />
          );
        })}
        {nodes.map(([u, v]) => {
          const [x, y] = at(u, v);
          return (
            <ellipse
              key={`${u},${v}`}
              cx={x}
              cy={y}
              rx={7}
              ry={4}
              style={{ fill: color }}
            />
          );
        })}
      </g>
    );
  }
  if (layer === 2) {
    // Agents: work moving across the pane.
    return (
      <g>
        {[-0.5, 0, 0.5].map((v) => {
          const [x1, y1] = at(-0.78, v);
          const [x2, y2] = at(0.62, v);
          const [hx, hy] = at(0.78, v);
          const [ax, ay] = at(0.6, v - 0.12);
          const [bx, by] = at(0.6, v + 0.12);
          return (
            <g key={v}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                style={{ ...line, strokeDasharray: "5 5" }}
              />
              <polygon
                points={pts([
                  [hx, hy],
                  [ax, ay],
                  [bx, by],
                ])}
                style={{ fill: color }}
              />
            </g>
          );
        })}
      </g>
    );
  }
  // Applications: windows over the foundation.
  const windows: [number, number, number, number][] = [
    [-0.78, -0.1, -0.78, -0.08],
    [0.06, 0.78, -0.78, -0.08],
    [-0.78, 0.78, 0.08, 0.78],
  ];
  return (
    <g>
      {windows.map(([u0, u1, v0, v1]) => (
        <polygon
          key={`${u0},${v0}`}
          points={pts([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)])}
          style={line}
        />
      ))}
    </g>
  );
};

export const LayerStack = ({
  active = null,
  labels,
  spread = 84,
  tone = "light",
  assemble,
  float,
}: Props) => {
  const enabled = useMotionEnabled();
  const cx = A + 8;
  const top = B + 22;
  const bottom = top + (PANES - 1) * spread;
  const width = labels ? cx + A + 230 : cx + A + 8;
  const height = bottom + B + T + 14;
  const fade = enabled ? "fill 400ms ease, stroke 400ms ease" : undefined;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ display: "block", overflow: "visible" }}
    >
      {Array.from({ length: PANES }, (_, layer) => {
        const cy = bottom - layer * spread;
        const at = iso(cx, cy);
        const lit = active === null || active === layer;
        const fill = lit
          ? FILL[tone][layer]
          : tone === "light"
            ? c.neutral.white
            : c.night[650];
        const stroke = lit
          ? FILL[tone][layer]
          : tone === "light"
            ? c.gray[250]
            : c.night[600];
        const glyph = lit
          ? GLYPH[layer]
          : tone === "light"
            ? c.gray[300]
            : c.night[600];
        const side = `color-mix(in srgb, ${fill} 78%, ${c.blue.void})`;
        const [rx, ry] = at(1, -1);
        const [bx, by] = at(1, 1);
        const [lx, ly] = at(-1, 1);
        const lift = active === layer && enabled ? -10 : 0;

        return (
          <motion.g
            key={layer}
            initial={
              assemble && enabled
                ? { y: layer * spread * 0.8, opacity: 0 }
                : false
            }
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: duration.slow * 1.4,
              ease: ease.out,
              delay: 0.25 + layer * 0.12,
            }}
          >
            <motion.g
              animate={float && enabled ? { y: [0, -5, 0] } : { y: 0 }}
              transition={
                float && enabled
                  ? {
                      duration: 6,
                      ease: "easeInOut",
                      repeat: Infinity,
                      delay: layer * 0.7,
                    }
                  : undefined
              }
            >
              <motion.g
                animate={{ y: lift }}
                transition={{ duration: duration.base, ease: ease.out }}
              >
                {/* The pane's two visible edges, then its top face. */}
                <polygon
                  points={pts([
                    [lx, ly],
                    [bx, by],
                    [bx, by + T],
                    [lx, ly + T],
                  ])}
                  style={{ fill: side, transition: fade }}
                />
                <polygon
                  points={pts([
                    [bx, by],
                    [rx, ry],
                    [rx, ry + T],
                    [bx, by + T],
                  ])}
                  style={{
                    fill: `color-mix(in srgb, ${fill} 62%, ${c.blue.void})`,
                    transition: fade,
                  }}
                />
                <polygon
                  points={pts([at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)])}
                  style={{
                    fill,
                    stroke,
                    strokeWidth: 1,
                    transition: fade,
                  }}
                />
                <Glyph layer={layer} at={at} color={glyph} />
                {labels && (
                  <g>
                    <line
                      x1={rx + 10}
                      y1={ry}
                      x2={rx + 34}
                      y2={ry}
                      style={{
                        stroke:
                          tone === "light" ? c.gray[300] : c.neutral.graphite,
                        strokeWidth: 1,
                      }}
                    />
                    <text
                      x={rx + 44}
                      y={ry - 9}
                      style={{
                        fontFamily: brandFonts.sans,
                        fontSize: 11,
                        letterSpacing: 0.6,
                        fill:
                          tone === "light" ? c.neutral.slate : c.neutral.slate,
                      }}
                    >
                      {`0${layer + 1}`}
                    </text>
                    <text
                      x={rx + 44}
                      y={ry + 9}
                      style={{
                        fontFamily: brandFonts.sans,
                        fontSize: 15,
                        fontWeight: lit ? 500 : 400,
                        fill:
                          tone === "light"
                            ? lit
                              ? c.neutral.noir
                              : c.neutral.slate
                            : c.neutral.paper,
                        transition: fade,
                      }}
                    >
                      {labels[layer]}
                    </text>
                  </g>
                )}
              </motion.g>
            </motion.g>
          </motion.g>
        );
      })}
    </svg>
  );
};
