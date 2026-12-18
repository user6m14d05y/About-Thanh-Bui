import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { Theme } from "@/hooks/use-theme";

/**
 * Interactive WebGL Fluid Wake & Velvety Moss-on-Water Background.
 * Uses a 2-pass ping-pong fluid advection & diffusion buffer paired with
 * domain-warped FBM botanical moss and refracted water caustics so any cursor
 * sweep parts the floating moss into a feathered, swirling water wake.
 */

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Pass 1: Ping-pong fluid parting, curl swirl & diffusion buffer (8-bit safe zero at 128/255)
const SIM_FRAG_SRC = `
precision highp float;
varying vec2 v_uv;

uniform sampler2D u_prev;
uniform vec2 u_res;
uniform vec2 u_p0;
uniform vec2 u_p1;
uniform vec2 u_vel;
uniform float u_active;
uniform float u_dt;

const float ZERO = 128.0 / 255.0;

float segDist(vec2 p, vec2 a, vec2 b, out float h) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float denom = dot(ba, ba);
  h = denom > 1e-6 ? clamp(dot(pa, ba) / denom, 0.0, 1.0) : 0.0;
  return length(pa - ba * h);
}

vec2 decaySigned2(vec2 v, float mul, float stepMin) {
  return sign(v) * max(abs(v) * mul - stepMin, vec2(0.0));
}

float decaySigned1(float v, float mul, float stepMin) {
  return sign(v) * max(abs(v) * mul - stepMin, 0.0);
}

void main() {
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 t = vec2(1.0 / 256.0);

  vec4 c = texture2D(u_prev, v_uv);
  vec2 vel = (c.gb - ZERO) * 2.0;

  // Advect backward along fluid velocity so parted water plumes & drifts naturally
  vec2 advUv = clamp(v_uv - vel * 0.0075, vec2(0.002), vec2(0.998));
  vec4 adv = texture2D(u_prev, advUv);

  // 9-tap isotropic Gaussian diffusion so the wake spreads softly as moss drifts back in
  float n  = texture2D(u_prev, advUv + vec2(0.0,  t.y * 1.35)).r;
  float s  = texture2D(u_prev, advUv + vec2(0.0, -t.y * 1.35)).r;
  float e  = texture2D(u_prev, advUv + vec2( t.x * 1.35, 0.0)).r;
  float w  = texture2D(u_prev, advUv + vec2(-t.x * 1.35, 0.0)).r;
  float ne = texture2D(u_prev, advUv + vec2( t.x,  t.y)).r;
  float nw = texture2D(u_prev, advUv + vec2(-t.x,  t.y)).r;
  float se = texture2D(u_prev, advUv + vec2( t.x, -t.y)).r;
  float sw = texture2D(u_prev, advUv + vec2(-t.x, -t.y)).r;
  float blurred = (adv.r * 4.0 + (n + s + e + w) * 2.0 + (ne + nw + se + sw)) / 16.0;

  // Expanding water wave propagation
  float rn = (texture2D(u_prev, v_uv + vec2(0.0,  t.y * 2.2)).a - ZERO) * 2.0;
  float rs = (texture2D(u_prev, v_uv + vec2(0.0, -t.y * 2.2)).a - ZERO) * 2.0;
  float re = (texture2D(u_prev, v_uv + vec2( t.x * 2.2, 0.0)).a - ZERO) * 2.0;
  float rw = (texture2D(u_prev, v_uv + vec2(-t.x * 2.2, 0.0)).a - ZERO) * 2.0;
  float rCur = (c.a - ZERO) * 2.0;
  float ripple = decaySigned1((rn + rs + re + rw) * 0.25 - rCur * 0.09, 0.94, 1.5 / 255.0);

  // Guaranteed 8-bit monotonic closure over ~3.2s with zero ghosting
  float linStep = max(1.35 / 255.0, u_dt * 0.25);
  float clearness = max(0.0, mix(adv.r, blurred, 0.56) * 0.992 - linStep);
  vel = decaySigned2(vel, 0.93, 1.5 / 255.0);

  if (u_active > 0.5) {
    float h = 0.0;
    float d = segDist(v_uv * aspect, u_p0 * aspect, u_p1 * aspect, h);
    float speed = length(u_vel);

    // Tapered soft Gaussian finger wake (no hard marker-tube border)
    float radius = mix(0.044, 0.082, clamp(speed * 16.0, 0.0, 1.0));
    float gauss = exp(-(d * d) / max(1e-5, radius * radius * 0.42));

    clearness = clamp(max(clearness, gauss * 0.96), 0.0, 1.0);

    // Outward radial push + vortex swirl along finger wake
    vec2 closest = mix(u_p0, u_p1, h);
    vec2 radial = (v_uv - closest) * aspect;
    float rLen = length(radial);
    vec2 pushDir = rLen > 1e-4 ? (radial / rLen) : vec2(0.0);
    vec2 perpDir = vec2(-pushDir.y, pushDir.x);
    float side = dot(perpDir, u_vel) >= 0.0 ? 1.0 : -1.0;
    float influence = exp(-(d * d) / max(1e-5, radius * radius * 0.85));

    vel = clamp(
      vel + (pushDir * 0.78 + u_vel * 7.5 + perpDir * side * speed * 3.5) * influence * 0.62,
      vec2(-1.0),
      vec2(1.0)
    );

    float waveCrest = exp(-pow((d - radius * 0.72) / max(1e-4, radius * 0.36), 2.0));
    ripple = clamp(ripple + waveCrest * (0.38 + min(speed * 9.0, 0.55)), -1.0, 1.0);
  }

  gl_FragColor = vec4(
    clamp(clearness, 0.0, 1.0),
    vel * 0.5 + ZERO,
    ripple * 0.5 + ZERO
  );
}
`;

