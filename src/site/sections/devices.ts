import { ORIGIN } from '../../content/studio';
import { html } from '../html';

const HOST = new URL(ORIGIN).host;

/** A desktop screenshot in a browser frame, with the phone capture overlapping it. Tilts with the pointer. */
export const devices = (slug: string, name: string, eager = false) => html`
  <div class="devices" data-tilt>
    <div class="devices__browser">
      <div class="devices__bar" aria-hidden="true"><span class="devices__url">${HOST}/${slug}/</span></div>
      <img src="/shots/${slug}-desktop-640.webp" srcset="/shots/${slug}-desktop-640.webp 640w, /shots/${slug}-desktop.webp 1280w"
        sizes="(min-width: 1100px) 50vw, 92vw" width="1280" height="800" alt="${name}, desktop" loading="${eager ? 'eager' : 'lazy'}" decoding="async" />
    </div>
    <div class="devices__phone">
      <img src="/shots/${slug}-mobile.webp" width="780" height="1688" alt="${name}, mobile" loading="lazy" decoding="async" />
    </div>
  </div>
`;
