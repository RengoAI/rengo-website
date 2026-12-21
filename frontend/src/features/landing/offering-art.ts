import { seededRandom } from "@/components/site/canvas/canvas-utils";

type Context = CanvasRenderingContext2D;

// All six studies use the same 480 × 280 drawing area and paper finish.
const gradient = (
  ctx: Context,
  x: number,
  y: number,
  x2: number,
  y2: number,
  ...colors: string[]
) => {
  const fill = ctx.createLinearGradient(x, y, x2, y2);
  colors.forEach((color, i) =>
    fill.addColorStop(i / (colors.length - 1), color),
  );
  return fill;
};

const surface = (
  ctx: Context,
  path: string,
  fill: CanvasGradient,
  edge?: string,
) => {
  const shape = new Path2D(path);
  ctx.fillStyle = fill;
  ctx.fill(shape);
  if (edge) {
    ctx.strokeStyle = edge;
    ctx.lineWidth = 0.9;
    ctx.stroke(shape);
  }
};

const layers = (ctx: Context) => {
  for (let i = 2; i >= 0; i--) {
    ctx.save();
    ctx.translate(12 * (i - 1), 52 * (i - 1));
    ctx.globalAlpha = 1 - i * 0.22;
    surface(
      ctx,
      "M22 151 L211 75 Q216 73 222 74 L458 125 L260 206 Q255 208 250 207 Z",
      gradient(
        ctx,
        95,
        225,
        325,
        55,
        "#a9f3ff",
        "#699fdf",
        "#3769aa",
        "#162e53",
      ),
      "#addefb99",
    );
    surface(
      ctx,
      "M22 151 L250 207 Q255 208 260 206 L458 125 L458 129 L260 211 Q255 213 250 212 L22 155 Z",
      gradient(
        ctx,
        22,
        153,
        458,
        128,
        "#d6fbff",
        "#64b8f2",
        "#265797",
        "#132847",
      ),
    );
    ctx.restore();
  }
};

const steps = (ctx: Context) => {
  for (let i = 0; i < 3; i++) {
    const x = 22 + i * 53;
    const y = 42 + i * 65;
    ctx.fillStyle = gradient(
      ctx,
      x,
      y + 65,
      460 - i * 25,
      y - 18,
      ["#abecff", "#70c4ef", "#3f78ae"][i],
      "#4a84c7",
      "#254977",
      "#192f5000",
    );
    ctx.fillRect(x, y, 436 - i * 91, 65);
    ctx.fillStyle = gradient(ctx, x, y, 430, y, "#c9f8ffd9", "#76abda00");
    ctx.fillRect(x, y, 436 - i * 91, 1);
  }
};

const folded = (ctx: Context) => {
  surface(
    ctx,
    "M43 201 L157 48 Q168 33 187 38 L443 89 L329 235 Z",
    gradient(
      ctx,
      119,
      104,
      365,
      222,
      "#5081b3",
      "#122848",
      "#4c91da",
      "#20427b",
    ),
  );
  surface(
    ctx,
    "M43 201 L157 48 Q168 33 187 38 L443 89 Q429 88 418 103 L309 246 Q300 257 287 254 Z",
    gradient(
      ctx,
      66,
      196,
      386,
      59,
      "#243f6d",
      "#5397d8",
      "#a9eeff",
      "#538ec8",
      "#284874",
    ),
    "#b0deff88",
  );
  surface(
    ctx,
    "M43 201 Q59 205 71 190 L175 53 Q183 42 196 40 L157 48 L43 201 Z",
    gradient(ctx, 80, 111, 134, 156, "#c7faff", "#3673ab", "#193458"),
  );
  surface(
    ctx,
    "M172 36 Q187 36 199 49 L328 209 Q339 222 356 223 L434 232 L298 255 Q283 258 269 241 L124 61 Q117 52 124 47 Z",
    gradient(
      ctx,
      170,
      160,
      290,
      76,
      "#1d3765",
      "#5089cd",
      "#96d3f7",
      "#cdf6ff",
    ),
  );
};

