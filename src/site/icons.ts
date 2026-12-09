// Inline SVG icons (decorative: always aria-hidden). Drawn on a 24-unit grid with a 1.5 stroke.
import { raw } from './html';

const svg = (d: string, cls = 'icon') =>
  raw(`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`);

export const icons = {
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowLeft: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  external: svg('<path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"/>'),
  github: svg(
    '<path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.4c0 4.6 2.8 5.6 5.5 6a3 3 0 0 0-.8 2.2V21"/>',
  ),
  globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'icon icon--sun'),
  moon: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>', 'icon icon--moon'),
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  play: svg('<path d="M8 5v14l11-7z"/>'),
  pause: svg('<path d="M8 5v14M16 5v14"/>'),
  reset: svg('<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5"/>'),
};

/** The official logo (docs/brand-logo-validated-2026-12-09.jpg): the italic ED, "EvoDev Solutions" and the slogan, as
 * supplied by the company. Shown on a white plate so its colours stay exactly as validated, in both themes. */
export const logo = raw(
  `<img class="logo" src="/brand/logo-on-dark.png" width="1898" height="912" alt="EvoDev Solutions" decoding="async" />`,
);

/** The ED monogram alone, from the same official artwork, on a white plate. */
export const logoMark = raw(
  `<img class="logo logo-mark" src="/brand/mark-on-dark.png" width="944" height="506" alt="" decoding="async" aria-hidden="true" />`,
);
