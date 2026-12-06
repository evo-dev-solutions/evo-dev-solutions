// Capability explorer: WAI-ARIA tabs (arrow keys, Home/End); the selected capability's illustration is shown.
import { syncSmil } from './util';
export function tabs(root: HTMLElement) {
  const list = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const label = root.querySelector('[data-stage-label]');
  const select = (tab: HTMLButtonElement, focus = false) => {
    for (const t of list) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')!)?.toggleAttribute('data-inactive', !on);
    }
    if (focus) tab.focus();
    const n = list.indexOf(tab) + 1;
    if (label) label.textContent = `FIG. ${String(n).padStart(2, '0')} — ${tab.querySelector('.explorer__name')?.textContent ?? ''}`;
    root.querySelectorAll<HTMLElement>('[data-art]').forEach((a) => a.toggleAttribute('data-inactive', a.dataset.art !== tab.dataset.service));
    root.querySelectorAll('[data-art-stage], [data-art-host]').forEach(syncSmil);
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  list.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const vertical = window.matchMedia('(min-width: 901px)').matches;
      const prevKeys = vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft', 'ArrowUp'];
      const nextKeys = vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight', 'ArrowDown'];
      const rtl = document.documentElement.dir === 'rtl' && !vertical;
      let j = -1;
      if (nextKeys.includes(e.key)) j = rtl ? i - 1 : i + 1;
      else if (prevKeys.includes(e.key)) j = rtl ? i + 1 : i - 1;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = list.length - 1;
      if (j === -1) return;
      e.preventDefault();
      select(list[(j + list.length) % list.length]!, true);
    });
  });
}
