// The capability stage: one canvas, a distinct procedural scene per capability, cross-faded on change.
// Scenes are drawn with Canvas 2D in theme colours; the 3D scene can be turned with the pointer.
import { CanvasLoop, cssRgb, prefersReducedMotion } from './util';

type Scene = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, s: State) => void;
interface State {
  ink: string;
  signal: string;
  drag: { x: number; y: number };
}

const rgba = (rgb: string, a: number) => `rgba(${rgb}, ${a})`;
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

/* Web: browser windows assemble, their components slide into place. */
const web: Scene = (c, w, h, t, s) => {
  const wins = [
    { x: 0.1, y: 0.16, w: 0.5, h: 0.56, d: 0 },
    { x: 0.42, y: 0.3, w: 0.48, h: 0.52, d: 0.6 },
  ];
  wins.forEach((win, k) => {
    const p = ease((t % 9) / 1.4 - win.d);
    const x = win.x * w;
    const y = (win.y + (1 - p) * 0.08) * h;
    const ww = win.w * w;
    const wh = win.h * h;
    c.globalAlpha = p;
    c.fillStyle = rgba(s.ink, 0.04);
    c.strokeStyle = rgba(s.ink, 0.3);
    c.lineWidth = 1;
    c.fillRect(x, y, ww, wh);
    c.strokeRect(x + 0.5, y + 0.5, ww, wh);
    c.beginPath();
    c.moveTo(x, y + 22);
    c.lineTo(x + ww, y + 22);
    c.stroke();
    c.fillStyle = rgba(s.ink, 0.35);
    c.fillRect(x + 10, y + 9, ww * 0.35, 4);
    // components
    const blocks =
      k === 0
        ? [
            [0.06, 0.16, 0.4, 0.06],
            [0.06, 0.28, 0.88, 0.22],
            [0.06, 0.56, 0.42, 0.3],
            [0.52, 0.56, 0.42, 0.3],
          ]
        : [
            [0.06, 0.16, 0.25, 0.7],
            [0.36, 0.16, 0.58, 0.1],
            [0.36, 0.32, 0.58, 0.54],
          ];
    blocks.forEach((b, i) => {
      const q = ease((t % 9) / 0.6 - win.d * 2 - 1.2 - i * 0.25);
      c.globalAlpha = p * q;
      c.fillStyle = i === 1 && k === 0 ? rgba(s.signal, 0.22) : rgba(s.ink, 0.08);
      c.fillRect(x + b[0]! * ww + (1 - q) * 14, y + 22 + b[1]! * (wh - 22), b[2]! * ww, b[3]! * (wh - 22));
    });
  });
  // cursor
  const cx = (0.3 + Math.sin(t * 0.7) * 0.2) * w;
  const cy = (0.5 + Math.cos(t * 0.9) * 0.18) * h;
  c.globalAlpha = 1;
  c.fillStyle = rgba(s.signal, 0.95);
  c.beginPath();
  c.moveTo(cx, cy);
  c.lineTo(cx + 11, cy + 4);
  c.lineTo(cx + 4, cy + 11);
  c.closePath();
  c.fill();
};

/* Mobile: two phones float, their screens scroll. */
const mobile: Scene = (c, w, h, t, s) => {
  const phone = (cx: number, cy: number, sc: number, ph: number, tilt: number) => {
    const pw = h * 0.36 * sc;
    const phh = pw * 2.05;
    c.save();
    c.translate(cx, cy + Math.sin(t * 0.8 + ph) * 8);
    c.rotate(tilt + Math.sin(t * 0.5 + ph) * 0.03);
    c.strokeStyle = rgba(s.ink, 0.45);
    c.fillStyle = rgba(s.ink, 0.04);
    c.lineWidth = 1.2;
    c.beginPath();
    c.roundRect(-pw / 2, -phh / 2, pw, phh, pw * 0.14);
    c.fill();
    c.stroke();
    c.beginPath();
    c.roundRect(-pw / 2 + 6, -phh / 2 + 6, pw - 12, phh - 12, pw * 0.1);
    c.clip();
    const off = (t * 26 * sc + ph * 40) % (phh * 0.32);
    for (let i = -1; i < 6; i++) {
      const y = -phh / 2 + 34 + i * phh * 0.16 - off;
      c.fillStyle = i % 3 === 0 ? rgba(s.signal, 0.25) : rgba(s.ink, 0.09);
      c.fillRect(-pw / 2 + 14, y, pw - 28, phh * 0.12);
      c.fillStyle = rgba(s.ink, 0.25);
      c.fillRect(-pw / 2 + 20, y + 8, pw * 0.4, 3);
    }
    c.restore();
    c.fillStyle = rgba(s.ink, 0.5);
  };
  phone(w * 0.38, h * 0.52, 1, 0, -0.08);
  phone(w * 0.64, h * 0.48, 0.86, 2, 0.1);
};

