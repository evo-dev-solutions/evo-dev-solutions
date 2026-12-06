// Illustrations, written as SVG at build time. One drawing per capability, one per featured project and one emblem
// per kind of work. They are themed by CSS classes (see 55-art.css), animated with CSS and SMIL only (no script,
// so the strict Content Security Policy holds) and still under prefers-reduced-motion.
//
// Class vocabulary: ln (hairline), ln2 (strong line), sig (signal stroke), bg (panel fill), soft (tinted fill),
// fsig (signal fill), ink (ink fill), mute (muted fill), tx (micro label), draw (stroke drawn in when shown),
// fl1..fl3 (float), spin, pulse, blink, grow (bars), anim (SMIL elements, hidden under reduced motion).
import type { ServiceId } from '../content/types';
import type { WorkKind } from '../content/portfolio';

const f = (n: number) => Number(n.toFixed(1));
const svg = (body: string, label = '', vb = '0 0 640 420') =>
  `<svg class="art" viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

/* ---------- primitives ---------- */

const rect = (x: number, y: number, w: number, h: number, cls: string, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${cls}"/>`;
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'ln') => `<path d="M${x1} ${y1}L${x2} ${y2}" class="${cls}"/>`;
const dot = (cx: number, cy: number, r: number, cls: string) => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${cls}"/>`;
const text = (x: number, y: number, s: string, cls = 'tx', anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${s}</text>`;
/** A small dot travelling along a path, forever. */
const packet = (path: string, dur: number, begin = 0, r = 3.2, cls = 'fsig') =>
  `<circle r="${r}" class="${cls} anim"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}" rotate="auto"/></circle>`;
/** Text lines as rounded bars (a "skeleton" of content). */
const bars = (x: number, y: number, widths: number[], gap = 12, cls = 'mute', h = 5) => widths.map((w, i) => rect(x, y + i * gap, w, h, cls, h / 2)).join('');

/** A window with a title bar. */
const win = (x: number, y: number, w: number, h: number, title = '', cls = 'bg ln2') =>
  `<g>${rect(x, y, w, h, cls, 10)}${line(x, y + 26, x + w, y + 26)}${dot(x + 16, y + 13, 4, 'mute')}${dot(x + 30, y + 13, 4, 'mute')}${dot(x + 44, y + 13, 4, 'mute')}${
    title ? text(x + w / 2, y + 17, title, 'tx', 'middle') : ''
  }</g>`;

/** Phone outline: body, screen, and a camera notch (style 'island' or 'punch'). */
const phone = (x: number, y: number, w: number, h: number, style: 'island' | 'punch', inner: string) => `<g>
  ${rect(x, y, w, h, 'bg ln2', 26)}${rect(x + 8, y + 8, w - 16, h - 16, 'soft-bg', 20)}
  ${style === 'island' ? rect(x + w / 2 - 22, y + 15, 44, 11, 'ink', 6) : dot(x + w / 2, y + 20, 5, 'ink')}
  ${inner}</g>`;

/* ---------- a wireframe cube, rotated in real 3D, as SMIL keyframes ---------- */

const cubeFrames = (cx: number, cy: number, size: number, frames = 24) => {
  const V = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as const)));
  const E: [number, number][] = [];
  V.forEach((a, i) => V.forEach((b, j) => j > i && a.filter((v, k) => v !== b[k]).length === 1 && E.push([i, j])));
  const shots: string[] = [];
  for (let k = 0; k <= frames; k++) {
    const t = (k / frames) * Math.PI * 2;
    const p = V.map(([x, y, z]) => {
      const x1 = x * Math.cos(t) - z * Math.sin(t);
      const z1 = x * Math.sin(t) + z * Math.cos(t);
      const y1 = y * Math.cos(0.5) - z1 * Math.sin(0.5);
      const z2 = y * Math.sin(0.5) + z1 * Math.cos(0.5);
      const s = size / (3.4 - z2 * 0.5);
      return [cx + x1 * s * 1.6, cy + y1 * s * 1.6];
    });
    shots.push(E.map(([a, b]) => `M${f(p[a]![0]!)} ${f(p[a]![1]!)}L${f(p[b]![0]!)} ${f(p[b]![1]!)}`).join(''));
  }
  return `<path d="${shots[0]}" class="sig"><animate class="anim" attributeName="d" dur="9s" repeatCount="indefinite" values="${shots.join(';')}"/></path>`;
};

/* ---------- capability illustrations ---------- */

