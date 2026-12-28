import { useEffect, useRef } from "react";

import { themeColor } from "./themeColor";

const TRAIL = 10; // number of points in the shape that follows the cursor

const VERTEX = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uTrail[${TRAIL}];
uniform float uStrength;
out vec4 color;

uniform vec3 uBase;  // page background
uniform vec3 uDrift; // slow ambient shapes
uniform vec3 uFluid; // shape under the cursor
uniform vec3 uLine;  // contour lines

vec3 hash(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
           dot(p, vec3(269.5, 183.3, 246.1)),
           dot(p, vec3(113.5, 271.9, 124.6)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}

float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define G(o) dot(hash(i + o), f - o)
  return mix(
    mix(mix(G(vec3(0,0,0)), G(vec3(1,0,0)), u.x), mix(G(vec3(0,1,0)), G(vec3(1,1,0)), u.x), u.y),
    mix(mix(G(vec3(0,0,1)), G(vec3(1,0,1)), u.x), mix(G(vec3(0,1,1)), G(vec3(1,1,1)), u.x), u.y),
    u.z);
}

float fill(float value, float edge) {
  float w = max(fwidth(value), 0.0001);
  return smoothstep(edge - w, edge + w, value);
}

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  float t = uTime * 0.06;

  // Contour lines: level curves of a slowly changing height map
  float height = noise(vec3(p * 1.5, t)) + 0.25 * noise(vec3(p * 3.0 + 7.0, t * 1.3));
  float level = height * 7.0;
  float d = abs(fract(level) - 0.5) / clamp(fwidth(level), 0.002, 1.0);
  float line = 1.0 - smoothstep(0.3, 1.4, d);

  // Ambient shapes
  float drift = fill(noise(vec3(p * vec2(0.9, 1.6) + 20.0, t * 1.5)), 0.2);

  // Shape following the cursor, distorted so that it reads as liquid
  vec2 q = p + 0.24 * vec2(noise(vec3(p * 3.2, t * 5.0)), noise(vec3(p * 3.2 + 40.0, t * 5.0)));
  q += 0.05 * vec2(noise(vec3(p * 8.0, t * 6.0)), noise(vec3(p * 8.0 + 9.0, t * 6.0)));
  float blob = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 v = q - uTrail[i];
    float r = mix(0.065, 0.028, float(i) / ${TRAIL}.0);
    blob += r * r / (dot(v, v) + 0.0005);
  }
  float fluid = fill(blob * uStrength, 1.0);

  vec3 c = mix(uBase, uDrift, drift);
  c = mix(c, uFluid, fluid);
  c = mix(c, uLine, line * mix(0.32, 0.75, fluid));
  c = mix(uBase, c, smoothstep(0.0, 0.18, p.y)); // blend into the next section
  color = vec4(c, 1.0);
}`;

// "#ff8000" => [1, 0.5, 0]
const toRgb = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

const createProgram = (gl) => {
  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("ContourBackground:", gl.getProgramInfoLog(program));
    return null;
  }
  return program;
};

// Animated contour lines with a liquid shape that follows the cursor.
// If WebGL2 isn't available, the plain page background shows instead.
const ContourBackground = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl2", { antialias: false });
    const program = gl && createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const uResolution = uniform("uResolution");
    const uTime = uniform("uTime");
    const uTrail = uniform("uTrail");
    const uStrength = uniform("uStrength");
    gl.uniform3fv(uniform("uBase"), toRgb(themeColor("page")));
    gl.uniform3fv(uniform("uDrift"), toRgb(themeColor("drift")));
    gl.uniform3fv(uniform("uFluid"), toRgb(themeColor("fluid")));
    gl.uniform3fv(uniform("uLine"), toRgb(themeColor("contour")));

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trail = new Float32Array(TRAIL * 2);
    const target = { x: 0, y: 0 };
    let strength = 0;
    let energy = 0;
    let started = false;
    let frame = 0;
    let time = 20;
    let last = 0;

    const draw = () => {
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform2fv(uTrail, trail);
      gl.uniform1f(uStrength, strength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      // Same speed on 60Hz and 144Hz screens
      const ease = 1 - Math.exp(-dt * 11);
      for (let i = 0; i < TRAIL; i++) {
        const x = i ? trail[i * 2 - 2] : target.x;
        const y = i ? trail[i * 2 - 1] : target.y;
        trail[i * 2] += (x - trail[i * 2]) * ease;
        trail[i * 2 + 1] += (y - trail[i * 2 + 1]) * ease;
      }
      energy *= Math.exp(-dt * 0.9); // fades out once the cursor rests
      strength += (energy - strength) * (1 - Math.exp(-dt * 6));

      draw();
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;
      target.x = (e.clientX - rect.left) / rect.height;
      target.y = 1 - (e.clientY - rect.top) / rect.height;
      if (!started) {
        for (let i = 0; i < TRAIL; i++) trail.set([target.x, target.y], i * 2);
        started = true;
      }
      energy = Math.min(energy + 0.12, 1);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    resize.observe(canvas);

    // Only animate while the hero is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visibility.observe(canvas);
    if (!still) window.addEventListener("pointermove", onPointerMove);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />
  );
};

export default ContourBackground;
