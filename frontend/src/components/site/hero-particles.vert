#version 300 es
precision highp float;

uniform float width;
uniform float pixelRatio;
uniform float time;
uniform bool landing;
uniform int rows;
uniform int columns;
out vec3 light;

// Offsets belong to the points so they travel with the flow without flicker.
float sampleAt(uint index) {
  index = (index ^ (index >> 16u)) * 0x7feb352du;
  index = (index ^ (index >> 15u)) * 0x846ca68bu;
  return float(index ^ (index >> 16u)) / 4294967296.;
}

void main() {
  int row = gl_VertexID / columns;
  float stream = float(row / rows);
  float local = (float(row % rows) + .5) / float(rows) - .5;
  float across = (float(row) + .5) / float(3 * rows) - .5;
  uint seed = 4u * uint(gl_VertexID);
  float tint = sampleAt(seed + 1u);
  float size = sampleAt(seed + 2u);
  float stagger = sampleAt(uint(row) + 1u) + .56 * (tint - .5);
  float speed = .017 + .002 * sin(4.1 * float(row));
  float x = fract((float(gl_VertexID % columns) + stagger) / float(columns) + time * speed);
  // Wrap beyond both edges, out of sight.
  x = x * 1.02 - .01;

  // Three sources converge. Each point retains its place in the wider stream.
  float merge = smoothstep(.18, .73, x);
  float incoming = (stream - 1.) * (.157 + .057 * sin(6. * x + .8))
                 + .024 * sin(12. * x + 2.1 * stream - .2 * time)
                 + local * (.08 + .074 * sin(7. * x + stream + .2 * time));
  float outgoing = across * (.286 + .101 * cos(8. * x + .3 * time))
                 + .028 * sin(8. * x + 4. * across + .13 * time);
  float offset = mix(incoming, outgoing, merge)
               + .015 * (sampleAt(seed + 3u) - .5)
               + .022 * (1. - merge) * (sampleAt(seed + 4u) - .5);

  float bend = sin(6.4 * x + .85 + .175 * time);
  float y = .51 + .127 * bend + 1.45 * offset;
  float opacity = 1.;
  bool closeUp = !landing && width >= 1024.;
  if (closeUp) {
    // Platform follows the streams up the right edge, clear of the copy.
    y = .79 - .51 * x + .085 * bend + 1.76 * offset;
    x = .38 + .62 * x;
    opacity = smoothstep(.5, .65, x);
  } else if (width < 1024.) {
    // A steeper path fills the space above the heading on portrait screens.
    y = .61 - .28 * x + .098 * bend + 1.35 * offset;
  }
  gl_Position = vec4(x * 2. - 1., 1. - y * 2., 0., 1.);

  // Softer, cooler points recede behind the brighter strands.
  float depth = .5 + .5 * cos(5. * x + .63 * float(row) + .17 * time);
  float scale = mix(1.42, 1.95, smoothstep(390., 1440., width));
  if (!landing) scale *= 1.12;
  float core = scale * (1. + .65 * pow(size, 5.) + .36 * depth);
  float spread = core + 1.1 * (1. - depth);
  gl_PointSize = pixelRatio * spread * 3.6;
  float energy = .36 + .62 * depth + .25 * tint;
  vec3 pigment = mix(vec3(.51, .73, 1.), vec3(1., .98, .97), .56 * tint + .27 * depth);
  light = pigment * energy * opacity * pow(core / spread, 1.45);
}
