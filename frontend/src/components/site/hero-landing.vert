
const float PI = 3.14159265;
const float TAU = 2. * PI;
const float JOIN_AT = .847;

float pulse(float x) {
  return exp(-x * x);
}

float soften(float u) {
  return u * (.22 + .78 * smoothstep(0., .24, u));
}

// The pointer and particles sample the same moving cross section.
struct Strand {
  float center;
  float width;
  float scatter;
  float twist;
};

Strand strand(float t, float band, float compact) {
  // Extend the loose dots without moving the join or changing horizontal speed.
  t -= .12 * smoothstep(0., .37, t) * (1. - smoothstep(.37, JOIN_AT, t));
  float breathe = .54 * sin(time * .14);
  float center = .506 + mix(.094, .062, compact) * sin(7.88 * t + .99 + breathe)
                      + mix(.036, .008, compact) * sin(13.8 * t - .48 - .64 * breathe);
  if (t >= JOIN_AT) {
    // All bands leave the same point as a single ribbon.
    float exitT = (t - JOIN_AT) / (1. - JOIN_AT);
    float width = .104 * soften(pow(exitT, .95));
    float twist = .3 + 1.3 * exitT + .24 * sin(time * .20);
    return Strand(center, width, 0., twist);
  }

  // Give the loose input dots room to settle before narrowing the bands.
  float settle = smoothstep(.012, .424, t);
  float scatter = .67 * pow(max(0., 1. - settle), 1.25);
  float startTaper = mix(.48, .35, compact);
  float taper = soften(cos(.5 * PI * clamp((t - startTaper) / (JOIN_AT - startTaper), 0., 1.)));
  float gap = mix(.179, .135, compact) + .009 * sin(6.1 * t + time * .27);
  float drift = .015 * cos(6.7 * t + .48 * band + time * .22);
  center = mix(.50, center + (band * gap + drift + .041) * taper, smoothstep(.005, .349, t));
  float twist = 9.85 * t + .40 * band + time * .25 - 2.28 + .18 * sin(.23 * time + band);
  return Strand(center, .078 * taper, scatter, twist);
}

void main() {
  uint id = uint(gl_VertexID);
  uint seed = id * 11u;
  float start = randomAt(seed + 1u);
  float density = randomAt(seed + 2u);
  float drift = randomAt(seed + 3u);
  float shade = randomAt(seed + 4u);
  float jitter = randomAt(seed + 5u) + randomAt(seed + 6u) + randomAt(seed + 7u) - 1.5;
  float glint = randomAt(seed + 8u);
  float tint = randomAt(seed + 9u);
  float weight = randomAt(seed + 10u);

  // Tall phone layouts need more horizontal room for each fold to converge.
  vec2 bounds = vec2(viewport.x, min(artHeight, viewport.x * .95));
  float aspect = bounds.x / bounds.y;
  float compact = 1. - smoothstep(1.1, 1.8, aspect);
  float bands = aspect < 1.3 || bounds.y < 220. || bounds.x < 360. ? 2.
              : aspect < 1.8 || bounds.x < 960. ? 3. : 4.;
  float index = float(id % 4u);
  if (index >= bands) {
    gl_Position = vec4(2., 2., 0., 1.);
    return;
  }
  float band = index * 3. / (bands - 1.) - 1.5;
  float lane = float((id / 4u) % 16u);
  float unit = 2. * (lane + .31 * (glint - .5)) / 15. - 1.;
  float row = randomAt((id % 64u) + 1973u);
  float speed = .0325 + .0085 * row;
  float phase = fract((float(id / 64u) + .79 * start + row) / 100. + time * speed);
  float t = phase * 1.024 - .012;

  // Center a horizontal flow in the space above the heading.
  vec2 offset = vec2(0., (artHeight - bounds.y) * .5);
  vec2 mouse = (pointer.xy - offset) / bounds;
  float aim = mouse.x;
  float crossAim = mouse.y;

  Strand path = strand(t, band, compact);
  float depth = unit * cos(path.twist);
  float skew = .085 * unit * unit * cos(2. * path.twist) + .137 * (shade - .5);
  float fold = unit * (.88 * sin(path.twist) + .12) + skew + .046 * (tint - .5);
  float lift = .13 * sin(2.9 * time * .18 + drift * TAU + band * .61);
  float aligned = path.center + path.width * fold;
  float y = aligned + path.scatter * (jitter + lift);

  // Light the selected band along its length and pull loose dots into it locally.
  float lens = pointer.z * smoothstep(-.1, .045, aim) * (1. - smoothstep(.981, 1.08, aim));
  float trace = 0.;
  if (lens > 0.) {
    Strand profile = strand(aim, band, compact);
    float selected = pulse((crossAim - profile.center) / (.04 + profile.width * .59)) * lens;
    float local = lens * pulse((t - aim) / .14) * pulse((y - crossAim) / .178);
    trace = clamp(.80 * selected + .60 * local, 0., 1.);
    y = mix(y, aligned, .88 * local);
  }
  vec2 pos = vec2(t, y);

  float focus = t >= JOIN_AT ? 1. - smoothstep(.848, .874, t) : smoothstep(.81, JOIN_AT, t);
  float settled = 1. - smoothstep(.02, .24, path.scatter);
  float gleam = pow(.5 + .5 * cos(2. * TAU * (t - .078 * time) + band * .49), 8.);
  float flicker = .5 + .5 * cos(weight * TAU + time * .71);
  float bright = .12 + .25 * shade + .35 * settled + .19 * depth + .26 * gleam + .24 * focus;
  vec3 blue = mix(scatterBlue * .88, curveBlue, clamp(bright, 0., 1.));
  blue = mix(blue, hoverBlue, clamp(.25 * gleam + .74 * trace + .54 * focus, 0., 1.));
  float alpha = .51 + .36 * tint + .07 * flicker + .18 * gleam + .23 * trace + .20 * focus;
  alpha *= 1. - .26 * lens * (1. - trace) * settled;

  // Thin the same subset of dots as the ribbons converge to avoid a solid line.
  float share = mix(1. - .145 * settled, .30, smoothstep(.81, .876, t)) - .065 * focus;
  alpha *= mix(.09, 1., smoothstep(density - .11, density + .11, max(.12, share)));
  float edge = smoothstep(.005, .112, pos.y) * (1. - smoothstep(.872, .99, pos.y));
  float scale = clamp(min(bounds.x / 1350., bounds.y / 580.), .63, 1.28);
  float size = 1.04 + .49 * weight + .46 * pow(glint, 6.) + .18 * depth + .25 * gleam + .36 * trace;
  radius = scale * size * pixelRatio;
  gl_PointSize = radius * 2. + 1.;
  pigment = vec4(blue / 255., min(1., alpha) * edge);
  gl_Position = vec4((pos * bounds + offset) / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
