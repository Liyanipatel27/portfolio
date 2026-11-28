import type { PortraitPoints } from './sampler';

/**
 * WebGL point renderer for the portrait and starfield.
 *
 * All motion runs in the vertex shader from a handful of uniforms, so each
 * frame costs one draw call and no per-particle work on the CPU.
 *
 * Timeline (engine seconds):
 *   appearAt  a few hundred "spark" particles glimmer around the name
 *   formAt    every portrait particle flies from its start to its target,
 *             each with its own small delay, over `formDur`
 *   starsAt   the starfield fades in
 */

const VERT = `
attribute vec4 aA;   // start.xy, target.xy
attribute vec4 aB;   // z, delay, size, phase
attribute vec2 aC;   // brightness, flags (1 = star, +2 = blue tint)

uniform float uTime, uFormStart, uFormDur, uAppear, uStars, uDpr, uAspect, uScroll, uFade, uMouseK, uSettle;
uniform vec2 uBand, uPScale, uPOffset, uMouse;

varying float vAlpha;
varying float vBlue;

float easeIO(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }

void main() {
  float z = aB.x, delay = aB.y, size = aB.z, phase = aB.w;
  float isStar = mod(aC.y, 2.0);
  vBlue = step(1.5, aC.y);
  float twinkle = 0.72 + 0.28 * sin(uTime * (1.2 + phase * 2.5) + phase * 40.0);
  vec2 p;
  float a;
  float s;

  if (isStar > 0.5) {
    p = vec2(aA.x * uAspect, aA.y);
    p.y += uScroll * (0.15 + 0.25 * z);
    a = aC.x * uStars * twinkle;
    s = size;
  } else {
    float spark = step(phase, 0.05);
    vec2 band = aA.xy * uBand + vec2(sin(uTime * 0.6 + phase * 30.0), cos(uTime * 0.5 + phase * 20.0)) * 0.02;
    vec2 scatter = aA.xy * vec2(uAspect * 1.1, 1.1);
    vec2 from = mix(scatter, band, spark);
    vec2 to = aA.zw * uPScale + uPOffset;

    float t = clamp((uTime - uFormStart - delay) / uFormDur, 0.0, 1.0);
    float e = easeIO(t);
    p = mix(from, to, e);
    // A slight curve in flight so particles swirl in rather than slide.
    float arc = sin(e * 3.14159);
    p += arc * vec2(cos(phase * 6.283), sin(phase * 6.283)) * 0.18;
    // Breathing once formed.
    p += vec2(sin(uTime * 0.8 + phase * 50.0), cos(uTime * 0.7 + phase * 35.0)) * 0.0035 * e;
    // Pointer pushes particles away.
    vec2 d = p - uMouse;
    float dist = length(d);
    p += (d / (dist + 1e-4)) * uMouseK * smoothstep(0.3, 0.0, dist) * 0.07 * e;
    p.y += uScroll;

    float sparkA = uAppear * spark * 0.9;
    float flightA = smoothstep(0.0, 0.35, t);
    a = max(sparkA * (1.0 - e), aC.x * 1.5 * flightA) * mix(1.0, (0.88 + 0.12 * twinkle) * uSettle, e) * uFade;
    s = size * (1.0 + z * 0.35) * mix(1.4, 1.0, e);
  }

  gl_Position = vec4(p.x / uAspect, p.y, 0.0, 1.0);
  gl_PointSize = s * uDpr;
  vAlpha = a;
}
`;

const FRAG = `
precision mediump float;
uniform vec3 uSilver;
uniform vec3 uBlue;
varying float vAlpha;
varying float vBlue;
void main() {
  float d = length(gl_PointCoord - 0.5);
  // Bright core with a soft halo.
  float core = smoothstep(0.5, 0.2, d);
  float halo = smoothstep(0.5, 0.0, d) * 0.35;
  gl_FragColor = vec4(mix(uSilver, uBlue, vBlue), min(vAlpha * (core + halo), 1.0));
}
`;

/** Seconds from mount. `photoAt`: the photo fades in and particles settle. */
export type Timeline = { appearAt: number; formAt: number; formDur: number; starsAt: number; photoAt: number };

