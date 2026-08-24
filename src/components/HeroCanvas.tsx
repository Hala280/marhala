import { useEffect, useRef } from 'react';

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

uniform float u_time;
uniform vec2  u_res;
uniform vec2  u_mouse;

#define HORIZON 0.10

/* ---- Marhala palette ----------------------------------------------------
   These six constants are the whole colour identity of the hero. They are
   tuned to --brand-accent (#e9a13b) in styles.css; if you change the accent
   token, change C_SUN and C_SUN_GLOW to match and the rest still holds. --- */
const vec3 C_SUN      = vec3(0.62, 0.36, 0.12); // the disc itself
const vec3 C_SUN_GLOW = vec3(0.55, 0.26, 0.09); // halo around it
const vec3 C_SKY_LOW  = vec3(0.34, 0.22, 0.26); // warm haze at the horizon
const vec3 C_SKY_HIGH = vec3(0.02, 0.03, 0.10); // deep indigo overhead
const vec3 C_RIM      = vec3(0.85, 0.55, 0.25); // lit edge of the ridgeline
const vec3 C_ROAD     = vec3(0.96, 0.93, 0.88); // grid and centre line

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i),                  hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// low sun sitting just above the horizon, with a soft double falloff
vec3 sun(vec2 uv) {
  vec2 pos = vec2(0.0, HORIZON + 0.22);
  float d = length(uv - pos);
  float disc = smoothstep(0.100, 0.095, d);
  float glow = exp(-d * 6.0) * 0.5 + exp(-d * 15.0) * 0.4;
  return C_SUN * disc + C_SUN_GLOW * glow;
}

// vertical gradient with sparse stars in the upper band
vec3 sky(vec2 uv) {
  float t = clamp((uv.y - HORIZON) / (1.0 - HORIZON), 0.0, 1.0);
  vec3 col = mix(C_SKY_LOW, C_SKY_HIGH, smoothstep(0.0, 0.6, t));

  float star = hash(floor(uv * 300.0));
  col += vec3(0.85, 0.82, 0.78) * smoothstep(0.995, 0.999, star) * smoothstep(0.2, 1.0, t) * 0.45;

  return col + sun(uv);
}

// two octaves of value noise, suppressed toward the centre of frame
vec3 ridge(vec2 uv) {
  if (uv.y < HORIZON) return vec3(0.0);

  float x = abs(uv.x);
  float h = (noise(vec2(x * 4.0, 0.0)) * 0.06 + noise(vec2(x * 12.0, 1.0)) * 0.02)
          * smoothstep(0.1, 0.6, x);
  float top = HORIZON + h;

  vec3 col = vec3(0.03, 0.03, 0.07) * smoothstep(top + 0.002, top - 0.002, uv.y);
  col += C_RIM * exp(-abs(uv.y - top) * 150.0) * smoothstep(0.1, 0.6, x) * 0.18;

  return col;
}

// ground plane projected to perspective, scrolling toward the viewer
vec3 grid(vec2 uv, float t) {
  float depth = HORIZON - uv.y;
  if (depth <= 0.0) return vec3(0.0);

  float persp = 1.5 / depth;
  float wx = uv.x * persp;
  float wz = persp + t * 2.0;

  float zEdge = abs(fract(wz * 0.33) - 0.5);
  float xEdge = abs(fract(wx * 0.25) - 0.5);

  float zLine = smoothstep(clamp(persp * 0.0010, 0.010, 0.10), 0.0, zEdge);
  float xLine = smoothstep(clamp(persp * 0.0005, 0.005, 0.05), 0.0, xEdge);

  float fade = smoothstep(0.0, 0.08, depth);
  float bloom = max(exp(-zEdge * 25.0), exp(-xEdge * 25.0)) * 0.2;

  return C_ROAD * max(zLine, xLine) * fade
       + C_ROAD * bloom * fade * 0.65;
}

float vignette(vec2 uv) {
  return smoothstep(1.3, 0.3, length(uv * vec2(0.8, 1.0)));
}

void main() {
  // shift the vanishing point slightly with the pointer
  vec2 shift = vec2(0.0);
  if (u_mouse.x > 0.0) {
    shift = (u_mouse / u_res - 0.5) * vec2(0.2, 0.1);
  }

  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / u_res.y - shift;
  float t = u_time;

  vec3 col = vec3(0.0);

  if (uv.y >= HORIZON) {
    col = sky(uv);
    vec3 r = ridge(uv);
    col = mix(col, r, step(0.001, r.r + r.g + r.b));
  }

  col += grid(uv, t);

  // dashed centre line running down the road
  float depth = HORIZON - uv.y;
  if (depth > 0.0) {
    float persp = 1.5 / depth;
    float dash = step(0.5, fract((persp + t * 2.0) * 0.15));
    float mask = smoothstep(clamp(0.003 / (persp * 0.05 + 0.1), 0.001, 0.01), 0.0, abs(uv.x));
    col += C_ROAD * mask * dash * smoothstep(0.0, 0.05, depth) * 0.7;
  }

  col *= vignette(uv);
  col += (hash(uv + t) - 0.5) * 0.03;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function link(gl: WebGLRenderingContext, vert: WebGLShader, frag: WebGLShader) {
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;

    const vert = compile(gl, gl.VERTEX_SHADER, VERT);
    const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) return;

    const program = link(gl, vert, frag);
    if (!program) return;
    gl.useProgram(program);

    const aPos = gl.getAttribLocation(program, 'a_pos');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_res');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    // single oversized triangle covering the viewport
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    /*
     * Every pixel here runs a fairly heavy fragment shader — noise, two
     * exponentials for the sun glow, a perspective grid. On a 3x phone the
     * full device ratio means shading ~3x the pixels of a laptop for a
     * background, which is where the battery and the frame rate go. Phones
     * get 1.5x; the grain and vignette hide the difference.
     */
    const pixelRatio = () => {
      const small = window.matchMedia('(max-width: 700px)').matches;
      return Math.min(window.devicePixelRatio, small ? 1.5 : 2);
    };

    const resize = () => {
      const dpr = pixelRatio();
      const w = Math.round(canvas.offsetWidth * dpr);
      const h = Math.round(canvas.offsetHeight * dpr);
      if (!w || !h || (canvas.width === w && canvas.height === h)) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();

    // the element can still be unlaid-out on mount, so track it rather than
    // relying on a single measurement
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const dpr = pixelRatio();
      mouse.current.x = e.clientX * dpr;
      mouse.current.y = (canvas.offsetHeight - e.clientY) * dpr;
    };
    window.addEventListener('mousemove', onMove);

    const start = performance.now();
    let running = false;

    const render = () => {
      gl.uniform1f(uTime, (performance.now() - start) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.current.x, mouse.current.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf.current = requestAnimationFrame(render);
    };

    const play = () => {
      if (running) return;
      running = true;
      raf.current = requestAnimationFrame(render);
    };

    const pause = () => {
      running = false;
      cancelAnimationFrame(raf.current);
    };

    /*
     * Without this the shader keeps running at 60fps while the visitor reads
     * the footer — invisible, and the single most expensive thing on the page.
     * Stop it whenever the canvas leaves the screen or the tab is hidden.
     */
    const visibility = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : pause()),
      { threshold: 0 },
    );
    visibility.observe(canvas);

    const onTabChange = () => (document.hidden ? pause() : play());
    document.addEventListener('visibilitychange', onTabChange);

    play();

    return () => {
      pause();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onTabChange);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#050505',
        zIndex: 0,
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
