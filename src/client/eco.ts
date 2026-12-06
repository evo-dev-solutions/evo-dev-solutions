// Technology map: selecting a technology (click, Enter or Space) lists the projects that use it; Escape clears.
export function mount(root: HTMLElement) {
  const nodes = [...root.querySelectorAll<HTMLButtonElement>('.eco__node')];
  const readout = root.querySelector<HTMLElement>('[data-eco-readout]')!;
  const hint = readout.textContent ?? '';
  let selected: string | null = null;
  const select = (id: string | null) => {
    selected = id;
    root.classList.toggle('is-active', !!id);
    for (const n of nodes) n.setAttribute('aria-pressed', String(n.dataset.node === id));
    const node = nodes.find((n) => n.dataset.node === id);
    readout.replaceChildren();
    if (!node) {
      readout.textContent = hint;
      return;
    }
    const projects = node.dataset.projects!.split('|').filter(Boolean);
    const strong = document.createElement('strong');
    strong.textContent = `${node.firstChild?.textContent ?? ''} — ${root.dataset.usedIn!.replace('{n}', String(projects.length))}`;
    readout.append(strong, document.createElement('br'), projects.join(' · '));
  };
  for (const n of nodes) n.addEventListener('click', () => select(selected === n.dataset.node ? null : n.dataset.node!));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') select(null);
  });
}
