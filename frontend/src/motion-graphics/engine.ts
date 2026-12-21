import { ease as easeTokens } from "@/motion";
import {
  FIGMA_FRAME_WIDTH,
  hexToRgb,
  mix,
  type ParticlePalette,
  type StageBackground,
  toHex,
} from "./palette";
import {
  cloud,
  type Points,
  seededRandom,
  type Shape,
  type ShapeContext,
  sphereDirections,
} from "./shapes";

/**
 * A Canvas2D particle engine: N square dots that morph between 3D shapes,
 * hold, and loop, seen through a slowly turning perspective camera.
 *
 * Dots are screen-aligned squares (billboards), sized by perspective and
 * shaded by a fixed light and by depth, so a few thousand flat squares read
 * as a lit solid. Everything a version changes lives in `ParticleVersion`.
 */

type Bezier = readonly [number, number, number, number];

export type Stage = {
  shape: Shape;
  /** Seconds to morph into this shape. */
  morph: number;
  /** Seconds to hold it once formed. */
  hold: number;
  ease?: Bezier;
  /** Overrides the version's `stagger` for this stage. */
  stagger?: number;
};

export type ParticleVersion = {
  id: string;
  label: string;
  /** One line for the lab page. */
  description: string;
  /** Dots on a wide stage; narrow stages use `mobileRatio` of this. */
  count: number;
  mobileRatio?: number;
  /** The form the dots start in; the loop begins by morphing out of it. */
  initial?: Shape;
  /**
   * Strength of the page's backdrop behind the hero copy, 1 by default. The
   * engine ignores it; it lives here so a version is configured in one place.
   */
  veil?: number;
  /** Overrides the stage's framing, e.g. a graphic that runs edge to edge. */
  framing?: Framing;
  /** A background of its own; without one the palette's is used. */
  background?: StageBackground;
  /**
   * Pace of everything (morphs, holds, camera, wobble, a moving shape),
   * 1 by default; 0.5 runs at half speed.
   */
  pace?: number;
  /** Shapes visited in order, then again from the start. */
  stages: Stage[];
  camera?: {
    /** Turn rate around the vertical axis, radians per second. */
    spin?: number;
    /** Starting turn around the vertical axis, radians. */
    yaw?: number;
    /** Resting tilt toward the viewer, radians. */
    tilt?: number;
    /** Slow nod around the tilt, radians. */
    sway?: number;
    /** Camera distance in shape radii; lower is more dramatic perspective. */
    distance?: number;
  };
  dots?: {
    /** Multiplies the palette's dot sizes. */
    scale?: number;
    /** Idle wobble, world units. */
    jitter?: number;
  };
  /** Fraction of a morph spread across dots, so they don't move in lockstep. */
  stagger?: number;
  /** How far dots swell outward mid-morph, world units. */
  bulge?: number;
  /**
   * A slow vertical bob whose phase follows each dot's height, so stacked
   * forms float layer by layer. World units, radians per second, radians per
   * world unit of height.
   */
  float?: { amplitude: number; speed: number; phase: number };
};

/** Where the graphic sits in its stage: centre as fractions, and a size multiplier. */
export type Focus = { x: number; y: number; scale: number };

/** Framing for wide (600px and up) and narrow stages. */
export type Framing = { wide?: Partial<Focus>; narrow?: Partial<Focus> };

export type EngineStats = {
  /** Mean time to compute and draw one frame, ms. */
  frameMs: number;
  /** Frames per second actually delivered. */
  fps: number;
  dots: number;
};

const NARROW = 600;
const FOG_LEVELS = 16;
const SHADE_LEVELS = 32;
const DEPTH_BUCKETS = 64;
/** Fixed light, in view space: from upper left, in front. */
const LIGHT = (() => {
  const l = [-0.45, 0.6, 0.66];
  const len = Math.hypot(l[0], l[1], l[2]);
  return l.map((c) => c / len);
})();

