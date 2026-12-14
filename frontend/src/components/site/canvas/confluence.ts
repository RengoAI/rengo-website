import { parseToRgba } from "color2k";

/**
 * Confluence: one continuous particle field that drifts left to right,
 * narrows through a rounded neck and leaves it as a single ordered dot grid.
 * Every particle's path is computed in the vertex shader from a handful of
 * per-particle constants, so a frame costs one draw call and no CPU work.
 *
 * World units: the field's loop is `sheets * pitch` wide and centred on the
 * neck at x = 0; its envelope is `halfHeight` above and below the centre
 * line. `createConfluence` maps that onto a canvas.
 */

export type ConfluenceConfig = {
  /** About how many particles to draw. */
  particles: number;
  /** Depth layers, far to near: each its own tone, size and opacity. */
  depthLayers: number;
  /** Vertical sheets along the loop, and the world distance between them. */
  sheets: number;
  pitch: number;
  /** How far the depth layers spread sideways, in world units. */
  planeWidth: number;
  /** Drift speed, world units a second. */
  speed: number;
  /** Shared waves over one loop, their wavelength and height. */
  waveCount: number;
  waveLength: number;
  waveAmplitude: number;
  /** The envelope: its half height, and the neck's curve on either side. */
  halfHeight: number;
  leftRadius: number;
  rightRadius: number;
  /** The neck's width on screen, in CSS pixels at any scale. */
  throatPx: number;
  /** Where the neck sits across the canvas, 0 at the left edge to 1 at the right. */
  neckAt: number;
  /** Each particle's own sway and sideways scatter before the neck. */
  individualAmplitude: number;
  individualScatter: number;
  /** Particle diameter in world units, far to near, and in the grid. */
  dotSize: [number, number];
  gridDotSize: number;
  /** Opacity, far to near, and in the grid. */
  opacity: [number, number];
  gridOpacity: number;
};

/** Far particles, near ones (and the grid), and the glow at the neck. */
export type ConfluencePalette = { far: string; near: string; glow: string };

