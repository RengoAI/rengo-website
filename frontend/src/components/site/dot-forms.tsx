import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { seededRandom } from "@/components/site/canvas/canvas-utils";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { HERO_PALETTE } from "@/components/site/confluence-field";

/** A dot to draw: where, how big, and how near (1) or far (0) it reads. */
type Dot = { x: number; y: number; r: number; near: number };

/** Turns a point about x (tilt) then y (turn), for a three-quarter view. */
const view = (x: number, y: number, z: number, tilt: number, turn: number) => {
  const y1 = y * Math.cos(tilt) - z * Math.sin(tilt);
  const z1 = y * Math.sin(tilt) + z * Math.cos(tilt);
  const x2 = x * Math.cos(turn) + z1 * Math.sin(turn);
  const z2 = -x * Math.sin(turn) + z1 * Math.cos(turn);
  return { x: x2, y: y1, z: z2 };
};

/** A globe of dotted latitude rings, its far side fainter. */
const sphere = (cx: number, cy: number, radius: number, gap: number) => {
  const dots: Dot[] = [];
  const rings = Math.round((Math.PI * radius) / (gap * 2.2));
  for (let i = 1; i < rings; i++) {
    const phi = (Math.PI * i) / rings;
    const ring = radius * Math.sin(phi);
    const count = Math.max(8, Math.round((2 * Math.PI * ring) / gap));
    for (let j = 0; j < count; j++) {
      const theta = (2 * Math.PI * j) / count;
      const p = view(
        ring * Math.cos(theta),
        radius * Math.cos(phi),
        ring * Math.sin(theta),
        0.42,
        0.3,
      );
      dots.push({ x: cx + p.x, y: cy - p.y, r: 1.25, near: p.z / radius });
    }
  }
  return dots;
};

/**
 * A column of dotted ellipses, swelling and narrowing down its length like
 * a turned vase, seen a little from above.
 */
const coil = (
  cx: number,
  top: number,
  length: number,
  width: number,
  gap: number,
) => {
  const dots: Dot[] = [];
  const rings = 15;
  for (let i = 0; i < rings; i++) {
    const t = i / (rings - 1);
    const rx =
      width * (0.32 + 0.68 * Math.abs(Math.sin(Math.PI * (t * 1.15 + 0.12))));
    const ry = rx * 0.13;
    const count = Math.round((2 * Math.PI * rx) / gap);
    for (let j = 0; j < count; j++) {
      const a = (2 * Math.PI * j) / count;
      dots.push({
        x: cx + rx * Math.cos(a),
        y: top + t * length + ry * Math.sin(a),
        r: 1.2,
        near: Math.sin(a),
      });
    }
  }
  return dots;
};

/** A loose ball of scattered dots, denser toward its middle. */
const cloud = (cx: number, cy: number, radius: number, count: number) => {
  const random = seededRandom(23);
  const dots: Dot[] = [];
  while (dots.length < count) {
    const x = random() * 2 - 1;
    const y = random() * 2 - 1;
    const z = random() * 2 - 1;
    if (x * x + y * y + z * z > 1) continue;
    dots.push({
      x: cx + x * radius,
      y: cy + y * radius,
      r: 0.8 + 1.3 * random() ** 2,
      near: z,
    });
  }
  return dots;
};

/**
 * Three dot forms, large and cropped by the band's edges: a globe off the
 * top left, a coil of rings down the right, a scattered ball rising from
 * the bottom. They keep clear of the centred heading and take the hero's
 * blues: the near colour in front, the far one behind, a little glow on
 * the nearest dots.
 */
const drawForms = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) => {
  const narrow = width < 700;
  const gap = 7.5 * Math.min(1, Math.max(0.75, width / 1440));
  const dots = narrow
    ? [
        ...sphere(width * -0.06, height * -0.02, height * 0.34, gap),
        ...coil(width * 0.98, height * 0.5, height * 0.85, height * 0.2, gap),
        ...cloud(width * 0.22, height * 1.08, height * 0.36, 900),
      ]
    : [
        ...sphere(width * 0.08, height * 0.02, height * 0.55, gap),
        ...coil(width * 0.88, height * 0.16, height * 1.05, height * 0.3, gap),
        ...cloud(width * 0.32, height * 1.12, height * 0.52, 2600),
      ];

  // Far dots first, so the near ones sit over them.
  dots.sort((a, b) => a.near - b.near);
  for (const dot of dots) {
    const depth = (dot.near + 1) / 2;
    ctx.fillStyle =
      depth > 0.92
        ? HERO_PALETTE.glow
        : depth > 0.45
          ? HERO_PALETTE.near
          : HERO_PALETTE.far;
    ctx.globalAlpha = 0.22 + 0.63 * depth;
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dot.r * (0.8 + 0.35 * depth), 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

/** The close's dot forms, drawn once per size. */
export const DotForms = () => {
  const ref = useStaticCanvas(drawForms);
  return <CanvasFill ref={ref} pointerEvents="none" />;
};