const web = () => {
  const chart = 'M214 300 C 250 288, 262 252, 300 258 S 352 214, 388 222 S 440 176, 478 168';
  return svg(`
  <g class="fl3">${win(150, 64, 420, 280, '', 'bg ln')}</g>
  <g class="fl1">
    ${win(96, 92, 430, 286)}
    ${rect(150, 99, 260, 13, 'mute', 6)}${text(160, 109, 'https://app.example/dashboard', 'tx')}
    ${rect(108, 130, 70, 236, 'soft', 6)}${bars(120, 146, [40, 46, 34, 44, 38], 22, 'mute')}${rect(116, 140, 54, 16, 'fsig-soft', 4)}
    ${rect(192, 130, 104, 50, 'soft', 6)}${text(204, 150, 'REVENUE')}${text(204, 170, '+18.4%', 'tx-big')}
    ${rect(306, 130, 104, 50, 'soft', 6)}${text(318, 150, 'ACTIVE')}${text(318, 170, '12,480', 'tx-big')}
    ${rect(420, 130, 94, 50, 'soft', 6)}${text(432, 150, 'P95')}${text(432, 170, '84 ms', 'tx-big')}
    ${rect(192, 192, 322, 120, 'soft', 6)}
    ${[0, 1, 2, 3].map((i) => line(204, 214 + i * 26, 502, 214 + i * 26, 'ln grid')).join('')}
    <path d="${chart} L478 304 L214 304Z" class="fsig-soft"/>
    <path d="${chart}" class="sig draw" pathLength="1"/>
    ${dot(478, 168, 4.5, 'fsig pulse')}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => rect(204 + i * 39, 356 - [18, 26, 14, 34, 22, 30, 40, 28][i]!, 22, [18, 26, 14, 34, 22, 30, 40, 28][i]!, `fsig-soft grow g${i % 4}`, 2)).join('')}
    ${line(192, 357, 514, 357)}
  </g>
  <g class="anim"><path d="M0 0 L0 17 L5 12 L9 20 L12 19 L8 11 L15 11Z" class="ink cursor"><animateMotion dur="7s" repeatCount="indefinite" path="M560 360 C 500 300, 420 260, 470 172 S 300 200, 360 150 S 520 300, 560 360"/></path></g>
  `);
};

const mobile = () => {
  const ring = (cx: number, cy: number, r: number) =>
    `${dot(cx, cy, r, 'ln')}<circle cx="${cx}" cy="${cy}" r="${r}" class="sig ring draw" pathLength="1" transform="rotate(-90 ${cx} ${cy})"/>`;
  return svg(`
  <g class="fl2" transform="rotate(-7 220 220)">
    ${phone(140, 56, 160, 320, 'island', `
      ${text(160, 104, '9:41', 'tx')}${text(282, 104, 'OFFLINE', 'tx-sig', 'end')}
      ${rect(158, 118, 124, 64, 'soft', 12)}${text(170, 140, 'LESSON 12')}${bars(170, 152, [86, 60], 11)}
      ${[0, 1, 2].map((i) => `${rect(158, 194 + i * 46, 124, 38, 'soft', 10)}${dot(176, 213 + i * 46, 8, i === 0 ? 'fsig' : 'mute')}${bars(192, 206 + i * 46, [70, 44], 10)}`).join('')}
      ${rect(158, 334, 124, 22, 'fsig', 11)}${text(220, 349, 'START', 'tx-on', 'middle')}`)}
  </g>
  <g class="fl1" transform="rotate(6 430 220)">
    ${phone(350, 70, 160, 320, 'punch', `
      ${ring(430, 170, 46)}${text(430, 166, '934', 'tx-big', 'middle')}${text(430, 184, 'OFFLINE', 'tx', 'middle')}
      <path d="M372 262 ${Array.from({ length: 22 }, (_, i) => `L${376 + i * 5.4} ${262 + Math.sin(i * 1.3) * (6 + (i % 5) * 4)}`).join(' ')}" class="sig wave draw" pathLength="1"/>
      ${rect(368, 296, 124, 40, 'soft', 10)}<path d="M380 324 c 8 -14, 14 6, 22 -6 s 12 8, 20 -4 s 10 6, 18 -2" class="ln2 draw" pathLength="1"/>
      ${rect(368, 346, 58, 22, 'soft', 11)}${rect(434, 346, 58, 22, 'fsig', 11)}`)}
  </g>
  <g class="fl3">${rect(486, 58, 120, 40, 'bg ln2', 12)}${dot(506, 78, 8, 'fsig')}${bars(522, 70, [62, 42], 10)}</g>
  <g class="fl2">${rect(40, 300, 108, 40, 'bg ln2', 12)}${text(56, 324, '5K+ INSTALLS', 'tx-sig')}</g>
  `);
};

