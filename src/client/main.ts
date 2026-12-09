// Entry module. Small, always-loaded behaviour lives here; every heavy experience (hero, capability stage,
// lab experiments, technology map, inquiry) is a separate chunk loaded only when it is about to be seen.
import { onVisible, prefersReducedMotion, qs, qsa, syncSmil } from './util';

const root = document.documentElement;

/* Header: solid once the page scrolls; hides while scrolling down, returns when scrolling up. */
function header() {
  const el = qs<HTMLElement>('[data-header]');
  if (!el) return;
  let last = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    el.toggleAttribute('data-scrolled', y > 24);
    const navOpen = qs('[data-nav]')?.hasAttribute('data-open');
    el.toggleAttribute('data-hidden', !navOpen && y > 600 && y > last + 4);
    if (y < last - 4) el.removeAttribute('data-hidden');
    last = y;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    },
    { passive: true },
  );
  update();
  // Focus inside the header always shows it.
  el.addEventListener('focusin', () => el.removeAttribute('data-hidden'));
}

/* Mobile navigation */
function nav() {
  const toggle = qs<HTMLButtonElement>('[data-nav-toggle]');
  const panel = qs<HTMLElement>('[data-nav]');
  if (!toggle || !panel) return;
  const set = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '');
    panel.toggleAttribute('data-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.hasAttribute('data-open')) {
      set(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => m.matches && set(false));
}

/* Language menu: close on outside click and Escape. */
function langMenu() {
  qsa<HTMLDetailsElement>('[data-lang-menu]').forEach((d) => {
    document.addEventListener('click', (e) => {
      if (d.open && !d.contains(e.target as Node)) d.open = false;
    });
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        d.open = false;
        d.querySelector('summary')?.focus();
      }
    });
  });
}

/* Theme toggle (the choice is stored; the system preference is the default). */
function theme() {
  qs('[data-theme-toggle]')?.addEventListener('click', () => {
    const current = root.dataset.theme ?? 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try {
      localStorage.setItem('evo:theme', next);
    } catch {
      /* not persisted */
    }
    window.dispatchEvent(new CustomEvent('evo:theme'));
  });
}

/* Reveal on scroll, with a small stagger between siblings. */
function reveal() {
  const items = qsa<HTMLElement>('.reveal');
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty('--delay', `${Math.min(n++ * 70, 280)}ms`);
        el.classList.add('is-in');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

/* Hero title: words arrive one after another (text stays a single heading for assistive tech). */
function heroTitle() {
  const h = qs<HTMLElement>('.hero__title');
  if (!h) return;
  let i = 0;
  const wrap = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) frag.append(part);
          else {
            const s = document.createElement('span');
            s.className = 'word';
            s.style.setProperty('--i', String(i++));
            s.textContent = part;
            frag.append(s);
          }
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        el.classList.add('word');
        el.style.setProperty('--i', String(i++));
      }
    }
  };
  // CJK titles have no spaces: animate the whole line instead of characters.
  if (!/^(ja|zh)$/.test(root.dataset.locale ?? '')) wrap(h);
  requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add('is-in')));
}

/* Work filters */
function filters() {
  const group = qs('[data-filters]');
  if (!group) return;
  const chips = qsa<HTMLButtonElement>('[data-filter]', group);
  const items = qsa<HTMLElement>('[data-kind]');
  const list = qs<HTMLElement>('[data-cards]');
  const more = qs<HTMLButtonElement>('[data-more-btn]');
  const expand = () => {
    list?.setAttribute('data-expanded', '');
    more?.parentElement?.setAttribute('hidden', '');
  };
  more?.addEventListener('click', () => {
    expand();
    qsa<HTMLElement>('[data-more]')[0]?.querySelector('a')?.focus();
  });
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter!;
      if (f !== 'all') expand();
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      items.forEach((it) => {
        it.hidden = f !== 'all' && it.dataset.kind !== f;
        if (!it.hidden) it.classList.add('is-in');
      });
    }),
  );
}

/* Index rows: a preview of the product follows the pointer (fine pointers only). */
function indexPreview() {
  const box = qs<HTMLElement>('[data-index-preview]');
  const img = box?.querySelector('img');
  if (!box || !img || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  qsa<HTMLAnchorElement>('[data-preview]').forEach((a) => {
    a.addEventListener('pointerenter', () => {
      img.src = a.dataset.preview!;
      box.setAttribute('data-on', '');
    });
    a.addEventListener('pointerleave', () => box.removeAttribute('data-on'));
    a.addEventListener('pointermove', (e) => {
      box.style.setProperty('--x', `${e.clientX + 24}px`);
      box.style.setProperty('--y', `${e.clientY - 120}px`);
    });
  });
}

/* Device mockups tilt towards the pointer. */
function tilt() {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  qsa<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  });
}

/* Header link of the section in view. */
function currentSection() {
  const links = qsa<HTMLAnchorElement>('.nav__link');
  const map = new Map<string, HTMLAnchorElement>();
  links.forEach((a) => {
    const id = a.hash.slice(1);
    if (id && document.getElementById(id)) map.set(id, a);
  });
  if (!map.size) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.toggleAttribute('aria-current', a === map.get(e.target.id)));
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  map.forEach((_, id) => io.observe(document.getElementById(id)!));
}

