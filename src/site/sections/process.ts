import type { Ctx } from '../context';
import { emphasis, html, raw } from '../html';

// A schematic that builds up as the visitor reads the eight steps: each <g data-layer> is switched on with its step.
const SCHEMATIC = raw(`
<svg class="schematic" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
  <g class="schematic__frame"><rect x="20" y="20" width="360" height="360"/><path d="M20 60h360M60 20v360"/></g>
  <g data-layer="0" class="layer">
    ${Array.from({ length: 22 }, (_, i) => `<circle cx="${80 + ((i * 71) % 280)}" cy="${84 + ((i * 113) % 270)}" r="3"/>`).join('')}
  </g>
  <g data-layer="1" class="layer">
    <circle cx="140" cy="150" r="46" class="hollow"/><circle cx="270" cy="160" r="38" class="hollow"/><circle cx="200" cy="280" r="52" class="hollow"/>
  </g>
  <g data-layer="2" class="layer">
    <rect x="96" y="104" width="96" height="64" class="hollow"/><rect x="212" y="104" width="96" height="64" class="hollow"/>
    <rect x="96" y="184" width="212" height="40" class="hollow"/><path d="M108 120h40M108 132h60M224 120h48"/>
  </g>
  <g data-layer="3" class="layer">
    <path d="M144 168v16M260 168v16M202 224v40"/><circle cx="202" cy="290" r="22" class="hollow"/><path d="M180 290h-60M224 290h60"/>
    <circle cx="112" cy="290" r="8"/><circle cx="292" cy="290" r="8"/>
  </g>
  <g data-layer="4" class="layer code">
    <path d="M108 144h56M108 154h32M224 132h64M224 144h40M224 154h52M108 198h120M108 210h80"/>
  </g>
  <g data-layer="5" class="layer ok">
    <path d="M168 120l6 6 12-12M284 120l6 6 12-12M282 200l6 6 12-12"/>
  </g>
  <g data-layer="6" class="layer">
    <path d="M202 312v34M190 334l12 12 12-12" /><rect x="150" y="346" width="104" height="18" class="hollow"/>
  </g>
  <g data-layer="7" class="layer pulse-ring">
    <circle cx="202" cy="200" r="150" class="hollow dashed"/>
  </g>
</svg>`);

export const process = (c: Ctx) => {
  const t = c.dict.process;
  return html`
    <section class="section process" id="process" aria-labelledby="process-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="process-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>
        <div class="process__layout" data-process>
          <div class="process__visual">${SCHEMATIC}<div class="process__rail" aria-hidden="true"><span data-rail></span></div></div>
          <ol class="process__steps" role="list">
            ${t.steps.map(
              (s, i) => html`<li class="step" data-step="${i}">
                <span class="step__num mono-label">${String(i + 1).padStart(2, '0')}</span>
                <h3 class="step__title">${s.title}</h3>
                <p class="step__value">${s.value}</p>
                <p class="step__deliverables mono-label">${s.deliverables}</p>
              </li>`,
            )}
          </ol>
        </div>
      </div>
    </section>
  `;
};
