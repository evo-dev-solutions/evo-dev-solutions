// Hero: a WebGL2 point cloud that draws, one after another, the platforms the studio builds for.
// Each particle is a cell of a drawing (brightness and edges give it depth; empty cells become dust),
// starts in a "lines of code" lattice, then flies from one product to the next. The pointer parts the cloud
// and steers the camera. Quality adapts to the device; reduced motion renders one still frame.
import { prefersReducedMotion } from './util';

interface Shot {
  slug: string;
  name: string;
  src: string;
  href: string;
}

const VERT = `#version 300 es
precision highp float;
in vec3 aA;
in vec3 aB;
in vec3 aCA;
in vec3 aCB;
in float aSeed;
uniform mat4 uPV;
uniform mat4 uModel;
uniform float uMix;
uniform float uTime;
uniform float uScroll;
uniform float uSize;
uniform float uMotion;
uniform vec2 uMouse;
uniform float uMouseOn;
out vec3 vColor;
out float vAlpha;
vec3 hash3(float n) {
  return fract(sin(vec3(n, n + 1.7, n + 3.1)) * vec3(43758.5453, 22578.1459, 19642.349)) * 2.0 - 1.0;
}
void main() {
  // A sweep from left to right with per-particle jitter: the product is "drawn" across the screen.
  float d = aSeed * 0.32 + clamp((aB.x + 0.8) / 1.6, 0.0, 1.0) * 0.42;
  float p = smoothstep(d, d + 0.26, uMix);
  float e = p * p * (3.0 - 2.0 * p);
  vec3 rnd = hash3(aSeed * 91.7);
  vec3 pos = mix(aA, aB, e) + rnd * sin(p * 3.14159) * 0.42;
  pos += rnd * 0.005 * sin(uTime * 1.3 + aSeed * 40.0) * uMotion;
  pos += rnd * uScroll * 1.1;
  pos.z += uScroll * 0.5;
  vec4 clip = uPV * uModel * vec4(pos, 1.0);
  vec2 ndc = clip.xy / clip.w;
  vec2 diff = ndc - uMouse;
  float dist = length(diff * vec2(1.0, 0.62));
  float push = uMouseOn * smoothstep(0.2, 0.0, dist);
  clip.xy += normalize(diff + 1e-5) * push * 0.07 * clip.w;
  gl_Position = clip;
  vec3 col = mix(aCA, aCB, e);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  float settle = 1.0 - sin(p * 3.14159) * 0.5;
  gl_PointSize = max(1.0, uSize * (0.8 + lum * 0.35 + push * 0.8) * settle / clip.w);
  vColor = col;
  vAlpha = (0.38 + lum * 0.62) * (1.0 - uScroll);
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec3 vColor;
in float vAlpha;
uniform vec3 uSignal;
uniform float uLight;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.32, r) * vAlpha;
  float lum = dot(vColor, vec3(0.299, 0.587, 0.114));
  // Dark theme: the screenshot's own colours, lifted a little and tinted by the signal colour.
  // Light theme: an inverted duotone on paper; the screenshots' dark backgrounds stay faint, content is inked.
  vec3 col = uLight > 0.5 ? mix(uSignal, vec3(0.06, 0.08, 0.08), smoothstep(0.25, 0.8, lum)) : mix(vColor * 1.15 + 0.04, uSignal, 0.18);
  outColor = vec4(col, a * (uLight > 0.5 ? 0.18 + smoothstep(0.08, 0.6, lum) * 0.82 : 1.0));
}`;

/* Small, seeded random generator: the same cloud on every visit. */
const mulberry = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const W = 1.6;
const H = 1.0;
/** Camera distance on landscape and portrait screens. */
const DIST_WIDE = 2.95;
const DIST_TALL = 3.5;

/**
 * Turns a screenshot into a dot matrix: one particle per cell of a regular grid (a halftone of the real image),
 * so the product stays legible. Brightness and edges give each dot a little depth for the 3D relief.
 * Particles are stored in checkerboard order, so drawing only the first half is still a regular grid.
 */
