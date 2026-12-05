uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 texel;
uniform float s;
uniform float near;
uniform float far;
uniform vec2 th;
uniform vec2 tanH;
uniform vec2 crease;

varying vec2 vUv;

float invd(float z) {
  return (far - z * (far - near)) / (near * far);
}
vec3 vpos(vec2 uv, float w) {
  return vec3((uv * 2.0 - 1.0) * tanH, -1.0) / w;
}

void main() {
  float zc = texture2D(tDepth, vUv).x;
  float c = invd(zc);
  float m = 0.0, zmin = zc, bend = 0.0;
  vec3 pc = vpos(vUv, c);

  float sc = max(s * clamp(13.0 * c, 0.42, 1.0), 1.0);
  vec2 D[4];
  D[0] = vec2(1.0, 0.0);
  D[1] = vec2(0.0, 1.0);
  D[2] = vec2(0.7071, 0.7071);
  D[3] = vec2(0.7071, -0.7071);

  for (int i = 0; i < 4; i++) {
    vec2 o = D[i] * sc * texel;
    float za = texture2D(tDepth, vUv + o).x, zb = texture2D(tDepth, vUv - o).x;
    float a = invd(za), b = invd(zb);
    m = max(m, abs(a + b - 2.0 * c) / max(max(a, b), c));
    vec3 u = vpos(vUv + o, a) - pc, v = pc - vpos(vUv - o, b);
    if (zc < 1.0 && za < 1.0 && zb < 1.0) bend = max(bend, 1.0 - dot(u, v) / max(length(u) * length(v), 1e-9));
    zmin = min(zmin, min(za, zb));
  }

  float e = max(smoothstep(th.x, th.y, m), smoothstep(crease.x, crease.y, bend) * (1.0 - smoothstep(14.0, 26.0, 1.0 / c)));
  vec3 col = texture2D(tColor, vUv).rgb;
  gl_FragColor = vec4(mix(col, vec3(0.067), e), 1.0);
  gl_FragDepth = e > 0.5 ? zmin : zc;
}