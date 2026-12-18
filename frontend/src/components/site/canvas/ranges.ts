import {
  type ConfluencePalette,
  type ConfluenceSurface,
  clearAttributes,
  rgb,
} from "@/components/site/canvas/confluence";

/**
 * Ranges: two mountain ranges along the bottom of the canvas, one behind
 * and one in front, each an area chart filled with a grid of dots under a
 * noise-drawn ridge line. The far range sits higher and dimmer in the far
 * colour; the near one lower and brighter, hiding the dots behind it. The
 * ranges hold their place: each ridge line swells up and down, its points
 * rising and falling out of step, and the dots below fill or empty to
 * follow it. Every dot's place is computed in the vertex shader, so a frame
 * is one draw call. Lengths are CSS pixels.
 */
export type RangesConfig = {
  /** The tallest peak's height, as a share of the canvas. */
  height: number;
  /** The width of a typical mountain. */
  scalePx: number;
  /** 0 rounded hills, 1 sharp ridged peaks. */
  peaks: number;
  /** How much the smaller detail counts, 0–1: higher is craggier. */
  roughness: number;
  /** The dot grid's pitch. */
  spacingPx: number;
  /** How far below its ridge a range fades, as a share of the canvas. */
  fade: number;
  /** How far a ridge's points rise and fall, as a share of its height. */
  motion: number;
  /** Seconds a ridge point takes to rise and fall back, on average. */
  swellSeconds: number;
  /** Picks the terrain. */
  seed: number;
  /** Dot diameter and peak opacity. */
  dotPx: number;
  opacity: number;
};

export const RANGES_DEFAULTS: RangesConfig = {
  height: 0.55,
  scalePx: 320,
  peaks: 0.3,
  roughness: 0.5,
  spacingPx: 6,
  fade: 0.35,
  motion: 0.08,
  swellSeconds: 12,
  seed: 7,
  dotPx: 1.7,
  opacity: 0.9,
};

/** The ranges, back (0) to front (1). */
const LAYERS = 2;

const vertex = `
precision highp float;
attribute vec3 cell;
uniform vec2 size;
uniform float pitch;
uniform float heightPx;
uniform float scalePx;
uniform float peaks;
uniform float rough;
uniform float fadePx;
uniform float motion;
uniform float swell;
uniform float seed;
uniform float time;
uniform float pixels;
uniform float opacity;
uniform vec3 far;
uniform vec3 near;
uniform vec3 glowTint;
varying vec4 pigment;

float hash(float n) {
  return fract(sin(n * 12.9898 + seed * 78.233) * 43758.5453);
}

// A noise control point: its height, swelling up and down around it at
// its own pace and phase, so neighbouring points move out of step.
float point(float i, float salt) {
  float pace = .6 + .8 * hash(i + salt + 91.);
  float phase = hash(i + salt + 57.);
  float wave = sin(6.2831853 * (time / swell * pace + phase));
  return hash(i + salt) + motion * .5 * wave;
}

float noise(float x, float salt) {
  float i = floor(x);
  float f = fract(x);
  return mix(point(i, salt), point(i + 1., salt), f * f * (3. - 2. * f));
}

// A range's ridge height, 0 to 1, x pixels across.
float ridge(float x, float layer) {
  float sum = 0.;
  float amp = 1.;
  float norm = 0.;
  float freq = 1. / scalePx;
  for (int o = 0; o < 5; o++) {
    float n = clamp(noise(x * freq, layer * 101. + float(o) * 17.), 0., 1.);
    float sharp = 1. - abs(n * 2. - 1.);
    n = mix(n, sharp * sharp, peaks);
    sum += n * amp;
    norm += amp;
    amp *= rough;
    freq *= 2.;
  }
  // Averaged octaves bunch near the middle: stretch them to the full range.
  return clamp((sum / norm - .22) / .6, 0., 1.);
}

// The ridge's y on the canvas: the far range sits higher.
float ridgeY(float x, float layer) {
  float base = .42 * (1. - layer);
  return size.y - heightPx * (base + (1. - base) * ridge(x, layer));
}

void main() {
  float layer = cell.z;
  float x = cell.x * pitch;
  float y = size.y - (cell.y + .5) * pitch;

  float below = y - ridgeY(x, layer);
  float alpha = 0.;
  float grow = 1.;
  // A far dot shows only above the near range.
  if (below >= 0. && (layer > .5 || y < ridgeY(x, 1.))) {
    // An area chart: brightest along the ridge, fading toward the foot.
    float fall = exp(-below / max(1., fadePx));
    float edge = 1. - smoothstep(0., pitch * 1.6, below);
    // The far range dimmer, at 45% of the near one's strength.
    float body = (.45 + .55 * layer) * (.08 + .92 * fall);
    // The ridge line's dots a little larger, so the skyline reads.
    grow = 1. + .45 * edge;
    alpha = opacity * max(body, edge * (.825 + .175 * layer));
    vec3 color = mix(far, near, layer);
    color = mix(color, glowTint, edge * (.5 + .5 * layer));
    pigment = vec4(color * alpha, alpha);
  } else {
    pigment = vec4(0.);
  }

  gl_Position = vec4(x / size.x * 2. - 1., 1. - y / size.y * 2., 0., 1.);
  gl_PointSize = alpha > 0. ? max(1., pixels * grow) : 0.;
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
 * Sets up the ranges on a WebGL canvas with a transparent ground. Returns
 * undefined without WebGL, for the caller to show a fallback.
 */
export const createRanges = (
  canvas: HTMLCanvasElement,
  palette: ConfluencePalette,
  overrides: Partial<RangesConfig> = {},
): ConfluenceSurface | undefined => {
  const config = { ...RANGES_DEFAULTS, ...overrides };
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
  const location = gl.getAttribLocation(program, "cell");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
  let count = 0;

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const colour = (next: ConfluencePalette) => {
    gl.uniform3fv(uniform("far"), rgb(next.far));
    gl.uniform3fv(uniform("near"), rgb(next.near));
    gl.uniform3fv(uniform("glowTint"), rgb(next.glow));
  };
  colour(palette);
  gl.uniform1f(uniform("scalePx"), config.scalePx);
  gl.uniform1f(uniform("peaks"), config.peaks);
  gl.uniform1f(uniform("rough"), config.roughness);
  gl.uniform1f(uniform("motion"), config.motion);
  gl.uniform1f(uniform("swell"), Math.max(0.5, config.swellSeconds));
  gl.uniform1f(uniform("seed"), config.seed);
  gl.uniform1f(uniform("opacity"), config.opacity);
  gl.uniform1f(uniform("pitch"), config.spacingPx);
  const time = uniform("time");
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // The swells never repeat exactly; this only sets where a still frame sits.
  const loopPeriod = 60;
  let current = 0;
  const draw = (seconds: number) => {
    current = seconds;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, current);
    if (count) gl.drawArrays(gl.POINTS, 0, count);
  };

  // One grid of cells per range, the height of the ranges plus a row.
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const heightPx = config.height * height;
    const cols = Math.ceil(width / config.spacingPx) + 1;
    const rows = Math.ceil(heightPx / config.spacingPx) + 1;
    count = cols * rows * LAYERS;
    const cells = new Float32Array(count * 3);
    let i = 0;
    for (let l = 0; l < LAYERS; l++)
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          cells[i++] = c;
          cells[i++] = r;
          cells[i++] = l;
        }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, cells, gl.STATIC_DRAW);
    gl.uniform2f(uniform("size"), width, height);
    gl.uniform1f(uniform("heightPx"), heightPx);
    gl.uniform1f(uniform("fadePx"), config.fade * height);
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
