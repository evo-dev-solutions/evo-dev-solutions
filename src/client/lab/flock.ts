// Flocking (boids): separation, alignment and cohesion, with a spatial grid so each boid only looks at neighbours.
import type { Colors, Experiment } from '../lab';

export function create(colors: Colors): Experiment {
  const N = 360;
  const x = new Float32Array(N);
  const y = new Float32Array(N);
  const vx = new Float32Array(N);
  const vy = new Float32Array(N);
  let target: { x: number; y: number } | null = null;
  const R = 34;
  return {
    reset(w, h) {
      for (let i = 0; i < N; i++) {
        x[i] = Math.random() * w;
        y[i] = Math.random() * h;
        const a = Math.random() * Math.PI * 2;
        vx[i] = Math.cos(a) * 60;
        vy[i] = Math.sin(a) * 60;
      }
    },
    pointer(px, py, kind) {
      target = kind === 'up' ? null : { x: px, y: py };
    },
    frame(c, w, h, dt) {
      const cols = Math.ceil(w / R);
      const rows = Math.ceil(h / R);
      const grid: number[][] = Array.from({ length: cols * rows }, () => []);
      for (let i = 0; i < N; i++)
        grid[Math.min(rows - 1, Math.max(0, Math.floor(y[i]! / R))) * cols + Math.min(cols - 1, Math.max(0, Math.floor(x[i]! / R)))]!.push(i);
      for (let i = 0; i < N; i++) {
        let sx = 0,
          sy = 0,
          ax = 0,
          ay = 0,
          cx = 0,
          cy = 0,
          n = 0;
        const gx = Math.floor(x[i]! / R);
        const gy = Math.floor(y[i]! / R);
        for (let oy = -1; oy <= 1; oy++)
          for (let ox = -1; ox <= 1; ox++) {
            const cell = grid[(gy + oy) * cols + (gx + ox)];
            if (!cell || gx + ox < 0 || gx + ox >= cols) continue;
            for (const j of cell) {
              if (j === i) continue;
              const dx = x[j]! - x[i]!;
              const dy = y[j]! - y[i]!;
              const d2 = dx * dx + dy * dy;
              if (d2 > R * R) continue;
              n++;
              ax += vx[j]!;
              ay += vy[j]!;
              cx += dx;
              cy += dy;
              if (d2 < 140) {
                sx -= (dx / (d2 + 1)) * 40;
                sy -= (dy / (d2 + 1)) * 40;
              }
            }
          }
        let fx = sx * 6;
        let fy = sy * 6;
        if (n) {
          fx += (ax / n - vx[i]!) * 1.6 + (cx / n) * 1.1;
          fy += (ay / n - vy[i]!) * 1.6 + (cy / n) * 1.1;
        }
        if (target) {
          fx += (target.x - x[i]!) * 0.9;
          fy += (target.y - y[i]!) * 0.9;
        }
        vx[i]! += fx * dt;
        vy[i]! += fy * dt;
        const sp = Math.hypot(vx[i]!, vy[i]!);
        const max = 120;
        const min = 50;
        const k = sp > max ? max / sp : sp < min ? min / (sp || 1) : 1;
        vx[i]! *= k;
        vy[i]! *= k;
        x[i]! += vx[i]! * dt;
        y[i]! += vy[i]! * dt;
        if (x[i]! < 0) x[i]! += w;
        if (x[i]! > w) x[i]! -= w;
        if (y[i]! < 0) y[i]! += h;
        if (y[i]! > h) y[i]! -= h;
      }
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < N; i++) {
        const a = Math.atan2(vy[i]!, vx[i]!);
        c.save();
        c.translate(x[i]!, y[i]!);
        c.rotate(a);
        c.fillStyle = i % 12 === 0 ? `rgba(${colors.signal}, 1)` : `rgba(${colors.ink}, 0.6)`;
        c.beginPath();
        c.moveTo(6, 0);
        c.lineTo(-4, 3);
        c.lineTo(-4, -3);
        c.closePath();
        c.fill();
        c.restore();
      }
    },
  };
}
