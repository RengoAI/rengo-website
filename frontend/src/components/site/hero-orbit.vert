
uniform bool beside;
uniform vec3 copyBox; // right, top and bottom of the desktop text in canvas pixels

const float PI = 3.14159265;
const float TAU = 2. * PI;
const vec3 ENTRY = vec3(-.545, .126, 0.);
const float FEED = .167;

mat2 rotation(float angle) {
  return mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
}

float pulse(float x) {
  return exp(-x * x);
}

// The strip makes a half twist in one revolution. The first part of the
// path curves from the stationary entry point to the moving lower edge.
vec3 orbit(float u, float v, vec2 tilt) {
  float angle = 2.25 - TAU * max(0., (u - FEED) / .808);
  float twist = angle * .5 + .94 + .31 * sin(.24 * time);
  float width = v * (.267 + .041 * cos(2. * angle + .39));
  float r = .344 + width * cos(twist);
  vec3 p = vec3(r * cos(angle), r * sin(angle),
                .036 * sin(2. * angle - .45) + width * sin(twist));
  p.xz = rotation(-.069 + .35 * tilt.x + .105 * sin(.16 * time)) * p.xz;
  p.yz = rotation(.725 + .056 * cos(.22 * time) - .36 * tilt.y) * p.yz;
  p.xy = rotation(-.53) * p.xy;

  if (u < FEED) {
    float t = u / FEED;
    vec3 c1 = vec3(-.385, .112, 0.);
    vec3 c2 = p - vec3(.136, .023 + v * .082, .06);
    p = ENTRY * pow(1. - t, 3.) + 3. * c1 * t * (1. - t) * (1. - t)
      + 3. * c2 * t * t * (1. - t) + p * t * t * t;
  }
  return p;
}

// Both the incoming dots and the cursor use this cross section (center,
// half-width). Distance is zero at the point where the dots meet.
vec2 stream(float distanceIn, float entryY, vec2 bounds, bool phone) {
  float y = mix(entryY, bounds.y * (.51 + .037 * cos(.16 * time)),
                smoothstep(0., .973, distanceIn));
  if (beside) y += .046 * bounds.y * sin(PI * distanceIn);
  float width = phone
    ? .695 * bounds.y * pow(distanceIn, 1.04)
    : min(.76 * bounds.y, .475 * bounds.x) * pow(distanceIn, 1.10);
  return vec2(y, width);
}

