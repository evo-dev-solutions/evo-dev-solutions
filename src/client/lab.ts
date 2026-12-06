// The Lab: each experiment is its own chunk, imported only when the visitor presses Run.
import { CanvasLoop, cssRgb, prefersReducedMotion } from './util';

export interface Experiment {
  /** Advances and draws one frame. */
  frame(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number): void;
  reset(w: number, h: number): void;
  pointer?(x: number, y: number, kind: 'down' | 'move' | 'up' | 'double'): void;
  resize?(w: number, h: number): void;
}
export interface Colors {
  ink: string;
  signal: string;
}

const loaders: Record<string, () => Promise<{ create: (c: Colors) => Experiment }>> = {
  flow: () => import('./lab/flow'),
  cloth: () => import('./lab/cloth'),
  path: () => import('./lab/path'),
  flock: () => import('./lab/flock'),
};

export function prepare(el: HTMLElement) {
  const id = el.dataset.experiment!;
  const run = el.querySelector<HTMLButtonElement>('[data-run]')!;
  const canvas = el.querySelector<HTMLCanvasElement>('canvas')!;
  const controls = el.querySelector<HTMLElement>('[data-controls]')!;
  const toggle = el.querySelector<HTMLButtonElement>('[data-toggle]')!;
  const reset = el.querySelector<HTMLButtonElement>('[data-reset]')!;
  const label = (k: string) => el.dataset[`label${k}`] ?? '';

  run.addEventListener('click', async () => {
    run.disabled = true;
    run.querySelector('span')!.textContent = label('Loading');
    if (!canvas.getContext('2d')) {
      run.querySelector('span')!.textContent = label('Unsupported');
      return;
    }
    const mod = await loaders[id]!();
    const colors: Colors = { ink: cssRgb('--canvas-ink'), signal: cssRgb('--canvas-signal') };
    const exp = mod.create(colors);
    const loop = new CanvasLoop(
      canvas,
      (dt) => exp.frame(loop.ctx!, loop.w, loop.h, dt),
      () => exp.resize?.(loop.w, loop.h),
    );
    exp.reset(loop.w, loop.h);
    el.setAttribute('data-started', '');
    controls.hidden = false;
    // Reduced motion: the experiment still runs, but only while the visitor interacts with it.
    const reduced = prefersReducedMotion();
    const setRunning = (on: boolean) => {
      if (on) loop.start();
      else loop.stop();
      el.toggleAttribute('data-running', on);
      toggle.querySelector('span')!.textContent = on ? label('Pause') : label('Resume');
      toggle.setAttribute('aria-pressed', String(!on));
    };
    setRunning(!reduced);
    if (reduced) exp.frame(loop.ctx!, loop.w, loop.h, 0);
    toggle.addEventListener('click', () => setRunning(!loop.running));
    reset.addEventListener('click', () => {
      exp.reset(loop.w, loop.h);
      exp.frame(loop.ctx!, loop.w, loop.h, 0);
    });
    window.addEventListener('evo:theme', () => {
      colors.ink = cssRgb('--canvas-ink');
      colors.signal = cssRgb('--canvas-signal');
    });
    const at = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };
    let pressTimer = 0;
    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      exp.pointer?.(...at(e), 'down');
      if (e.pointerType !== 'mouse') pressTimer = window.setTimeout(() => exp.pointer?.(...at(e), 'double'), 550);
      if (reduced && !loop.running) setRunning(true);
    });
    canvas.addEventListener('pointermove', (e) => {
      clearTimeout(pressTimer);
      exp.pointer?.(...at(e), 'move');
    });
    canvas.addEventListener('pointerup', (e) => {
      clearTimeout(pressTimer);
      exp.pointer?.(...at(e), 'up');
    });
    canvas.addEventListener('pointerleave', (e) => exp.pointer?.(...at(e), 'up'));
    canvas.addEventListener('dblclick', (e) => {
      const r = canvas.getBoundingClientRect();
      exp.pointer?.(e.clientX - r.left, e.clientY - r.top, 'double');
    });
    toggle.focus();
  });
}
