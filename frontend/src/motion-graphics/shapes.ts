/**
 * Point generators for the particle engine. Each shape returns one position
 * and one surface normal per dot, in world units where the shapes are about
 * one unit in radius.
 *
 * Every dot owns a fixed direction (`ctx.dirs`, an even spread over the unit
 * sphere). Shapes place dot i along or near its own direction, so dot i ends
 * up in the same region of every shape and morphs read as one form turning
 * into another rather than a swarm reshuffling.
 */

export type Points = {
  pos: Float32Array;
  normal: Float32Array;
  /**
   * Optional start order per dot, 0–1, in place of a random one: lets a
   * shape assemble in sequence (with the stage's `stagger` setting how far
   * apart the starts spread).
   */
  order?: Float32Array;
  /**
   * Optional: makes the target move. Called every frame while the stage is
   * on, with seconds since the stage began and how far the morph into it has
   * come (0–1); it rewrites `pos` and `normal` in place. Without it a shape
   * is a still target.
   */
  at?: (time: number, arrival: number) => void;
};

export type ShapeContext = {
  n: number;
  /** Unit direction per dot (xyz), evenly spread over the sphere. */
  dirs: Float32Array;
  /** Three stable uniform randoms per dot. */
  rand: Float32Array;
  /** The resting cloud's positions, for shapes that gather from it. */
  home: Float32Array;
  /** Fresh randomness for this pass through the loop. */
  rng: () => number;
};

export type Shape = (ctx: ShapeContext) => Points;

/** Deterministic PRNG (mulberry32). */
export const seededRandom = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Point i of m on a Fibonacci sphere: near-uniform unit directions. */
const fibonacci = (i: number, m: number, out: number[]) => {
  const y = 1 - ((i + 0.5) / m) * 2;
  const r = Math.sqrt(1 - y * y);
  const t = i * GOLDEN;
  out[0] = Math.cos(t) * r;
  out[1] = y;
  out[2] = Math.sin(t) * r;
};

/** n directions spread evenly over the sphere, in shuffled order. */
export const sphereDirections = (n: number, rng: () => number) => {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const dirs = new Float32Array(n * 3);
  const v = [0, 0, 0];
  order.forEach((k, i) => {
    fibonacci(k, n, v);
    dirs.set(v, i * 3);
  });
  return dirs;
};

const alloc = (n: number): Points => ({
  pos: new Float32Array(n * 3),
  normal: new Float32Array(n * 3),
});

/**
 * Maps a unit direction onto the surface of a cube of half-size `s`. The
 * face coordinates are warped (equal-angle) so dots spread more evenly than
 * a plain radial projection, which crowds face centres.
 */
const onCube = (x: number, y: number, z: number, s: number, out: number[]) => {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  const az = Math.abs(z);
  const warp = (v: number) => (4 / Math.PI) * Math.atan(v);
  if (ax >= ay && ax >= az) {
    out[0] = Math.sign(x) * s;
    out[1] = warp(y / ax) * s;
    out[2] = warp(z / ax) * s;
    out[3] = Math.sign(x);
    out[4] = 0;
    out[5] = 0;
  } else if (ay >= az) {
    out[0] = warp(x / ay) * s;
    out[1] = Math.sign(y) * s;
    out[2] = warp(z / ay) * s;
    out[3] = 0;
    out[4] = Math.sign(y);
    out[5] = 0;
  } else {
    out[0] = warp(x / az) * s;
    out[1] = warp(y / az) * s;
    out[2] = Math.sign(z) * s;
    out[3] = 0;
    out[4] = 0;
    out[5] = Math.sign(z);
  }
};

type CloudOptions = {
  /** Half-extent on each axis; wide by default to suit a hero. */
  radius?: [number, number, number];
};

/** A soft, volume-filled cloud, denser toward the middle. */
export const cloud =
  ({ radius = [1.9, 0.95, 1.1] }: CloudOptions = {}): Shape =>
  ({ n, dirs, rand }) => {
    const out = alloc(n);
    for (let i = 0; i < n; i++) {
      const r = Math.pow(rand[i * 3], 0.6);
      for (let a = 0; a < 3; a++) {
        out.pos[i * 3 + a] = dirs[i * 3 + a] * r * radius[a];
        out.normal[i * 3 + a] = dirs[i * 3 + a];
      }
    }
    return out;
  };

/** The resting cloud as a shape: every dot back at its home position. */
export const home: Shape = ({ n, home: h, dirs }) => ({
  pos: h.slice(0, n * 3),
  normal: dirs.slice(0, n * 3),
});

export const sphere =
  (radius = 1): Shape =>
  ({ n, dirs }) => {
    const out = alloc(n);
    for (let i = 0; i < n * 3; i++) {
      out.pos[i] = dirs[i] * radius;
      out.normal[i] = dirs[i];
    }
    return out;
  };

