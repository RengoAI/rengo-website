#version 300 es
precision highp float;

uniform vec2 viewport;
uniform float pixelRatio;
uniform float time;
uniform vec3 pointer; // canvas x, y and eased strength
out vec4 pigment;
out float radius;

// Index into Mulberry32 directly so a dot keeps its speed and lane on resize.
float randomAt(uint index) {
  uint n = 4242u + 0x6d2b79f5u * (index + 1u);
  n = (n ^ (n >> 15u)) * (n | 1u);
  n ^= n + (n ^ (n >> 7u)) * (n | 61u);
  return float(n ^ (n >> 14u)) / 4294967296.;
}

const vec4 highlights[5] = vec4[](
  vec4(111., 170., 214., .55),
  vec4(130., 184., 223., .62),
  vec4(149., 197., 231., .68),
  vec4(167., 209., 238., .74),
  vec4(184., 220., 244., .80)
);

void main() {
  uint id = uint(gl_VertexID);
  uint seed = 7u * id;
  float speed = .022 + .02 * randomAt(seed + 6u);
  float phase = fract(randomAt(seed) + time * speed) * 1.125;
  float lane = floor(13. * randomAt(seed + 1u)) / 6. - 1.;
  float noise = randomAt(seed + 2u) + randomAt(seed + 3u) + randomAt(seed + 4u) - 1.5;
  float scatter = clamp(noise * (1.3 / 1.5), -1.15, 1.15);
  float drift = .14 * sin(.7 * time + 6.283 * randomAt(seed + 5u));

  // Work in a frame rooted at the first pinch point. On phones the
  // direction of travel rotates upwards, with the same curve proportions.
  bool portrait = viewport.x < 768.;
  float scale = min(1., viewport.x / 1440.);
  if (portrait) {
    scale = min(min(.45, viewport.x / 800.), max(0., (.42 * viewport.y - 16.) / 511.2));
  }
  float span = 511.2 * scale;
  vec2 origin = portrait
    ? vec2(.5 * viewport.x, .02 * viewport.y + span)
    : vec2(viewport.x - 36. * scale - span, .44 * viewport.y);
  vec2 along = portrait ? vec2(0., -1.) : vec2(1., 0.);
  vec2 across = vec2(-along.y, along.x);

  // Fixed transit times keep the density steady across aspect ratios.
  float distanceAlong;
  float offset;
  float alignment = 0.;
  float size = 1.25;
  pigment = vec4(102., 166., 212., .46);
  if (phase < .67) {
    float remaining = 1. - phase / .67;
    float lengthIn = portrait ? viewport.y - origin.y + 40. : origin.x + 72. * scale;
    distanceAlong = -remaining * lengthIn;
    float width = 463.02375 * scale * pow(remaining, .85);
    offset = width * mix(lane, scatter + drift, pow(remaining, .75));
    alignment = width * lane - offset;
  } else {
    // Thin the flow as it resolves into thirteen paths.
    if ((id * 2654435761u) % 100u >= 66u) {
      gl_Position = vec4(2., 2., 0., 1.);
      gl_PointSize = 1.;
      return;
    }
    if (phase < 1.025) {
      float u = (phase - .67) / .355;
      float curve = pow(max(0., sin(3.14159265 * u)), .92);
      bool stray = (id * 19u) % 100u < 7u;
      distanceAlong = span * u;
      offset = 149.3625 * curve * (lane + (stray ? .28 * scatter : 0.));
      offset += (.35 * scatter + drift) * (1.2 + 2.6 * curve);
      offset *= scale;
      size = 1.35;
      if (!stray) pigment.a = .8;
    } else {
      float u = (phase - 1.025) * 10.;
      distanceAlong = span + 144. * scale * u;
      offset = scale * ((4. + 70. * u * u) * (scatter + drift) + 6. * u * lane);
      size = 1.2;
      pigment.a = .32;
    }
  }

  // Only incoming dots can move across the flow. The curved paths light
  // up under the same lens without changing their shape.
  vec2 point = origin + along * distanceAlong + across * offset;
  if (pointer.z > .01) {
    vec2 delta = (point - pointer.xy) / (.26 * min(viewport.x, viewport.y));
    float squared = dot(delta, delta);
    if (squared < 3.2) {
      float influence = pointer.z * exp(-squared);
      point += across * alignment * min(1., 1.5 * influence);
      if (influence > .06) {
        pigment = highlights[min(4, int((influence - .06) * (5. / .94)))];
        size += .35 * influence;
      }
    }
  }
  gl_Position = vec4((point / viewport * 2. - 1.) * vec2(1., -1.), 0., 1.);
  pigment.rgb /= 255.;
  radius = size * max(.6, scale) * pixelRatio;
  gl_PointSize = 2. * radius + 1.;
}
