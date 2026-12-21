// The same 480 × 280 coordinate space and grain pass as the offering cards.
type Context = CanvasRenderingContext2D;

const light = (ctx: Context, x: number, y: number, dx: number, dy: number) => {
  const g = ctx.createLinearGradient(x, y, x + dx, y + dy);
  g.addColorStop(0, "#c5f6ff");
  g.addColorStop(0.12, "#80caff");
  g.addColorStop(0.56, "#488cdece");
  g.addColorStop(1, "#21457400");
  ctx.fillStyle = g;
};

// Independent layers of controls.
const controls = (ctx: Context) => {
  for (let i = 0; i < 3; i++) {
    const y = 144 - i * 63;
    light(ctx, 240, y + 104, 22, -96);
    ctx.fill(new Path2D(`M56 ${y + 52} l184 -52 184 52 -184 52 Z`));
  }
};

// A sweep across a grid of test points.
const scan = (ctx: Context) => {
  ctx.translate(240, 140);
  ctx.transform(1, -0.16, 0.28, 0.93, 0, 0);
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 5; j++) {
      const x = i * 39 - 172,
        y = j * 39 - 94;
      const offset = i - 3 + j * 0.5;
      ctx.globalAlpha = 0.18 + 0.82 * Math.exp(-offset * offset * 0.48);
      ctx.fillStyle = "#8ccaff";
      ctx.fillRect(x, y, 32, 32);
    }
  }
  ctx.globalAlpha = 1;
  light(ctx, -16, 0, 100, 50);
  ctx.fill(new Path2D("M28 -106 L-78 106 H54 L160 -106 Z"));
};

// Two fields stop at a clear boundary.
const separation = (ctx: Context) => {
  ctx.translate(240, 140);
  for (let i = 0; i < 2; i++) {
    ctx.rotate(Math.PI);
    for (let j = 0; j < 5; j++) {
      const y = j * 44 - 105;
      const x = -15 - y * 0.37;
      light(ctx, x, y, -190, 0);
      ctx.fill(new Path2D(`M${x} ${y} l-12 34 h-184 l12 -34 Z`));
    }
  }
};

// Interleaved strands, alternating which one crosses above.
const weave = (ctx: Context) => {
  ctx.translate(240, 140);
  ctx.scale(1, 0.62);
  ctx.rotate(Math.PI / 4);
  for (const x of [-110, -28, 54]) {
    light(ctx, x, 0, 68, 0);
    ctx.fillRect(x, -142, 56, 284);
  }
  for (const y of [-110, -28, 54]) {
    light(ctx, 0, y, 0, 68);
    const gaps = y === -28 ? [-110, 54] : [-28];
    let start = -142;
    for (const x of gaps) {
      ctx.fillRect(start, y, x - start, 56);
      start = x + 56;
    }
    ctx.fillRect(start, y, 142 - start, 56);
  }
};

const abstract = { controls, scan, separation, weave };
export type Safeguard = keyof typeof abstract;

// Solid silhouettes with open counters keep the shapes legible at tablet sizes.
const symbols = {
  controls:
    "M240 14 Q290 48 347 52 V123 Q347 212 240 263 Q133 212 133 123 V52 Q190 48 240 14Z M176 132 l46 46 84 -84 -17 -17 -67 67 -29 -29Z",
  scan: "M217 22 A96 96 0 1 0 217 214 A96 96 0 1 0 217 22 M217 52 A66 66 0 1 1 217 184 A66 66 0 1 1 217 52 M270 197 L296 171 L362 237 L336 263Z",
  separation:
    "M80 140 Q136 51 240 51 Q344 51 400 140 Q344 229 240 229 Q136 229 80 140Z M240 78 A62 62 0 1 1 240 202 A62 62 0 1 1 240 78 M240 111 A29 29 0 1 1 240 169 A29 29 0 1 1 240 111",
  weave:
    "M164 110 V86 A76 76 0 0 1 316 86 V110 H336 V255 H144 V110Z M196 110 H284 V86 A44 44 0 0 0 196 86Z M229 184 A21 21 0 1 1 251 184 V216 H229Z",
};

export const drawSecurity = (
  ctx: Context,
  kind: Safeguard,
  symbolic: boolean,
) => {
  if (!symbolic) return abstract[kind](ctx);
  light(ctx, 190, 30, 132, 320);
  ctx.fill(new Path2D(symbols[kind]), "evenodd");
  if (kind === "separation") {
    ctx.translate(240, 140);
    ctx.rotate(0.78);
    ctx.clearRect(-174, -22, 348, 44);
    ctx.fillRect(-174, -11, 348, 22);
  }
};
