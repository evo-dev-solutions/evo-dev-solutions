export const qs = <T extends Element = Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
export const qsa = <T extends Element = Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `fn` once, when `el` comes within `margin` of the viewport. */
export const onVisible = (el: Element, fn: () => void, margin = '0px') => {
  if (!('IntersectionObserver' in window)) return fn();
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { rootMargin: margin },
  );
  io.observe(el);
};

/** Reads a theme colour as "r, g, b" from a CSS custom property (canvas drawing follows the theme). */
export const cssRgb = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '237, 235, 230';

/**
 * Animation loop for a canvas: sizes it to its box (capped device pixel ratio), pauses when the canvas is off
 * screen or the tab is hidden, and reports frame time so callers can lower their quality on slow devices.
 */
export class CanvasLoop {
  readonly ctx: CanvasRenderingContext2D | null;
  w = 0;
  h = 0;
  dpr = 1;
  running = false;
  private visible = true;
  private raf = 0;
  private last = 0;
  private io: IntersectionObserver;
  private ro: ResizeObserver;

  constructor(
    readonly canvas: HTMLCanvasElement,
    private frame: (dt: number, t: number) => void,
    private onResize?: () => void,
    maxDpr = 2,
  ) {
    this.ctx = canvas.getContext('2d');
    this.dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver((e) => {
      this.visible = e.some((x) => x.isIntersecting);
      this.schedule();
    });
    this.io.observe(canvas);
    document.addEventListener('visibilitychange', this.onVisibility);
    // Size the canvas now, but let the caller finish its own setup before the resize callback runs
    // (the ResizeObserver also fires once on observe, which covers that first call).
    this.measure();
  }

  private onVisibility = () => this.schedule();

  resize() {
    this.measure();
    this.onResize?.();
  }

  private measure() {
    const r = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx?.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  start() {
    this.running = true;
    this.schedule();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private schedule() {
    const should = this.running && this.visible && !document.hidden;
    if (should && !this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    } else if (!should && this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  private tick = (t: number) => {
    const dt = Math.min(0.05, (t - this.last) / 1000);
    this.last = t;
    this.frame(dt, t / 1000);
    this.raf = this.running && this.visible && !document.hidden ? requestAnimationFrame(this.tick) : 0;
  };

  destroy() {
    this.stop();
    this.io.disconnect();
    this.ro.disconnect();
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}

/** SMIL ignores display:none and keeps repainting, so it is paused unless its host is on screen, its panel is
 *  the active one and motion is welcome. */
export const syncSmil = (host: Element) => {
  const on = host.hasAttribute('data-shown') && !prefersReducedMotion();
  host.querySelectorAll<SVGSVGElement>('svg').forEach((svg) => {
    if (on && !svg.closest('[data-inactive]')) svg.unpauseAnimations();
    else svg.pauseAnimations();
  });
};
