// Process: the step nearest the middle of the screen is "current"; the schematic gains one layer per step
// and the rail fills with progress through the list.
export function mount(root: HTMLElement) {
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const layers = [...root.querySelectorAll<SVGGElement>('[data-layer]')];
  const rail = root.querySelector<HTMLElement>('[data-rail]');
  let current = -1;
  const set = (i: number) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => {
      s.classList.toggle('is-current', k === i);
      s.classList.toggle('is-done', k < i);
    });
    layers.forEach((l, k) => {
      l.classList.toggle('is-on', k <= i);
      l.classList.toggle('is-current', k === i);
    });
  };
  const update = () => {
    const mid = window.innerHeight * 0.5;
    let best = 0;
    let bestD = Infinity;
    steps.forEach((s, k) => {
      const r = s.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) {
        bestD = d;
        best = k;
      }
    });
    const first = steps[0]!.getBoundingClientRect();
    const last = steps[steps.length - 1]!.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (mid - first.top) / (last.bottom - first.top)));
    rail?.style.setProperty('--progress', progress.toFixed(3));
    set(best);
  };
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    },
    { passive: true },
  );
  update();
}