/* AI: a network whose signals propagate layer by layer. */
const ai: Scene = (c, w, h, t, s) => {
  const layers = [4, 7, 7, 5, 2];
  const pos = layers.map((n, l) =>
    Array.from({ length: n }, (_, i) => [(0.14 + (l / (layers.length - 1)) * 0.72) * w, (0.5 + (i - (n - 1) / 2) * 0.11) * h] as const),
  );
  for (let l = 0; l < layers.length - 1; l++)
    for (const a of pos[l]!)
      for (const b of pos[l + 1]!) {
        const phase = (t * 0.9 - l * 0.45) % 2.4;
        const active = phase > 0 && phase < 0.9;
        c.strokeStyle = rgba(active ? s.signal : s.ink, active ? 0.28 : 0.08);
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(b[0], b[1]);
        c.stroke();
        if (active) {
          const k = phase / 0.9;
          c.fillStyle = rgba(s.signal, 0.9);
          c.fillRect(a[0] + (b[0] - a[0]) * k - 1.5, a[1] + (b[1] - a[1]) * k - 1.5, 3, 3);
        }
      }
  pos.forEach((layer, l) =>
    layer.forEach(([x, y], i) => {
      const lit = Math.sin(t * 2 + l + i * 1.3) > 0.4;
      c.beginPath();
      c.arc(x, y, 6, 0, Math.PI * 2);
      c.fillStyle = lit ? rgba(s.signal, 0.9) : rgba(s.ink, 0.12);
      c.fill();
      c.strokeStyle = rgba(s.ink, 0.4);
      c.stroke();
    }),
  );
};

/* Backend: requests flow through a gateway, services, a queue and a database. */
const backend: Scene = (c, w, h, t, s) => {
  const nodes = [
    { x: 0.12, y: 0.5, l: 'API' },
    { x: 0.38, y: 0.3, l: 'svc' },
    { x: 0.38, y: 0.7, l: 'svc' },
    { x: 0.64, y: 0.5, l: 'queue' },
    { x: 0.88, y: 0.5, l: 'db' },
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
  ];
  c.lineWidth = 1;
  edges.forEach(([a, b], k) => {
    const A = nodes[a!]!;
    const B = nodes[b!]!;
    c.strokeStyle = rgba(s.ink, 0.18);
    c.beginPath();
    c.moveTo(A.x * w, A.y * h);
    c.lineTo(B.x * w, B.y * h);
    c.stroke();
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.45 + i / 4 + k * 0.13) % 1;
      c.fillStyle = rgba(s.signal, 0.85);
      c.beginPath();
      c.arc((A.x + (B.x - A.x) * p) * w, (A.y + (B.y - A.y) * p) * h, 2.2, 0, Math.PI * 2);
      c.fill();
    }
  });
  c.font = `500 11px ${getComputedStyle(document.documentElement).getPropertyValue('--font-mono')}`;
  c.textAlign = 'center';
  nodes.forEach((n, i) => {
    const x = n.x * w;
    const y = n.y * h;
    c.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-2');
    c.strokeStyle = rgba(i === 3 ? s.signal : s.ink, 0.5);
    c.beginPath();
    c.rect(x - 34, y - 18, 68, 36);
    c.fill();
    c.stroke();
    c.fillStyle = rgba(s.ink, 0.75);
    c.fillText(n.l, x, y + 4);
    if (i === 3) {
      const depth = 3 + Math.round((Math.sin(t * 1.3) + 1) * 3);
      for (let q = 0; q < depth; q++) {
        c.fillStyle = rgba(s.signal, 0.6);
        c.fillRect(x - 28 + q * 8, y + 24, 5, 8);
      }
    }
  });
};

/* Cloud: an infrastructure grid that scales out and back as load changes. */
const cloud: Scene = (c, w, h, t, s) => {
  const cols = 7;
  const rows = 4;
  const load = (Math.sin(t * 0.5) + 1) / 2;
  const active = 6 + Math.round(load * 18);
  const cell = Math.min(w / (cols + 2), h / (rows + 2));
  const ox = (w - cell * (cols - 1)) / 2;
  const oy = (h - cell * (rows - 1)) / 2;
  let k = 0;
  for (let r = 0; r < rows; r++)
    for (let q = 0; q < cols; q++) {
      const x = ox + q * cell;
      const y = oy + r * cell;
      const on = k++ < active;
      if (q < cols - 1) {
        c.strokeStyle = rgba(s.ink, on ? 0.18 : 0.06);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + cell, y);
        c.stroke();
      }
      if (r < rows - 1) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x, y + cell);
        c.stroke();
      }
      const size = cell * 0.36;
      c.strokeStyle = rgba(on ? s.signal : s.ink, on ? 0.8 : 0.18);
      c.fillStyle = rgba(on ? s.signal : s.ink, on ? 0.12 : 0.02);
      c.beginPath();
      c.rect(x - size / 2, y - size / 2, size, size);
      c.fill();
      c.stroke();
      if (on && Math.sin(t * 3 + k * 1.7) > 0.7) {
        c.fillStyle = rgba(s.signal, 0.95);
        c.fillRect(x - 2, y - 2, 4, 4);
      }
    }
  c.fillStyle = rgba(s.ink, 0.7);
  c.font = `500 11px ${getComputedStyle(document.documentElement).getPropertyValue('--font-mono')}`;
  c.textAlign = 'start';
  c.fillText(`instances ${active}/${cols * rows}  load ${Math.round(load * 100)}%`, 16, 24);
};