/**
 * Where the portrait sits, shared by the particles and the photo layer so the
 * two line up exactly. `scale` is the portrait height in clip units (2 = full
 * height); `offsetY` moves its centre up (+) or down (-) in clip units.
 * Wide screens fit by height; narrow screens keep a readable size and crop
 * the sides.
 */
export function portraitLayout(aspect: number, ratio: number) {
  const fitWidth = (aspect * 2 * 1.1) / ratio;
  const scale = Math.min(1.8, Math.max(fitWidth, aspect < 1 ? 1.2 : 0));
  const offsetY = aspect < 1 ? 0.12 : -0.1;
  return { scale, offsetY };
}

type Uniforms = Record<string, WebGLUniformLocation | null>;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];

export class ParticleEngine {
  private gl: WebGLRenderingContext;
  private program: WebGLProgram;
  private buffer: WebGLBuffer;
  private u: Uniforms = {};
  private count: number;
  private ratio: number;
  private t0 = performance.now();
  private raf = 0;
  private running = false;
  private tl: Timeline = { appearAt: 0, formAt: 0, formDur: 1.6, starsAt: 0, photoAt: 0 };
  private aspect = 1;
  private mouse = { x: 0, y: 0, k: 0, target: 0 };
  scroll = 0;
  fade = 1;
  /** True when a photo layer sits under the particles: they settle to a sparkle. */
  photo = false;
  /** Freeze time (reduced motion): draw one formed frame, no loop. */
  still = false;

  static create(canvas: HTMLCanvasElement, points: PortraitPoints, starCount: number): ParticleEngine | null {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return null;
    try {
      return new ParticleEngine(gl, points, starCount);
    } catch {
      return null;
    }
  }

