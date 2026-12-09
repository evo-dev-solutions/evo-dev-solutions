// Project inquiry: one real HTML form, sent by the client to the studio's private Google Form (GitHub Pages has no form handling).
// The client turns it into a five-step configurator. Option values are the English labels, so every
// submission reads the same in the Google Form responses whatever the visitor's language.
import { dict as en } from '../../content/i18n/en';
import type { Ctx } from '../context';
import { emphasis, html } from '../html';
import { icons } from '../icons';
import { thanksPath } from '../urls';

export const FORM_NAME = 'project-inquiry';
/** Where inquiries go since the move to GitHub Pages: a private Google Form owned by the studio (2 fields). */
export const INQUIRY = {
  endpoint: 'https://docs.google.com/forms/d/e/1FAIpQLScA9aSTC9Y3bigjzn7sxIa8eS_HWKe5Fr_35NtyFzKiZROlrw/formResponse',
  email: 'entry.236458421',
  brief: 'entry.511440254',
};

const options = (name: string, type: 'checkbox' | 'radio', labels: Record<string, string>, values: Record<string, string>, required = false) => html`
  <div class="options" ${required ? html`data-required="${type === 'checkbox' ? 'group' : 'radio'}"` : ''}>
    ${Object.keys(labels).map(
      (k) => html`<label class="option">
        <input type="${type}" name="${name}" value="${values[k]!}" ${required && type === 'radio' ? html`required` : ''} />
        <span class="option__box">${icons.check}</span><span class="option__label">${labels[k]!}</span>
      </label>`,
    )}
  </div>
`;

export const contact = (c: Ctx) => {
  const t = c.dict.contact;
  const v = en.contact;
  const step = (n: number, body: unknown, legend: string) => html`
    <fieldset class="form-step" data-form-step="${n}" aria-describedby="err-${n}">
      <legend class="form-step__legend"><span class="mono-label">${t.stepLabels[n]!}</span><span class="sr-only"> — ${legend}</span></legend>
      ${body as string}
      <p class="form-error" id="err-${n}" role="alert" data-step-error></p>
    </fieldset>`;
  return html`
    <section class="section contact" id="contact" aria-labelledby="contact-title">
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="contact-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>
        <div class="inquiry" data-inquiry data-step-of="${t.stepOf}" data-required="${t.required}" data-invalid-email="${t.invalidEmail}"
          data-choose-one="${t.chooseOne}" data-too-fast="${t.tooFast}" data-sending="${t.sending}" data-submit="${t.submit}" data-edit="${t.edit}">
          <ol class="inquiry__steps" role="list" aria-hidden="true" data-step-nav>
            ${t.stepLabels.map((s, i) => html`<li class="inquiry__step" data-nav-step="${i}"><span class="mono-label">${String(i + 1).padStart(2, '0')}</span>${s}</li>`)}
          </ol>
          <form class="inquiry__form" name="${FORM_NAME}" method="POST" action="${thanksPath(c.l)}" data-endpoint="${INQUIRY.endpoint}" data-entry-email="${INQUIRY.email}" data-entry-brief="${INQUIRY.brief}" novalidate>
            <input type="hidden" name="form-name" value="${FORM_NAME}" />
            <input type="hidden" name="language" value="${c.dict.name}" />
            <p class="hp" aria-hidden="true"><label>${t.honeypot} <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>
            <p class="inquiry__progress mono-label" aria-live="polite" data-progress></p>

            ${step(0, html`<p class="form-q" id="q-type">${t.typeQuestion}</p>${options('project_type[]', 'checkbox', t.types, v.types, true)}`, t.typeQuestion)}

            ${step(
              1,
              html`<label class="field">
                  <span class="form-q">${t.goalsQuestion}</span>
                  <textarea name="goals" rows="4" required minlength="10" placeholder="${t.goalsPlaceholder}"></textarea>
                </label>
                <p class="form-q">${t.platformsQuestion}</p>
                ${options('platforms[]', 'checkbox', t.platforms, v.platforms, true)}`,
              t.goalsQuestion,
            )}

            ${step(
              2,
              html`<p class="form-q">${t.featuresQuestion} <span class="optional">(${t.optional})</span></p>
                ${options('features[]', 'checkbox', t.features, v.features)}
                <label class="field"><span class="form-q">${t.featuresOther} <span class="optional">(${t.optional})</span></span><input type="text" name="features_other" autocomplete="off" /></label>`,
              t.featuresQuestion,
            )}

            ${step(
              3,
              html`<p class="form-q">${t.budgetQuestion}</p>
                <p class="form-note">${t.budgetNote}</p>
                ${options('budget', 'radio', t.budgets, v.budgets, true)}
                <p class="form-q">${t.timelineQuestion}</p>
                ${options('timeline', 'radio', t.timelines, v.timelines, true)}`,
              t.budgetQuestion,
            )}

            ${step(
              4,
              html`<div class="field-row">
                  <label class="field"><span class="form-q">${t.name}</span><input type="text" name="name" required autocomplete="name" /></label>
                  <label class="field"><span class="form-q">${t.email}</span><input type="email" name="email" required autocomplete="email" inputmode="email" /></label>
                </div>
                <div class="field-row">
                  <label class="field"><span class="form-q">${t.company} <span class="optional">(${t.optional})</span></span><input type="text" name="company" autocomplete="organization" /></label>
                  <label class="field"><span class="form-q">${t.country} <span class="optional">(${t.optional})</span></span><input type="text" name="country" autocomplete="country-name" /></label>
                </div>
                <label class="field"><span class="form-q">${t.details} <span class="optional">(${t.optional})</span></span><textarea name="details" rows="3" placeholder="${t.detailsPlaceholder}"></textarea></label>
                <label class="option option--consent"><input type="checkbox" name="consent" value="yes" required /><span class="option__box">${icons.check}</span><span class="option__label">${t.consent}</span></label>
                <p class="form-note">${t.privacy}</p>`,
              t.name,
            )}

            <div class="inquiry__review" data-review hidden>
              <h3 class="inquiry__review-title">${t.summary}</h3>
              <dl class="summary" data-summary></dl>
            </div>

            <div class="inquiry__actions">
              <button type="button" class="btn btn--ghost" data-back hidden>${icons.arrowLeft}${t.back}</button>
              <button type="button" class="btn btn--signal" data-next hidden>${t.next}${icons.arrow}</button>
              <button type="button" class="btn btn--signal" data-review-btn hidden>${t.review}${icons.arrow}</button>
              <button type="submit" class="btn btn--signal" data-submit>${t.submit}${icons.arrow}</button>
            </div>
          </form>
          <div class="inquiry__result" data-result hidden tabindex="-1">
            <div data-success hidden><p class="inquiry__result-title">${icons.check}${t.successTitle}</p><p>${t.successText}</p></div>
            <div data-failure hidden><p class="inquiry__result-title">${t.errorTitle}</p><p>${t.errorText}</p>
              <button type="button" class="btn btn--signal" data-retry>${t.retry}</button></div>
          </div>
        </div>
      </div>
    </section>
  `;
};
