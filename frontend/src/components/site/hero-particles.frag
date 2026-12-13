#version 300 es
precision highp float;
in vec3 light;
out vec4 color;
void main() {
  vec2 uv = gl_PointCoord - .5;
  float radiusSquared = dot(uv, uv);
  color = vec4(light * (exp(-22. * radiusSquared) + .042 * exp(-7. * radiusSquared)), 1.);
}
