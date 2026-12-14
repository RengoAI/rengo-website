#version 300 es
precision highp float;

uniform vec2 viewport;
uniform float artHeight;
uniform vec3 scatterBlue;
uniform vec3 curveBlue;
uniform vec3 hoverBlue;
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
