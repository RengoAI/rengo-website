#version 300 es
precision highp float;
in vec3 light;
out vec4 color;
void main() {
  vec2 uv = gl_PointCoord - .5;
  float radiusSquared = dot(uv, uv);
  float core = exp(-42. * radiusSquared);
  float halo = .11 * exp(-9. * radiusSquared) * max(0., 1. - 4. * radiusSquared);
  color = vec4(light * (core + halo), 1.);
}
