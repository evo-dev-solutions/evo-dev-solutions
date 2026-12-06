// Verlet cloth: point masses joined by distance constraints, pinned along the top edge.
// Drag to pull; double-click (or long-press) to cut the constraints under the pointer.
import type { Colors, Experiment } from '../lab';

interface P {
  x: number;
  y: number;
  ox: number;
  oy: number;
  pinned: boolean;
}
interface S {
  a: number;
  b: number;
  len: number;
  on: boolean;
}

export function create(colors: Colors): Experiment {
  let pts: P[] = [];
  let sticks: S[] = [];
  let grab: number | null = null;
  let mouse = { x: 0, y: 0 };
  const cut = (x: number, y: number) => {
    for (const s of sticks) {
      if (!s.on) continue;
      const a = pts[s.a]!;
      const b = pts[s.b]!;
      const mx = (a.x + b.x) / 2 - x;
      const my = (a.y + b.y) / 2 - y;
      if (mx * mx + my * my < 260) s.on = false;
    }
  };
  return {
    reset(w, h) {
      const cols = Math.max(14, Math.round(w / 22));
      const rows = Math.max(10, Math.round(h / 26));
      const sp = Math.min((w * 0.8) / (cols - 1), (h * 0.7) / (rows - 1));
      const ox = (w - sp * (cols - 1)) / 2;
      const oy = h * 0.1;
      pts = [];
      sticks = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = ox + c * sp;
          const y = oy + r * sp;
          pts.push({ x, y, ox: x, oy: y, pinned: r === 0 && c % 3 === 0 });
          const i = r * cols + c;
          if (c > 0) sticks.push({ a: i - 1, b: i, len: sp, on: true });
          if (r > 0) sticks.push({ a: i - cols, b: i, len: sp, on: true });
        }
    },
    pointer(x, y, kind) {
      mouse = { x, y };
      if (kind === 'double') {
        cut(x, y);
        grab = null;
        return;
      }
      if (kind === 'down') {
        let best = 900;
        grab = null;
        pts.forEach((p, i) => {
          const d = (p.x - x) ** 2 + (p.y - y) ** 2;
          if (d < best) {
            best = d;
            grab = i;
          }
        });
      }
      if (kind === 'up') grab = null;
    },
    frame(c, w, h, dt) {
      const g = 900;
      const step = Math.min(dt, 1 / 30);
      for (const p of pts) {
        if (p.pinned) continue;
        const vx = (p.x - p.ox) * 0.992;
        const vy = (p.y - p.oy) * 0.992;
        p.ox = p.x;
        p.oy = p.y;
        p.x += vx;
        p.y += vy + g * step * step;
      }
      if (grab !== null) {
        const p = pts[grab]!;
        p.x += (mouse.x - p.x) * 0.5;
        p.y += (mouse.y - p.y) * 0.5;
      }
      for (let k = 0; k < 4; k++) {
        for (const s of sticks) {
          if (!s.on) continue;
          const a = pts[s.a]!;
          const b = pts[s.b]!;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d > s.len * 6) {
            s.on = false; // over-stretched: it tears
            continue;
          }
          const diff = ((d - s.len) / d) * 0.5;
          if (!a.pinned) {
            a.x += dx * diff;
            a.y += dy * diff;
          }
          if (!b.pinned) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          }
        }
        for (const p of pts) {
          p.x = Math.min(w, Math.max(0, p.x));
          p.y = Math.min(h, Math.max(0, p.y));
        }
      }
      c.clearRect(0, 0, w, h);
      c.lineWidth = 1;
      c.beginPath();
      for (const s of sticks) {
        if (!s.on) continue;
        const a = pts[s.a]!;
        const b = pts[s.b]!;
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
      }
      c.strokeStyle = `rgba(${colors.ink}, 0.42)`;
      c.stroke();
      c.fillStyle = `rgba(${colors.signal}, 1)`;
      for (const p of pts) if (p.pinned) c.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
      if (grab !== null) {
        const p = pts[grab]!;
        c.beginPath();
        c.arc(p.x, p.y, 7, 0, Math.PI * 2);
        c.strokeStyle = `rgba(${colors.signal}, 0.9)`;
        c.stroke();
      }
    },
  };
}
