import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { drawLight, lightTint } from "@/components/site/canvas/luminous-dot";
import { useCanvasLoop } from "@/components/site/canvas/use-canvas-loop";
import { useMemo } from "react";

// Coordinates measured on the original renders at 320px wide. Their heights
// differ, so scale both axes by the width to keep lights on the artwork.
type Point = [number, number];
type Path = Point[];
const agents: Path = [
  [71, 79],
  [173, 48],
  [249, 70],
  [202, 126],
  [148, 126],
];
const paths = {
  Applications: [
    [
      [1, 96],
      [165, 4],
      [239, 44],
    ],
    [
      [1, 96],
      [146, 185],
      [319, 91],
    ],
    [
      [70, 72],
      [104, 54],
      [150, 80],
      [117, 99],
      [70, 72],
    ],
    [
      [197, 68],
      [256, 35],
      [319, 71],
      [256, 105],
      [197, 68],
      [197, 89],
      [256, 125],
      [319, 90],
    ],
    [
      [256, 105],
      [256, 125],
    ],
    [
      [96, 107],
      [118, 95],
      [137, 106],
      [113, 119],
      [96, 107],
    ],
    [
      [113, 119],
      [112, 128],
      [96, 137],
      [148, 169],
      [175, 154],
      [122, 123],
      [135, 116],
      [135, 106],
    ],
  ],
  Agents: [
    agents,
    [agents[0], agents[4]],
    [agents[1], agents[3]],
    [agents[1], agents[4]],
  ],
  Ontology: [
    [
      [6, 108],
      [33, 91],
      [56, 79],
      [107, 108],
      [160, 74],
      [213, 109],
      [263, 81],
    ],
    [
      [56, 79],
      [109, 37],
      [160, 66],
      [211, 36],
    ],
    [
      [57, 137],
      [107, 108],
      [160, 148],
      [213, 109],
      [265, 137],
    ],
    [
      [57, 137],
      [160, 148],
      [211, 177],
      [160, 206],
      [135, 163],
      [160, 148],
      [160, 74],
    ],
    [
      [6, 108],
      [56, 137],
      [109, 179],
      [160, 206],
      [211, 179],
      [264, 137],
      [314, 108],
      [264, 79],
      [211, 49],
      [160, 74],
    ],
    [
      [109, 37],
      [160, 9],
      [211, 37],
      [211, 49],
    ],
  ],
  Infrastructure: [],
} satisfies Record<string, Path[]>;

const buildLights = (layer: keyof typeof paths) => {
  // Stable scatter across resizes and reduced-motion changes.
  let seed = 391;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const edges = paths[layer].flatMap((path) =>
    path.slice(1).map(([x, y], i) => {
      const [x0, y0] = path[i];
      return { x: x0, y: y0, dx: x - x0, dy: y - y0 };
    }),
  );
  const particles = Array.from(
    { length: layer === "Infrastructure" ? 1050 : edges.length * 18 },
    (_, i) => {
      const edge = edges.length ? edges[i % edges.length] : undefined;
      const u = random(),
        v = random();
      const x = edge ? edge.x + edge.dx * u : 160 + (u - v) * 153;
      const y = edge ? edge.y + edge.dy * u : 34 + (u + v) * 87;
      return {
        x,
        y,
        phase: random() * Math.PI * 2,
        depth: random() ** 5,
        tint: lightTint(random()),
      };
    },
  );
  return { edges, particles };
};

export const LayerLights = ({ layer }: { layer: keyof typeof paths }) => {
  const { edges, particles } = useMemo(() => buildLights(layer), [layer]);
  const ref = useCanvasLoop(({ ctx, w, h, t }) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.scale(w / 320, w / 320);
    ctx.globalCompositeOperation = "lighter";
    const pulse = (phase: number) => 0.5 + 0.5 * Math.sin(t * 1.35 + phase);
    const base = layer === "Infrastructure";
    for (const p of particles) {
      const k = pulse(p.phase);
      drawLight(
        ctx,
        p.x,
        p.y - (base ? 5 * k : 0),
        0.28 + 0.53 * p.depth,
        p.tint,
        (0.26 + 0.55 * p.depth) * (0.55 + 0.45 * k),
      );
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(181,214,255,0.35)";
    ctx.lineWidth = 0.34;
    ctx.beginPath();
    for (const e of edges) {
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.dx, e.y + e.dy);
    }
    ctx.stroke();
    edges.forEach((e, i) => {
      const k = (t * (layer === "Applications" ? 0.08 : 0.14) + i * 0.618) % 1;
      if (layer !== "Agents")
        drawLight(
          ctx,
          e.x,
          e.y,
          0.7 + 0.4 * pulse(i),
          i % 7 === 1 ? 2 : 1,
          0.85,
        );
      if (i % 2 === 0)
        drawLight(
          ctx,
          e.x + k * e.dx,
          e.y + k * e.dy,
          1.1,
          0,
          Math.sin(k * Math.PI),
        );
    });
    if (layer === "Agents")
      agents.forEach(([x, y], i) => {
        const k = pulse(i * 2);
        drawLight(ctx, x, y, 3.4 + 1.6 * k, i === 2 ? 2 : 1, 0.5 + k * 0.3);
        drawLight(ctx, x, y, 1.65 + k, 0, 1);
      });
    ctx.restore();
  });
  return (
    <CanvasFill
      ref={ref}
      opacity="var(--layer-light, 1)"
      pointerEvents="none"
    />
  );
};
