// Facts about the people behind the studio. Leave a field as null until it is true and you want it published:
// the page only renders what is filled in (no placeholder name, photo or years of experience is ever shown).
export const ENGINEER: {
  name: string | null;
  /** Path under src/public, e.g. '/media/portrait.webp' (a real photo only). */
  photo: string | null;
  yearsOfExperience: number | null;
  location: string | null;
} = {
  name: null,
  photo: null,
  yearsOfExperience: null,
  location: null,
};

export const LINKS = {
  github: 'https://github.com/evo-dev-solutions',
  repo: 'https://github.com/evo-dev-solutions/evo-dev-solutions',
};

/** Production origin (GitHub Pages). Set SITE_ORIGIN=https://evodev-solutions.com once a custom domain points at it. */
export const ORIGIN = (process.env.SITE_ORIGIN ?? 'https://evo-dev-solutions.github.io').replace(/\/$/, '');