export const cube =
  (halfSize = 0.78): Shape =>
  ({ n, dirs }) => {
    const out = alloc(n);
    const v = [0, 0, 0, 0, 0, 0];
    for (let i = 0; i < n; i++) {
      onCube(dirs[i * 3], dirs[i * 3 + 1], dirs[i * 3 + 2], halfSize, v);
      out.pos.set(v.slice(0, 3), i * 3);
      out.normal.set(v.slice(3), i * 3);
    }
    return out;
  };

/**
 * Smooth 3D value noise from a few seeded sine waves, roughly in [-1, 1].
 * `drift` slides each wave along its own direction (radians), so advancing it
 * over time makes the surface ripple.
 */
const waves = (rng: () => number) => {
  const w = Array.from({ length: 4 }, () => {
    const d = [rng() - 0.5, rng() - 0.5, rng() - 0.5];
    const len = Math.hypot(d[0], d[1], d[2]) || 1;
    return { d: d.map((c) => c / len), phase: rng() * Math.PI * 2 };
  });
  // Each wave's own drift rate, so the ripples never fall into step.
  const rates = w.map(() => 0.6 + rng() * 0.8);
  return (x: number, y: number, z: number, f: number, drift = 0) => {
    let sum = 0;
    for (let k = 0; k < w.length; k++) {
      const { d, phase } = w[k];
      sum +=
        Math.sin(
          (x * d[0] + y * d[1] + z * d[2]) * f * (1 + k * 0.6) +
            phase +
            drift * rates[k],
        ) /
        (1 + k * 0.8);
    }
    return sum / 2;
  };
};

type BlobOptions = {
  radius?: number;
  /** How far the surface swells and dents, as a fraction of the radius. */
  amplitude?: number;
  /** Lobes across the surface; higher is lumpier. */
  frequency?: number;
  /**
   * Keeps the surface moving: how fast the ripples drift, radians per second
   * (0, the default, is a still blob). The motion fades in as the dots
   * arrive, and the whole form breathes slowly with it.
   */
  flow?: number;
};

const smoothstep = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** A noise-displaced sphere: an organic, lobed form. Normals follow the bumps. */
export const blob =
  ({
    radius = 1,
    amplitude = 0.28,
    frequency = 2.2,
    flow = 0,
  }: BlobOptions = {}): Shape =>
  ({ n, dirs, rng }) => {
    const out = alloc(n);
    const noise = waves(rng);
    let drift = 0;
    let swell = 1;
    // Radial scale of the surface along (x, y, z): a point on it is that
    // vector times this.
    const surface = (x: number, y: number, z: number) => {
      const len = Math.hypot(x, y, z);
      return (
        (radius *
          (1 +
            amplitude *
              swell *
              noise(x / len, y / len, z / len, frequency, drift))) /
        len
      );
    };
    // Two tangents of the unit sphere per dot, fixed, so the surface normal
    // can come from finite differences along them.
    const e = 0.01;
    const tangents = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const x = dirs[i * 3];
      const y = dirs[i * 3 + 1];
      const z = dirs[i * 3 + 2];
      const [hx, hy, hz] = Math.abs(y) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      const t1x = hy * z - hz * y;
      const t1y = hz * x - hx * z;
      const t1z = hx * y - hy * x;
      tangents.set(
        [
          t1x,
          t1y,
          t1z,
          y * t1z - z * t1y,
          z * t1x - x * t1z,
          x * t1y - y * t1x,
        ],
        i * 6,
      );
    }
    // Runs every frame while the blob moves, so it allocates nothing.
    const fill = () => {
      for (let i = 0; i < n; i++) {
        const x = dirs[i * 3];
        const y = dirs[i * 3 + 1];
        const z = dirs[i * 3 + 2];
        const t = i * 6;
        const k = surface(x, y, z);
        const px = x * k;
        const py = y * k;
        const pz = z * k;
        const x1 = x + tangents[t] * e;
        const y1 = y + tangents[t + 1] * e;
        const z1 = z + tangents[t + 2] * e;
        const k1 = surface(x1, y1, z1);
        const x2 = x + tangents[t + 3] * e;
        const y2 = y + tangents[t + 4] * e;
        const z2 = z + tangents[t + 5] * e;
        const k2 = surface(x2, y2, z2);
        const ax = x1 * k1 - px;
        const ay = y1 * k1 - py;
        const az = z1 * k1 - pz;
        const bx = x2 * k2 - px;
        const by = y2 * k2 - py;
        const bz = z2 * k2 - pz;
        let nx = ay * bz - az * by;
        let ny = az * bx - ax * bz;
        let nz = ax * by - ay * bx;
        // Point the normal outward.
        const sign = nx * x + ny * y + nz * z < 0 ? -1 : 1;
        const len = (Math.hypot(nx, ny, nz) || 1) * sign;
        nx /= len;
        ny /= len;
        nz /= len;
        out.pos[i * 3] = px;
        out.pos[i * 3 + 1] = py;
        out.pos[i * 3 + 2] = pz;
        out.normal[i * 3] = nx;
        out.normal[i * 3 + 1] = ny;
        out.normal[i * 3 + 2] = nz;
      }
    };
    fill();
    if (!flow) return out;

    // Drift advances by the faded-in rate, so the ripples ease into motion
    // as the dots land instead of starting at full speed.
    let last = 0;
    let breath = 0;
    out.at = (time, arrival) => {
      const dt = Math.max(0, time - last);
      last = time;
      const fade = smoothstep((arrival - 0.2) / 0.8);
      drift += dt * flow * fade;
      breath += dt * 0.45 * fade;
      swell = 1 + 0.18 * Math.sin(breath);
      fill();
    };
    return out;
  };

