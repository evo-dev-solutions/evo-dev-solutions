// Technology map: on wide screens the nodes are placed in two facing columns (positions come from the build);
// selecting a technology lights the products that use it, and selecting a product lights its technologies.
export function mount(root: HTMLElement) {
  const nodes = [...root.querySelectorAll<HTMLButtonElement>('.eco__node')];
  const lines = [...root.querySelectorAll<SVGPathElement>('.eco__lines path')];
  const readout = root.querySelector<HTMLElement>('[data-eco-readout]')!;
  const hint = readout.textContent ?? '';
  const total = Number(root.dataset.total);
  const names = new Map(nodes.map((n) => [n.dataset.node!, n.textContent!.trim()]));

  for (const n of nodes) if (n.dataset.y) n.style.setProperty('top', `${n.dataset.y}%`);
  const graph = root.querySelector<HTMLElement>('.eco__graph');
  graph?.style.setProperty('--rows', graph.dataset.rows ?? '13');
  root.setAttribute('data-graph', '');

  const select = (id: string | null) => {
    root.classList.toggle('is-active', !!id);
    const node = nodes.find((n) => n.dataset.node === id);
    const related = new Set<string>(
      node ? (node.dataset.kind === 'tech' ? node.dataset.projects! : node.dataset.techs!).split(' ').filter(Boolean) : [],
    );
    for (const n of nodes) {
      n.setAttribute('aria-pressed', String(n.dataset.node === id));
      n.classList.toggle('is-related', related.has(n.dataset.node!));
    }
    for (const l of lines) l.classList.toggle('is-on', !!id && (l.dataset.t === id || l.dataset.p === id));
    readout.replaceChildren();
    if (!node || !id) {
      readout.textContent = hint;
      return;
    }
    const strong = document.createElement('strong');
    strong.textContent = names.get(id) ?? id;
    readout.append(strong, document.createElement('br'));
    if (node.dataset.kind === 'tech') {
      const n = related.size;
      readout.append(n === total ? root.dataset.all! : root.dataset.usedIn!.replace('{n}', String(n)).replace('{total}', String(total)));
      if (n !== total) {
        readout.append(document.createElement('br'));
        readout.append([...related].map((p) => names.get(p)).join(' · '));
      }
    } else {
      readout.append([...related].map((t) => names.get(t)).join(' · '));
    }
  };
  // Hover previews a node; a click (or Enter/Space) pins it until clicked again or Escape.
  let pinned: string | null = null;
  const hover = window.matchMedia('(hover: hover)').matches;
  for (const n of nodes) {
    const id = n.dataset.node!;
    n.addEventListener('click', () => {
      pinned = pinned === id ? null : id;
      select(pinned);
    });
    n.addEventListener('pointerenter', () => hover && !pinned && select(id));
    n.addEventListener('pointerleave', () => hover && !pinned && select(null));
  }
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      pinned = null;
      select(null);
    }
  });
}
