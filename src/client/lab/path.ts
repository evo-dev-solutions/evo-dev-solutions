// A* pathfinding on a grid. Draw walls with the pointer; the search replays step by step after each change.
import type { Colors, Experiment } from '../lab';

export function create(colors: Colors): Experiment {
  let cols = 0;
  let rows = 0;
  let cell = 16;
  let walls = new Uint8Array(0);
  let start = 0;
  let goal = 0;
  let painting: 0 | 1 | null = null;
  // Search state, advanced a few nodes per frame so the visitor sees it think.
  let open: number[] = [];
  let g = new Float32Array(0);
  let came = new Int32Array(0);
  let closed = new Uint8Array(0);
  let path: number[] = [];
  let done = false;

  const h = (i: number) => {
    const dx = Math.abs((i % cols) - (goal % cols));
    const dy = Math.abs(Math.floor(i / cols) - Math.floor(goal / cols));
    return dx + dy + (Math.SQRT2 - 2) * Math.min(dx, dy); // octile distance
  };
  const restart = () => {
    const n = cols * rows;
    g = new Float32Array(n).fill(Infinity);
    came = new Int32Array(n).fill(-1);
    closed = new Uint8Array(n);
    g[start] = 0;
    open = [start];
    path = [];
    done = false;
  };
  const stepSearch = () => {
    if (done || !open.length) {
      done = true;
      return;
    }
    let bi = 0;
    for (let k = 1; k < open.length; k++) if (g[open[k]!]! + h(open[k]!) < g[open[bi]!]! + h(open[bi]!)) bi = k;
    const cur = open.splice(bi, 1)[0]!;
    if (cur === goal) {
      done = true;
      for (let c = goal; c !== -1; c = came[c]!) path.push(c);
      return;
    }
    closed[cur] = 1;
    const cx = cur % cols;
    const cy = Math.floor(cur / cols);
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
        const ni = ny * cols + nx;
        if (walls[ni] || closed[ni]) continue;
        if (dx && dy && (walls[cy * cols + nx] || walls[ny * cols + cx])) continue; // no corner cutting
        const cost = g[cur]! + (dx && dy ? Math.SQRT2 : 1);
        if (cost < g[ni]!) {
          g[ni] = cost;
          came[ni] = cur;
          if (!open.includes(ni)) open.push(ni);
        }
      }
  };
  const indexAt = (x: number, y: number) => {
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    return cx >= 0 && cy >= 0 && cx < cols && cy < rows ? cy * cols + cx : -1;
  };
  return {
    reset(w, hh) {
      cell = Math.max(12, Math.round(Math.min(w, hh) / 26));
      cols = Math.floor(w / cell);
      rows = Math.floor(hh / cell);
      walls = new Uint8Array(cols * rows);
      start = Math.floor(rows / 2) * cols + 2;
      goal = Math.floor(rows / 2) * cols + cols - 3;
      // A starting wall so the first search already has to go around something.
      const x = Math.floor(cols / 2);
      for (let y = Math.floor(rows * 0.18); y < Math.floor(rows * 0.82); y++) walls[y * cols + x] = 1;
      restart();
    },
    pointer(x, y, kind) {
      const i = indexAt(x, y);
      if (kind === 'down' && i >= 0 && i !== start && i !== goal) painting = walls[i] ? 0 : 1;
      if (kind === 'up') painting = null;
      if (painting !== null && i >= 0 && i !== start && i !== goal && walls[i] !== painting) {
        walls[i] = painting;
        restart();
      }
    },
    frame(c, w, hh, dt) {
      for (let k = 0; k < Math.max(1, Math.round(dt * 600)); k++) stepSearch();
      c.clearRect(0, 0, w, hh);
      for (let i = 0; i < cols * rows; i++) {
        const x = (i % cols) * cell;
        const y = Math.floor(i / cols) * cell;
        if (walls[i]) {
          c.fillStyle = `rgba(${colors.ink}, 0.7)`;
          c.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        } else if (closed[i]) {
          c.fillStyle = `rgba(${colors.signal}, 0.1)`;
          c.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        } else {
          c.fillStyle = `rgba(${colors.ink}, 0.06)`;
          c.fillRect(x + cell / 2 - 1, y + cell / 2 - 1, 2, 2);
        }
      }
      c.fillStyle = `rgba(${colors.signal}, 0.3)`;
      for (const i of open) c.fillRect((i % cols) * cell + 2, Math.floor(i / cols) * cell + 2, cell - 4, cell - 4);
      if (path.length) {
        c.strokeStyle = `rgba(${colors.signal}, 1)`;
        c.lineWidth = 2.5;
        c.lineJoin = 'round';
        c.beginPath();
        path.forEach((i, k) => {
          const x = (i % cols) * cell + cell / 2;
          const y = Math.floor(i / cols) * cell + cell / 2;
          if (k) c.lineTo(x, y);
          else c.moveTo(x, y);
        });
        c.stroke();
      }
      for (const [i, label] of [
        [start, 'A'],
        [goal, 'B'],
      ] as const) {
        const x = (i % cols) * cell;
        const y = Math.floor(i / cols) * cell;
        c.fillStyle = `rgba(${colors.signal}, 1)`;
        c.fillRect(x, y, cell, cell);
        c.fillStyle = `rgba(${colors.ink === '18, 19, 22' ? '255, 255, 255' : '5, 32, 25'}, 1)`;
        c.font = `600 ${Math.round(cell * 0.6)}px system-ui, sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(label, x + cell / 2, y + cell / 2 + 1);
      }
    },
  };
}
