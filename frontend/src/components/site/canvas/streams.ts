import {
  type ConfluencePalette,
  type ConfluenceSurface,
  clearAttributes,
  rgb,
} from "@/components/site/canvas/confluence";

/**
 * Streams: the confluence's loose, wave-driven field drifting in from the
 * left, channelled part-way across into parallel streams, each an ordered
 * dot grid. Every dot belongs to one stream's row and column from the
 * start; on the left it wanders free of them, and it settles into place as
 * it reaches the channel. Lengths are CSS pixels; one draw call a frame.
 */
export type StreamsConfig = {
  /** How many streams, and each one's width across the flow. */
  streams: number;
  streamPx: number;
  /** Centre to centre between neighbouring streams, as a share of the art's height. */
  spacing: number;
  /** The grid's pitch, along and across a stream. */
  gapPx: number;
  /** Where the field has settled into the streams, 0 at the left edge to 1. */
  channelAt: number;
  /** The loose field's half height, as a share of the art's height. */
  spread: number;
  /** Seconds for a dot to cross the canvas. */
  crossing: number;
  /**
   * Turns each dot makes around its place in the grid as it settles: 0
   * glides straight in, above 0 spirals in, the loop tightening onto it.
   */
  spiral: number;
  /** How far before the channel dots start settling, as a share of the width. */
  settleSpan: number;
  /**
   * How much wider each stream is at the canvas's right edge than at the
   * channel: past the channel its rows ease apart into a cone.
   */
  flarePx: number;
  /** How far the stream runs at its neck's width before it starts flaring. */
  neckPx: number;
};

export const STREAMS_DEFAULTS: StreamsConfig = {
  streams: 4,
  streamPx: 20,
  spacing: 0.17,
  gapPx: 5,
  channelAt: 0.66,
  spread: 0.42,
  crossing: 30,
  spiral: 0,
  settleSpan: 0.3,
  flarePx: 0,
  neckPx: 0,
};

const seeded = (seed: number) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

/**
 * The longest canvas the grid is laid out for: columns past a narrower
 * canvas's width simply ride off-screen. Fixed, so a resize never rebuilds.
 */
const MAX_WIDTH = 2600;

/**
 * Per dot, `cell` is (column along the loop 0–1, stream, row across it from
 * -1 to 1) and `loose` is (height in the loose field -1 to 1, depth 0–1,
 * sway seed, scatter -1 to 1).
 */
const buildDots = (c: StreamsConfig) => {
  const random = seeded(0x5a17e3d1);
  const columns = Math.round(MAX_WIDTH / c.gapPx);
  const rows = Math.max(2, Math.floor(c.streamPx / c.gapPx) + 1);
  const count = columns * rows * c.streams;
  const cell = new Float32Array(count * 3);
  const loose = new Float32Array(count * 4);
  let n = 0;
  for (let col = 0; col < columns; col++)
    for (let s = 0; s < c.streams; s++)
      for (let r = 0; r < rows; r++, n++) {
        cell.set([col / columns, s, (2 * r) / (rows - 1) - 1], n * 3);
        // A stream's dots start nearer its own band, so the field parts
        // into channels rather than shuffling across them.
        const home = c.streams > 1 ? (2 * s) / (c.streams - 1) - 1 : 0;
        const v = Math.max(
          -1,
          Math.min(1, 0.55 * home + 0.75 * (random() * 2 - 1)),
        );
        loose.set([v, random(), random(), random() * 2 - 1], n * 4);
      }
  return { count, cell, loose };
};

