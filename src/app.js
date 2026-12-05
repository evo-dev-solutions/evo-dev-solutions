// Language switch for the portal (English first). Shares the 'evo:lang' choice with every demo.
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  let lang = 'en';
  try {
    lang = q === 'fr' || q === 'en' ? q : localStorage.getItem('evo:lang') === 'fr' ? 'fr' : 'en';
  } catch {
    /* storage disabled */
  }
  const btn = document.getElementById('lang');
  const apply = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach((el) => {
      el.textContent = el.dataset[lang] ?? el.dataset.en;
    });
    document.querySelectorAll('a[data-demo]').forEach((a) => {
      a.href = a.dataset.demo + (lang === 'fr' ? '?lang=fr' : '');
    });
    btn.textContent = lang === 'fr' ? 'EN' : 'FR';
    btn.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
  };
  btn.addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    try {
      localStorage.setItem('evo:lang', lang);
    } catch {
      /* not persisted */
    }
    apply();
  });
  apply();
})();
