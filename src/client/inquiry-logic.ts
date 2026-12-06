// Pure validation for the inquiry form (unit-tested in tests/unit/inquiry.test.ts).

export type StepError = { field: string; message: 'required' | 'invalidEmail' | 'chooseOne' } | null;

export interface StepRule {
  /** Checkbox groups that need at least one choice. */
  groups?: string[];
  /** Radio groups that need a choice. */
  radios?: string[];
  /** Text fields that must be filled (trimmed), with an optional minimum length. */
  text?: { name: string; min?: number }[];
  email?: string[];
  checks?: string[];
}

export const RULES: StepRule[] = [
  { groups: ['project_type[]'] },
  { text: [{ name: 'goals', min: 10 }], groups: ['platforms[]'] },
  {},
  { radios: ['budget', 'timeline'] },
  { text: [{ name: 'name' }], email: ['email'], checks: ['consent'] },
];

// Deliberately simple: one @, a dot in the domain, no spaces. The real check is the reply.
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Validates one step against the current form values (FormData-like: getAll by name). */
export interface Values {
  getAll(name: string): unknown[];
}
const all = (v: Values, name: string) => v.getAll(name).map(String);

export function validateStep(step: number, values: Values): StepError {
  const r = RULES[step];
  if (!r) return null;
  for (const g of r.groups ?? []) if (!all(values, g).length) return { field: g, message: 'chooseOne' };
  for (const t of r.text ?? []) {
    const v = (all(values, t.name)[0] ?? '').trim();
    if (!v || (t.min && v.length < t.min)) return { field: t.name, message: 'required' };
  }
  for (const g of r.radios ?? []) if (!all(values, g).length) return { field: g, message: 'chooseOne' };
  for (const e of r.email ?? []) {
    const v = all(values, e)[0] ?? '';
    if (!v.trim()) return { field: e, message: 'required' };
    if (!isEmail(v)) return { field: e, message: 'invalidEmail' };
  }
  for (const c of r.checks ?? []) if (!all(values, c).length) return { field: c, message: 'required' };
  return null;
}

/** Bots fill hidden fields or submit within a second or two of seeing the form. */
export const looksAutomated = (values: Values, msSinceStart: number) => (all(values, 'bot-field')[0] ?? '') !== '' || msSinceStart < 2500;