function sampleImage(img: HTMLImageElement, grid: Grid, seed: number) {
  const { gw, gh } = grid;
  const n = gw * gh;
  const c = document.createElement('canvas');
  c.width = gw;
  c.height = gh;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, gw, gh);
  const px = ctx.getImageData(0, 0, gw, gh).data;
  const lum = new Float32Array(n);
  for (let i = 0; i < n; i++) lum[i] = (0.299 * px[i * 4]! + 0.587 * px[i * 4 + 1]! + 0.114 * px[i * 4 + 2]!) / 255;
  const rand = mulberry(seed);
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const i = grid.order[k]!;
    const x = i % gw;
    const y = (i / gw) | 0;
    const l = lum[i]!;
    if (px[i * 4 + 3]! < 24) {
      // Transparent pixel (the drawings have no background): a faint dust particle around the figure.
      pos[k * 3] = (rand() - 0.5) * W * 1.5;
      pos[k * 3 + 1] = (rand() - 0.5) * H * 1.5;
      pos[k * 3 + 2] = (rand() - 0.5) * 0.9;
      col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = 0.06 + rand() * 0.08;
      continue;
    }
    const e = Math.min(1, (Math.abs(l - lum[Math.min(i + 1, n - 1)]!) + Math.abs(l - lum[Math.min(i + gw, n - 1)]!)) * 3);
    pos[k * 3] = ((x + 0.5) / gw - 0.5) * W;
    pos[k * 3 + 1] = (0.5 - (y + 0.5) / gh) * H;
    pos[k * 3 + 2] = (l - 0.3) * 0.12 + e * 0.05 + (rand() - 0.5) * 0.004;
    col[k * 3] = px[i * 4]! / 255;
    col[k * 3 + 1] = px[i * 4 + 1]! / 255;
    col[k * 3 + 2] = px[i * 4 + 2]! / 255;
  }
  return { pos, col };
}

interface Grid {
  gw: number;
  gh: number;
  order: Uint32Array;
}
const makeGrid = (gw: number): Grid => {
  const gh = Math.round(gw / (W / H));
  // Checkerboard order: the first half of the particles is itself a regular (diagonal) grid, so the
  // adaptive quality step can drop the second half and the image stays a clean dot matrix.
  const order = new Uint32Array(gw * gh);
  let k = 0;
  for (const parity of [0, 1]) for (let i = 0; i < gw * gh; i++) if ((((i % gw) + ((i / gw) | 0)) & 1) === parity) order[k++] = i;
  return { gw, gh, order };
};

/** "Lines of code": short dashes on rows, spread over a few planes in depth. */
function codeLattice(n: number, seed: number) {
  const rand = mulberry(seed);
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const rows = 46;
  const lines: [number, number, number, number][] = [];
  for (let r = 0; r < rows; r++) {
    let x = -1.05 + (r % 7) * 0.05 + rand() * 0.1;
    while (x < 1.05) {
      const len = 0.04 + rand() * 0.24;
      lines.push([x, x + len, 0.62 - (r / rows) * 1.24, (Math.floor(rand() * 5) - 2) * 0.22]);
      x += len + 0.03 + rand() * 0.08;
    }
  }
  for (let k = 0; k < n; k++) {
    const l = lines[Math.floor(rand() * lines.length)]!;
    pos[k * 3] = l[0] + (l[1] - l[0]) * rand();
    pos[k * 3 + 1] = l[2] + (rand() - 0.5) * 0.006;
    pos[k * 3 + 2] = l[3] + (rand() - 0.5) * 0.02;
    const g = 0.35 + rand() * 0.4;
    col[k * 3] = g * 0.6;
    col[k * 3 + 1] = g;
    col[k * 3 + 2] = g * 0.9;
  }
  return { pos, col };
}