/* Design & 3D: an icosahedron in wireframe, turned by time and by the pointer. */
const ICO = (() => {
  const p = (1 + Math.sqrt(5)) / 2;
  const v = [
    [-1, p, 0],
    [1, p, 0],
    [-1, -p, 0],
    [1, -p, 0],
    [0, -1, p],
    [0, 1, p],
    [0, -1, -p],
    [0, 1, -p],
    [p, 0, -1],
    [p, 0, 1],
    [-p, 0, -1],
    [-p, 0, 1],
  ];
  const e: [number, number][] = [];
  for (let i = 0; i < v.length; i++)
    for (let j = i + 1; j < v.length; j++) {
      const d = Math.hypot(v[i]![0]! - v[j]![0]!, v[i]![1]! - v[j]![1]!, v[i]![2]! - v[j]![2]!);
      if (Math.abs(d - 2) < 0.01) e.push([i, j]);
    }
  return { v, e };
})();
const design: Scene = (c, w, h, t, s) => {
  const ay = t * 0.35 + s.drag.x * 3;
  const ax = 0.4 + Math.sin(t * 0.2) * 0.2 + s.drag.y * 3;
  const r = Math.min(w, h) * 0.2;
  const pts = ICO.v.map(([x, y, z]) => {
    const x1 = x! * Math.cos(ay) - z! * Math.sin(ay);
    const z1 = x! * Math.sin(ay) + z! * Math.cos(ay);
    const y1 = y! * Math.cos(ax) - z1 * Math.sin(ax);
    const z2 = y! * Math.sin(ax) + z1 * Math.cos(ax);
    const f = 4 / (4 + z2);
    return [w / 2 + x1 * r * f, h / 2 + y1 * r * f, z2] as const;
  });
  ICO.e.forEach(([a, b]) => {
    const z = (pts[a]![2] + pts[b]![2]) / 2;
    c.strokeStyle = rgba(z < 0 ? s.signal : s.ink, z < 0 ? 0.85 : 0.22);
    c.lineWidth = z < 0 ? 1.4 : 1;
    c.beginPath();
    c.moveTo(pts[a]![0], pts[a]![1]);
    c.lineTo(pts[b]![0], pts[b]![1]);
    c.stroke();
  });
  pts.forEach(([x, y, z]) => {
    c.fillStyle = rgba(z < 0 ? s.signal : s.ink, z < 0 ? 1 : 0.4);
    c.fillRect(x - 2, y - 2, 4, 4);
  });
  // orbit ring
  c.strokeStyle = rgba(s.ink, 0.12);
  c.beginPath();
  c.ellipse(w / 2, h / 2, r * 1.9, r * 0.5, 0, 0, Math.PI * 2);
  c.stroke();
};

const SCENES: Record<string, Scene> = { web, mobile, ai, backend, cloud, design };

export function mount(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-service-stage]');
  if (!canvas) return;
  const state: State = { ink: cssRgb('--canvas-ink'), signal: cssRgb('--canvas-signal'), drag: { x: 0, y: 0 } };
  let current = 'web';
  let previous = 'web';
  let fade = 1;
  let time = 0;
  const reduced = prefersReducedMotion();
  const loop = new CanvasLoop(
    canvas,
    (dt) => {
      time += dt;
      fade = Math.min(1, fade + dt * 2.2);
      render();
    },
    () => render(),
  );
  const render = () => {
    const c = loop.ctx;
    if (!c) return;
    c.clearRect(0, 0, loop.w, loop.h);
    if (fade < 1) {
      c.globalAlpha = 1 - fade;
      SCENES[previous]!(c, loop.w, loop.h, time, state);
    }
    c.globalAlpha = fade;
    c.save();
    SCENES[current]!(c, loop.w, loop.h, time + (reduced ? 2.5 : 0), state);
    c.restore();
    c.globalAlpha = 1;
  };
  root.addEventListener('evo:service', (e) => {
    previous = current;
    current = (e as CustomEvent<string>).detail;
    fade = reduced ? 1 : 0;
    if (reduced) render();
  });
  window.addEventListener('evo:theme', () => {
    state.ink = cssRgb('--canvas-ink');
    state.signal = cssRgb('--canvas-signal');
    render();
  });
  let dragging: { x: number; y: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => {
    dragging = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    state.drag.x += (e.clientX - dragging.x) / 400;
    state.drag.y += (e.clientY - dragging.y) / 400;
    dragging = { x: e.clientX, y: e.clientY };
    if (reduced) render();
  });
  canvas.addEventListener('pointerup', () => (dragging = null));
  if (reduced) render();
  else loop.start();
}
