#version 300 es
precision highp float;

uniform vec2 viewport;
uniform vec2 center;
uniform float radius;
uniform float pixelRatio;
uniform float angle;
uniform float rows;
uniform float columns;
out vec3 light;

// Stable per-particle variation, independent of rotation and frame rate.
float sampleAt(uint index) {
  index = (index ^ (index >> 16u)) * 0x7feb352du;
  index = (index ^ (index >> 15u)) * 0x846ca68bu;
  return float(index ^ (index >> 16u)) / 4294967296.;
}

mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  uint seed = 5u * uint(gl_VertexID);
  float offset = sampleAt(seed + 1u);
  float tint = sampleAt(seed + 2u);
  float drift = sampleAt(seed + 3u);
  float shine = sampleAt(seed + 4u);
  float size = sampleAt(seed + 5u);

  // Equal-area latitude bands, displaced into fine, curved ridges.
  float row = floor(float(gl_VertexID) / columns);
  float u = 6.2831853 * (mod(float(gl_VertexID), columns) + offset + sampleAt(uint(row))) / columns;
  float v = asin(2. * (row + .5) / rows - 1.);
  float jitter = (tint + drift - 1.) * (.002 + pow(shine, 4.) * .036);
  float ridge = 22. * v - 2. * u;
  float latitude = v + cos(v) * (
      .068 * sin(3. * u + v * 1.5) + .038 * cos(4. * u + 2.7 * v)
    + .047 * sin(6. * v + 2. * u) + .014 * sin(ridge) + jitter
  );
  float height = .013 * (size - .5) + (offset - .5) * .053 * pow(drift, 5.)
               + .012 * cos(ridge) + .014 * sin(7. * v + 3. * u);
  vec3 n = vec3(cos(latitude) * sin(u), -sin(latitude), cos(latitude) * cos(u));
  n.yz = rotate(-1.42) * n.yz;
  n.xy = rotate(-.39) * n.xy;
  n.xz = rotate(angle) * n.xz;
  vec2 uv = (center + radius * (1. + height) * n.xy) / viewport;
  gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0., 1.);
  if (n.z < -.12 || uv.y > 1.05 || uv.x > 1.03) {
    gl_Position.x = 3.;
    gl_PointSize = 1.;
    return;
  }

  // A broad key light from above and one narrow, silver reflection.
  float key = max(0., dot(n, normalize(vec3(-.58, -.85, .12))));
  float fill = max(0., dot(n, normalize(vec3(-.4, -.65, .55))));
  float specular = pow(max(0., dot(n, normalize(vec3(-.46, -.72, .48)))), 18.);
  float band = .21 + .79 * pow(.5 + .5 * sin(23. * v - 2. * u + .66 * cos(11. * v)), .65);
  float reflectivity = (.19 + .8 * shine * shine + .27 * tint) * band;
  float energy = (.022 + .84 * pow(key, 4.) + 1.02 * specular + .37 * pow(fill, 3.))
               * smoothstep(-.12, .07, n.z) * reflectivity;

  // Spread, then dim, the points away from the plane of focus.
  float blur = smoothstep(.13, .55, abs(n.z - .52 + .16 * n.x));
  float core = (.5 + .72 * size + .75 * pow(offset, 12.)) * clamp(radius / 600., .8, 1.35);
  float spread = core + 4.4 * blur;
  gl_PointSize = max(2., pixelRatio * spread * 2.6);
  vec3 pigment = mix(vec3(.37, .59, .84), vec3(1., .97, .88), .33 + .58 * tint);
  light = pigment * energy * pow(core / spread, 1.74);
}