export const CONFLUENCE_DEFAULTS: ConfluenceConfig = {
  particles: 6400,
  depthLayers: 5,
  sheets: 58,
  pitch: 42,
  planeWidth: 112,
  speed: 63,
  waveCount: 4,
  waveLength: 510,
  waveAmplitude: 46,
  halfHeight: 260,
  leftRadius: 279.5,
  rightRadius: 479.5,
  throatPx: 20,
  neckAt: 0.5,
  individualAmplitude: 86,
  individualScatter: 46,
  dotSize: [2.6, 3.8],
  gridDotSize: 3.4,
  opacity: [0.42, 0.88],
  gridOpacity: 0.72,
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A seeded generator, so the field looks the same on every load. */
const seeded = (seed: number) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

/**
 * Per-particle constants. `lattice` is (x0, depth, v): the start along the
 * loop, 0 far to 1 near, and the height in the envelope, -1 to 1. `motion` is
 * (phase, sway cycles per loop, sway amplitude, scatter); `grid` is the
 * particle's x offset and height in the output grid.
 */
const buildField = (c: ConfluenceConfig) => {
  const random = seeded(0x4c8e53b9);
  const loop = c.sheets * c.pitch;
  const rows = Math.max(
    2,
    Math.round(c.particles / (c.sheets * c.depthLayers)),
  );
  const count = c.sheets * c.depthLayers * rows;
  const lattice = new Float32Array(count * 3);
  const motion = new Float32Array(count * 4);
  const grid = new Float32Array(count * 2);

  let n = 0;
  for (let j = 0; j < c.depthLayers; j++) {
    const depth = c.depthLayers > 1 ? j / (c.depthLayers - 1) : 1;
    for (let i = 0; i < c.sheets; i++) {
      for (let k = 0; k < rows; k++, n++) {
        lattice.set([i * c.pitch, depth, (2 * k) / (rows - 1) - 1], n * 3);
        motion.set(
          [
            random() * 2 * Math.PI,
            3 + Math.floor(random() * 7),
            mix(0.25, 1, random()),
            random() * 2 - 1,
          ],
          n * 4,
        );
      }
    }
  }

  // The grid's rows and columns are sized to keep its cells about square.
  // Columns take particles in loop order, each sorted by height, so no two
  // particles share a cell and none crosses another on the way in.
  const gridRows = Math.max(
    2,
    Math.round(Math.sqrt((count * 2 * c.halfHeight) / loop)),
  );
  const gridCols = Math.ceil(count / gridRows);
  const spacing = loop / gridCols;
  const at = (id: number, axis: number) => lattice[id * 3 + axis];
  const order = Array.from({ length: count }, (_, i) => i).sort(
    (a, b) => at(a, 0) - at(b, 0) || at(a, 1) - at(b, 1) || at(a, 2) - at(b, 2),
  );
  for (let col = 0; col < gridCols; col++) {
    order
      .slice(col * gridRows, (col + 1) * gridRows)
      .sort((a, b) => at(a, 2) - at(b, 2) || at(a, 1) - at(b, 1))
      .forEach((id, row) => {
        grid[id * 2] = (col + 0.5) * spacing - c.pitch / 2 - at(id, 0);
        grid[id * 2 + 1] = (2 * row) / (gridRows - 1) - 1;
      });
  }
  return { count, lattice, motion, grid };
};

/** A number as a GLSL float literal. */
const f = (x: number) => x.toFixed(5);

/** The shaders, with the config's constants written in. */
const shaders = (c: ConfluenceConfig) => {
  const loop = c.sheets * c.pitch;
  const loopPeriod = loop / c.speed;
  const wavePeriod = loopPeriod / c.waveCount;
  const vertex = `
precision highp float;
attribute vec3 lattice;
attribute vec4 motion;
attribute vec2 grid;
uniform vec2 scale;
uniform vec2 offset;
uniform float time;
uniform float pixels;
uniform float throat;
uniform vec3 far;
uniform vec3 near;
uniform vec3 glowTint;
varying vec4 pigment;

void main() {
  float depth = lattice.y, v = lattice.z;
  float centerX = mod(lattice.x + time * ${f(c.speed)}, ${f(loop)}) - ${f(loop / 2)};
  float align = smoothstep(-300., -80., centerX);
  float baseX = centerX + mix((depth - .5) * ${f(c.planeWidth)}, grid.x, align);
  float loosen = 1. - smoothstep(-290., -10., baseX);
  float sway = motion.x + 6.2831853 * motion.y * time / ${f(loopPeriod)};
  float x = baseX + loosen * (${f(c.individualScatter)} * motion.w + 7. * sin(sway + 1.2));

  // One rounded waist: flat at the neck and at both outer shoulders.
  float q = clamp(abs(x) / (x < 0. ? ${f(c.leftRadius)} : ${f(c.rightRadius)}), 0., 1.);
  float env = mix(throat, max(throat, ${f(c.halfHeight)}), q * q * (3. - 2. * q));

  float phase = 6.2831853 * (x / ${f(c.waveLength)} - time / ${f(wavePeriod)});
  float upstream = 1. - smoothstep(-225., -12., x);
  float ordered = smoothstep(45., ${f(c.rightRadius + 105)}, x);
  float own = ${f(c.individualAmplitude)} * motion.z
    * (sin(sway + .004 * x) + .28 * sin(2. * sway - motion.x * .5 + .007 * x));
  float shared = ${f(c.waveAmplitude)} * (.38 * upstream * sin(phase + v * .65)
    + .18 * (1. - upstream) * (1. - ordered)
      * (sin(phase) * (.55 + .45 * (1. - v * v)) + .24 * sin(phase * 2. + v * 2.4)));
  float wander = smoothstep(throat, max(throat + 1., 35.), env);
  float organicY = v * env * mix(.78, 1., depth)
    + (upstream * own + shared) * (env / ${f(c.halfHeight)}) * wander;
  float gridMix = smoothstep(-150., 0., x);
  float y = mix(organicY, grid.y * env, gridMix);

  float pulse = .5 + .5 * sin(phase - v * 1.1);
  float peak = (x - 110.) / 235.;
  float glow = exp(-peak * peak);
  float light = (1. - .45 * smoothstep(175., 850., x)) * (1. + .48 * glow)
    * (1. + .16 * (1. - smoothstep(25., 160., env)));

  float layer = pow(depth, .8);
  float size = mix(mix(${f(c.dotSize[0])}, ${f(c.dotSize[1])}, layer), ${f(c.gridDotSize)}, gridMix);
  gl_Position = vec4(vec2(x, y) * scale + offset, 0., 1.);
  gl_PointSize = max(1., size * pixels * mix(.84, 1.1, pulse) * mix(1., .9, ordered));
  vec3 color = mix(mix(far, near, layer), near, gridMix);
  color = mix(color, glowTint, .35 * glow * (1. - gridMix));
  float alpha = min(.94, mix(mix(${f(c.opacity[0])}, ${f(c.opacity[1])}, layer), ${f(c.gridOpacity)}, gridMix)
    * mix(.73, 1.1, pulse) * light);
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
  return { vertex, fragment, loopPeriod };
};

/** Any CSS colour as 0–1 RGB. */
const rgb = (color: string) =>
  parseToRgba(color)
    .slice(0, 3)
    .map((v) => v / 255);

export type ConfluenceSurface = {
  /**
   * Fits the field to the canvas, centred in its top `artHeight` CSS
   * pixels (all of it by default), and redraws the current frame.
   */
  resize: (artHeight?: number) => void;
  /** Draws the field at `seconds` into its loop. */
  draw: (seconds: number) => void;
  /** The loop's length in seconds: a frame at t and t + loop match. */
  loopPeriod: number;
  dispose: () => void;
};

/**
 * Sets up the field on a WebGL canvas, with a transparent ground so the
 * page shows through. Returns undefined when WebGL is unavailable or the
 * shaders don't compile, for the caller to show a fallback.
 */
export const createConfluence = (
  canvas: HTMLCanvasElement,
  palette: ConfluencePalette,
  overrides: Partial<ConfluenceConfig> = {},
): ConfluenceSurface | undefined => {
  const config = { ...CONFLUENCE_DEFAULTS, ...overrides };
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return;

  const { vertex, fragment, loopPeriod } = shaders(config);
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

  const field = buildField(config);
  const buffers = (
    [
      ["lattice", field.lattice, 3],
      ["motion", field.motion, 4],
      ["grid", field.grid, 2],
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
  gl.uniform3fv(uniform("far"), rgb(palette.far));
  gl.uniform3fv(uniform("near"), rgb(palette.near));
  gl.uniform3fv(uniform("glowTint"), rgb(palette.glow));
  const time = uniform("time");
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let current = 0;
  const draw = (seconds: number) => {
    current = seconds % loopPeriod;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, current);
    gl.drawArrays(gl.POINTS, 0, field.count);
  };

  const resize = (artHeight?: number) => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const art = Math.min(height, artHeight ?? height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // CSS pixels per world unit: the field's full width on a wide screen,
    // its neck and grid cropped in on a narrow one, never taller than the art.
    const s = Math.min(
      Math.max(width / 1800, 0.45),
      art / (2.3 * config.halfHeight),
    );
    gl.uniform2f(uniform("scale"), (2 * s) / width, (2 * s) / height);
    gl.uniform2f(uniform("offset"), 2 * config.neckAt - 1, 1 - art / height);
    gl.uniform1f(uniform("pixels"), s * dpr);
    gl.uniform1f(uniform("throat"), config.throatPx / (2 * s));
    draw(current);
  };

  return {
    resize,
    draw,
    loopPeriod,
    dispose: () => {
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
};
