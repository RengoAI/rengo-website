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
  /**
   * What leaves the neck: the ordered dot grid, or a dense stream of fine
   * dots that flares into a cone, brightest along its axis. `bell` spreads
   * the grid's rows to the bell's outline; `lattice` keeps the neck's cells
   * and fills the bell with more rows of them, moving on in step.
   */
  outflow: "grid" | "cone" | "bell" | "lattice";
  /** The cone's dots, its half height at the right edge as a share of the
   * envelope's, and how it opens (1 straight-sided, above 1 a trumpet). */
  coneParticles: number;
  coneSpread: number;
  coneFlare: number;
  /**
   * The bell: the grid holds the neck's height for `bellStraightPx`, then
   * flares, level at first and straightening, to `bellFlarePx` taller at
   * the canvas's right edge.
   */
  bellStraightPx: number;
  bellFlarePx: number;
  /**
   * What the grid's rows are sized to: the envelope's full height, packing
   * a thin neck tight, or the neck's, for about square cells at a tall one.
   */
  gridRowsFor: "envelope" | "neck";
  /**
   * How much earlier, in CSS pixels, particles start lining up into the
   * grid before the neck. The envelope and the waves are unchanged.
   */
  alignExtraPx: number;
  /**
   * Draws each grid column as one continuous line: every dot stretches
   * down to meet the next in its column, however far the grid opens.
   */
  gridLines: boolean;
  /**
   * The lattice's cell, in neck grid cells: above 1, only every so many
   * rows and columns stay as the particles line up, and the lattice
   * carries on at that pitch.
   */
  latticeStep: number;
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
  outflow: "grid",
  coneParticles: 42000,
  coneSpread: 0.85,
  coneFlare: 1.25,
  bellStraightPx: 40,
  bellFlarePx: 190,
  gridRowsFor: "envelope",
  alignExtraPx: 0,
  gridLines: false,
  latticeStep: 1,
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A seeded generator, so the field looks the same on every load. */
const seeded = (seed: number) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

/**
 * The output grid's size: about square cells, as many rows as fit the
 * envelope's full height at the columns' pitch.
 */
const gridShape = (c: ConfluenceConfig) => {
  const loop = c.sheets * c.pitch;
  const rows = Math.max(
    2,
    Math.round(c.particles / (c.sheets * c.depthLayers)),
  );
  const count = c.sheets * c.depthLayers * rows;
  // Rows for the neck are squared there at a 1440px screen's scale (0.8px
  // per unit).
  const gridHeight =
    c.gridRowsFor === "neck" ? c.throatPx / 0.8 : 2 * c.halfHeight;
  const gridRows = Math.max(
    2,
    Math.round(Math.sqrt((count * gridHeight) / loop)),
  );
  // In whole lattice steps, so the kept columns stay evenly spaced round
  // the loop; the extra columns are empty and never kept.
  const step =
    c.outflow === "lattice" ? Math.max(1, Math.round(c.latticeStep)) : 1;
  const gridCols = Math.ceil(Math.ceil(count / gridRows) / step) * step;
  // The row the lattice's rows are counted from: the middle one.
  const midRow = Math.round((gridRows - 1) / 2);
  return {
    loop,
    rows,
    count,
    gridRows,
    gridCols,
    spacing: loop / gridCols,
    step,
    midRow,
  };
};

/**
 * Per-particle constants. `lattice` is (x0, depth, v): the start along the
 * loop, 0 far to 1 near, and the height in the envelope, -1 to 1. `motion` is
 * (phase, sway cycles per loop, sway amplitude, scatter); `grid` is the
 * particle's x offset and height in the output grid.
 */
