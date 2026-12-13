#version 300 es
precision highp float;
in vec4 pigment;
in float radius;
out vec4 color;

void main() {
  float distanceToCenter = length(gl_PointCoord - .5) * (2. * radius + 1.);
  // Inset the antialiased edge slightly to keep the smallest dots crisp.
  float alpha = pigment.a * clamp(radius + .41 - distanceToCenter, 0., 1.);
  color = vec4(pigment.rgb * alpha, alpha);
}