const ribbons = (ctx: Context) => {
  const end = " C349 125 389 47 470 50 L470 101 C396 106 368 207 271 207";
  surface(
    ctx,
    "M10 27 C114 27 152 143 271 143" + end + " C114 207 105 71 10 71 Z",
    gradient(
      ctx,
      10,
      45,
      304,
      176,
      "#548bc900",
      "#75b0e4",
      "#3567b2",
      "#182e53",
    ),
  );
  surface(
    ctx,
    "M10 112 C132 105 158 179 271 162" + end + " C149 223 114 142 10 155 Z",
    gradient(
      ctx,
      10,
      138,
      316,
      173,
      "#598bcc00",
      "#97e1ff",
      "#518ecd",
      "#224980",
    ),
  );
  surface(
    ctx,
    "M10 224 C143 238 156 145 271 151 C355 155 382 39 470 50 L470 101 C396 106 368 207 271 207 C157 207 147 282 10 252 Z",
    gradient(
      ctx,
      20,
      231,
      458,
      78,
      "#45729a00",
      "#568ace",
      "#a5ebff",
      "#498bda",
      "#365b8900",
    ),
  );
  surface(
    ctx,
    "M120 204 C183 180 201 147 271 151 C355 155 382 39 470 50 C386 46 358 170 271 161 C201 154 172 186 120 204 Z",
    gradient(ctx, 143, 200, 456, 67, "#b4e5ff00", "#d2fcff", "#90c9fb00"),
  );
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = gradient(
    ctx,
    10,
    0,
    470,
    0,
    "#0000",
    "#000",
    "#000",
    "#000",
    "#000",
    "#000",
    "#0000",
  );
  ctx.fillRect(0, 0, 480, 280);
};

const planes = (ctx: Context) => {
  surface(
    ctx,
    "M21 55 C185 5 251 271 460 143 L460 226 C218 341 174 100 21 133 Z",
    gradient(
      ctx,
      33,
      80,
      445,
      210,
      "#24527e00",
      "#508bc8",
      "#81c5ee",
      "#2d588f",
      "#25446b00",
    ),
  );
  ctx.globalCompositeOperation = "screen";
  surface(
    ctx,
    "M24 165 C223 320 264 0 457 49 L457 126 C271 85 218 394 24 239 Z",
    gradient(
      ctx,
      30,
      227,
      444,
      74,
      "#37649900",
      "#437ecb",
      "#adefff",
      "#588cd2",
      "#34619800",
    ),
  );
  surface(
    ctx,
    "M55 185 C223 290 265 0 457 49 C266 5 222 298 55 185 Z",
    gradient(ctx, 55, 200, 457, 50, "#b6faff00", "#d5ffff", "#84c8ff00"),
  );
};

const arc = (ctx: Context) => {
  const light = ctx.createRadialGradient(247, 370, 96, 247, 370, 308);
  light.addColorStop(0, "#27457400");
  light.addColorStop(0.62, "#27457400");
  light.addColorStop(0.84, "#3265a2a6");
  light.addColorStop(0.97, "#74bcf8");
  light.addColorStop(1, "#ceffff");
  ctx.save();
  ctx.translate(240, 138);
  ctx.rotate(-0.22);
  ctx.translate(-240, -138);
  surface(ctx, "M-60 370 A307 307 0 1 1 554 370 Z", light);
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = gradient(
    ctx,
    10,
    0,
    460,
    0,
    "#0000",
    "#0009",
    "#000",
    "#000b",
    "#0000",
  );
  ctx.fillRect(-100, -100, 680, 600);
  ctx.restore();
};

export const studies = [
  [
    { name: "Layers", draw: layers },
    { name: "Steps", draw: steps },
    { name: "Fold", draw: folded },
  ],
  [
    { name: "Ribbons", draw: ribbons },
    { name: "Planes", draw: planes },
    { name: "Arc", draw: arc },
  ],
];

export const drawStudy = (
  ctx: Context,
  width: number,
  height: number,
  draw: (ctx: Context) => void,
) => {
  const scale = Math.min((width * 0.68) / 480, (height * 0.84) / 280);
  ctx.save();
  ctx.translate(width / 2, height * 0.52);
  ctx.scale(scale, scale);
  ctx.translate(-240, -140);
  draw(ctx);
  ctx.restore();

  // Tint only the shapes with a repeatable, finely woven grain.
  const tile = document.createElement("canvas");
  tile.width = tile.height = 180;
  const brush = tile.getContext("2d");
  if (!brush) return;
  const pixels = brush.createImageData(180, 180);
  const random = seededRandom(14);
  for (let i = 0; i < 180 * 180; i++) {
    const v =
      random() -
      0.5 +
      0.13 * Math.sin((((i % 180) + Math.floor(i / 180)) * Math.PI) / 2);
    const shade = v > 0 ? 255 : 0;
    pixels.data.set([shade, shade, shade, Math.abs(v) * 92], 4 * i);
  }
  brush.putImageData(pixels, 0, 0);
  const pattern = ctx.createPattern(tile, "repeat");
  if (!pattern) return;
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
};

export type Study = (typeof studies)[number][number];
