// @ts-check
import { html, esc } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { sectionHead, button, linkArrow, checklist, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { plans, individualPlans, notYetAvailable, quarterHourCredits, creditRates, inr, GST_PERCENT } from '../content/plans.mjs';
import { industryOptions } from '../content/industries.mjs';
import { faqGroups } from '../content/faqs.mjs';
import { site } from '../site.config.mjs';

const pricingFaqs = faqGroups.find((g) => g.id === 'pricing')?.items ?? [];
const individualFaqs = [
  { q: 'Which plan should I choose for interview practice?', a: 'Choose Individual to practice on your own. Compare the longest interview you can take and the credits you receive with each plan.' },
  { q: 'Can I use my credits for more than interviews?', a: 'Yes. Practice interviews, CV analysis and Learning Studio share one credit balance.' },
  { q: 'Do I need an organization account?', a: 'No. You can use an individual account to prepare for interviews and review your CV.' },
];

const plansBase = new URL(site.plansBaseUrl.replace(/\/+$/, '') + '/');
if (plansBase.username || plansBase.password || plansBase.search || plansBase.hash ||
    (plansBase.protocol !== 'https:' && !(plansBase.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(plansBase.hostname)))) {
  throw new Error('Use an HTTPS public plans directory or a local development URL.');
}

function planPrice(plan, period) {
  const annual = period === 'annual';
  const gst = `(incl. ${GST_PERCENT}% GST)`;
  let amount, suffix, note;
  if (plan.monthly === null) {
    amount = 'Custom';
    suffix = 'annual contract';
    note = 'Priced on committed volume';
  } else if (plan.monthly === 0) {
    amount = inr(0);
    suffix = plan.id === 'trial' ? 'for 14 days' : 'free';
    note = 'No card needed';
  } else {
    const monthlyEquivalent = Math.round(plan.yearly / 12);
    amount = inr(annual ? monthlyEquivalent : plan.monthly);
    suffix = '/ month';
    note = annual
      ? `billed ${inr(plan.yearly)} yearly ${gst}`
      : `${gst} or ${inr(monthlyEquivalent)} a month billed yearly`;
  }
  return html`<div class="shp-cyc" data-period="${period}"${annual ? ' hidden' : ''}>
    <p class="plan__price"><span class="shp-amount">${amount}</span><small>${suffix}</small></p>
    <p class="plan__note">${note}</p>
  </div>`;
}

function planCard(plan) {
  // Keep the site's local contact and sign-in routes available during an outage.
  const action = plan.cta
    ? { href: `/contact/?interest=${plan.id}`, label: plan.cta }
    : site.app.signInUrl ? { href: '/sign-in/', label: 'Sign in to get started' } : { href: '/contact/', label: 'Connect us' };
  return html`<article class="plan shp-card${plan.featured ? ' plan--featured' : ''}" id="${plan.id}" aria-labelledby="plan-${plan.id}">
    ${plan.featured ? '<span class="plan__flag">Most popular</span>' : ''}
    <h3 class="plan__name shp-name" id="plan-${plan.id}">${plan.name}</h3>
    <p class="plan__for">${plan.audience}</p>
    ${planPrice(plan, 'monthly')}
    ${planPrice(plan, 'annual')}
    ${plan.yearly ? `<noscript><p class="plan__note">${inr(plan.yearly)} billed yearly, including GST.</p></noscript>` : ''}
    <div class="plan__credits"><strong>${plan.creditTitle}</strong><span>${plan.creditNote}</span></div>
    ${button({ ...action, variant: plan.featured ? 'primary' : 'secondary', track: 'plan_cta', trackLabel: plan.id })}
    ${checklist(plan.features.map((line) => (notYetAvailable.includes(line) ? `${line} <small class="plan__pending">Not available yet</small>` : line)))}
    ${plan.upgrade ? `<p class="plan__upgrade">${plan.upgrade}</p>` : ''}
  </article>`;
}

/** @type {import('../components/layout.mjs').Page} */
export const pricing = {
  path: '/pricing/',
  title: 'Pricing for Organizations and Individuals',
  description: 'Compare SenseHire plans for hiring teams and individuals: monthly and annual prices including GST, seats, interviews, assessments and usage credits.',
  connectSrc: [plansBase.origin],
  hideMobileCta: true,
  priority: 0.9,
  breadcrumbs: [{ name: 'Pricing', path: '/pricing/' }],
  jsonLd: [faqJsonLd([...pricingFaqs, ...individualFaqs])],
  render: () => html`
${pageHero({
  trail: [{ name: 'Pricing', path: '/pricing/' }],
  eyebrow: 'Pricing',
  title: 'Plans for <em>teams and individuals.</em>',
  lead: 'Compare hiring plans for your organization or choose a personal plan for interview practice, CV analysis and learning.',
})}

<div data-pricing data-plans-base="${esc(plansBase.href)}" data-app-origin="${site.app.signInUrl ? esc(new URL(site.app.signInUrl).origin) : ''}" data-pending="${esc(notYetAvailable.join('|'))}">
<section class="section section--flush-top" aria-labelledby="plans-title">
  <div class="container container--wide">
    <h2 class="sr-only" id="plans-title">Plans</h2>
    <div class="pricing-controls">
      <div class="billing-toggle plan-audience" role="group" aria-label="Plan type">
        <label><input type="radio" name="plan-type" value="organizations" aria-controls="sensehire-plans-organizations" checked>${icon('building')} Organization</label>
        <label><input type="radio" name="plan-type" value="individuals" aria-controls="sensehire-plans-individuals">${icon('graduation-cap')} Individual</label>
      </div>
      <div class="billing-toggle" data-billing-toggle role="group" aria-label="Billing period" hidden>
        <button type="button" value="monthly" aria-pressed="true">Monthly</button>
        <button type="button" value="annual" aria-pressed="false">Annual<small>2 months free</small></button>
      </div>
    </div>
    <p class="note center plan-status" role="status"></p>
    <div id="sensehire-plans-organizations" data-catalog="organizations" data-saving="2 months free">
      <div class="plans">${plans.map(planCard)}</div>
      <p class="note center plan-footnote">Prices in INR, including GST at the rate in brackets. Credits arrive every month with the plan. Nothing is charged beyond the plan unless an admin buys a pack. <a href="#calculator">How credits work</a></p>
    </div>
    <div id="sensehire-plans-individuals" data-catalog="individuals" data-saving="2 months free">
      <div class="plans">${individualPlans.map(planCard)}</div>
      <p class="note center plan-footnote">Prices in INR, including GST at the rate in brackets.</p>
    </div>
    <p class="note center" data-org-details>${notYetAvailable.join(' and ')} are part of the plan list but not available yet. Our team switches Assessment Hub on for your organization.</p>
  </div>
</section>

<div data-org-details>
<section class="section section--subtle" aria-labelledby="compare-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Compare', title: 'What each plan includes', id: 'compare-title' })}
    <div class="table-wrap" tabindex="0" role="region" aria-label="Plan comparison table">
      <table class="data data--compare">
        <thead>
          <tr>${['Plan', 'Credits', 'Seats', 'Interview limits', 'Assessments', 'Recordings'].map(label => `<th scope="col">${label}</th>`)}</tr>
        </thead>
        <tbody>
          ${plans.map(plan => html`<tr>
            <th scope="row">${plan.name}</th>
            <td>${plan.creditTitle} · ${plan.creditNote}</td>
            <td>${plan.seatLimit}</td>
            <td>${plan.interviewLimit}</td>
            <td>${plan.assessments}</td>
            <td>${plan.recordings}</td>
          </tr>`)}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="terms-title" id="calculator">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Usage and billing</p>
        <h2 id="terms-title">How credits work</h2>
        ${checklist(creditRates)}
      </div>
      <div data-reveal>
        ${callout({ icon: 'line-chart', tone: 'accent', title: 'What would this return?', body: 'Estimate the interviewer hours you would get back, with every assumption visible and editable.' })}
        <div class="btn-row" style="margin-top:1.25rem">
          ${button({ href: '/roi-calculator/', label: 'Open the ROI calculator', variant: 'secondary', arrow: true, track: 'cta_roi', trackLabel: 'pricing' })}
        </div>
      </div>
    </div>
  </div>
</section>

</div>
<section class="section section--subtle" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'Pricing questions', id: 'faq-title' })}
    <div data-org-details>${faqList(pricingFaqs)}</div>
    <div data-individual-details>${faqList(individualFaqs)}</div>
    <p style="margin-top:1.5rem">${linkArrow('/faq/', 'All questions and answers', 'pricing_faq')}</p>
  </div>
</section>

<div data-org-details>
${ctaBand({ id: 'cta-pricing', title: 'Not sure which plan fits?', text: 'Tell us how many first-round interviews you run a month and how many people review them. We will point you to a plan, or tell you if you do not need us yet.', primary: { href: '/contact/?interest=sales', label: 'Talk to sales', track: 'cta_sales' }, secondary: { href: '/contact/?interest=trial', label: 'Request a trial' } })}
</div>
</div>
`,
};

const calcPlans = plans.filter((p) => p.id !== 'trial').map((p) => ({ name: p.name, cap: p.interviewsPerMonth, price: p.monthly, credits: p.credits, maxMinutes: p.minutes }));

function slider(name, label, min, max, step, value, hint) {
  return html`<div class="calc__field">
    <label for="calc-${name}"><span>${label}</span><output data-out="${name}" for="calc-${name}"></output></label>
    <input id="calc-${name}" name="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-describedby="calc-${name}-hint">
    <p id="calc-${name}-hint">${hint}</p>
  </div>`;
}

/** @type {import('../components/layout.mjs').Page} */
export const roiCalculator = {
  path: '/roi-calculator/',
  title: 'AI Interview ROI Calculator',
  description: 'Estimate the interviewer hours an AI first-round interview would return each month. Every assumption is visible and editable.',
  priority: 0.6,
  breadcrumbs: [{ name: 'ROI calculator', path: '/roi-calculator/' }],
  render: () => html`
${pageHero({
  trail: [{ name: 'ROI calculator', path: '/roi-calculator/' }],
  eyebrow: 'ROI calculator',
  title: 'Estimate the time <em>you could save.</em>',
  lead: 'Adjust your volume and interview times to estimate monthly capacity and plan cost. Your inputs stay in this browser.',
})}

<section class="section section--flush-top" aria-labelledby="calc-title">
  <div class="container">
    <h2 class="sr-only" id="calc-title">Calculator</h2>
    <div class="calc" data-calculator data-quarter-hour="${quarterHourCredits}" data-plans="${esc(JSON.stringify(calcPlans))}">
      <div class="calc__panel" role="group" aria-label="Your assumptions">
        <h3 class="h4" style="margin-bottom:1.25rem">Your assumptions</h3>
        ${slider('interviews', 'First-round interviews a month', 20, 1500, 10, 200, 'All first rounds, across roles.')}
        ${slider('minutes', 'Interviewer time per first round', 20, 120, 5, 60, 'Minutes, including preparation and the write-up.')}
        ${slider('duration', 'AI voice interview length', 15, 60, 15, 30, 'Excludes any coding or whiteboard rounds.')}
        ${slider('share', 'Share you would move to the AI interviewer', 10, 100, 5, 70, 'Some roles will stay with a human first round.')}
        ${slider('review', 'Reviewer time per AI interview report', 5, 40, 1, 12, 'Minutes a recruiter or manager spends reading the report and recording a review.')}
        ${slider('cost', 'Loaded cost of an interviewer hour', 500, 6000, 100, 1800, 'Salary and overheads, in rupees.')}
      </div>
      <div class="calc__panel calc__panel--result" aria-live="polite">
        <h3 class="h4" style="margin-bottom:1.25rem">Estimate</h3>
        <dl class="calc__results">
          <div><dt>Interviewer hours returned a month</dt><dd data-out="hours">–</dd></div>
          <div><dt>Value of those hours</dt><dd data-out="value">–</dd></div>
          <div><dt>Voice credits per month</dt><dd data-out="credits">–</dd></div>
          <div><dt>Interviews moved to SenseHire per month · <span data-out="moved">–</span></dt><dd style="font-size:1.25rem"><span data-out="plan">–</span> plan<span class="note" data-out="planPrice"></span></dd></div>
          <div style="border-bottom:0;padding-bottom:0"><dt>Value of hours less the plan price</dt><dd data-out="net">–</dd></div>
        </dl>
        <p class="calc__formula"><strong>How it is worked out.</strong> Hours returned = interviews × share moved × (interviewer minutes − review minutes) ÷ 60. Value = hours × hourly cost. The estimate uses the smallest paid plan covering monthly scheduling, interview length and voice credits. The price includes GST. The estimate excludes other credit use and setup time. Time saved only produces a financial benefit if you can put it to other work.</p>
        <div class="btn-row" style="margin-top:1.5rem">
          ${button({ href: '/contact/?interest=sales', label: 'Discuss this estimate', arrow: true, track: 'cta_sales', trackLabel: 'roi' })}
        </div>
      </div>
    </div>
    <noscript><p class="note" style="margin-top:1rem">The calculator needs JavaScript. The formula is: interviews × share moved × (interviewer minutes − review minutes) ÷ 60 × hourly cost.</p></noscript>
  </div>
</section>

${ctaBand({ id: 'cta-roi' })}
`,
};

/** @type {import('../components/layout.mjs').Page} */
export const contact = {
  path: '/contact/',
  title: 'Request a SenseHire Demo',
  description: 'See a SenseHire AI interview and its evaluation report for a role you hire for. Request a 14-day trial or discuss plans and security with sales.',
  priority: 0.8,
  hideMobileCta: true,
  breadcrumbs: [{ name: 'Contact', path: '/contact/' }],
  render: () => html`
<section class="page-hero" id="sales">
  <div class="page-hero__glow" aria-hidden="true"></div>
  <div class="container">
    <div class="contact-grid">
      <div class="page-hero__copy">
        <p class="eyebrow">Connect us</p>
        <h1>See SenseHire <em>in action.</em></h1>
        <p class="lead">Tell us about your industry and a role you’re hiring for. We’ll walk through an interview for that role and show how to check the report against the candidate’s answers.</p>
        <p style="margin-top:1.5rem">Email us directly at <a href="mailto:${site.contact.supportEmail}" data-track="email_click" data-track-label="contact">${site.contact.supportEmail}</a>.</p>
        <p style="margin-top:1rem">${linkArrow('/platform/evaluation-reports/', 'View a sample report', 'contact_report')}</p>
      </div>
      <form class="form-card" data-lead-form method="post" novalidate aria-labelledby="form-title">
        <h2 class="h3" id="form-title">Tell us about your hiring</h2>
        <p class="note" style="margin:0.75rem 0 1.25rem">${site.lead.endpoint
          ? 'We’ll send your details to the SenseHire sales team for a reply.'
          : 'This form opens a draft in your email app. Review it and press send to contact our team.'}</p>
        <noscript><p>To use this form, enable JavaScript. You can also email <a href="mailto:${site.contact.supportEmail}">${site.contact.supportEmail}</a>.</p></noscript>
        <!-- The submit handler enables the fieldset only after it can prevent native submission. -->
        <fieldset class="form" disabled style="min-inline-size:0;border:0;padding:0;margin:0">
          <div class="form__row">
            <div class="field">
              <label for="f-name">Full name</label>
              <input id="f-name" name="name" type="text" maxlength="120" autocomplete="name" required aria-describedby="f-name-error">
              <p class="field__error" id="f-name-error">Enter your name.</p>
            </div>
            <div class="field">
              <label for="f-email">Work email</label>
              <input id="f-email" name="email" type="email" maxlength="254" autocomplete="email" required aria-describedby="f-email-error">
              <p class="field__error" id="f-email-error">Enter a valid email address.</p>
            </div>
          </div>
          <div class="form__row">
            <div class="field">
              <label for="f-company">Company or organization</label>
              <input id="f-company" name="company" type="text" maxlength="160" autocomplete="organization" required aria-describedby="f-company-error">
              <p class="field__error" id="f-company-error">Enter your company or organization.</p>
            </div>
            <div class="field">
              <label for="f-interest">What would you like?</label>
              <select id="f-interest" name="interest">
                <option value="demo">A product demo</option>
                <option value="trial">A 14-day trial</option>
                <option value="sales">Connect us</option>
                <option value="starter">Starter plan</option>
                <option value="growth">Growth plan</option>
                <option value="business">Business plan</option>
                <option value="enterprise">Enterprise terms</option>
                <option value="gcc">GCC workforce planning</option>
                <option value="assessments">Assessment Hub</option>
                <option value="integrations">A connection to our hiring or HR system</option>
                <option value="security">A security review</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="f-industry">Industry (optional)</label>
            <select id="f-industry">
              <option value="">Select an industry</option>
              ${industryOptions(true)}
            </select>
          </div>
          <details class="form__optional">
            <summary style="cursor:pointer;color:var(--link);font-weight:500">Add hiring details (optional)</summary>
            <div class="form" style="margin-top:1rem">
              <div class="form__row">
                <div class="field">
                  <label for="f-title">Your role</label>
                  <input id="f-title" name="title" type="text" maxlength="120" autocomplete="organization-title">
                </div>
                <div class="field">
                  <label for="f-volume">Interviews per month</label>
                  <select id="f-volume" name="volume">
                    <option value="">Choose…</option>
                    <option>Fewer than 50</option>
                    <option>50 to 200</option>
                    <option>200 to 600</option>
                    <option>More than 600</option>
                  </select>
                </div>
              </div>
              <div class="field">
                <label for="f-message">Anything we should know?</label>
                <textarea id="f-message" name="message" rows="3" maxlength="960" placeholder="Which role or situation would you like to explore?" aria-describedby="f-message-hint"></textarea>
                <p class="field__hint" id="f-message-hint">Please leave out candidate names, résumés and other personal details.</p>
              </div>
            </div>
          </details>
          <div class="field form__consent" style="display:grid;grid-template-columns:auto 1fr;column-gap:0.75rem">
            <input type="checkbox" id="f-consent" required aria-describedby="f-consent-error" style="height:1.5rem;width:1.5rem;margin:0;accent-color:var(--accent);cursor:pointer">
            <label for="f-consent" style="cursor:pointer;margin:0">I agree to SenseHire using my details to respond to this request.</label>
            <p class="field__error" id="f-consent-error" style="grid-column:2">Confirm that we may use these details to reply.</p>
          </div>
          <p class="form__status" data-form-status role="status" aria-live="polite"></p>
          <div class="btn-row">
            <button class="btn btn--primary btn--lg" type="submit" data-track="lead_attempt" data-track-label="contact">${site.lead.endpoint ? 'Send request' : 'Prepare email request'}</button>
            <button class="btn btn--secondary" type="button" data-copy-request hidden>Copy the request text</button>
          </div>
          <div class="field" data-manual-copy hidden>
            <label for="f-copy">Select and copy your request</label>
            <textarea id="f-copy" rows="5" readonly></textarea>
          </div>
          <p class="note">Read our <a href="/legal/privacy/">privacy notice</a> to see how we handle your details.</p>
        </fieldset>
      </form>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="next-title">
  <div class="container">
    ${sectionHead({ title: 'What happens next', id: 'next-title' })}
    <div class="feature-list feature-list--3">
      <div class="feature-list__item"><span class="feature-list__icon">${icon('briefcase')}</span><div><h3 class="h4">Plan a demo</h3><p>We’ll agree on a time by email. Bring a job description and a question you’d like to ask.</p></div></div>
      <div class="feature-list__item"><span class="feature-list__icon">${icon('play')}</span><div><h3 class="h4">Explore a trial</h3><p>Our team can set up a 14-day trial for ${plans.find(plan => plan.id === 'trial')?.seats} users. <a href="/pricing/#trial">See the trial limits</a>.</p></div></div>
      <div class="feature-list__item"><span class="feature-list__icon">${icon('shield-check')}</span><div><h3 class="h4">Review requirements</h3><p>Ask about your ATS, identity provider or data region. <a href="/security/">Review security controls</a>.</p></div></div>
    </div>
  </div>
</section>
`,
};