  private constructor(gl: WebGLRenderingContext, points: PortraitPoints, starCount: number) {
    this.gl = gl;
    this.ratio = points.ratio;
    this.program = this.link(VERT, FRAG);

    const n = points.count + starCount;
    this.count = n;
    const stride = 10;
    const buf = new Float32Array(n * stride);
    for (let i = 0; i < points.count; i++) {
      const o = i * stride;
      // Start: scattered across the screen (or in the name band for sparks).
      buf[o] = Math.random() * 2 - 1;
      buf[o + 1] = (Math.random() * 2 - 1) * (Math.random() < 0.06 ? 0.6 : 1);
      buf[o + 2] = points.targets[i * 2];
      buf[o + 3] = points.targets[i * 2 + 1];
      buf[o + 4] = Math.random();
      // Delay: lower particles land a little later, so the head forms first.
      buf[o + 5] = (0.5 - points.targets[i * 2 + 1]) * 0.9 + Math.random() * 0.45;
      buf[o + 6] = 2.0 + Math.random() * 0.9;
      buf[o + 7] = Math.random();
      buf[o + 8] = points.bright[i];
      buf[o + 9] = Math.random() < 0.12 ? 2 : 0;
    }
    for (let j = 0; j < starCount; j++) {
      const o = (points.count + j) * stride;
      buf[o] = Math.random() * 2 - 1;
      buf[o + 1] = Math.random() * 2 - 1;
      buf[o + 4] = Math.random();
      // About 8% are large, soft bokeh discs; the rest are fine stars.
      const bokeh = Math.random() < 0.08;
      buf[o + 6] = bokeh ? 5 + Math.random() * 7 : 0.8 + Math.random() * 1.4;
      buf[o + 7] = Math.random();
      buf[o + 8] = bokeh ? 0.1 + Math.random() * 0.2 : 0.15 + Math.random() * 0.55;
      buf[o + 9] = 1 + (Math.random() < 0.2 ? 2 : 0);
    }

    const buffer = gl.createBuffer();
    if (!buffer) throw new Error('buffer');
    this.buffer = buffer;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
    const bytes = 4;
    const attr = (name: string, size: number, offset: number) => {
      const loc = gl.getAttribLocation(this.program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * bytes, offset * bytes);
    };
    gl.useProgram(this.program);
    attr('aA', 4, 0);
    attr('aB', 4, 4);
    attr('aC', 2, 8);

    for (const name of [
      'uTime', 'uFormStart', 'uFormDur', 'uAppear', 'uStars', 'uDpr', 'uAspect', 'uScroll', 'uFade',
      'uMouseK', 'uSettle', 'uBand', 'uPScale', 'uPOffset', 'uMouse', 'uSilver', 'uBlue',
    ]) {
      this.u[name] = gl.getUniformLocation(this.program, name);
    }
    gl.uniform3fv(this.u.uSilver, hex('#DDE7F5'));
    gl.uniform3fv(this.u.uBlue, hex('#9DB7D8'));

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);
  }

  private link(vs: string, fs: string): WebGLProgram {
    const gl = this.gl;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
    return p;
  }

  /** Engine time in seconds. */
  now() {
    return (performance.now() - this.t0) / 1000;
  }

  /** Schedule the sequence; times are seconds from now. */
  play(tl: Timeline) {
    const n = this.now();
    this.tl = {
      appearAt: n + tl.appearAt,
      formAt: n + tl.formAt,
      formDur: tl.formDur,
      starsAt: n + tl.starsAt,
      photoAt: n + tl.photoAt,
    };
    this.frame();
  }

  /** Bring the portrait in now (skip intro), over `dur` seconds. */
  formNow(dur = 0.9) {
    const n = this.now();
    if (this.tl.formAt <= n) return;
    this.tl = {
      appearAt: n,
      formAt: n,
      formDur: dur,
      starsAt: Math.min(this.tl.starsAt, n),
      photoAt: Math.min(this.tl.photoAt, n + dur),
    };
  }

  resize(width: number, height: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const c = this.gl.canvas as HTMLCanvasElement;
    c.width = Math.round(width * dpr);
    c.height = Math.round(height * dpr);
    this.gl.viewport(0, 0, c.width, c.height);
    this.aspect = width / height;
    const gl = this.gl;
    gl.useProgram(this.program);
    gl.uniform1f(this.u.uDpr, dpr);
    gl.uniform1f(this.u.uAspect, this.aspect);

    const { scale, offsetY } = portraitLayout(this.aspect, this.ratio);
    gl.uniform2f(this.u.uPScale, scale, scale);
    gl.uniform2f(this.u.uPOffset, 0, offsetY);
    // Sparks gather in a band roughly the width of the name.
    gl.uniform2f(this.u.uBand, Math.min(this.aspect * 0.8, 1.15), 0.16);
    if (this.still) this.draw();
  }

  pointer(clientX: number, clientY: number, rect: DOMRect) {
    this.mouse.x = ((clientX - rect.left) / rect.width) * 2 * this.aspect - this.aspect;
    this.mouse.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.mouse.target = 1;
  }

  pointerLeave() {
    this.mouse.target = 0;
  }

  start() {
    if (this.running || this.still) return;
    this.running = true;
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private frame = () => {
    this.draw();
    if (this.running && !this.still) this.raf = requestAnimationFrame(this.frame);
  };

  private draw() {
    const gl = this.gl;
    const t = this.still ? 1000 : this.now();
    const ramp = (at: number, d: number) => Math.min(Math.max((t - at) / d, 0), 1);
    this.mouse.k += (this.mouse.target - this.mouse.k) * 0.06;

    gl.useProgram(this.program);
    gl.uniform1f(this.u.uTime, t);
    gl.uniform1f(this.u.uFormStart, this.still ? -100 : this.tl.formAt);
    gl.uniform1f(this.u.uFormDur, this.tl.formDur);
    gl.uniform1f(this.u.uAppear, this.still ? 1 : ramp(this.tl.appearAt, 0.8));
    gl.uniform1f(this.u.uStars, this.still ? 1 : ramp(this.tl.starsAt, 1.2));
    gl.uniform1f(this.u.uScroll, this.scroll);
    gl.uniform1f(this.u.uFade, this.fade);
    gl.uniform1f(this.u.uSettle, this.photo ? 1 - 0.72 * (this.still ? 1 : ramp(this.tl.photoAt, 1.4)) : 1);
    gl.uniform1f(this.u.uMouseK, this.mouse.k);
    gl.uniform2f(this.u.uMouse, this.mouse.x, this.mouse.y);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, this.count);
  }

  dispose() {
    this.stop();
    const gl = this.gl;
    gl.deleteBuffer(this.buffer);
    gl.deleteProgram(this.program);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}