/**
 * m points on the surface of a cube of half-size s: a regular lattice, so
 * faces and edges read crisply, with any leftover dots scattered over the
 * faces. Each point is [x, y, z, nx, ny, nz].
 */
const cubeLattice = (m: number, s: number, rng: () => number) => {
  let g = 1;
  while (6 * (g + 1) * (g + 1) + 2 <= m) g++;
  const pts: number[][] = [];
  for (let i = 0; i <= g; i++)
    for (let j = 0; j <= g; j++)
      for (let k = 0; k <= g; k++) {
        if (i > 0 && i < g && j > 0 && j < g && k > 0 && k < g) continue;
        const p = [i, j, k].map((v) => (v / g) * 2 - 1);
        // Normal: the face the point sits on (edges pick one face).
        const axis = [0, 1, 2].find((a) => Math.abs(p[a]) === 1) ?? 0;
        const nrm = [0, 0, 0];
        nrm[axis] = p[axis];
        pts.push([p[0] * s, p[1] * s, p[2] * s, ...nrm]);
      }
  while (pts.length < m) {
    const axis = Math.floor(rng() * 3);
    const side = rng() < 0.5 ? -1 : 1;
    const p = [rng() * 2 - 1, rng() * 2 - 1, rng() * 2 - 1];
    p[axis] = side;
    const nrm = [0, 0, 0];
    nrm[axis] = side;
    pts.push([p[0] * s, p[1] * s, p[2] * s, ...nrm]);
  }
  return pts.slice(0, m);
};

type ClusterOptions = {
  /** How many cubes, inclusive range. */
  count?: [number, number];
  /** Cube half-size range, in world units. */
  size?: [number, number];
  /** Half-extent of the box the cubes are scattered in. */
  spread?: [number, number, number];
  /** Fraction of dots that stay behind as loose dust. */
  dust?: number;
};

/**
 * Several small cubes at varied positions, sizes and angles; a fresh
 * arrangement on every pass. Each dot joins the nearest cube to its home in
 * the cloud (within that cube's share of dots), so the cloud gathers locally
 * instead of streaming across the frame.
 */