const desktop = () => {
  const lines = ['$ ssh deploy@prod-02', 'Connected · 18 ms', '$ sftp put build.tar', '[██████████░░] 84%', '$ tunnel 5432 → db:5432', 'Tunnel open ✓'];
  return svg(`
  <g class="fl1">
    ${rect(110, 50, 420, 270, 'bg ln2', 12)}${rect(122, 62, 396, 246, 'soft-bg', 6)}
    <path d="M280 320 L270 362 L370 362 L360 320" class="ln2 bg"/>${line(240, 364, 400, 364, 'ln2')}
    ${win(132, 72, 376, 226, 'session · prod-02')}
    ${rect(132, 98, 92, 200, 'soft', 0)}${bars(144, 112, [56, 44, 62, 38, 50, 46, 58], 18, 'mute')}${rect(140, 106, 76, 17, 'fsig-soft', 4)}
    ${line(224, 98, 224, 298)}
    ${rect(232, 104, 70, 18, 'fsig', 4)}${text(267, 117, 'TERMINAL', 'tx-on', 'middle')}${rect(306, 104, 54, 18, 'soft', 4)}${text(333, 117, 'SFTP', 'tx', 'middle')}
    ${lines.map((l, i) => `<g class="type t${i}">${text(240, 146 + i * 22, l, i % 2 ? 'tx-sig' : 'tx-code')}</g>`).join('')}
    ${rect(240, 272, 8, 13, 'fsig blink', 1)}
  </g>
  <g class="fl2">${['WINDOWS', 'MACOS', 'LINUX'].map((o, i) => `${rect(548, 120 + i * 52, 78, 36, 'bg ln2', 8)}${text(587, 142 + i * 52, o, 'tx', 'middle')}`).join('')}</g>
  ${[0, 1, 2].map((i) => `<path d="M530 ${190} C 540 ${190}, 538 ${138 + i * 52}, 548 ${138 + i * 52}" class="ln"/>`).join('')}
  ${packet('M530 190 C 540 190, 538 138, 548 138', 2.4)}${packet('M530 190 C 540 190, 538 242, 548 242', 2.4, 1.2)}
  `);
};

