// Latin American Spanish. It shares most of its wording with Spain's Spanish, so it is derived from es.ts with
// the regional vocabulary swapped in (computadora, celular, video, auto…) and a few phrasings rewritten.
import type { Dict, ProjectCopy } from '../types';
import * as es from './es';

const WORDS: [RegExp, string][] = [
  [/\bordenadores\b/g, 'computadoras'],
  [/\bordenador\b/g, 'computadora'],
  [/\bEl móvil se diseña\b/g, 'La experiencia móvil se diseña'],
  [/\bel móvil\b/g, 'el celular'],
  [/\bdel móvil\b/g, 'del celular'],
  [/\bun móvil\b/g, 'un celular'],
  [/\blos móviles\b/g, 'los celulares'],
  [/\bmóviles Android\b/g, 'celulares Android'],
  [/\bvídeo\b/g, 'video'],
  [/\bcoches\b/g, 'autos'],
  [/\bportátil\b/g, 'laptop'],
  [/\bmuelle\b/g, 'resorte'],
  [/\bRatón\b/g, 'Mouse'],
  [/\bRellena\b/g, 'Completa'],
  [/\bIntroduce\b/g, 'Ingresa'],
  [/\bcostes\b/g, 'costos'],
  [/\bcoste\b/g, 'costo'],
];

const swap = (s: string) => WORDS.reduce((t, [re, to]) => t.replace(re, to), s);
const deep = <T>(v: T): T => {
  if (typeof v === 'string') return swap(v) as T;
  if (Array.isArray(v)) return v.map(deep) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) as T;
  return v;
};

const base = deep(es.dict);

export const dict: Dict = {
  ...base,
  tag: 'es-419',
  name: 'Español (Latinoamérica)',
  langSuggest: { text: 'Este sitio está disponible en español latinoamericano.', accept: 'Leer en español', dismiss: 'Descartar' },
  nav: { ...base.nav, start: 'Iniciar un proyecto' },
  hero: { ...base.hero, ctaPrimary: 'Iniciar un proyecto', scroll: 'Desplázate' },
  services: { ...base.services, pageCta: 'Platiquemos de tu proyecto' },
  contact: {
    ...base.contact,
    kicker: 'Iniciar un proyecto',
    budgetNote: 'En dólares estadounidenses, euros o el equivalente en tu moneda. Solo nos ayuda a proponer el alcance adecuado.',
    goalsPlaceholder: 'Por ejemplo: reemplazar las hojas de cálculo por un portal de clientes para procesar los pedidos el mismo día.',
    required: 'Completa este campo.',
    errorTitle: 'No se pudo enviar la solicitud.',
    errorText: 'No se perdió nada: tus respuestas siguen aquí. Vuelve a intentarlo en un momento.',
    tooFast: 'Fue muy rápido. Revisa tus respuestas y vuelve a enviar.',
  },
  notFound: { ...base.notFound, text: 'Puede que el enlace sea antiguo o que la página se haya movido.' },
};

export const projects: Record<string, ProjectCopy> = deep(es.projects);
export const soon: Record<string, string> = deep(es.soon);