// Pass 2: Domain-warped velvety moss film + feathered clear caustic water composite
const RENDER_FRAG_SRC = `
precision highp float;
varying vec2 v_uv;

uniform sampler2D u_sim;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dark;

const float ZERO = 128.0 / 255.0;

float hash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.06 + vec2(13.7, 29.3);
    a *= 0.5;
  }
  return v;
}

float caustics(vec2 p, float t) {
  float c1 = sin(p.x * 6.2 + sin(p.y * 4.9 + t * 0.95)) * cos(p.y * 5.6 - cos(p.x * 4.4 - t * 0.8));
  float c2 = sin((p.x + p.y) * 4.7 - t * 0.85) * cos((p.x - p.y) * 5.2 + t * 0.7);
  return pow(clamp((c1 + c2) * 0.35 + 0.5, 0.0, 1.0), 2.3);
}

void main() {
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 p = v_uv * aspect;

  // Organic domain-warp field for velvety moss wisps (zero large round dots)
  vec2 q = vec2(
    fbm(p * 3.8 + vec2(u_time * 0.006, u_time * 0.004)),
    fbm(p * 3.8 + vec2(5.2, 1.3) - vec2(u_time * 0.005, 0.0))
  );

  // Feather the wake sample coordinates with organic water turbulence so edges look fluid & wispy
  vec2 warpOffset = (q - 0.5) * 0.024;
  vec4 sim = texture2D(u_sim, clamp(v_uv + warpOffset, vec2(0.001), vec2(0.999)));
  vec4 simRaw = texture2D(u_sim, v_uv);

  float clearVal = mix(sim.r, simRaw.r, 0.35);
  vec2 vel = (sim.gb - ZERO) * 2.0;
  float ripple = (simRaw.a - ZERO) * 2.0;

  // Fine velvety moss layers advected outward by finger velocity
  vec2 advP = p - vel * 0.065;
  float velvetCloud = fbm(advP * 5.2 + q * 1.85);
  float fineWisps = fbm(advP * 16.5 - vel * 0.45 + q * 1.1);
  float microGrain = vnoise(advP * 135.0 - vel * 2.2);

  float mossTex = velvetCloud * 0.54 + fineWisps * 0.32 + microGrain * 0.14;

  // Feathered parting mask: moss dissolves wispy & irregular along the cursor path
  float parted = smoothstep(0.08, 0.58, clearVal + (mossTex - 0.48) * clearVal * 0.95);

  // Subtle gathered moss drift along the outer bank of the parted wake
  float bank = smoothstep(0.03, 0.22, clearVal) * (1.0 - smoothstep(0.26, 0.65, clearVal));
  float gatheredMoss = bank * (0.4 + 0.7 * fineWisps);

  // Clear rippling water caustics revealed beneath the parted moss
  vec2 waterUv = p * 4.8 + vel * 0.2 + ripple * 0.09 + q * 0.35;
  float caust = caustics(waterUv, u_time);
  float shimmer = smoothstep(0.22, 0.96, caust) + abs(ripple) * 0.6;

  vec3 finalCol;

  if (u_dark < 0.5) {
    // LIGHT MODE: Airy warm stone veiled with soft velvety moss -> parts into clear spring water
    vec3 stoneGround = vec3(0.953, 0.953, 0.941);          // #f3f3f0
    vec3 velvetMoss = vec3(0.878, 0.906, 0.875);           // whisper-soft botanical moss veil
    vec3 bankMoss = vec3(0.785, 0.848, 0.796);             // gently gathered moss wisps at wake bank

    vec3 mossSurface = mix(stoneGround, velvetMoss, clamp(mossTex * 0.62, 0.0, 0.52));
    mossSurface = mix(mossSurface, bankMoss, clamp(gatheredMoss * 0.62, 0.0, 0.62));

    vec3 waterCalm = vec3(0.822, 0.916, 0.892);            // translucent clear jade-aqua water
    vec3 waterGlint = vec3(0.952, 0.992, 0.980);           // sunlit caustic refraction
    vec3 waterCol = mix(waterCalm, waterGlint, clamp(shimmer * 0.66, 0.0, 1.0));

    finalCol = mix(mossSurface, waterCol, parted);
  } else {
    // DARK MODE: Deep obsidian veiled with nocturnal forest moss -> parts into moonlit emerald water
    vec3 nightGround = vec3(0.031, 0.035, 0.039);          // #08090a
    vec3 nightMoss = vec3(0.056, 0.088, 0.071);            // subtle dark velvety moss
    vec3 nightBank = vec3(0.098, 0.176, 0.138);            // gathered moss wisps along wake edge

    vec3 mossSurface = mix(nightGround, nightMoss, clamp(mossTex * 0.72, 0.0, 0.62));
    mossSurface = mix(mossSurface, nightBank, clamp(gatheredMoss * 0.75, 0.0, 0.75));

    vec3 waterCalm = vec3(0.044, 0.148, 0.120);
    vec3 waterGlint = vec3(0.155, 0.405, 0.308);
    vec3 waterCol = mix(waterCalm, waterGlint, clamp(shimmer * 0.72, 0.0, 1.0));

    finalCol = mix(mossSurface, waterCol, parted);
  }

  gl_FragColor = vec4(finalCol, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("MossWater shader error:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createProgram(
  gl: WebGLRenderingContext,
  vsSrc: string,
  fsSrc: string,
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("MossWater link error:", gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function createSimTarget(gl: WebGLRenderingContext, w: number, h: number) {
  const tex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!tex || !fbo) return null;

  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const init = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    init[i * 4] = 0;
    init[i * 4 + 1] = 128;
    init[i * 4 + 2] = 128;
    init[i * 4 + 3] = 128;
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, init);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  if (!ok) {
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(tex);
    return null;
  }
  return { tex, fbo, w, h };
}

export default function MossWaterBackground({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = (canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    }) || canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;

    if (!gl) return;

    const simProg = createProgram(gl, VERT_SRC, SIM_FRAG_SRC);
    const renProg = createProgram(gl, VERT_SRC, RENDER_FRAG_SRC);
    if (!simProg || !renProg) return;

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const SIM_W = 256;
    const SIM_H = 256;
    let rtA = createSimTarget(gl, SIM_W, SIM_H);
    let rtB = createSimTarget(gl, SIM_W, SIM_H);
    if (!rtA || !rtB) return;

    const simLoc = {
      pos: gl.getAttribLocation(simProg, "a_pos"),
      prev: gl.getUniformLocation(simProg, "u_prev"),
      res: gl.getUniformLocation(simProg, "u_res"),
      p0: gl.getUniformLocation(simProg, "u_p0"),
      p1: gl.getUniformLocation(simProg, "u_p1"),
      vel: gl.getUniformLocation(simProg, "u_vel"),
      active: gl.getUniformLocation(simProg, "u_active"),
      dt: gl.getUniformLocation(simProg, "u_dt"),
    };

    const renLoc = {
      pos: gl.getAttribLocation(renProg, "a_pos"),
      sim: gl.getUniformLocation(renProg, "u_sim"),
      res: gl.getUniformLocation(renProg, "u_res"),
      time: gl.getUniformLocation(renProg, "u_time"),
      dark: gl.getUniformLocation(renProg, "u_dark"),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();

    const segmentQueue: { x0: number; y0: number; x1: number; y1: number }[] = [];
    const pointer = {
      lastX: 0.5,
      lastY: 0.5,
      hasPrev: false,
      energy: 0.35,
    };

    let rafId = 0;
    let lastNow = performance.now();
    const startNow = lastNow;

    const stepSimulation = (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      active: boolean,
      dt: number,
    ) => {
      if (!rtA || !rtB) return;
      gl.useProgram(simProg);
      gl.bindFramebuffer(gl.FRAMEBUFFER, rtB.fbo);
      gl.viewport(0, 0, SIM_W, SIM_H);
      gl.enableVertexAttribArray(simLoc.pos);
      gl.vertexAttribPointer(simLoc.pos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, rtA.tex);
      gl.uniform1i(simLoc.prev, 0);
      gl.uniform2f(simLoc.res, canvas.width, canvas.height);
      gl.uniform2f(simLoc.p0, x0, y0);
      gl.uniform2f(simLoc.p1, x1, y1);
      gl.uniform2f(simLoc.vel, active ? x1 - x0 : 0, active ? y1 - y0 : 0);
      gl.uniform1f(simLoc.active, active ? 1.0 : 0.0);
      gl.uniform1f(simLoc.dt, dt);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      const tmp = rtA;
      rtA = rtB;
      rtB = tmp;
    };

    const drawFrame = (now: number) => {
      rafId = 0;
      if (!rtA || !rtB) return;

      const dt = Math.min(0.05, Math.max(0.008, (now - lastNow) / 1000));
      lastNow = now;

      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);

      if (segmentQueue.length > 0 && !reduced) {
        const subDt = dt / segmentQueue.length;
        while (segmentQueue.length > 0) {
          const seg = segmentQueue.shift()!;
          stepSimulation(seg.x0, seg.y0, seg.x1, seg.y1, true, subDt);
        }
      } else {
        stepSimulation(pointer.lastX, pointer.lastY, pointer.lastX, pointer.lastY, false, dt);
      }

      gl.useProgram(renProg);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.enableVertexAttribArray(renLoc.pos);
      gl.vertexAttribPointer(renLoc.pos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, rtA.tex);
      gl.uniform1i(renLoc.sim, 0);
      gl.uniform2f(renLoc.res, canvas.width, canvas.height);
      gl.uniform1f(renLoc.time, reduced ? 0 : (now - startNow) / 1000);
      gl.uniform1f(renLoc.dark, themeRef.current === "dark" ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduced && !document.hidden) {
        pointer.energy = Math.max(0, pointer.energy - dt * 0.23);
        if (pointer.energy > 0 || segmentQueue.length > 0) {
          rafId = requestAnimationFrame(drawFrame);
        }
      }
    };

    const wake = () => {
      if (!rafId && !document.hidden) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const pushPoint = (clientX: number, clientY: number) => {
      if (reduced) return;
      const nx = clientX / Math.max(1, window.innerWidth);
      const ny = 1.0 - clientY / Math.max(1, window.innerHeight);
      if (!pointer.hasPrev) {
        pointer.lastX = nx;
        pointer.lastY = ny;
        pointer.hasPrev = true;
      }
      if (segmentQueue.length < 16) {
        segmentQueue.push({
          x0: pointer.lastX,
          y0: pointer.lastY,
          x1: nx,
          y1: ny,
        });
      }
      pointer.lastX = nx;
      pointer.lastY = ny;
      pointer.energy = 1.0;
      canvas.dataset.trailActive = "true";
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      pushPoint(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pushPoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onPointerLeave = () => {
      pointer.hasPrev = false;
    };

    const onResize = () => {
      resize();
      pointer.energy = Math.max(pointer.energy, 0.25);
      wake();
    };

    const onVis = () => {
      if (!document.hidden) {
        pointer.energy = Math.max(pointer.energy, 0.25);
        wake();
      }
    };

    (canvas as HTMLCanvasElement & { __repaint?: () => void }).__repaint = () => {
      pointer.energy = Math.max(pointer.energy, 0.25);
      wake();
    };

    drawFrame(performance.now());

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      if (rtA) {
        gl.deleteFramebuffer(rtA.fbo);
        gl.deleteTexture(rtA.tex);
      }
      if (rtB) {
        gl.deleteFramebuffer(rtB.fbo);
        gl.deleteTexture(rtB.tex);
      }
      if (quadBuf) gl.deleteBuffer(quadBuf);
      gl.deleteProgram(simProg);
      gl.deleteProgram(renProg);
    };
  }, [reduced]);

  useEffect(() => {
    const c = canvasRef.current as (HTMLCanvasElement & { __repaint?: () => void }) | null;
    c?.__repaint?.();
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="moss-water-bg"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}
