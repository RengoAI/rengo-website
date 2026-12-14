
uniform bool beside;
uniform vec3 copyBox; // right, top and bottom of the desktop text in canvas pixels

void main() {
  uint id = uint(gl_VertexID);
  uint seed = id * 7u;
  int lane = int(id % 4u);
  float rise = float[4](.79, .51, .22, .035)[lane];
  float light = float[4](1., .72, .54, .46)[lane];
  float depth = randomAt(seed);
  float speed = .021 + .011 * randomAt(seed + 1u);
  float x = fract(randomAt(seed + 2u) + speed * time);

  // Keep the common origin below the copy. On mobile the whole chart
  // fits between the navigation and the heading.
  float base = beside ? max(.86, copyBox.z / artHeight + .10) : .81;
  float progress = lane == 3 ? x : .058 * x + .942 * pow(x, beside ? 2.55 : 2.19);
  float y = base - rise * progress * (base - .08) / .79;
  float scale = clamp(viewport.x / 1280., .73, 1.4);
  float spread = (6. + 19. * pow(abs(sin(5. * x + float(lane))), 2.)) * scale;
  float offset = (randomAt(seed + 3u) - .5) * 2. * spread * depth * depth;
  vec2 pos = vec2(x * viewport.x, y * artHeight + offset);

  vec2 delta = (pos - pointer.xy) / (120. * scale);
  float lens = pointer.z * exp(-dot(delta, delta));
  pos.y -= offset * lens;
  float alpha = light * (.38 + .62 * randomAt(seed + 4u)) + .42 * lens;
  // Thin the field on narrow screens and leave the heading clear.
  alpha *= 1. - smoothstep(.0, .16, randomAt(seed + 5u) - viewport.x / 1750.);
  if (beside) {
    vec2 toText = max(vec2(0.), vec2(pos.x - copyBox.x, pos.y - copyBox.z));
    alpha *= smoothstep(0., 40., length(toText));
  }

  vec3 blue = mix(scatterBlue, curveBlue, light);
  blue = mix(blue, hoverBlue, .35 * depth + .60 * lens);
  radius = (.92 + .76 * randomAt(seed + 6u) + .35 * lens) * scale * pixelRatio;
  gl_PointSize = 2. * radius + 1.;
  pigment = vec4(blue / 255., min(alpha, 1.));
  gl_Position = vec4(pos / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
