#version 300 es
precision highp float;

uniform vec2 viewport;
uniform vec2 center;
uniform float radius;
uniform float pixelRatio;
uniform float time;
uniform bool landing;
uniform int side;
out vec3 light;

const float TAU = 6.2831853;

mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

vec3 turn(vec3 p) {
  // A quarter turn per cycle keeps a corner facing us during the cube hold.
  float yaw = landing ? (time - 2.) * TAU / 64. : .48 - .033 * time;
  float tilt = landing ? .34 + .06 * sin(TAU * time / 16.) : .31;
  p.xz = rotate(-yaw) * p.xz;
  p.yz = rotate(tilt) * p.yz;
  return p;
}

// Follow the same rows as the surface bends. Only the brightness moves.
float signal(vec3 box, vec3 face) {
  vec2 track = face.y == 0. ? vec2(atan(box.z, box.x) / TAU, box.y)
                           : vec2(box.x * .125, box.z);
  float row = floor((track.y + 1.) * .5 * float(side));
  if (mod(row, 8.) != 3.) return 0.;
  float trail = fract(time * .06 + floor(row / 8.) * .618034 - track.x);
  return smoothstep(0., .008, trail) * (1. - smoothstep(.008, .066, trail));
}

void main() {
  // One sample per cell, inset half a step so adjacent cube faces never
  // double up along a seam. Equal angles keep the rows even on the sphere.
  int faceID = gl_VertexID / (side * side);
  vec2 cell = vec2(gl_VertexID % side, (gl_VertexID / side) % side);
  vec2 grid = 2. * (cell + .5) / float(side) - 1.;
  float signZ = faceID % 2 == 0 ? 1. : -1.;
  vec3 box = vec3(grid, signZ);
  vec3 face = vec3(0., 0., signZ);
  if (faceID >= 4) {
    box = box.zxy;
    face = face.zxy;
  } else if (faceID >= 2) {
    box = box.yzx;
    face = face.yzx;
  }

  vec3 sphere = normalize(tan((TAU / 8.) * box));
  float phase = mod(time, 16.);
  float cube = landing ? smoothstep(4., 8., phase) - smoothstep(12., 16., phase) : 0.;
  vec3 position = turn(mix(sphere, .81 * box, cube));
  vec3 normal = turn(normalize(mix(sphere, face, cube)));
  float perspective = landing ? 4.2 / (4.2 - position.z) : 1.;
  vec2 origin = center + vec2(0., .42 * radius * cube);
  vec2 uv = (origin + radius * perspective * position.xy) / viewport;
  gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0., 1.);
  float facing = normal.z - (landing ? dot(normal, position) / 4.2 : 0.);
  if (facing < -.1 || uv.y > 1.03 || uv.x > 1.03) {
    gl_Position.x = 3.;
    gl_PointSize = 1.;
    return;
  }

  // A silver reflection follows the surface, with a cooler fill on the right.
  vec3 n = turn(normalize(mix(sphere, face, .3 * cube)));
  float key = max(0., dot(n, normalize(vec3(-.58, -.85, .12))));
  float fill = max(0., dot(n, normalize(vec3(-.4, -.65, .55))));
  float specular = pow(max(0., dot(n, normalize(vec3(-.46, -.72, .48)))), 18.);
  float rim = max(0., dot(n, normalize(vec3(.74, -.6, .28))));
  float pulse = signal(box, face);
  float energy = .33 + .58 * pow(key, 4.) + 1.48 * specular + .54 * pow(fill, 3.) + .68 * pow(rim, 5.);
  energy += 1.8 * pulse;
  if (landing) energy *= .45 + .55 * smoothstep(-.2, .55, time - .65 * (1. + position.y));
  energy *= smoothstep(-.1, .22, facing);

  float blur = smoothstep(.19, .6, abs(position.z - .58 + .16 * position.x));
  float core = (1.32 + .45 * specular + .9 * pulse) * clamp(sqrt(radius / 360.), .73, 1.25);
  float spread = core + 1.45 * blur;
  gl_PointSize = pixelRatio * spread * 2.6;
  vec3 pigment = mix(vec3(.54, .74, 1.), vec3(1., .98, .92), .35 + .65 * fill);
  light = mix(pigment, vec3(.47, .82, 1.), pulse) * energy * pow(core / spread, 1.45);
}