const ai = () => {
  const L = [3, 5, 5, 2].map((n, l) => Array.from({ length: n }, (_, i) => [300 + l * 74, 210 + (i - (n - 1) / 2) * 52] as const));
  const edges: string[] = [];
  for (let l = 0; l < L.length - 1; l++) for (const a of L[l]!) for (const b of L[l + 1]!) edges.push(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`);
  return svg(`
  <g class="fl2">
    ${rect(40, 70, 190, 72, 'bg ln2', 14)}${text(56, 94, 'YOU')}${bars(56, 106, [150, 110], 12)}
    ${rect(64, 160, 190, 104, 'bg ln2', 14)}${text(80, 184, 'AGENT · PLAN')}
    ${[0, 1, 2].map((i) => `${rect(80, 196 + i * 20, 10, 10, i < 2 ? 'fsig' : 'ln', 2)}${rect(98, 198 + i * 20, [120, 96, 108][i]!, 6, 'mute', 3)}`).join('')}
    ${rect(40, 282, 190, 52, 'bg ln2', 14)}${rect(54, 296, 76, 24, 'fsig', 12)}${text(92, 312, 'APPROVE', 'tx-on', 'middle')}${rect(138, 296, 76, 24, 'soft', 12)}${text(176, 312, 'EDIT', 'tx', 'middle')}
  </g>
  <path d="${edges.join('')}" class="ln"/>
  ${L.flat().map(([x, y], i) => dot(x, y, 9, i % 4 === 1 ? 'fsig pulse' : 'bg ln2')).join('')}
  ${packet(`M${L[0]![0]![0]} ${L[0]![0]![1]}L${L[1]![2]![0]} ${L[1]![2]![1]}L${L[2]![1]![0]} ${L[2]![1]![1]}L${L[3]![0]![0]} ${L[3]![0]![1]}`, 2.6)}
  ${packet(`M${L[0]![2]![0]} ${L[0]![2]![1]}L${L[1]![3]![0]} ${L[1]![3]![1]}L${L[2]![4]![0]} ${L[2]![4]![1]}L${L[3]![1]![0]} ${L[3]![1]![1]}`, 3.1, 0.8)}
  ${packet(`M${L[0]![1]![0]} ${L[0]![1]![1]}L${L[1]![0]![0]} ${L[1]![0]![1]}L${L[2]![2]![0]} ${L[2]![2]![1]}L${L[3]![1]![0]} ${L[3]![1]![1]}`, 2.2, 1.6)}
  <g class="fl1">
    ${[0, 1, 2].map((i) => rect(548 - i * 6, 120 + i * 8, 64, 82, 'bg ln2', 6)).join('')}${bars(536, 150, [40, 34, 44, 28], 10)}${text(568, 236, 'DOCS', 'tx', 'middle')}
    ${rect(520, 268, 100, 56, 'bg ln2', 12)}${text(536, 290, 'RECEIPT ✓', 'tx-sig')}${bars(536, 302, [70, 52], 10)}
  </g>
  <path d="M532 160 C 500 160, 480 180, 466 190" class="ln dash"/>
  ${packet('M532 160 C 500 160, 480 180, 466 190', 1.8, 0.4, 2.6)}
  `);
};

const cloud = () => {
  const slab = (x: number, y: number, on: boolean) =>
    `<path d="M${x} ${y} l70 -36 l70 36 l-70 36z" class="${on ? 'fsig-soft sig' : 'bg ln2'}"/><path d="M${x} ${y} v22 l70 36 v-22z" class="soft ln2"/><path d="M${x + 140} ${y} v22 l-70 36 v-22z" class="bg ln2"/>${dot(x + 20, y + 22, 2.5, 'fsig blink')}`;
  const stages = ['COMMIT', 'BUILD', 'TEST', 'DEPLOY'];
  return svg(`
  <g class="fl3"><path d="M210 112 a40 40 0 0 1 72 -26 a54 54 0 0 1 102 18 a36 36 0 0 1 -6 72 h-162 a32 32 0 0 1 -6 -64z" class="bg ln2"/>
    ${text(300, 140, 'REGION · EU-WEST', 'tx', 'middle')}</g>
  <g class="fl1">${slab(230, 300, false)}${slab(230, 262, false)}${slab(230, 224, true)}</g>
  ${line(300, 176, 300, 206, 'ln dash')}${packet('M300 176 L300 206', 1.2, 0, 2.6)}
  ${stages
    .map((s, i) => {
      const x = 40 + i * 145;
      return `<g class="pipe s${i}"><path d="M${x} 360 h104 l12 18 l-12 18 h-104 l12 -18z" class="bg ln2 stage-shape"/>${text(x + 58, 382, s, 'tx', 'middle')}</g>`;
    })
    .join('')}
  ${packet('M40 378 L620 378', 5, 0, 3, 'fsig')}
  <g class="fl2">${[0, 1, 2].map((i) => `<g transform="translate(${470 + (i % 2) * 64} ${150 + i * 50})"><path d="M0 18 l26 -14 l26 14 l-26 14z" class="soft ln2"/><path d="M0 18 v26 l26 14 v-26z" class="bg ln2"/><path d="M52 18 v26 l-26 14 v-26z" class="soft ln2"/></g>`).join('')}
    ${text(530, 336, 'CONTAINERS', 'tx', 'middle')}</g>
  <path d="M370 250 C 420 250, 430 200, 470 186" class="ln dash"/>${packet('M370 250 C 420 250, 430 200, 470 186', 2.2, 0.6, 2.6)}
  <g class="fl2">${rect(40, 150, 140, 98, 'bg ln2', 10)}${text(54, 172, 'GET /orders')}${text(166, 172, '200', 'tx-sig', 'end')}
    ${text(54, 196, 'POST /pay')}${text(166, 196, '201', 'tx-sig', 'end')}${text(54, 220, 'p95 latency')}${text(166, 220, '84ms', 'tx-sig', 'end')}</g>
  <path d="M180 200 C 205 200, 210 250, 232 250" class="ln dash"/>${packet('M180 200 C 205 200, 210 250, 232 250', 1.6, 0.2, 2.6)}
  `);
};

const systems = () => {
  const pins = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const wave = Array.from({ length: 16 }, (_, i) => `${i % 2 ? 'V' : 'V'}${i % 2 ? 372 : 352}H${60 + (i + 1) * 32}`).join('');
  return svg(`
  <g class="fl1">
    ${pins(10, (i) => line(210 + i * 22, 50, 210 + i * 22, 70, 'ln2') + line(210 + i * 22, 290, 210 + i * 22, 310, 'ln2'))}
    ${pins(10, (i) => line(170, 80 + i * 22, 190, 80 + i * 22, 'ln2') + line(430, 80 + i * 22, 450, 80 + i * 22, 'ln2'))}
    ${rect(190, 70, 240, 220, 'bg ln2', 14)}${rect(206, 86, 208, 188, 'soft-bg', 6)}
    ${[0, 1, 2, 3].map((i) => `${rect(218 + (i % 2) * 100, 98 + Math.floor(i / 2) * 84, 84, 70, i === 1 ? 'fsig-soft sig' : 'soft ln', 6)}${text(260 + (i % 2) * 100, 138 + Math.floor(i / 2) * 84, `CORE ${i}`, 'tx', 'middle')}`).join('')}
  </g>
  <g class="fl2">${rect(476, 84, 150, 120, 'bg ln2', 10)}${text(490, 106, 'x86-64')}${text(490, 126, 'mov rax, [rbp-8]', 'tx-code')}
    ${text(551, 152, '↓ JIT', 'tx-sig', 'middle')}${text(490, 176, 'ARM64')}${text(490, 194, 'ldur x0, [x29,#-8]', 'tx-code')}</g>
  <path d="M450 150 C 462 150, 464 144, 476 144" class="ln dash"/>${packet('M450 150 C 462 150, 464 144, 476 144', 1.2)}
  <g class="fl3">${rect(14, 100, 140, 160, 'bg ln2', 10)}${text(28, 122, 'MEMORY')}
    ${pins(8, (i) => rect(28, 134 + i * 14, 112, 9, i === 2 || i === 5 ? 'fsig-soft' : 'mute', 2))}</g>
  <path d="M60 372 H60 ${wave}" class="sig draw" pathLength="1"/>${text(60, 400, 'CLK · 3.2 GHz', 'tx')}
  `);
};

const automation = () => {
  const gear = (cx: number, cy: number, r: number, teeth: number, cls: string) => {
    const pts: string[] = [];
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const rr = i % 2 ? r : r + 9;
      const da = Math.PI / (teeth * 2) / 1.6;
      pts.push(`${f(cx + Math.cos(a - da) * rr)} ${f(cy + Math.sin(a - da) * rr)}`, `${f(cx + Math.cos(a + da) * rr)} ${f(cy + Math.sin(a + da) * rr)}`);
    }
    return `<g class="${cls}"><path d="M${pts.join('L')}Z" class="bg ln2"/>${dot(cx, cy, r * 0.38, 'soft ln2')}</g>`;
  };
  const out = ['✓ plan  3 files, 0 deletions', '✓ render  report.docx', '✓ render  report.pdf', '✓ verify  parity 100%', '✓ receipt saved'];
  return svg(`
  <g class="fl1">${win(40, 60, 340, 250, 'evo · zsh')}
    ${text(58, 114, '$ evo report --from data.yaml', 'tx-code')}
    ${out.map((l, i) => `<g class="type t${i + 1}">${text(58, 142 + i * 26, l, 'tx-sig')}</g>`).join('')}
    ${rect(58, 274, 8, 13, 'fsig blink', 1)}</g>
  ${gear(468, 150, 40, 10, 'spin')}${gear(536, 214, 28, 8, 'spin-rev')}
  ${[
    ['DOCX', 0],
    ['PDF', 1],
    ['PPTX', 2],
  ]
    .map(
      ([n, i]) =>
        `<g class="fl${(Number(i) % 3) + 1}"><path d="M${430 + Number(i) * 64} 300 h40 l12 12 v52 h-52z" class="bg ln2"/><path d="M${470 + Number(i) * 64} 300 v12 h12" class="ln2"/>${text(456 + Number(i) * 64, 348, String(n), Number(i) === 1 ? 'tx-sig' : 'tx', 'middle')}</g>`,
    )
    .join('')}
  <path d="M380 180 C 410 180, 410 150, 428 150" class="ln dash"/>${packet('M380 180 C 410 180, 410 150, 428 150', 1.6)}
  <path d="M536 244 C 536 270, 520 280, 520 298" class="ln dash"/>${packet('M536 244 C 536 270, 520 280, 520 298', 1.4, 0.5)}
  `);
};

const design = () =>
  svg(`
  <g class="fl3">${rect(40, 40, 380, 320, 'bg ln', 12)}
    ${Array.from({ length: 9 }, (_, i) => line(40 + (i + 1) * 38, 40, 40 + (i + 1) * 38, 360, 'ln grid')).join('')}
    ${Array.from({ length: 7 }, (_, i) => line(40, 40 + (i + 1) * 40, 420, 40 + (i + 1) * 40, 'ln grid')).join('')}</g>
  <g class="fl1">
    <path d="M90 300 C 130 140, 250 120, 300 200 S 380 290, 400 120" class="sig draw" pathLength="1"/>
    ${line(90, 300, 130, 140, 'ln2')}${line(300, 200, 250, 120, 'ln2')}${line(300, 200, 350, 280, 'ln2')}${line(400, 120, 380, 290, 'ln2')}
    ${[
      [90, 300],
      [300, 200],
      [400, 120],
    ]
      .map(([x, y]) => rect(x! - 6, y! - 6, 12, 12, 'bg sig', 2))
      .join('')}
    ${[
      [130, 140],
      [250, 120],
      [350, 280],
      [380, 290],
    ]
      .map(([x, y]) => dot(x!, y!, 5, 'fsig'))
      .join('')}
  </g>
  <g class="fl2">${rect(450, 40, 160, 150, 'bg ln2', 12)}${text(466, 62, 'COMPONENTS')}
    ${rect(466, 76, 60, 22, 'fsig', 11)}${rect(534, 76, 60, 22, 'soft ln', 11)}
    ${rect(466, 108, 128, 26, 'soft ln', 6)}${bars(476, 119, [70], 0)}
    ${dot(474, 160, 7, 'fsig')}${dot(494, 160, 7, 'ink')}${dot(514, 160, 7, 'mute')}${dot(534, 160, 7, 'soft ln2')}${rect(552, 152, 42, 16, 'soft ln', 8)}</g>
  <g class="fl1">${rect(450, 210, 160, 160, 'bg ln2', 12)}${text(466, 232, '3D · REAL TIME')}${cubeFrames(530, 300, 42)}</g>
  `);

export const CAPABILITY_ART: Record<ServiceId, () => string> = { web, mobile, desktop, ai, cloud, systems, automation, design };

/* ---------- featured project art ---------- */

const doc = (x: number, y: number, w: number, h: number, extra = '') =>
  `${rect(x, y, w, h, 'bg ln2', 4)}${bars(x + 10, y + 14, [w * 0.6, w * 0.7, w * 0.5, w * 0.66, w * 0.4].map(f), 10)}${extra}`;

const featuredPdf = () =>
  svg(`
  <g class="fl3">${rect(70, 70, 330, 220, 'bg ln2', 12)}${rect(82, 82, 306, 196, 'soft-bg', 4)}<path d="M150 290 L140 320 L330 320 L320 290" class="bg ln2"/>
    ${doc(110, 100, 110, 150)}${doc(236, 100, 110, 150, `<path d="M250 230 c 10 -16, 18 6, 28 -6 s 14 6, 24 -4" class="sig draw" pathLength="1"/>`)}</g>
  <g class="fl1">${rect(360, 120, 150, 210, 'bg ln2', 16)}${rect(370, 130, 130, 190, 'soft-bg', 8)}${doc(388, 150, 94, 120)}
    ${rect(388, 282, 94, 22, 'fsig', 11)}${text(435, 297, 'SIGN', 'tx-on', 'middle')}</g>
  <g class="fl2">${phone(510, 160, 100, 200, 'island', `${doc(528, 196, 64, 92)}${line(524, 240, 596, 240, 'sig scan')}`)}</g>
  <g class="fl2">${rect(40, 330, 150, 40, 'bg ln2', 10)}${text(56, 355, 'OFFLINE · NO UPLOAD', 'tx-sig')}</g>
  `, '', '0 0 640 400');

const featuredMoba = () =>
  svg(`
  <g class="fl1">${win(40, 40, 460, 300, 'MobaRust')}
    ${rect(40, 66, 120, 274, 'soft', 0)}${['prod-01', 'prod-02', 'db-eu', 'serial COM3', 'tunnel :5432'].map((s, i) => `${dot(58, 92 + i * 30, 4, i === 1 ? 'fsig pulse' : 'mute')}${text(70, 96 + i * 30, s, i === 1 ? 'tx-sig' : 'tx')}`).join('')}
    ${line(160, 66, 160, 340)}
    ${['$ htop', 'load 0.42  mem 1.8G/16G', '$ scp app.tar prod-02:/srv', '100%  48MB  11.2MB/s', '$ ssh -L 5432:db:5432', 'forwarding ✓'].map((l, i) => `<g class="type t${i}">${text(178, 96 + i * 26, l, i % 2 ? 'tx-sig' : 'tx-code')}</g>`).join('')}
    ${rect(178, 260, 300, 64, 'soft ln', 6)}${text(190, 280, 'SFTP  /srv/app')}${bars(190, 292, [140, 110, 160], 10)}</g>
  <g class="fl2">${rect(520, 80, 100, 46, 'bg ln2', 10)}${text(570, 108, 'SSH', 'tx', 'middle')}${rect(520, 140, 100, 46, 'bg ln2', 10)}${text(570, 168, 'SFTP · SCP', 'tx', 'middle')}
    ${rect(520, 200, 100, 46, 'bg ln2', 10)}${text(570, 228, 'TUNNELS', 'tx', 'middle')}${rect(520, 260, 100, 46, 'bg ln2', 10)}${text(570, 288, 'SERIAL', 'tx', 'middle')}</g>
  ${packet('M500 103 L520 103', 0.9)}${packet('M500 163 L520 163', 0.9, 0.3)}${packet('M500 223 L520 223', 0.9, 0.6)}
  `, '', '0 0 640 400');

const featuredDictation = () =>
  svg(`
  <g class="fl1">${phone(90, 30, 170, 340, 'island', `
    ${text(175, 86, 'LISTEN', 'tx', 'middle')}
    ${dot(175, 150, 44, 'fsig-soft sig')}<path d="M163 132 L193 150 L163 168Z" class="fsig"/>
    <path d="M114 230 ${Array.from({ length: 24 }, (_, i) => `L${118 + i * 5} ${230 + Math.sin(i * 1.1) * (5 + (i % 4) * 5)}`).join(' ')}" class="sig wave draw" pathLength="1"/>
    ${rect(110, 270, 130, 70, 'soft ln', 10)}<path d="M124 312 c 8 -18, 14 8, 22 -8 s 12 10, 20 -6 s 10 8, 18 -2 s 8 6, 16 -4" class="ln2 draw" pathLength="1"/>`)}</g>
  <g class="fl2">${phone(300, 60, 170, 320, 'punch', `
    ${text(385, 112, 'CHECK', 'tx', 'middle')}
    ${['the', 'quick', 'brown', 'fox'].map((w, i) => `${rect(322, 128 + i * 44, 126, 34, i === 2 ? 'fsig-soft sig' : 'soft ln', 8)}${text(336, 150 + i * 44, w, i === 2 ? 'tx-sig' : 'tx-code')}${text(436, 150 + i * 44, i === 2 ? '✕' : '✓', i === 2 ? 'tx-sig' : 'tx', 'end')}`).join('')}
    ${rect(322, 312, 126, 24, 'fsig', 12)}${text(385, 328, 'NEXT', 'tx-on', 'middle')}`)}</g>
  <g class="fl3">${rect(500, 90, 120, 60, 'bg ln2', 12)}${text(516, 114, '934 LESSONS')}${text(516, 136, '5,001 sentences', 'tx-sig')}
    ${rect(500, 170, 120, 44, 'bg ln2', 12)}${text(516, 197, 'iOS · ANDROID')}</g>
  `, '', '0 0 640 400');

const featuredClaw = () =>
  svg(`
  <g class="fl1">${phone(60, 40, 160, 320, 'island', `
    ${text(140, 96, 'MISSION #42', 'tx', 'middle')}
    ${rect(78, 110, 124, 90, 'soft ln', 10)}${text(90, 130, 'PLAN')}${[0, 1, 2].map((i) => `${rect(90, 142 + i * 16, 8, 8, 'fsig', 2)}${rect(104, 143 + i * 16, [80, 64, 72][i]!, 6, 'mute', 3)}`).join('')}
    ${rect(78, 214, 124, 28, 'fsig', 14)}${text(140, 232, 'APPROVE', 'tx-on', 'middle')}
    ${rect(78, 254, 124, 80, 'soft ln', 10)}${text(90, 274, 'RECEIPT')}${text(90, 294, 'tests 48/48 ✓', 'tx-sig')}${text(90, 312, 'patch +212 −37', 'tx-code')}`)}</g>
  <path d="M220 228 C 280 228, 280 140, 330 140" class="ln dash"/>${packet('M220 228 C 280 228, 280 140, 330 140', 1.8)}
  <g class="fl2">${win(330, 60, 280, 170, 'local agent')}
    ${['▸ reading repo', '▸ editing 3 files', '▸ running tests', '✓ 48 passed'].map((l, i) => `<g class="type t${i}">${text(346, 110 + i * 26, l, i === 3 ? 'tx-sig' : 'tx-code')}</g>`).join('')}</g>
  <path d="M470 230 C 470 270, 300 270, 220 300" class="ln dash"/>${packet('M470 230 C 470 270, 300 270, 220 300', 2.2, 0.6)}
  <g class="fl3">${rect(380, 270, 230, 80, 'bg ln2', 12)}${text(396, 294, 'DIFF')}${rect(396, 306, 150, 8, 'fsig-soft', 2)}${rect(396, 320, 110, 8, 'mute', 2)}${rect(396, 334, 170, 8, 'fsig-soft', 2)}</g>
  `, '', '0 0 640 400');

export const FEATURED_ART: Record<string, () => string> = {
  'pdf-editor': featuredPdf,
  mobarust: featuredMoba,
  'english-dictation': featuredDictation,
  lightclaw: featuredClaw,
};

/* ---------- emblems for index cards (one per kind of work) ---------- */

const emblem = (body: string) => svg(body, '', '0 0 64 64');
export const KIND_EMBLEM: Record<WorkKind, string> = {
  mobile: emblem(`${rect(20, 8, 24, 48, 'ln2', 6)}${rect(28, 12, 8, 3, 'fsig', 1.5)}${rect(25, 22, 14, 4, 'mute', 2)}${rect(25, 30, 10, 4, 'mute', 2)}`),
  desktop: emblem(`${rect(8, 12, 48, 32, 'ln2', 4)}${line(8, 20, 56, 20, 'ln2')}${line(26, 52, 38, 52, 'ln2')}${line(32, 44, 32, 52, 'ln2')}${text(14, 34, '&gt;_', 'tx-sig')}`),
  ai: emblem(`${[
    [16, 20],
    [16, 44],
    [32, 32],
    [48, 20],
    [48, 44],
  ]
    .map(([x, y]) => line(32, 32, x!, y!, 'ln2'))
    .join('')}${dot(32, 32, 6, 'fsig')}${dot(16, 20, 4, 'ln2')}${dot(16, 44, 4, 'ln2')}${dot(48, 20, 4, 'ln2')}${dot(48, 44, 4, 'ln2')}`),
  systems: emblem(`${rect(16, 16, 32, 32, 'ln2', 4)}${rect(24, 24, 16, 16, 'fsig', 2)}${[20, 28, 36, 44].map((p) => line(p, 8, p, 16, 'ln2') + line(p, 48, p, 56, 'ln2')).join('')}`),
  tools: emblem(`${rect(8, 14, 48, 36, 'ln2', 4)}<path d="M16 26 l8 6 l-8 6" class="sig"/>${line(28, 40, 42, 40, 'ln2')}`),
  web: emblem(`${dot(32, 32, 22, 'ln2')}<path d="M10 32 h44 M32 10 c 12 12, 12 32, 0 44 c -12 -12, -12 -32, 0 -44" class="ln2"/>${dot(32, 32, 4, 'fsig')}`),
};

/* ---------- hero glyphs: flat, high-contrast drawings sampled by the particle hero ---------- */

/** Standalone SVG file for the hero sampler: white lines, signal accents, no animation. */
export const heroGlyph = (id: ServiceId) => {
  const body = CAPABILITY_ART[id]()
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '')
    .replace(/<circle r="[\d.]+" class="fsig anim">.*?<\/circle>/g, '')
    // Stills: no SMIL at all (a hidden SMIL element still ticks and repaints every frame).
    .replace(/<animate(?:Motion)?\b[^>]*\/>/g, '')
    .replace(/<animate(?:Motion)?\b[^>]*>.*?<\/animate(?:Motion)?>/g, '');
  const style = `
    .ln,.ln2,.sig{fill:none;stroke-linecap:round;stroke-linejoin:round}
    .ln{stroke:#9aa2ac;stroke-width:1.6} .ln2{stroke:#f5f7f9;stroke-width:2.6} .sig{stroke:#8fb0d6;stroke-width:3.2}
    .bg{fill:#1a2028} .soft,.soft-bg{fill:#2a323c} .mute{fill:#6b7480} .ink{fill:#f5f7f9} .fsig{fill:#8fb0d6} .fsig-soft{fill:#2b4e72}
    .grid,.dash{display:none} .anim{display:none}
    text{font:600 11px monospace;fill:#c9ced4} .tx-big{font-size:15px;fill:#fff} .tx-sig{fill:#8fb0d6} .tx-on{fill:#17283a}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420"><style>${style}</style>${body}</svg>`;
};