const buildField = (c: ConfluenceConfig) => {
  const random = seeded(0x4c8e53b9);
  const { rows, count, gridRows, gridCols, spacing } = gridShape(c);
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

/**
 * In the lattice's field: the grid's dots fade out before the bell, where
 * the lattice takes over, and with a step above 1 every dot off the
 * lattice's rows and columns fades as the particles line up.
 */
const latticeHandoff = (
  pitch: number,
  gridRows: number,
  spacing: number,
  step: number,
  midRow: number,
) =>
  `alpha *= 1. - smoothstep(bellStart - 30., bellStart, x);${
    step > 1
      ? `
  float gridRow = floor((grid.y + 1.) * ${f((gridRows - 1) / 2)} + .5);
  float gridCol = floor((grid.x + ${f(pitch / 2)} + lattice.x) / ${f(spacing)});
  float kept = (1. - step(.5, mod(gridCol, ${f(step)})))
    * (1. - step(.5, mod(gridRow - ${f(midRow)}, ${f(step)})));
  alpha *= 1. - (1. - kept) * smoothstep(.35, 1., gridMix);`
      : ""
  }`;

/** The shaders, with the config's constants written in. */
const shaders = (c: ConfluenceConfig) => {
  const loop = c.sheets * c.pitch;
  const loopPeriod = loop / c.speed;
  const wavePeriod = loopPeriod / c.waveCount;
  const { gridRows, spacing, step, midRow } = gridShape(c);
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
uniform float bellStart;
uniform float bellFlare;
uniform float alignExtra;
uniform vec3 far;
uniform vec3 near;
uniform vec3 glowTint;
varying vec4 pigment;
varying vec2 stroke;

void main() {
  float depth = lattice.y, v = lattice.z;
  float centerX = mod(lattice.x + time * ${f(c.speed)}, ${f(loop)}) - ${f(loop / 2)};
  float align = smoothstep(-300. - alignExtra, -80., centerX);
  float baseX = centerX + mix((depth - .5) * ${f(c.planeWidth)}, grid.x, align);
  float loosen = 1. - smoothstep(-290. - alignExtra, -10., baseX);
  float sway = motion.x + 6.2831853 * motion.y * time / ${f(loopPeriod)};
  float x = baseX + loosen * (${f(c.individualScatter)} * motion.w + 7. * sin(sway + 1.2));

  // One rounded waist: flat at the neck and at both outer shoulders.
  float q = clamp(abs(x) / (x < 0. ? ${f(c.leftRadius)} : ${f(c.rightRadius)}), 0., 1.);
  float env = mix(throat, max(throat, ${f(c.halfHeight)}), q * q * (3. - 2. * q));
${
  c.outflow === "bell" || c.outflow === "lattice"
    ? `  // Right of the neck, the bell instead of the envelope's shoulder.
  float end = (1. - offset.x) / scale.x;
  float opening = clamp((x - bellStart) / (end - bellStart), 0., 1.);
  if (x > 0.) env = throat + bellFlare * opening * opening * (2. - opening);
`
    : ""
}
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
  float gridMix = smoothstep(-150. - alignExtra, 0., x);
  float y = mix(organicY, grid.y * env, gridMix);

  float pulse = .5 + .5 * sin(phase - v * 1.1);
  float peak = (x - 110.) / 235.;
  float glow = exp(-peak * peak);
  float light = (1. - .45 * smoothstep(175., 850., x)) * (1. + .48 * glow)
    * (1. + .16 * (1. - smoothstep(25., 160., env)));

  float layer = pow(depth, .8);
  float size = mix(mix(${f(c.dotSize[0])}, ${f(c.dotSize[1])}, layer), ${f(c.gridDotSize)}, gridMix);
  gl_Position = vec4(vec2(x, y) * scale + offset, 0., 1.);
  float dotPx = max(1., size * pixels * mix(.84, 1.1, pulse) * mix(1., .9, ordered));
${
  c.gridLines
    ? `  // In the grid, a dot stretches to its row's full height, so each
  // column reads as one line.
  float rowPx = 2. * env / ${f(gridRows - 1)} * pixels * smoothstep(.6, 1., gridMix);
  // A little over a row, plus a pixel, so rounding never opens a gap.
  float pointPx = max(dotPx, rowPx * 1.2 + step(.01, rowPx));
  // The stroke's width and height as shares of its point.
  stroke = vec2(dotPx, pointPx) / pointPx;`
    : `  float pointPx = dotPx;
  stroke = vec2(1.);`
}
  gl_PointSize = pointPx;
  vec3 color = mix(mix(far, near, layer), near, gridMix);
  color = mix(color, glowTint, .35 * glow * (1. - gridMix));
  float alpha = min(.94, mix(mix(${f(c.opacity[0])}, ${f(c.opacity[1])}, layer), ${f(c.gridOpacity)}, gridMix)
    * mix(.73, 1.1, pulse) * light);
  ${c.outflow === "cone" ? "alpha *= 1. - smoothstep(-110., -20., x);" : ""}
  ${c.outflow === "lattice" ? latticeHandoff(c.pitch, gridRows, spacing, step, midRow) : ""}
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
  // A capsule as wide as the dot and as tall as the point: a round dot
  // until the point grows taller, then a vertical stroke.
  const mainFragment = `
precision mediump float;
varying vec4 pigment;
varying vec2 stroke;
void main() {
  vec2 p = gl_PointCoord - .5;
  float w = stroke.x * .5;
  // A dot reaches nowhere; a stroke reaches past its point's edge, which
  // cuts it flat to meet the next stroke in its column.
  float extra = max(0., stroke.y * .5 - w);
  float reach = extra + min(w * .5, extra);
  float r = length(vec2(p.x, max(0., abs(p.y) - reach))) / w * .5;
  if (r >= .5) discard;
  gl_FragColor = pigment * (1. - smoothstep(.34, .5, r));
}`;
  return { vertex, fragment, mainFragment, loopPeriod };
};

/** Any CSS colour as 0–1 RGB. */
export const rgb = (color: string) =>
  parseToRgba(color)
    .slice(0, 3)
    .map((v) => v / 255);

/**
 * Switches off every vertex attribute. A canvas keeps its WebGL context
 * when one field replaces another on it, and an attribute the last field
 * left on, with its buffer since deleted, fails every draw of the next.
 */
export const clearAttributes = (gl: WebGLRenderingContext) => {
  const slots = gl.getParameter(gl.MAX_VERTEX_ATTRIBS) as number;
  for (let i = 0; i < slots; i++) gl.disableVertexAttribArray(i);
};

export type ConfluenceSurface = {
  /**
   * Fits the field to the canvas, centred in its top `artHeight` CSS
   * pixels (all of it by default), and redraws the current frame.
   */
  resize: (artHeight?: number) => void;
  /** Draws the field at `seconds` into its loop. */
  draw: (seconds: number) => void;
  /** Recolours the field and redraws the current frame. */
  setPalette: (palette: ConfluencePalette) => void;
  /** The loop's length in seconds: a frame at t and t + loop match. */
  loopPeriod: number;
  dispose: () => void;
};

/**
 * Sets up the field on a WebGL canvas, with a transparent ground so the
 * page shows through. Returns undefined when WebGL is unavailable or the
 * shaders don't compile, for the caller to show a fallback.
 */
/** A compiled program, its attribute buffers, and binding them to draw. */
const layer = (
  gl: WebGLRenderingContext,
  vertex: string,
  fragment: string,
  attributes: readonly (readonly [string, Float32Array, number])[],
) => {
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
  const bound = attributes.map(([name, data, size]) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buffer, size, location: gl.getAttribLocation(program, name) };
  });
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  return {
    /** Makes this the drawing program, with only its attributes on. */
    use: () => {
      clearAttributes(gl);
      gl.useProgram(program);
      for (const { buffer, size, location } of bound) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
      }
    },
    uniform: (name: string) => {
      if (!uniforms.has(name))
        uniforms.set(name, gl.getUniformLocation(program, name));
      return uniforms.get(name) ?? null;
    },
    dispose: () => {
      bound.forEach(({ buffer }) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
};

type Layer = NonNullable<ReturnType<typeof layer>>;

/**
 * Per cone dot: (phase along the cone, lane across it from -1 to 1,
 * crossings per loop, seed). Lanes crowd the axis, so the cone is densest
 * there; a share spread evenly fills it out to its edges.
 */
const buildCone = (count: number) => {
  const random = seeded(0x2c41f07d);
  const dots = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    let lane: number;
    if (random() < 0.2) lane = random() * 2 - 1;
    else
      do {
        lane =
          0.42 *
          Math.sqrt(-2 * Math.log(1 - random())) *
          Math.cos(2 * Math.PI * random());
      } while (Math.abs(lane) > 1);
    dots.set([random(), lane, 3 + Math.floor(random() * 2), random()], i * 4);
  }
  return dots;
};

/** The cone, in the field's world units: it leaves the neck at x = 0. */
const coneVertex = (c: ConfluenceConfig) => `
precision highp float;
attribute vec4 cone;
uniform vec2 scale;
uniform vec2 offset;
uniform float time;
uniform float throat;
uniform float dotPixels;
uniform vec3 far;
uniform vec3 near;
uniform vec3 glowTint;
varying vec4 pigment;

void main() {
  // The canvas's right edge, in world units.
  float end = (1. - offset.x) / scale.x + 20.;
  float loop = time;
  // From just inside the neck, where the field above fades out.
  float x = fract(cone.x + loop * cone.z) * (end + 40.) - 40.;
  float d = clamp(x / (end - 20.), 0., 1.);
  float lane = cone.y;
  float halfW = throat + ${f(c.coneSpread * c.halfHeight)} * pow(d, ${f(c.coneFlare)});
  float sway = sin(6.2831853 * (loop * (2. + floor(cone.w * 4.)) + cone.w * 7.))
    + .5 * sin(6.2831853 * (loop * (5. + floor(cone.w * 3.)) + cone.w * 13.));
  float y = lane * halfW + sway * 6. * d * (.4 + abs(lane));

  float axis = abs(lane);
  vec3 color = mix(glowTint, near, smoothstep(0., .55, axis + d * .35));
  color = mix(color, far, smoothstep(.35, 1., axis) * smoothstep(0., .5, d));
  float alpha = .6
    * (1. - .55 * smoothstep(.45, 1., axis) * smoothstep(0., .3, d))
    * smoothstep(-40., 0., x)
    * (1. - smoothstep(.93, 1., d));

  gl_Position = vec4(vec2(x, y) * scale + offset, 0., 1.);
  gl_PointSize = dotPixels;
  pigment = vec4(color * alpha, alpha);
}`;

/**
 * The lattice's rows beyond the neck's on each side: enough to fill the
 * bell at its widest, whatever the scale, since rows and bell both scale
 * with the neck.
 */
const latticeExtraRows = (c: ConfluenceConfig) => {
  const { gridRows } = gridShape(c);
  const halfRows =
    ((c.throatPx + c.bellFlarePx) * (gridRows - 1)) / (2 * c.throatPx);
  return Math.max(0, Math.ceil(halfRows - (gridRows - 1) / 2) + 1);
};

/**
 * Per lattice dot: (column, row), in the neck grid's columns and rows,
 * every `step`th of each: rows from `extra` below the neck's first to
 * `extra` above its last, in step with its middle row.
 */
const buildLattice = (c: ConfluenceConfig) => {
  const { gridRows, gridCols, step, midRow } = gridShape(c);
  const extra = latticeExtraRows(c);
  const rows: number[] = [];
  for (let row = -extra; row <= gridRows - 1 + extra; row++)
    if ((((row - midRow) % step) + step) % step === 0) rows.push(row);
  const cols = gridCols / step;
  const cells = new Float32Array(cols * rows.length * 2);
  let n = 0;
  for (let col = 0; col < gridCols; col += step)
    for (const row of rows) cells.set([col, row], n++ * 2);
  return { cells, count: n };
};

/**
 * The lattice: the neck grid's columns, moving as they do, and rows at the
 * neck's spacing through the bell, each dot shown only inside its outline.
 * Dots match the grid's in size, colour and light, and fade in where the
 * grid's fade out.
 */
const latticeVertex = (c: ConfluenceConfig) => {
  const loop = c.sheets * c.pitch;
  const wavePeriod = loop / c.speed / c.waveCount;
  const { gridRows, spacing } = gridShape(c);
  return `
precision highp float;
attribute vec2 cell;
uniform vec2 scale;
uniform vec2 offset;
uniform float time;
uniform float pixels;
uniform float throat;
uniform float bellStart;
uniform float bellFlare;
uniform vec3 near;
varying vec4 pigment;

void main() {
  float x = mod(time * ${f(c.speed)} + (cell.x + .5) * ${f(spacing)} - ${f(c.pitch / 2)}, ${f(loop)}) - ${f(loop / 2)};
  float row = 2. * throat / ${f(gridRows - 1)};
  float y = -throat + cell.y * row;
  float end = (1. - offset.x) / scale.x;
  float opening = clamp((x - bellStart) / (end - bellStart), 0., 1.);
  float env = throat + bellFlare * opening * opening * (2. - opening);
  float inside = 1. - smoothstep(env + .1 * row, env + .9 * row, abs(y));

  float phase = 6.2831853 * (x / ${f(c.waveLength)} - time / ${f(wavePeriod)});
  float pulse = .5 + .5 * sin(phase - y / env * 1.1);
  float peak = (x - 110.) / 235.;
  float glow = exp(-peak * peak);
  float light = (1. - .45 * smoothstep(175., 850., x)) * (1. + .48 * glow)
    * (1. + .16 * (1. - smoothstep(25., 160., env)));
  float ordered = smoothstep(45., ${f(c.rightRadius + 105)}, x);
  float alpha = min(.94, ${f(c.gridOpacity)} * mix(.73, 1.1, pulse) * light)
    * inside * smoothstep(bellStart - 30., bellStart, x);

  gl_Position = vec4(vec2(x, y) * scale + offset, 0., 1.);
  gl_PointSize = max(1., ${f(c.gridDotSize)} * pixels * mix(.84, 1.1, pulse) * mix(1., .9, ordered));
  pigment = vec4(near * alpha, alpha);
}`;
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

  const { vertex, fragment, mainFragment, loopPeriod } = shaders(config);
  const field = buildField(config);
  const main = layer(gl, vertex, mainFragment, [
    ["lattice", field.lattice, 3],
    ["motion", field.motion, 4],
    ["grid", field.grid, 2],
  ]);
  if (!main) return;
  const layers: { layer: Layer; count: number; loopTime: boolean }[] = [
    { layer: main, count: field.count, loopTime: false },
  ];
  if (config.outflow === "cone") {
    const cone = layer(gl, coneVertex(config), fragment, [
      ["cone", buildCone(config.coneParticles), 4],
    ]);
    if (!cone) {
      main.dispose();
      return;
    }
    layers.push({ layer: cone, count: config.coneParticles, loopTime: true });
  }
  if (config.outflow === "lattice") {
    const { cells, count } = buildLattice(config);
    const lattice = layer(gl, latticeVertex(config), fragment, [
      ["cell", cells, 2],
    ]);
    if (!lattice) {
      main.dispose();
      return;
    }
    layers.push({ layer: lattice, count, loopTime: false });
  }

  /** Sets a uniform on every layer that has it. */
  const everywhere = (apply: (layer: Layer) => void) => {
    for (const { layer } of layers) {
      layer.use();
      apply(layer);
    }
  };
  const colour = (next: ConfluencePalette) =>
    everywhere((l) => {
      gl.uniform3fv(l.uniform("far"), rgb(next.far));
      gl.uniform3fv(l.uniform("near"), rgb(next.near));
      gl.uniform3fv(l.uniform("glowTint"), rgb(next.glow));
    });
  colour(palette);
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let current = 0;
  const draw = (seconds: number) => {
    current = seconds % loopPeriod;
    gl.clear(gl.COLOR_BUFFER_BIT);
    for (const { layer, count, loopTime } of layers) {
      layer.use();
      // The cone's time is the share of the loop gone, so its whole
      // crossings per loop keep it seamless.
      gl.uniform1f(
        layer.uniform("time"),
        loopTime ? current / loopPeriod : current,
      );
      gl.drawArrays(gl.POINTS, 0, count);
    }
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
    everywhere((l) => {
      gl.uniform2f(l.uniform("scale"), (2 * s) / width, (2 * s) / height);
      gl.uniform2f(
        l.uniform("offset"),
        2 * config.neckAt - 1,
        1 - art / height,
      );
      gl.uniform1f(l.uniform("pixels"), s * dpr);
      gl.uniform1f(l.uniform("dotPixels"), 1.7 * dpr);
      gl.uniform1f(l.uniform("throat"), config.throatPx / (2 * s));
      gl.uniform1f(l.uniform("bellStart"), config.bellStraightPx / s);
      gl.uniform1f(l.uniform("bellFlare"), config.bellFlarePx / (2 * s));
      gl.uniform1f(l.uniform("alignExtra"), config.alignExtraPx / s);
    });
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
    dispose: () => layers.forEach(({ layer }) => layer.dispose()),
  };
};
