// Tiny HTML templating for the pre-renderer. Interpolations are escaped unless wrapped in raw().

export class Raw {
  constructor(readonly value: string) {}
  toString() {
    return this.value;
  }
}
export const raw = (s: string) => new Raw(s);

export const escape = (s: unknown) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

type Value = string | number | boolean | null | undefined | Raw | Value[];
const render = (v: Value): string => {
  if (v === null || v === undefined || v === false) return '';
  if (Array.isArray(v)) return v.map(render).join('');
  if (v instanceof Raw) return v.value;
  return escape(v);
};

/** html`<p>${text}</p>` escapes `text`; nested html`` results are kept as markup. */
export const html = (strings: TemplateStringsArray, ...values: Value[]) =>
  raw(strings.reduce((out, s, i) => out + s + (i < values.length ? render(values[i]!) : ''), ''));

/** Renders "Engineering the *extraordinary*." with the starred part in <em>. */
export const emphasis = (s: string) => raw(escape(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'));

/** Plain text of an emphasised string (for meta tags and labels). */
export const plain = (s: string) => s.replace(/\*/g, '');

export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