void main() {
  uint id = uint(gl_VertexID);
  uint seed = 11u * id;
  float start = randomAt(seed + 1u);
  float density = randomAt(seed + 2u);
  float drift = randomAt(seed + 3u);
  float shade = randomAt(seed + 4u);
  float jitter = randomAt(seed + 5u);
  float depth = randomAt(seed + 6u);
  float offset = randomAt(seed + 7u);
  float glint = randomAt(seed + 8u);
  float tint = randomAt(seed + 9u);
  float weight = randomAt(seed + 10u);

  // The flow runs left to right on desktop and bottom to top on phones.
  bool phone = viewport.x < 768.;
  vec2 bounds = phone ? vec2(artHeight, viewport.x) : vec2(viewport.x, artHeight);
  vec2 mouse = phone ? vec2(artHeight - pointer.y, pointer.x) : pointer.xy;
  float narrow = 1. - smoothstep(1024., 1190., bounds.x);
  float centerX = beside ? .721 + .027 * narrow + .022 : (phone ? .575 : .682);
  vec2 center = bounds * vec2(centerX, beside ? .485 : .493);
  float span = bounds.x * (beside ? .449 - .051 * narrow : (phone ? .638 : .556));
  vec2 size = vec2(span, phone ? min(1.01 * bounds.y, 1.07 * bounds.x)
                               : min(span, 1.03 * bounds.y));
  float scale = clamp(min(size.x / 624., size.y / 555.), .61, 1.32);
  vec2 entry = center + ENTRY.xy * size;
  // Follow the bottom of the description as its line count changes.
  float drop = beside ? clamp(copyBox.z + clamp(.087 * bounds.y, 42., 90.) - entry.y,
                              0., .132 * bounds.y) : 0.;
  entry.y += drop;

  // 250 dots on each of 48 paths. Each path has its own stable speed.
  uint lane = id % 48u;
  float v = (float(lane) + .6 * (jitter - .5)) / 47. - .5;
  float row = randomAt(lane + 929u);
  float speed = .016 * (.96 + .08 * row);
  float phase = fract((float(id / 48u) + .87 * start + row) / 250. + speed * time);
  float joinAt = phone ? .23 : .354;
  float u = max(0., (phase - joinAt) / (1. - joinAt));
  float inputLane = floor(clamp(v + .5, 0., .999) * 13.) / 6. - 1.;
  float alignment = 0.;
  float travel = 0.;
  float edge = 0.;
  float face = .52;
  float light, opacity;
  vec2 pos;
  if (phase < joinAt) {
    float back = 1. - phase / joinAt;
    vec2 section = stream(back, entry.y, bounds, phone);
    float scatter = 1.16 * (jitter + depth + offset - 1.5)
                  + .14 * sin(.57 * time + drift * TAU);
    float y = section.y * mix(inputLane, scatter, pow(back, .73));
    pos = vec2(mix(entry.x, -.012 * bounds.x, back), section.x + y);
    alignment = section.y * inputLane - y;
    light = .085 + .175 * tint + .33 * (1. - smoothstep(0., .91, back));
    opacity = .5 + .32 * shade;
  } else {
    vec2 cursor = (mouse - center) / size;
    vec2 tilt = cursor * (pointer.z * (1. - smoothstep(.39, .78, length(cursor))));
    vec3 p = orbit(u, v, tilt);
    pos = center + p.xy / (1. - .23 * p.z) * size;
    pos.y += drop * (1. - smoothstep(0., .166, u));
    float loose = smoothstep(0., .052, min(u, 1. - u));
    pos += size * .004 * vec2(density - .5, offset - .5) * loose;
    face = clamp(.52 + p.z * 1.11, 0., 1.);
    edge = smoothstep(.393, .52, abs(v)) * loose;
    travel = pow(.5 + .5 * cos(TAU * (3. * u - time * .103 + v * .21)), 7.);
    light = .16 + .67 * face + .22 * depth + .18 * edge + .26 * travel;
    opacity = .31 + .49 * face + .21 * depth + .14 * travel + .12 * edge;
  }

  // Pull loose dots into lanes near the cursor, then light up the nearest
  // lane all the way around the loop.
  float lens = 0.;
  float trace = 0.;
  if (pointer.z > 0.) {
    vec2 delta = (pos - mouse) / (.22 * min(bounds.x, bounds.y));
    lens = pointer.z * exp(-dot(delta, delta));
    pos.y += alignment * min(1., 1.43 * lens);
    float back = clamp((entry.x - mouse.x) / (entry.x + .012 * bounds.x), 0., 1.);
    vec2 section = stream(back, entry.y, bounds, phone);
    float aim = (mouse.y - section.x) / max(1., section.y);
    trace = pointer.z * smoothstep(.018, .19, back) * pulse((inputLane - aim) / .145);
    trace *= smoothstep(0., .048, phase) * (1. - .56 * smoothstep(.89, 1., phase));
  }
  pos.y += size.y * .0026 * (drift - .5);
  vec2 screen = phone ? vec2(pos.y, artHeight - pos.x) : pos;

  float join = pulse((phase - joinAt) / .010);
  float alpha = opacity + .09 * join + .24 * lens + .26 * trace;
  if (beside) {
    vec2 toText = max(vec2(0.), vec2(screen.x - copyBox.x,
                     max(copyBox.y - screen.y, screen.y - copyBox.z)));
    alpha *= smoothstep(3., mix(48., 31., narrow), length(toText));
  }
  if (phone) {
    alpha *= smoothstep(glint - .12, glint + .12, mix(.46, .84, smoothstep(245., 505., artHeight)));
    alpha *= smoothstep(0., .074, pos.y / bounds.y) * (1. - smoothstep(.926, 1., pos.y / bounds.y));
  }
  // Thin overlapping paths and fade out before a dot returns to the field.
  float body = smoothstep(joinAt - .036, joinAt + .034, phase) * (1. - smoothstep(.975, 1.02, phase));
  float incoming = smoothstep(.04, .21, phase) * (1. - smoothstep(.25, .34, phase));
  float keep = mix(.91, .79, body) - .23 * join - .14 * incoming;
  alpha *= mix(.08, 1., smoothstep(density - .09, density + .09, keep));
  alpha *= 1. - smoothstep(.948, 1., u);
  alpha *= smoothstep(.002, .085, screen.y / artHeight) * (1. - smoothstep(.91, .997, screen.y / artHeight));

  vec3 blue = mix(scatterBlue * .88, curveBlue, clamp(light + .25 * join, 0., 1.));
  blue = mix(blue, hoverBlue, clamp(.25 * edge + .23 * travel + .52 * join + .75 * lens + .74 * trace, 0., 1.));
  radius = (1.008 + .487 * weight + .43 * pow(glint, 6.) + .10 * face * body
           + .14 * travel + .18 * edge + .32 * lens + .34 * trace) * scale * pixelRatio;
  gl_PointSize = 2. * radius + 1.;
  pigment = vec4(blue / 255., clamp(alpha, 0., 1.));
  gl_Position = vec4(screen / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
