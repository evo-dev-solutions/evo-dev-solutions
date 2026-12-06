// Flow field: particles advected by a curl-noise field; the pointer adds a vortex.
import type { Colors, Experiment } from '../lab';

// Value noise with smooth interpolation (deterministic).
const perm = (() => {
  const p = Array.from({ length: 256 }, (_, i) => i);
  let s = 1337;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j]!, p[i]!];
  }
  return [...p, ...p];
})();
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const grad = (h: number, x: number, y: number) => (h & 1 ? -x : x) + (h & 2 ? -y : y);
function noise(x: number, y: number) {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  x -= Math.floor(x);
  y -= Math.floor(y);
  const u = fade(x);
  const v = fade(y);
  const a = perm[X]! + Y;
  const b = perm[X + 1]! + Y;
  const l1 = grad(perm[a]!, x, y) + u * (grad(perm[b]!, x - 1, y) - grad(perm[a]!, x, y));
  const l2 = grad(perm[a + 1]!, x, y - 1) + u * (grad(perm[b + 1]!, x - 1, y - 1) - grad(perm[a + 1]!, x, y - 1));
  return l1 + v * (l2 - l1);
}

export function create(colors: Colors): Experiment {
  const N = 2400;
  const px = new Float32Array(N);
  const py = new Float32Array(N);
  const life = new Float32Array(N);
  let t = 0;
  let mx = -1e9;
  let my = -1e9;
  let W = 1;
  let H = 1;
  const spawn = (i: number) => {
    px[i] = Math.random() * W;
    py[i] = Math.random() * H;
    life[i] = 2 + Math.random() * 6;
  };
  return {
    reset(w, h) {
      W = w;
      H = h;
      for (let i = 0; i < N; i++) spawn(i);
    },
    resize(w, h) {
      W = w;
      H = h;
    },
    pointer(x, y, kind) {
      if (kind === 'up') {
        mx = my = -1e9;
      } else {
        mx = x;
        my = y;
      }
    },
    frame(c, w, h, dt) {
      t += dt;
      // Trails: fade the previous frame instead of clearing it.
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = 'rgba(0,0,0,0.08)';
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'source-over';
      const sc = 0.0028;
      const e = 0.01;
      for (let i = 0; i < N; i++) {
        const x = px[i]!;
        const y = py[i]!;
        // Curl of the noise field: divergence-free flow (no sinks, no clumping).
        const n1 = noise(x * sc, (y + e / sc) * sc + t * 0.05);
        const n2 = noise(x * sc, (y - e / sc) * sc + t * 0.05);
        const n3 = noise((x + e / sc) * sc, y * sc + t * 0.05);
        const n4 = noise((x - e / sc) * sc, y * sc + t * 0.05);
        let vx = (n1 - n2) / (2 * e);
        let vy = -(n3 - n4) / (2 * e);
        const dx = x - mx;
        const dy = y - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < 22000) {
          const f = (1 - d2 / 22000) * 3;
          vx += (-dy / Math.sqrt(d2 + 1)) * f;
          vy += (dx / Math.sqrt(d2 + 1)) * f;
        }
        const nx = x + vx * 40 * dt;
        const ny = y + vy * 40 * dt;
        c.strokeStyle = i % 9 === 0 ? `rgba(${colors.signal}, 0.7)` : `rgba(${colors.ink}, 0.32)`;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(nx, ny);
        c.stroke();
        px[i] = nx;
        py[i] = ny;
        life[i]! -= dt;
        if (life[i]! < 0 || nx < 0 || ny < 0 || nx > w || ny > h) spawn(i);
      }
    },
  };
}