/** cubic-bezier(x1, y1, x2, y2) as a function of t in [0, 1]. */
const bezier = ([x1, y1, x2, y2]: Bezier) => {
  const a = (p1: number, p2: number, t: number) =>
    ((1 - 3 * p2 + 3 * p1) * t + (3 * p2 - 6 * p1)) * t * t + 3 * p1 * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 20; i++) {
      const v = a(x1, x2, t);
      if (Math.abs(v - x) < 1e-4) break;
      if (v < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return a(y1, y2, t);
  };
};

const css = (rgb: number[]) =>
  `rgb(${Math.round(rgb[0])},${Math.round(rgb[1])},${Math.round(rgb[2])})`;

const BLACK = [0, 0, 0];
const WHITE = [255, 255, 255];
/** How far a dot facing away from the light darkens. */
const SHADOW = 0.55;
const LUT_STYLE = FOG_LEVELS * SHADE_LEVELS;

/**
 * dot style × fog level × shade level → CSS color. Every tone is the style's
 * own base color mixed toward black, or all the way to the palette's
 * `shadow` (away from the light), toward white (facing it, by the style's
 * `lift`), and toward the background (far away).
 */
const buildLut = (palette: ParticlePalette) => {
  const bg = hexToRgb(palette.background);
  const dark = palette.shadow ? hexToRgb(palette.shadow) : BLACK;
  const depth = palette.shadow ? 1 : SHADOW;
  const lut: string[] = [];
  const styles = palette.highlight
    ? [...palette.dots, palette.highlight]
    : palette.dots;
  for (const style of styles) {
    const base = hexToRgb(style.color);
    const lift = style.lift ?? 0.4;
    for (let f = 0; f < FOG_LEVELS; f++) {
      // Far dots sink toward the background, but never vanish.
      const fog = (1 - f / (FOG_LEVELS - 1)) * 0.55;
      for (let s = 0; s < SHADE_LEVELS; s++) {
        const shade = (s / (SHADE_LEVELS - 1)) * 2 - 1;
        const lit =
          shade < 0
            ? mix(base, dark, -shade * depth)
            : mix(base, WHITE, shade * lift);
        lut.push(css(mix(lit, bg, fog)));
      }
    }
  }
  return lut;
};

export class ParticleEngine {
  private ctx: CanvasRenderingContext2D;
  private version!: ParticleVersion;
  private lut: string[];
  /** The palette as given, and as drawn (with the version's background). */
  private basePalette: ParticlePalette;
  private palette: ParticlePalette;
  private gradient: readonly string[] | null = null;
  private backdrop: CanvasGradient | string | null = null;
  /** Per dot: index into `palette.dots`, and its size in Figma px. */
  private style!: Uint8Array;
  private figmaSize!: Float32Array;

  private n = 0;
  private shapeCtx!: ShapeContext;
  private delay!: Float32Array;
  private randomDelay!: Float32Array;
  private from!: Points;
  private to!: Points;
  private pos!: Float32Array;
  private normal!: Float32Array;

  private stage = -1;
  private pass = 0;
  private stageStart = 0;
  private clock = 0;
  private narrow = false;
  private framing: Framing = {};
  private settled = false;
  private still = false;

  private sx!: Float32Array;
  private sy!: Float32Array;
  private size!: Float32Array;
  private color!: Uint16Array;
  private bucket!: Uint8Array;
  private order!: Uint32Array;
  private bucketCount = new Uint32Array(DEPTH_BUCKETS);

  private raf = 0;
  private last = 0;
  private speed = 1;
  private workMs = 0;
  private frameGap = 16.7;

  constructor(
    private canvas: HTMLCanvasElement,
    version: ParticleVersion,
    palette: ParticlePalette,
  ) {
    // Opaque unless the version draws over the page's own background.
    const ctx = canvas.getContext("2d", {
      alpha: Boolean(version.background?.transparent),
    });
    if (!ctx) throw new Error("2D canvas unavailable");
    this.ctx = ctx;
    this.basePalette = palette;
    this.palette = palette;
    this.lut = buildLut(palette);
    this.resize();
    this.version = version;
    this.applyPalette();
    this.build();
  }

