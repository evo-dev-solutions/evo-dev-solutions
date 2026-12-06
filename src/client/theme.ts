// Runs before first paint (blocking, external: the CSP forbids inline scripts). Applies a stored theme
// choice, so a visitor who picked the opposite of their system theme never sees a flash.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  try {
    const t = localStorage.getItem('evo:theme');
    if (t === 'light' || t === 'dark') root.dataset.theme = t;
  } catch {
    /* storage unavailable: follow the system */
  }
})();