export const cubeClusters =
  ({
    count = [5, 9],
    size = [0.13, 0.27],
    spread = [1.9, 0.8, 0.9],
    dust = 0.1,
  }: ClusterOptions = {}): Shape =>
  ({ n, dirs, home: h, rng }) => {
    const out = alloc(n);
    const k = count[0] + Math.floor(rng() * (count[1] - count[0] + 1));

    type Cluster = {
      c: number[];
      s: number;
      rot: number[];
      quota: number;
      members: number[];
    };
    const clusters: Cluster[] = [];
    for (let tries = 0; clusters.length < k && tries < 400; tries++) {
      const s = size[0] + rng() * (size[1] - size[0]);
      const c = spread.map((e) => (rng() * 2 - 1) * (e - s));
      const clear = clusters.every(
        (o) =>
          Math.hypot(o.c[0] - c[0], o.c[1] - c[1], o.c[2] - c[2]) >
          (o.s + s) * 1.9,
      );
      if (!clear) continue;
      const ay = rng() * Math.PI * 2;
      const ax = (rng() - 0.5) * 0.9;
      clusters.push({
        c,
        s,
        rot: [Math.cos(ay), Math.sin(ay), Math.cos(ax), Math.sin(ax)],
        quota: 0,
        members: [],
      });
    }

    // Share dots out by size (between edge length and area, so small cubes
    // keep enough dots to read as cubes), keeping some behind as dust.
    const weight = (cl: Cluster) => Math.pow(cl.s, 1.4);
    const area = clusters.reduce((sum, cl) => sum + weight(cl), 0);
    let budget = Math.round(n * (1 - dust));
    clusters.forEach((cl, i) => {
      cl.quota =
        i === clusters.length - 1
          ? budget
          : Math.round((n * (1 - dust) * weight(cl)) / area);
      budget -= cl.quota;
    });

    // Visit dots in a random order; each joins the nearest cube with room.
    const order = Array.from({ length: n }, (_, i) => i).sort(
      () => rng() - 0.5,
    );
    const isDust = new Uint8Array(n);
    for (const i of order) {
      const px = h[i * 3];
      const py = h[i * 3 + 1];
      const pz = h[i * 3 + 2];
      let best: Cluster | undefined;
      let bestD = Infinity;
      for (const cl of clusters) {
        if (cl.members.length >= cl.quota) continue;
        const d = Math.hypot(cl.c[0] - px, cl.c[1] - py, cl.c[2] - pz);
        if (d < bestD) {
          bestD = d;
          best = cl;
        }
      }
      if (best) best.members.push(i);
      else isDust[i] = 1;
    }

    const rotate = (rot: number[], x: number, y: number, z: number) => {
      const [cy, sy, cx, sx] = rot;
      const y1 = y * cx - z * sx;
      const z1 = y * sx + z * cx;
      return [x * cy + z1 * sy, y1, -x * sy + z1 * cy];
    };
    for (const cl of clusters) {
      const pts = cubeLattice(cl.members.length, cl.s, rng);
      // Members sorted along x meet lattice points sorted along x, so the
      // dots that start on a cube's left end up on its left.
      const members = [...cl.members].sort((a, b) => h[a * 3] - h[b * 3]);
      const slots = pts
        .map((pt, k) => ({ pt, k, x: rotate(cl.rot, pt[0], pt[1], pt[2])[0] }))
        .sort((a, b) => a.x - b.x);
      members.forEach((i, j) => {
        const pt = slots[j].pt;
        const p = rotate(cl.rot, pt[0], pt[1], pt[2]);
        const nn = rotate(cl.rot, pt[3], pt[4], pt[5]);
        out.pos.set([p[0] + cl.c[0], p[1] + cl.c[1], p[2] + cl.c[2]], i * 3);
        out.normal.set(nn, i * 3);
      });
    }
    for (let i = 0; i < n; i++) {
      if (!isDust[i]) continue;
      for (let a = 0; a < 3; a++) {
        out.pos[i * 3 + a] = h[i * 3 + a] * 1.08;
        out.normal[i * 3 + a] = dirs[i * 3 + a];
      }
    }
    return out;
  };

type LayerOptions = {
  count?: number;
  /** Half-width and half-depth of each sheet. */
  halfSize?: [number, number];
  /** Vertical distance between sheets. */
  gap?: number;
};

/**
 * Stacked horizontal sheets of dots on a regular grid, like the platform's
 * layer stack. Dots join the sheet matching their height in the cloud and the
 * grid cell matching their place in it; sheets assemble bottom first.
 */
export const layers =
  ({ count = 4, halfSize = [1, 0.8], gap = 0.42 }: LayerOptions = {}): Shape =>
  ({ n, home: h, rand }) => {
    const out = alloc(n);
    const order = new Float32Array(n);
    const byHeight = Array.from({ length: n }, (_, i) => i).sort(
      (a, b) => h[a * 3 + 1] - h[b * 3 + 1],
    );
    for (let l = 0; l < count; l++) {
      const members = byHeight.slice(
        Math.round((l * n) / count),
        Math.round(((l + 1) * n) / count),
      );
      const m = members.length;
      // A grid with the sheet's aspect ratio and about m cells.
      const aspect = halfSize[0] / halfSize[1];
      const cols = Math.max(2, Math.round(Math.sqrt(m * aspect)));
      // Every column holds at most `rows` dots, so each sits on a grid cell.
      const rows = Math.max(2, Math.ceil(m / cols));
      const y = (l - (count - 1) / 2) * gap;
      // Columns from the dots' x in the cloud, then rows from their z.
      members.sort((a, b) => h[a * 3] - h[b * 3]);
      for (let c = 0; c < cols; c++) {
        const col = members
          .slice(Math.round((c * m) / cols), Math.round(((c + 1) * m) / cols))
          .sort((a, b) => h[a * 3 + 2] - h[b * 3 + 2]);
        col.forEach((i, r) => {
          const z = (r / (rows - 1)) * 2 - 1;
          out.pos.set(
            [((c / (cols - 1)) * 2 - 1) * halfSize[0], y, z * halfSize[1]],
            i * 3,
          );
          out.normal.set([0, 1, 0], i * 3);
          order[i] = (l + rand[i * 3 + 1] * 0.6) / count;
        });
      }
    }
    out.order = order;
    return out;
  };
