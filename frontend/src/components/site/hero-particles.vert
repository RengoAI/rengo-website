#version 300 es
precision highp float;

uniform vec2 viewport;
uniform vec2 center;
uniform float radius;
uniform float pixelRatio;
uniform float time;
uniform bool landing;
uniform float count;
out vec3 light;

const float TAU = 6.2831853;

// Stable for the lifetime of a point, including during a shape change.
float sampleAt(uint index) {
  index = (index ^ (index >> 16u)) * 0x7feb352du;
  index = (index ^ (index >> 15u)) * 0x846ca68bu;
  return float(index ^ (index >> 16u)) / 4294967296.;
}

mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

vec3 turn(vec3 p) {
  // Rock gently around a corner so a flat cube face never fills the view.
  float yaw = landing ? .72 + .36 * sin(.14 * (time - 8.)) : .48 - .033 * time;
  float tilt = landing ? .34 + .06 * sin(.27 * time) : .31;
  p.xz = rotate(-yaw) * p.xz;
  p.yz = rotate(tilt) * p.yz;
  return p;
}

void main() {
  uint seed = 4u * uint(gl_VertexID);
  float tint = sampleAt(seed + 1u);
  float size = sampleAt(seed + 2u);

  // The original landing sphere's golden-angle spiral. Offset each point
  // slightly along the surface, keeping the spacing as the sphere rotates.
  float y = 1. - 2. * (float(gl_VertexID) + .5) / count;
  float ring = sqrt(1. - y * y);
  float angle = 2.39996323 * float(gl_VertexID);
  vec3 sphere = vec3(ring * cos(angle), y, ring * sin(angle));
  vec3 tangent = vec3(-sin(angle), 0., cos(angle));
  vec2 offset = vec2(sampleAt(seed + 3u), sampleAt(seed + 4u)) - .5;
  sphere = normalize(sphere + (tangent * offset.x + cross(sphere, tangent) * offset.y) / sqrt(count));

  // Project the same points onto the cube, leaving a little curvature.
  vec3 a = abs(sphere);
  float major = max(a.x, max(a.y, a.z));
  vec3 box = (8. * .81 / TAU) * atan(sphere / major);
  vec3 face = sign(sphere) * step(vec3(major), a);
  float phase = mod(time, 16.);
  float cube = landing ? .91 * (smoothstep(4., 8., phase) - smoothstep(12., 16., phase)) : 0.;
  vec3 position = turn(mix(sphere, box, cube));
  vec3 normal = turn(normalize(mix(sphere, face, cube)));
  float perspective = landing ? 4.2 / (4.2 - position.z) : 1.;
  vec2 origin = center + vec2(0., .42 * radius * cube);
  vec2 uv = (origin + radius * perspective * position.xy) / viewport;
  gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0., 1.);
  float facing = normal.z - (landing ? dot(normal, position) / 4.2 : 0.);
  if (facing < -.18 || uv.y > 1.03 || uv.x > 1.03) {
    gl_Position.x = 3.;
    gl_PointSize = 1.;
    return;
  }

  // Broad silver light with a softer blue fill on the far side.
  vec3 n = turn(normalize(mix(sphere, face, .3 * cube)));
  float key = max(0., dot(n, normalize(vec3(-.58, -.85, .12))));
  float fill = max(0., dot(n, normalize(vec3(-.4, -.65, .55))));
  float specular = pow(max(0., dot(n, normalize(vec3(-.46, -.72, .48)))), 14.);
  float rim = max(0., dot(n, normalize(vec3(.74, -.6, .28))));
  float energy = .54 + .54 * pow(key, 4.) + .72 * specular + .49 * pow(fill, 3.) + .76 * pow(rim, 5.);
  energy *= (.54 + .58 * tint) * smoothstep(-.18, .16, facing);
  if (landing) energy *= .6 + .4 * smoothstep(0., 1.5, time);

  float blur = smoothstep(.19, .6, abs(position.z - .58 + .16 * position.x));
  float core = (1.3 + 1.25 * pow(size, 4.)) * clamp(sqrt(radius / 360.), .74, 1.28);
  float spread = core + 1.45 * blur;
  gl_PointSize = pixelRatio * spread * 3.6;
  vec3 pigment = mix(vec3(.54, .74, 1.), vec3(1., .98, .92), .6 * tint + .34 * fill);
  light = pigment * energy * pow(core / spread, 1.45);
}