const vertex = (c: StreamsConfig) => `
precision highp float;
attribute vec3 cell;
attribute vec4 loose;
uniform vec2 size;
uniform float art;
uniform float time;
uniform float pixels;
uniform vec3 far;
uniform vec3 near;
uniform vec3 glowTint;
varying vec4 pigment;

const float TAU = 6.2831853;

void main() {
  float span = ${(MAX_WIDTH + 40).toFixed(1)};
  float x = fract(cell.x + time) * span - 20.;
  float across = x / size.x;
  float channel = ${c.channelAt.toFixed(4)};
  // 0 in the loose field, 1 once settled into a stream.
  float settle = smoothstep(channel - ${c.settleSpan.toFixed(4)}, channel, across);
  float ease = settle * settle * (3. - 2. * settle);
  float free = 1. - ease;

  // The loose field: a tall drift under shared waves and each dot's sway.
  float depth = loose.y;
  float waves = sin(TAU * (x / 520. - 4. * time) + loose.x * .7);
  float sway = sin(TAU * (3. + floor(loose.z * 6.)) * time + loose.z * 40.);
  float drift = sin(TAU * (5. + floor(loose.z * 4.)) * time + loose.z * 17.);
  float halfH = art * ${c.spread.toFixed(4)};
  float looseY = loose.x * halfH * mix(.8, 1., depth)
    + 44. * waves + 62. * sway * (.4 + .6 * abs(loose.x));
  float looseX = x + 38. * loose.w + 8. * drift;

  // The stream: its band and its row in it.
  float band = (cell.y - ${((c.streams - 1) / 2).toFixed(1)}) * art * ${c.spacing.toFixed(4)};
  // neckPx past the neck, where the grid first reads as formed (dots are mostly
  // settled a quarter of the settle span before the channel), the rows
  // fan out like a horn's bell: level with the neck where it leaves it,
  // then bending outward and straightening, flarePx wider at the right edge.
  float neck = channel - .25 * ${c.settleSpan.toFixed(4)};
  neck += ${c.neckPx.toFixed(1)} / size.x;
  float opening = clamp((across - neck) / (1. - neck), 0., 1.);
  opening = opening * opening * (2. - opening);
  float streamY = band + cell.z
    * (${(c.streamPx / 2).toFixed(2)} + ${(c.flarePx / 2).toFixed(2)} * opening);

  // Each dot's way from the loose field to its place, shrinking as it
  // settles and, with a spiral, turning as it shrinks.
  vec2 away = vec2(looseX - x, looseY - streamY);
  float turn = TAU * ${c.spiral.toFixed(4)} * ease;
  away = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * away;
  float px = x + away.x * free;
  float py = art * .5 + streamY + away.y * free;

  // A little light where the field gathers into the channels.
  float peak = (across - (channel - .08)) / .1;
  float glow = exp(-peak * peak);
  vec3 color = mix(mix(far, near, depth), near, ease);
  color = mix(color, glowTint, .4 * glow);
  float alpha = min(.92, mix(mix(.42, .88, depth), .78, ease) * (1. + .3 * glow))
    * (1. - smoothstep(.97, 1., across));

  gl_Position = vec4(px / size.x * 2. - 1., 1. - py / size.y * 2., 0., 1.);
  gl_PointSize = max(1., pixels * mix(mix(2.4, 3.4, depth), 2.4, ease));
  pigment = vec4(color * alpha, alpha);
}`;

const fragment = `
precision mediump float;
varying vec4 pigment;
void main() {
  float r = length(gl_PointCoord - .5);
  if (r >= .5) discard;
  gl_FragColor = pigment * (1. - smoothstep(.34, .5, r));
}`;

/**
 * Sets up the streams on a WebGL canvas with a transparent ground. Returns
 * undefined without WebGL, for the caller to show a fallback.
 */
export const createStreams = (
  canvas: HTMLCanvasElement,
  palette: ConfluencePalette,
  overrides: Partial<StreamsConfig> = {},
): ConfluenceSurface | undefined => {
  const config = { ...STREAMS_DEFAULTS, ...overrides };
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
    [gl.VERTEX_SHADER, vertex(config)],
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

  const dots = buildDots(config);
  const buffers = (
    [
      ["cell", dots.cell, 3],
      ["loose", dots.loose, 4],
    ] as const
  ).map(([name, data, size]) => {
    const buffer = gl.createBuffer();
    const location = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    return buffer;
  });

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const colour = (next: ConfluencePalette) => {
    gl.uniform3fv(uniform("far"), rgb(next.far));
    gl.uniform3fv(uniform("near"), rgb(next.near));
    gl.uniform3fv(uniform("glowTint"), rgb(next.glow));
  };
  colour(palette);
  const time = uniform("time");
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // `time` is the share of one loop gone; a dot crosses MAX_WIDTH per loop,
  // so the loop is stretched to keep the crossing time on screen.
  const loopPeriod = config.crossing * ((MAX_WIDTH + 40) / 1440);
  let current = 0;
  const draw = (seconds: number) => {
    current = seconds % loopPeriod;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, current / loopPeriod);
    gl.drawArrays(gl.POINTS, 0, dots.count);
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
    gl.uniform1f(uniform("pixels"), dpr);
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
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
};