/* Suggest the visitor's language once, if the site has it and they are reading another one. */
function langSuggest() {
  const box = qs<HTMLElement>('[data-lang-suggest]');
  const raw = box?.dataset.options;
  if (!box || !raw) return;
  try {
    if (localStorage.getItem('evo:lang-suggest')) return;
  } catch {
    return;
  }
  const options = JSON.parse(raw) as Record<string, { text: string; accept: string; dismiss: string; href: string; tag: string }>;
  const current = root.dataset.locale;
  const wanted = (navigator.languages ?? [navigator.language]).map((l) => l.toLowerCase().split('-')[0]!);
  const match = wanted.find((l) => l in options);
  if (!match || match === current || wanted[0] === current) return;
  const o = options[match]!;
  const p = document.createElement('p');
  p.lang = o.tag;
  p.textContent = o.text;
  const a = document.createElement('a');
  a.className = 'btn btn--signal btn--sm';
  a.href = o.href;
  a.lang = o.tag;
  a.textContent = o.accept;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn btn--ghost btn--sm';
  b.lang = o.tag;
  b.textContent = o.dismiss;
  const done = () => {
    try {
      localStorage.setItem('evo:lang-suggest', '1');
    } catch {
      /* ignore */
    }
    box.hidden = true;
  };
  b.addEventListener('click', done);
  a.addEventListener('click', done);
  box.replaceChildren(p, a, b);
  box.hidden = false;
}

/* Case pages carry a hue for their accents. */
function caseHue() {
  const el = qs<HTMLElement>('[data-hue]');
  if (el) el.style.setProperty('--hue', el.dataset.hue!);
}

/* Illustrations animate only while on screen (CSS and SMIL are gated on [data-shown]). */
function artHosts() {
  const hosts = qsa<HTMLElement>('[data-art-host], [data-art-stage]');
  if (!hosts.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        e.target.toggleAttribute('data-shown', e.isIntersecting);
        syncSmil(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  hosts.forEach((h) => {
    syncSmil(h);
    io.observe(h);
  });
}

function lazy() {
  const heroEl = qs<HTMLElement>('[data-hero]');
  if (heroEl) {
    const start = () => import('./hero').then((m) => m.mount(heroEl));
    // After first paint and idle time, so the headline (the LCP element) is never delayed.
    if ('requestIdleCallback' in window) requestIdleCallback(() => start(), { timeout: 1200 });
    else setTimeout(start, 300);
  }
  const explorer = qs<HTMLElement>('[data-explorer]');
  if (explorer) {
    import('./explorer').then((m) => m.tabs(explorer));
  }
  qsa<HTMLElement>('[data-experiment]').forEach((el) => onVisible(el, () => import('./lab').then((m) => m.prepare(el)), '400px'));
  const proc = qs<HTMLElement>('[data-process]');
  if (proc) onVisible(proc, () => import('./process').then((m) => m.mount(proc)), '200px');
  const eco = qs<HTMLElement>('[data-eco]');
  if (eco) onVisible(eco, () => import('./eco').then((m) => m.mount(eco)), '400px');
  const inquiry = qs<HTMLElement>('[data-inquiry]');
  if (inquiry) onVisible(inquiry, () => import('./inquiry').then((m) => m.mount(inquiry)), '600px');
}

/* Flair (92-flair.css): scroll progress, pointer glow, card spotlight, magnetic buttons, counting numbers. */
function flair() {
  const reduced = prefersReducedMotion();
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  if (!CSS.supports('animation-timeline: scroll()')) {
    let queued = false;
    const set = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0));
      queued = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!queued) requestAnimationFrame(set);
        queued = true;
      },
      { passive: true },
    );
    set();
  }
  if (reduced) return;

  if (fine) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.prepend(glow);
    window.addEventListener(
      'pointermove',
      (e) => {
        glow.style.setProperty('--cx', `${e.clientX}px`);
        glow.style.setProperty('--cy', `${e.clientY}px`);
      },
      { passive: true },
    );

    qsa<HTMLElement>('.card, .showcase__item, .proof__item').forEach((el) =>
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--sx', `${e.clientX - r.left}px`);
        el.style.setProperty('--sy', `${e.clientY - r.top}px`);
      }),
    );

    qsa<HTMLElement>('.btn--signal').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--bx', `${((e.clientX - r.left) / r.width - 0.5) * 10}px`);
        b.style.setProperty('--by', `${((e.clientY - r.top) / r.height - 0.5) * 8}px`);
      });
      b.addEventListener('pointerleave', () => {
        b.style.removeProperty('--bx');
        b.style.removeProperty('--by');
      });
    });
  }

  // Numbers count up from zero the first time they are seen (the final text is in the HTML all along).
  const nums = qsa<HTMLElement>('[data-count]');
  if (!nums.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const final = el.textContent ?? '';
        const m = final.match(/^(\D*)([\d.,\s\u202f\u00a0']+)(.*)$/);
        if (!m) continue;
        const sep = m[2]!.replace(/\d/g, '').charAt(0);
        const target = Number(m[2]!.replace(/\D/g, ''));
        if (!target) continue;
        const t0 = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const v = Math.round(target * (1 - Math.pow(1 - p, 4)));
          const digits = sep ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(v);
          el.textContent = p < 1 ? `${m[1]}${digits}${m[3]}` : final;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );
  nums.forEach((n) => io.observe(n));
}

header();
nav();
langMenu();
theme();
heroTitle();
reveal();
artHosts();
filters();
indexPreview();
tilt();
currentSection();
langSuggest();
caseHue();
lazy();
flair();
