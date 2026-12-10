import { brandPalette } from "@/brand-system";
import { type ParticleVersion } from "./engine";
import { mixHex } from "./palette";
import {
  blob,
  cloud,
  cube,
  cubeClusters,
  home,
  layers,
  sphere,
} from "./shapes";

/**
 * The hero prototypes, in tab order. Adding a version is adding an entry
 * here; `id` is its `?v=` value on the lab page.
 */

const shapes: ParticleVersion = {
  id: "shapes",
  label: "Shapes",
  description:
    "A cloud of dots forms a sphere, then a cube, then an organic blob, and cycles through the three.",
  count: 2600,
  // 1.5× the page's side-by-side size (0.68). Phones keep the page's size:
  // the blob already spans the screen's width there.
  framing: { wide: { scale: 1.02 } },
  // The bigger forms run behind the copy, so the backdrop there is stronger.
  veil: 1.4,
  initial: cloud(),
  stages: [
    { shape: sphere(1), morph: 2.4, hold: 2.2 },
    { shape: cube(0.8), morph: 2.4, hold: 2.2 },
    {
      // Keeps undulating, slowly, from landing until it morphs away.
      shape: blob({ amplitude: 0.26, frequency: 2.4, flow: 0.55 }),
      morph: 2.6,
      hold: 2.4,
    },
  ],
  camera: { spin: 0.18, tilt: 0.38, sway: 0.08, distance: 4.2 },
  dots: { scale: 1, jitter: 0.005 },
  stagger: 0.35,
  bulge: 0.14,
};

const clusters: ParticleVersion = {
  id: "clusters",
  label: "Clusters",
  description:
    "The cloud gathers into a handful of small cubes, holds, drifts back, and regathers in a new arrangement.",
  // Small, many dots, so the cubes read as fine, packed lattices. Phones
  // keep their smaller scene, so they need fewer (5,280).
  count: 12800,
  mobileRatio: 0.4125,
  // About 2× the page's side-by-side size (0.68): the outermost cubes may
  // reach the stage's edges. Phones go up only as far as the screen's width
  // allows.
  framing: { wide: { scale: 1.35, y: 0.44 }, narrow: { scale: 1.15, y: 0.71 } },
  // The bigger forms run behind the copy, so the backdrop there is stronger.
  veil: 1.6,
  // The dark half of the /brand-site hero gradient, over the whole stage,
  // with the harbor end taken a quarter of the way to black so the lower
  // half reads deeper.
  background: {
    gradient: [
      brandPalette.plum[900],
      mixHex(brandPalette.blue.harbor, "#000000", 0.25),
    ],
  },
  initial: cloud(),
  stages: [
    {
      shape: cubeClusters({ spread: [1.45, 0.8, 0.9] }),
      morph: 4.2,
      hold: 3.6,
    },
    { shape: home, morph: 4.2, hold: 2.4 },
  ],
  camera: { spin: 0.06, tilt: 0.3, sway: 0.05, distance: 5 },
  dots: { scale: 0.57, jitter: 0.008 },
  stagger: 0.5,
  bulge: 0.06,
};

const layerStack: ParticleVersion = {
  id: "layers",
  label: "Layers",
  description:
    "The cloud settles into four stacked sheets, one layer at a time from the bottom, floats, then lifts back into the cloud.",
  // Small, many dots, so the four stage-wide sheets read as fine, tightly
  // packed grids.
  count: 12800,
  // Full size, so the sheets run off both sides of the stage.
  framing: { wide: { scale: 1, y: 0.53 }, narrow: { y: 0.7 } },
  // The sheets run behind the copy, so the backdrop there is stronger.
  veil: 1.5,
  initial: cloud({ radius: [2.8, 1.2, 2] }),
  stages: [
    {
      shape: layers({ halfSize: [2, 2], gap: 0.72 }),
      morph: 4.4,
      hold: 4,
      stagger: 0.7,
    },
    { shape: home, morph: 3.4, hold: 2.2 },
  ],
  // A fixed three-quarter view, tilted just enough to open the sheets up; a
  // far camera (nearly flat projection) keeps every sheet equally open.
  camera: { spin: 0, yaw: Math.PI / 4, tilt: 0.11, sway: 0.012, distance: 30 },
  dots: { scale: 0.56, jitter: 0.004 },
  stagger: 0.4,
  bulge: 0.08,
  float: { amplitude: 0.04, speed: 0.9, phase: 2.4 },
};

/**
 * v1 Shapes at 1.5× its size, running past the stage's edges. Built from
 * `shapes`, so its stages and motion follow v1 unless overridden here.
 */
const shapesXl: ParticleVersion = {
  ...shapes,
  id: "shapes-xl",
  label: "Shapes XL",
  description:
    "v1’s sphere, cube and moving blob at one and a half times the size, running past the stage’s edges.",
  // The larger forms spread the dots thinner, so more, smaller dots.
  count: 5200,
  dots: { ...shapes.dots, scale: 0.65 },
  framing: { wide: { scale: 1.53 }, narrow: { scale: 1.25 } },
  veil: 1.6,
  // Calmer than v1: everything at 0.6× its pace, a 23.7s loop, and the
  // turn halved again on top (0.3× v1's).
  pace: 0.6,
  camera: { ...shapes.camera, spin: (shapes.camera?.spin ?? 0) * 0.5 },
};

export const particleVersions: ParticleVersion[] = [
  shapes,
  clusters,
  layerStack,
  shapesXl,
];