/* Minimal column-major 4x4 matrices. */
type M4 = Float32Array;
const perspective = (fovy: number, aspect: number, near: number, far: number): M4 => {
  const f = 1 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
};
const multiply = (a: M4, b: M4): M4 => {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + j]! * b[i * 4 + k]!;
      o[i * 4 + j] = s;
    }
  return o;
};
const translate = (x: number, y: number, z: number): M4 => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const rotY = (a: number): M4 => new Float32Array([Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1]);
const rotX = (a: number): M4 => new Float32Array([1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1]);
const project = (m: M4, p: [number, number, number]) => {
  const x = m[0]! * p[0] + m[4]! * p[1] + m[8]! * p[2] + m[12]!;
  const y = m[1]! * p[0] + m[5]! * p[1] + m[9]! * p[2] + m[13]!;
  const w = m[3]! * p[0] + m[7]! * p[1] + m[11]! * p[2] + m[15]!;
  return [x / w, y / w] as const;
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const rgb = (name: string) =>
  getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .split(',')
    .map((v) => Number(v.trim()) / 255);

export async function mount(hero: HTMLElement) {
  const canvas = hero.querySelector<HTMLCanvasElement>('[data-hero-canvas]')!;
  const figure = hero.querySelector<HTMLAnchorElement>('[data-hero-figure]');
  const nameEl = hero.querySelector('[data-hero-name]');
  const indexEl = hero.querySelector('[data-hero-index]');
  const shots: Shot[] = (canvas.dataset.shots ?? '')
    .split(';')
    .filter(Boolean)
    .map((s) => {
      const [slug, name, src, href] = s.split('|');
      return { slug: slug!, name: name!, src: src!, href: href! };
    });
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: 'high-performance' });
  // A software rasteriser (no GPU: SwiftShader, llvmpipe) would spend the CPU on every frame; the static art is better there.
  const info = gl?.getExtension('WEBGL_debug_renderer_info');
  const renderer = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  if (!gl || !shots.length || /swiftshader|llvmpipe|softpipe|software/i.test(renderer)) {
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    hero.setAttribute('data-hero-fallback', '');
    return;
  }

  const reduced = prefersReducedMotion();
  const small = window.matchMedia('(max-width: 900px)').matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const grid = makeGrid(small ? 180 : cores >= 8 ? 300 : 240);
  const MAX = grid.gw * grid.gh;
  let count = MAX;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  try {
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link');
  } catch (e) {
    console.warn('hero: WebGL2 unavailable, showing the still', e);
    hero.setAttribute('data-hero-fallback', '');
    return;
  }
  gl.useProgram(prog);

  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = {
    pv: U('uPV'),
    model: U('uModel'),
    mix: U('uMix'),
    time: U('uTime'),
    scroll: U('uScroll'),
    size: U('uSize'),
    motion: U('uMotion'),
    mouse: U('uMouse'),
    mouseOn: U('uMouseOn'),
    signal: U('uSignal'),
    light: U('uLight'),
  };

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const makeBuffer = (name: string, size: number, data: Float32Array) => {
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  };
  const upload = (b: WebGLBuffer, data: Float32Array) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
  };

  const seeds = new Float32Array(MAX);
  const r0 = mulberry(7);
  for (let i = 0; i < MAX; i++) seeds[i] = r0();
  const lattice = codeLattice(MAX, 11);

  // First screenshot before anything is shown; the others load in the background.
  const samples: ({ pos: Float32Array; col: Float32Array } | undefined)[] = new Array(shots.length);
  try {
    samples[0] = sampleImage(await loadImage(shots[0]!.src), grid, 101);
  } catch {
    hero.setAttribute('data-hero-fallback', '');
    return;
  }
  const loadRest = async () => {
    for (let i = 1; i < shots.length; i++) {
      try {
        samples[i] = sampleImage(await loadImage(shots[i]!.src), grid, 101 + i);
      } catch {
        /* skip a missing screenshot */
      }
      await new Promise((r) => setTimeout(r, 60));
    }
  };

  const first = reduced ? samples[0]! : lattice;
  const bufA = makeBuffer('aA', 3, first.pos.slice());
  const bufB = makeBuffer('aB', 3, samples[0]!.pos);
  const bufCA = makeBuffer('aCA', 3, first.col.slice());
  const bufCB = makeBuffer('aCB', 3, samples[0]!.col);
  makeBuffer('aSeed', 1, seeds);

  let light = false;
  const applyTheme = () => {
    light =
      document.documentElement.dataset.theme === 'light' ||
      (!document.documentElement.dataset.theme && window.matchMedia('(prefers-color-scheme: light)').matches);
    const s = rgb('--canvas-signal');
    gl.uniform3f(u.signal, s[0] ?? 0.5, s[1] ?? 0.9, s[2] ?? 0.8);
    gl.uniform1f(u.light, light ? 1 : 0);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  };
  applyTheme();
  gl.disable(gl.DEPTH_TEST);

  // Camera and layout
  let w = 1;
  let h = 1;
  let dpr = 1;
  let wide = true;
  const rtl = document.documentElement.dir === 'rtl';
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    wide = w / h > 1.15;
  };
  resize();
  new ResizeObserver(() => {
    resize();
    if (reduced) draw(0);
  }).observe(canvas);

  // Pointer
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };
  if (!reduced) {
    hero.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
      mouse.ton = e.pointerType === 'mouse' ? 1 : 0.6;
    });
    hero.addEventListener('pointerleave', () => (mouse.ton = 0));
  }

  // Scroll: the cloud disperses as the hero leaves the screen.
  let scroll = 0;
  const onScroll = () => {
    scroll = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.9)));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Sequence
  let current = 0;
  let mix = reduced ? 1 : 0;
  let phase: 'assemble' | 'hold' = 'assemble';
  let phaseTime = 0;
  let labelled = 0;
  const ASSEMBLE = 2.6;
  const HOLD = 5.2;

  const setLabel = (i: number) => {
    if (!figure || labelled === i) return;
    labelled = i;
    const s = shots[i]!;
    figure.setAttribute('data-switching', '');
    setTimeout(() => {
      figure.href = s.href;
      if (nameEl) nameEl.textContent = s.name;
      if (indexEl) indexEl.textContent = String(i + 1).padStart(2, '0');
      figure.removeAttribute('data-switching');
    }, 280);
  };

  const next = () => {
    let n = (current + 1) % shots.length;
    while (!samples[n] && n !== current) n = (n + 1) % shots.length;
    if (n === current) return false;
    upload(bufA, samples[current]!.pos);
    upload(bufCA, samples[current]!.col);
    upload(bufB, samples[n]!.pos);
    upload(bufCB, samples[n]!.col);
    current = n;
    return true;
  };

  // Adaptive quality: halve the particles if the first frames are slow.
  let frames = 0;
  let frameSum = 0;
  let yaw = 0;
  let pitch = 0;

  const draw = (t: number) => {
    const aspect = w / h;
    const proj = perspective((32 * Math.PI) / 180, aspect, 0.1, 20);
    const view = translate(0, 0, -(wide ? DIST_WIDE : DIST_TALL));
    const pv = multiply(proj, view);
    const autoYaw = reduced ? 0 : Math.sin(t * 0.11) * 0.06;
    // Right-to-left pages read from the right, so the product moves to the left and turns the other way.
    const side = rtl ? -1 : 1;
    const model = multiply(translate(wide ? 0.6 * side : 0, wide ? 0.06 : 0.42, 0), multiply(rotY(-0.3 * side + yaw + autoYaw), rotX(0.06 + pitch)));
    gl.uniformMatrix4fv(u.pv, false, pv);
    gl.uniformMatrix4fv(u.model, false, model);
    gl.uniform1f(u.mix, mix);
    gl.uniform1f(u.time, t);
    gl.uniform1f(u.scroll, reduced ? 0 : scroll);
    // One grid pitch, in device pixels, at the camera distance (the shader divides by clip.w).
    const dist = wide ? DIST_WIDE : DIST_TALL;
    const pxPerUnit = ((canvas.height / 2) * (1 / Math.tan((16 * Math.PI) / 180))) / dist;
    gl.uniform1f(u.size, (W / grid.gw) * pxPerUnit * dist * (count < MAX ? 1.4 : 1));
    gl.uniform1f(u.motion, reduced ? 0 : 1);
    gl.uniform2f(u.mouse, mouse.x, mouse.y);
    gl.uniform1f(u.mouseOn, mouse.on);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);

    // The figure label follows the top-left corner of the product, in screen space.
    if (figure && wide) {
      // In right-to-left pages the label hangs from the top-right corner instead (its rule is on that side).
      const [sx, sy] = project(multiply(pv, model), [(rtl ? 1 : -1) * (W / 2), H / 2, 0]);
      const x = ((sx + 1) / 2) * w;
      const y = ((1 - sy) / 2) * h;
      // Kept clear of the header and inside the hero, whatever the camera does.
      const fx = rtl ? Math.min(Math.max(x, 284), w * 0.5) - figure.offsetWidth : Math.min(Math.max(x, w * 0.5), w - 260);
      figure.style.setProperty('--fx', `${Math.round(fx)}px`);
      figure.style.setProperty('--fy', `${Math.round(Math.min(Math.max(y - 64, 112), h - 180))}px`);
    }
  };

  hero.setAttribute('data-hero-ready', '');
  if (reduced) {
    draw(0);
    window.addEventListener('evo:theme', () => {
      applyTheme();
      draw(0);
    });
    return;
  }
  window.addEventListener('evo:theme', applyTheme);
  void loadRest();

  let visible = true;
  let raf = 0;
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (frames < 90) {
      frames++;
      frameSum += dt;
      if (frames === 90 && frameSum / 90 > 0.028 && count > 12000) count = Math.floor(count / 2);
    }
    phaseTime += dt;
    if (phase === 'assemble') {
      mix = Math.min(1, phaseTime / ASSEMBLE);
      if (mix > 0.5) setLabel(current);
      if (mix >= 1) {
        phase = 'hold';
        phaseTime = 0;
      }
    } else if (phaseTime > HOLD && next()) {
      phase = 'assemble';
      phaseTime = 0;
      mix = 0;
    }
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    mouse.on += (mouse.ton - mouse.on) * 0.06;
    yaw += (mouse.tx * 0.22 * mouse.on - yaw) * 0.04;
    pitch += (-mouse.ty * 0.12 * mouse.on - pitch) * 0.04;
    draw(now / 1000);
    raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
  };
  const resume = () => {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  };
  new IntersectionObserver((e) => {
    visible = e.some((x) => x.isIntersecting);
    resume();
  }).observe(hero);
  document.addEventListener('visibilitychange', resume);
  resume();
}
