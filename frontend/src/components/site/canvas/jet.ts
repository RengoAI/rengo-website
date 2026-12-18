import {
  type ConfluencePalette,
  type ConfluenceSurface,
  clearAttributes,
  rgb,
} from "@/components/site/canvas/confluence";

/**
 * Jet: a dense cone of dots on the left that drifts right and narrows,
 * through a narrow neck, into a thin line that runs out to the right. The
 * cone is brightest along its axis and thins toward its edges, so it reads
 * as a gradient made of single dots. Every dot's path is computed in the vertex
 * shader, so a frame is one draw call. Lengths are CSS pixels.
 */
export type JetConfig = {
  /** How many dots to draw. */
  particles: number;
  /** The neck's width, and where it sits across the canvas (0 left, 1 right). */
  throatPx: number;
  neckAt: number;
  /** The cone's half height at the left edge, as a share of the art's height. */
  spread: number;
  /** How the cone opens: 1 is straight-sided, above 1 a trumpet. */
  flare: number;
  /** Dot diameter and peak opacity. */
  dotPx: number;
  opacity: number;
  /** Seconds a dot at the base speed takes to cross the canvas. */
  crossing: number;
};

export const JET_DEFAULTS: JetConfig = {
  particles: 48000,
  throatPx: 8,
  neckAt: 0.68,
  spread: 0.46,
  flare: 1.25,
  dotPx: 1.7,
  opacity: 0.62,
  crossing: 28,
};

/** Dot speeds are whole multiples of one loop, so the loop is seamless. */
const LOOP_CROSSINGS = 4;

const seeded = (seed: number) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

/**
 * Per dot: (phase along the canvas, lane across the stream from -1 to 1,
 * crossings per loop, seed). Lanes crowd the axis, so the cone is densest
 * there; a share spread evenly fills it out to its edges.
 */
const buildDots = (count: number) => {
  const random = seeded(0x7e3a91c5);
  const dots = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    let lane: number;
    if (random() < 0.2) lane = random() * 2 - 1;
    else
      do {
        const g =
          Math.sqrt(-2 * Math.log(1 - random())) *
          Math.cos(2 * Math.PI * random());
        lane = g * 0.42;
      } while (Math.abs(lane) > 1);
    dots.set(
      [random(), lane, LOOP_CROSSINGS + Math.floor(random() * 3), random()],
      i * 4,
    );
  }
  return dots;
};

const vertex = `
precision highp float;
attribute vec4 particle;
uniform vec2 size;
uniform float art;
uniform float neckX;
uniform float throat;
uniform float halfMax;
uniform float flare;
uniform float time;
uniform float pixels;
uniform float opacity;
uniform vec3 far;
uniform vec3 near;
uniform vec3 glowTint;
varying vec4 pigment;

void main() {
  float loop = time;
  float along = fract(particle.x + loop * particle.z);
  float x = mix(-12., size.x + 12., along);
  // 0 at the neck and right of it, 1 at the cone's open left edge.
  float d = clamp((neckX - x) / max(1., neckX), 0., 1.);
  float lane = particle.y;
  float halfW = throat * .5 + halfMax * pow(d, flare);

  // A little sway in the cone, so the lanes never read as lines.
  float sway = sin(6.2831853 * (loop * (2. + floor(particle.w * 4.)) + particle.w * 7.))
    + .5 * sin(6.2831853 * (loop * (5. + floor(particle.w * 3.)) + particle.w * 13.));
  float y = art * .5 + lane * halfW + sway * 5. * d * (.4 + abs(lane));

  float axis = abs(lane);
  vec3 color = mix(glowTint, near, smoothstep(.0, .55, axis + d * .35));
  color = mix(color, far, smoothstep(.35, 1., axis) * smoothstep(.0, .5, d));
  float alpha = opacity
    * (1. - .55 * smoothstep(.45, 1., axis) * smoothstep(0., .3, d))
    * smoothstep(0., .1, x / size.x);

  gl_Position = vec4(x / size.x * 2. - 1., 1. - y / size.y * 2., 0., 1.);
  gl_PointSize = max(1., pixels);
  pigment = vec4(color * alpha, alpha);
}`;

const fragment = `
precision mediump float;
varying vec4 pigment;
void main() {
  float r = length(gl_PointCoord - .5);
  if (r >= .5) discard;
  gl_FragColor = pigment * (1. - smoothstep(.3, .5, r));
}`;

/**
 * Sets up the jet on a WebGL canvas with a transparent ground. Returns
 * undefined without WebGL, for the caller to show a fallback.
 */
export const createJet = (
  canvas: HTMLCanvasElement,
  palette: ConfluencePalette,
  overrides: Partial<JetConfig> = {},
): ConfluenceSurface | undefined => {
  const config = { ...JET_DEFAULTS, ...overrides };
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return;
  clearAttributes(gl);

  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  const location = gl.getAttribLocation(program, "particle");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, buildDots(config.particles), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const colour = (next: ConfluencePalette) => {
    gl.uniform3fv(uniform("far"), rgb(next.far));
    gl.uniform3fv(uniform("near"), rgb(next.near));
    gl.uniform3fv(uniform("glowTint"), rgb(next.glow));
  };
  colour(palette);
  gl.uniform1f(uniform("throat"), config.throatPx);
  gl.uniform1f(uniform("flare"), config.flare);
  gl.uniform1f(uniform("opacity"), config.opacity);
  const time = uniform("time");
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // `time` is the share of one loop gone, so speeds stay whole crossings.
  const loopPeriod = config.crossing * LOOP_CROSSINGS;
  let current = 0;
  const draw = (seconds: number) => {
    current = seconds % loopPeriod;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, current / loopPeriod);
    gl.drawArrays(gl.POINTS, 0, config.particles);
  };

  const resize = (artHeight?: number) => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const art = Math.min(height, artHeight ?? height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("size"), width, height);
    gl.uniform1f(uniform("art"), art);
    gl.uniform1f(uniform("neckX"), config.neckAt * width);
    gl.uniform1f(uniform("halfMax"), config.spread * art);
    gl.uniform1f(uniform("pixels"), config.dotPx * dpr);
    draw(current);
  };

  return {
    resize,
    draw,
    setPalette: (next) => {
      colour(next);
      draw(current);
    },
    loopPeriod,
    dispose: () => {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
};
