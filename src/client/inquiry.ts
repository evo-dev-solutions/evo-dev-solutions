// Inquiry configurator: turns the single form into five steps with validation, a review screen and a real
// submission to the studio's private Google Form (fetch POST, urlencoded, no-cors). A network failure shows the retry state.
import { looksAutomated, validateStep } from './inquiry-logic';

export function mount(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('form')!;
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-form-step]')];
  const navSteps = [...root.querySelectorAll<HTMLElement>('[data-nav-step]')];
  const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const reviewBtn = form.querySelector<HTMLButtonElement>('[data-review-btn]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const review = form.querySelector<HTMLElement>('[data-review]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  const progress = form.querySelector<HTMLElement>('[data-progress]')!;
  const result = root.querySelector<HTMLElement>('[data-result]')!;
  const success = root.querySelector<HTMLElement>('[data-success]')!;
  const failure = root.querySelector<HTMLElement>('[data-failure]')!;
  const msg = (k: string) => root.dataset[k] ?? '';
  const started = performance.now();
  let current = 0;
  let reviewing = false;

  const show = (i: number, focus = true) => {
    current = i;
    reviewing = false;
    steps.forEach((s, k) => s.toggleAttribute('data-active', k === i));
    review.hidden = true;
    navSteps.forEach((n, k) => {
      n.classList.toggle('is-current', k === i);
      n.classList.toggle('is-done', k < i);
    });
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    reviewBtn.hidden = i !== steps.length - 1;
    submit.hidden = true;
    progress.textContent = msg('stepOf')
      .replace('{n}', String(i + 1))
      .replace('{total}', String(steps.length));
    if (focus) steps[i]!.querySelector<HTMLElement>('input, textarea')?.focus({ preventScroll: true });
    if (focus && root.getBoundingClientRect().top < 0) root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearErrors = (step: HTMLElement) => {
    step.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    const e = step.querySelector<HTMLElement>('[data-step-error]');
    if (e) e.textContent = '';
  };

  const check = (i: number) => {
    const step = steps[i]!;
    clearErrors(step);
    const err = validateStep(i, new FormData(form));
    if (!err) return true;
    const text = { required: msg('required'), invalidEmail: msg('invalidEmail'), chooseOne: msg('chooseOne') }[err.message];
    step.querySelector<HTMLElement>('[data-step-error]')!.textContent = text;
    const fields = [...step.querySelectorAll<HTMLInputElement>(`[name="${err.field}"]`)];
    fields.forEach((f) => {
      f.setAttribute('aria-invalid', 'true');
      f.setAttribute('aria-describedby', step.querySelector('[data-step-error]')!.id);
    });
    fields[0]?.focus();
    return false;
  };

  const buildSummary = () => {
    summary.replaceChildren();
    steps.forEach((step, i) => {
      // One row per question: its label, the visitor's answers in their language, and an edit link.
      const groups = new Map<string, string[]>();
      step.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((el) => {
        if (el.type === 'hidden' || el.name === 'bot-field' || el.name === 'consent') return;
        const label =
          el.closest('.field')?.querySelector('.form-q')?.firstChild?.textContent?.trim() ??
          el.closest('.options')?.previousElementSibling?.closest('.form-q, p')?.textContent?.trim() ??
          el.name;
        if (!groups.has(label)) groups.set(label, []);
        if (
          (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio') && el.checked) ||
          (el.type !== 'checkbox' && el.type !== 'radio' && el.value.trim())
        ) {
          const shown =
            el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')
              ? (el.closest('.option')?.querySelector('.option__label')?.textContent ?? el.value)
              : el.value.trim();
          groups.get(label)!.push(shown);
        }
      });
      for (const [label, values] of groups) {
        if (!values.length) continue;
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = values.join(', ');
        const edit = document.createElement('button');
        edit.type = 'button';
        edit.textContent = msg('edit');
        edit.addEventListener('click', () => show(i));
        row.append(dt, dd, edit);
        summary.append(row);
      }
    });
  };

  next.addEventListener('click', () => {
    if (check(current)) show(current + 1);
  });
  back.addEventListener('click', () => (reviewing ? show(steps.length - 1) : show(current - 1)));
  reviewBtn.addEventListener('click', () => {
    if (!check(current)) return;
    // Re-check every step: answers can be edited from the summary.
    const data = new FormData(form);
    const bad = steps.findIndex((_, i) => validateStep(i, data));
    if (bad !== -1) {
      show(bad);
      check(bad);
      return;
    }
    reviewing = true;
    steps.forEach((s) => s.removeAttribute('data-active'));
    buildSummary();
    review.hidden = false;
    reviewBtn.hidden = true;
    next.hidden = true;
    back.hidden = false;
    submit.hidden = false;
    progress.textContent = '';
    navSteps.forEach((n) => {
      n.classList.remove('is-current');
      n.classList.add('is-done');
    });
    review.querySelector('h3')?.setAttribute('tabindex', '-1');
    review.querySelector<HTMLElement>('h3')?.focus();
  });
  // Enter in a text input moves forward instead of submitting half a form.
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT' && !reviewing) {
      e.preventDefault();
      (current === steps.length - 1 ? reviewBtn : next).click();
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!reviewing) return reviewBtn.click();
    const data = new FormData(form);
    if (looksAutomated(data, performance.now() - started)) {
      const err = steps[steps.length - 1]!.querySelector('[data-step-error]');
      if (err) err.textContent = msg('tooFast');
      return;
    }
    submit.disabled = true;
    const label = submit.firstChild;
    if (label) label.textContent = msg('sending');
    try {
      // The brief: every answered field as "name: value" lines, in form order (checkbox groups joined).
      const lines = new Map<string, string[]>();
      for (const [k, v] of data) {
        if (typeof v !== 'string' || !v.trim() || k === 'bot-field' || k === 'form-name') continue;
        lines.set(k, [...(lines.get(k) ?? []), v.trim()]);
      }
      const brief = [...lines].map(([k, v]) => `${k}: ${v.join(', ')}`).join('\n');
      const body = new URLSearchParams();
      body.append(form.dataset.entryEmail ?? '', String(data.get('email') ?? ''));
      body.append(form.dataset.entryBrief ?? '', `${brief}\npage: ${location.href}`);
      // Google Forms answers without CORS headers: the response is opaque, so a resolved request counts as sent
      // and only a network failure is reported (the visitor is then asked to try again).
      const res = await fetch(form.dataset.endpoint ?? '', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (res.type !== 'opaque' && !res.ok) throw new Error(`HTTP ${res.status}`);
      form.hidden = true;
      result.hidden = false;
      success.hidden = false;
      failure.hidden = true;
      root.querySelector('[data-step-nav]')?.setAttribute('hidden', '');
      result.focus();
    } catch (err) {
      console.warn('inquiry: submission failed', err);
      result.hidden = false;
      failure.hidden = false;
      success.hidden = true;
      result.focus();
    } finally {
      submit.disabled = false;
      if (label) label.textContent = msg('submit');
    }
  });
  root.querySelector('[data-retry]')?.addEventListener('click', () => {
    result.hidden = true;
    submit.focus();
  });

  show(0, false);
}