  setPalette(palette: ParticlePalette) {
    if (palette === this.basePalette) return;
    this.basePalette = palette;
    this.applyPalette();
    this.assignStyles();
    this.draw();
  }

  setFraming(framing: Framing) {
    this.framing = framing;
    this.draw();
  }

  setSpeed(speed: number) {
    this.speed = speed;
  }

  /** Starts or stops the loop. The caller stops it offscreen and in hidden tabs. */
  setRunning(running: boolean) {
    if (running) this.still = false;
    if (running && !this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    } else if (!running) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  /** Draws the first stage fully formed, with the camera at rest. */
  renderStill() {
    this.setRunning(false);
    const stages = this.version.stages;
    this.stage = 0;
    this.to = stages[0].shape(this.shapeCtx);
    this.from = this.to;
    this.pos.set(this.to.pos);
    this.normal.set(this.to.normal);
    this.clock = 0;
    this.stageStart = -stages[0].morph;
    this.still = true;
    this.draw();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.canvas.height = Math.max(1, Math.round(h * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.backdrop = null;
    const narrow = w < NARROW;
    if (this.version && narrow !== this.narrow) {
      this.narrow = narrow;
      this.build();
      return;
    }
    this.narrow = narrow;
    if (this.version) this.draw();
  }

  stats(): EngineStats {
    return {
      frameMs: this.workMs,
      fps: 1000 / this.frameGap,
      dots: this.n,
    };
  }

  destroy() {
    this.setRunning(false);
  }

  private build() {
    const v = this.version;
    const n = Math.round(v.count * (this.narrow ? (v.mobileRatio ?? 0.55) : 1));
    this.n = n;
    const rng = seededRandom(7);
    const dirs = sphereDirections(n, rng);
    const rand = new Float32Array(n * 3).map(() => rng());
    const base: ShapeContext = {
      n,
      dirs,
      rand,
      home: new Float32Array(0),
      rng,
    };
    const start = (v.initial ?? cloud())(base);
    this.shapeCtx = { ...base, home: start.pos };
    this.randomDelay = new Float32Array(n).map(() => rng());
    this.delay = this.randomDelay;
    this.from = start;
    this.to = start;
    this.pos = start.pos.slice();
    this.normal = start.normal.slice();
    this.sx = new Float32Array(n);
    this.sy = new Float32Array(n);
    this.size = new Float32Array(n);
    this.color = new Uint16Array(n);
    this.bucket = new Uint8Array(n);
    this.order = new Uint32Array(n);
    this.assignStyles();
    this.stage = -1;
    this.pass = 0;
    this.clock = 0;
    this.stageStart = 0;
    this.advance();
    if (this.still) this.renderStill();
    else this.draw();
  }

  /** Deals dots out to the palette's styles by share, each with its own size. */
  private assignStyles() {
    const rng = seededRandom(11);
    const styles = this.palette.dots;
    this.style = new Uint8Array(this.n);
    this.figmaSize = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) {
      let r = rng();
      let k = 0;
      while (k < styles.length - 1 && r >= styles[k].share)
        r -= styles[k++].share;
      const [lo, hi] = styles[k].size;
      this.style[i] = k;
      this.figmaSize[i] = lo + rng() * (hi - lo);
    }
  }

  /**
   * The palette as drawn: a version's gradient replaces the flat background
   * and its vignette, and far dots fade toward the gradient's midpoint (or
   * the palette's own `fade`).
   */
  private applyPalette() {
    const base = this.basePalette;
    const gradient = this.version?.background?.gradient ?? null;
    this.gradient = gradient;
    this.palette = gradient
      ? {
          ...base,
          background:
            base.fade ??
            toHex(
              mix(
                hexToRgb(gradient[0]),
                hexToRgb(gradient[gradient.length - 1]),
                0.5,
              ),
            ),
          vignette: undefined,
        }
      : base;
    this.lut = buildLut(this.palette);
    this.backdrop = null;
  }

  /** The background fill, with its vignette or gradient, built once per size. */
  private background(w: number, h: number) {
    if (this.backdrop) return this.backdrop;
    if (this.gradient) {
      const g = this.ctx.createLinearGradient(0, 0, 0, h);
      this.gradient.forEach((color, i, all) =>
        g.addColorStop(i / Math.max(1, all.length - 1), color),
      );
      return (this.backdrop = g);
    }
    const { background, vignette } = this.palette;
    if (!vignette) return (this.backdrop = background);
    const bg = hexToRgb(background);
    const [fx, fy] = vignette.center;
    const x = w * fx;
    const y = h * fy;
    const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const g = this.ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, css(mix(bg, BLACK, vignette.dark)));
    g.addColorStop(0.55, background);
    g.addColorStop(1, css(mix(bg, WHITE, vignette.light)));
    return (this.backdrop = g);
  }

  /** Moves to the next stage: the old target becomes the new start. */
  private advance() {
    const stages = this.version.stages;
    this.from = { pos: this.pos.slice(), normal: this.normal.slice() };
    this.stage = (this.stage + 1) % stages.length;
    if (this.stage === 0) this.pass++;
    this.shapeCtx.rng = seededRandom(this.pass * 7919 + this.stage * 104729);
    this.to = stages[this.stage].shape(this.shapeCtx);
    this.delay = this.to.order ?? this.randomDelay;
    this.stageStart = this.clock;
    this.settled = false;
  }

  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick);
    const gap = Math.min(now - this.last, 100);
    this.last = now;
    this.frameGap += (gap - this.frameGap) * 0.05;
    const t0 = performance.now();
    this.clock +=
      (Math.min(gap, 50) / 1000) * this.speed * (this.version.pace ?? 1);
    this.update();
    this.draw();
    this.workMs += (performance.now() - t0 - this.workMs) * 0.05;
  };

  private update() {
    const { stages, stagger: baseStagger = 0.35, bulge = 0.12 } = this.version;
    let s = stages[this.stage];
    if (this.clock - this.stageStart > s.morph + s.hold) {
      this.advance();
      s = stages[this.stage];
    }
    const time = this.clock - this.stageStart;
    const local = time / s.morph;
    // A moving target keeps the dots following it through the hold.
    const moving = this.to.at;
    if (moving) moving(time, Math.min(1, local));
    else if (this.settled) return;
    // One last pass at exactly the target, then nothing until the next stage.
    if (local >= 1) this.settled = true;
    const stagger = s.stagger ?? baseStagger;
    const ease = bezier(s.ease ?? easeTokens.inOut);
    const { dirs } = this.shapeCtx;
    const span = 1 - stagger;
    for (let i = 0; i < this.n; i++) {
      const p = ease(
        Math.min(1, Math.max(0, (local - this.delay[i] * stagger) / span)),
      );
      const swell = Math.sin(Math.PI * p) * bulge;
      for (let a = 0; a < 3; a++) {
        const k = i * 3 + a;
        this.pos[k] =
          this.from.pos[k] +
          (this.to.pos[k] - this.from.pos[k]) * p +
          dirs[k] * swell;
        this.normal[k] =
          this.from.normal[k] + (this.to.normal[k] - this.from.normal[k]) * p;
      }
    }
  }

  private draw() {
    const { ctx, n } = this;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const cam = this.version.camera ?? {};
    const dotsCfg = this.version.dots ?? {};
    const t = this.clock;

    const yaw = t * (cam.spin ?? 0.12) + (cam.yaw ?? 0.6);
    const pitch = (cam.tilt ?? 0.32) + Math.sin(t * 0.17) * (cam.sway ?? 0.08);
    const cyw = Math.cos(yaw);
    const syw = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const dist = cam.distance ?? 4.5;

    // World units → px: fit the wide cloud across a wide stage; on a narrow
    // one, size the shapes to the width and let the cloud bleed off the sides.
    const which = this.narrow ? "narrow" : "wide";
    const focus = {
      ...this.framing[which],
      ...this.version.framing?.[which],
    };
    const unit =
      Math.min(w / (w < NARROW ? 2.8 : 4.6), h / 2.9) * (focus.scale ?? 1);
    const cx = w * (focus.x ?? 0.5);
    const cy = h * (focus.y ?? 0.5);
    // Figma's sizes scale with the stage: its 814px frame is a unit of 814/4.6.
    const dotScale = (dotsCfg.scale ?? 1) * (unit / (FIGMA_FRAME_WIDTH / 4.6));
    const jitter = this.still ? 0 : (dotsCfg.jitter ?? 0.006);
    const { rand } = this.shapeCtx;
    const { float } = this.version;
    const { highlight } = this.palette;
    const highlightStyle = this.palette.dots.length;

    const counts = this.bucketCount;
    counts.fill(0);
    for (let i = 0; i < n; i++) {
      const k = i * 3;
      let x = this.pos[k];
      let y = this.pos[k + 1];
      let z = this.pos[k + 2];
      if (float && !this.still)
        y +=
          Math.sin(t * float.speed + this.pos[k + 1] * float.phase) *
          float.amplitude;
      if (jitter) {
        x += Math.sin(t * 1.3 + rand[k] * 40) * jitter;
        y += Math.sin(t * 1.1 + rand[k + 1] * 40) * jitter;
        z += Math.sin(t * 0.9 + rand[k + 2] * 40) * jitter;
      }
      // Yaw, then pitch.
      const x1 = x * cyw + z * syw;
      const z1 = -x * syw + z * cyw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;

      let nx = this.normal[k];
      let ny = this.normal[k + 1];
      let nz = this.normal[k + 2];
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl;
      ny /= nl;
      nz /= nl;
      const nx1 = nx * cyw + nz * syw;
      const nz1 = -nx * syw + nz * cyw;
      const ny2 = ny * cp - nz1 * sp;
      const nz2 = ny * sp + nz1 * cp;

      const persp = dist / (dist - z2);
      this.sx[i] = cx + x1 * unit * persp;
      this.sy[i] = cy - y2 * unit * persp;
      this.size[i] = this.figmaSize[i] * dotScale * persp;

      // Half-Lambert keeps the dark side readable.
      const lambert = nx1 * LIGHT[0] + ny2 * LIGHT[1] + nz2 * LIGHT[2];
      const shade = Math.min(1, Math.max(0, 0.5 + 0.5 * lambert));
      const near = Math.min(1, Math.max(0, (z2 + 1.6) / 3.2));
      // Main dots on the lit, near side take the highlight color. Each dot's
      // own random offset softens the edge into a stable dither.
      let style = this.style[i];
      if (highlight && style === 0) {
        const light = shade * 0.7 + near * 0.3;
        if (light > highlight.threshold + (rand[k] - 0.5) * highlight.softness)
          style = highlightStyle;
      }
      this.color[i] =
        style * LUT_STYLE +
        Math.round(near * (FOG_LEVELS - 1)) * SHADE_LEVELS +
        Math.round(shade * (SHADE_LEVELS - 1));
      const b = Math.min(DEPTH_BUCKETS - 1, Math.floor(near * DEPTH_BUCKETS));
      this.bucket[i] = b;
      counts[b]++;
    }

    // Counting sort, far to near, so near dots paint over far ones.
    for (let b = 1; b < DEPTH_BUCKETS; b++) counts[b] += counts[b - 1];
    for (let i = n - 1; i >= 0; i--) this.order[--counts[this.bucket[i]]] = i;

    if (this.version.background?.transparent) ctx.clearRect(0, 0, w, h);
    else {
      ctx.fillStyle = this.background(w, h);
      ctx.fillRect(0, 0, w, h);
    }
    let current = -1;
    for (let j = 0; j < n; j++) {
      const i = this.order[j];
      if (this.color[i] !== current) {
        current = this.color[i];
        ctx.fillStyle = this.lut[current];
      }
      const s = this.size[i];
      ctx.fillRect(this.sx[i] - s / 2, this.sy[i] - s / 2, s, s);
    }
  }
}
