// @ts-check
import { html, esc } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { sectionHead, button, linkArrow, checklist, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { plans, comparison, extraSeat, inr, GST_PERCENT } from '../content/plans.mjs';
import { faqGroups } from '../content/faqs.mjs';
import { site, absoluteUrl } from '../site.config.mjs';

const pricingFaqs = faqGroups.find((g) => g.id === 'pricing')?.items ?? [];

function planCard(plan) {
  const contact = `/contact/?interest=${plan.cta.interest}`;
  let price;
  if (plan.monthly === null) {
    price = `<p class="plan__price">By contract</p><p class="plan__note">Annual invoice against a purchase order.</p>`;
  } else if (plan.monthly === 0) {
    price = `<p class="plan__price">₹0<small>for 14 days</small></p><p class="plan__note">Opened by our team on request. No payment details needed.</p>`;
  } else {
    const perMonthAnnual = Math.round((plan.yearly ?? 0) / 12);
    price = html`<p class="plan__price" data-period="monthly">${inr(plan.monthly)}<small>a month</small></p>
      <p class="plan__price" data-period="annual" hidden>${inr(plan.yearly ?? 0)}<small>a year</small></p>
      <p class="plan__note" data-period="monthly">Billed monthly, before ${GST_PERCENT}% GST.</p>
      <p class="plan__note" data-period="annual" hidden>About ${inr(perMonthAnnual)} a month. Two months free, before ${GST_PERCENT}% GST.</p>`;
  }
  return html`<article class="plan${plan.featured ? ' plan--featured' : ''}" id="${plan.id}" aria-labelledby="plan-${plan.id}">
    ${plan.featured ? '<span class="plan__flag">Recommended</span>' : ''}
    <h3 class="plan__name" id="plan-${plan.id}">${plan.name}</h3>
    <p class="plan__for">${plan.audience}</p>
    ${price}
    ${button({ href: contact, label: plan.cta.label, variant: plan.featured ? 'primary' : 'secondary', track: 'plan_cta', trackLabel: plan.id })}
    ${checklist(plan.highlights)}
  </article>`;
}

function cell(value) {
  if (value === true) return `<span class="yes">${icon('check', { label: 'Included' })}</span>`;
  if (value === false) return `<span class="no">${icon('minus', { label: 'Not included' })}</span>`;
  return esc(value);
}

/** @type {import('../components/layout.mjs').Page} */
export const pricing = {
  path: '/pricing/',
  title: 'Pricing and Plans in INR',
  description: 'SenseHire pricing in rupees: Starter ₹14,999, Growth ₹39,999 and Business ₹99,999 a month, plus a 14-day trial and Enterprise by contract.',
  priority: 0.9,
  breadcrumbs: [{ name: 'Pricing', path: '/pricing/' }],
  jsonLd: [
    faqJsonLd(pricingFaqs),
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'SenseHire',
      description: 'AI interview and talent intelligence platform.',
      brand: { '@type': 'Brand', name: 'SenseHire' },
      offers: plans.filter((p) => p.monthly).map((p) => ({
        '@type': 'Offer', name: `${p.name} plan`, price: String(p.monthly), priceCurrency: 'INR', url: absoluteUrl(`/pricing/#${p.id}`),
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.monthly), priceCurrency: 'INR', unitText: 'month', valueAddedTaxIncluded: false },
      })),
    },
  ],
  render: () => html`
${pageHero({
  trail: [{ name: 'Pricing', path: '/pricing/' }],
  eyebrow: 'Pricing',
  title: 'Plans in rupees, with the limits written down',
  lead: `Each plan includes a number of seats and interviews a month. Prices are before ${GST_PERCENT}% GST. Plans are activated by our team against an order; online payment is not available yet.`,
})}

<section class="section section--flush-top" aria-labelledby="plans-title">
  <div class="container container--wide">
    <h2 class="sr-only" id="plans-title">Plans</h2>
    <div class="center">
      <div class="billing-toggle" data-billing-toggle role="group" aria-label="Billing period">
        <button type="button" value="monthly" aria-pressed="true">Monthly</button>
        <button type="button" value="annual" aria-pressed="false">Annual<small>2 months free</small></button>
      </div>
    </div>
    <div class="plans">
      ${plans.map(planCard)}
    </div>
    <p class="note center" style="margin-top:1.5rem">Extra seats: Starter ${inr(extraSeat.starter)}, Growth ${inr(extraSeat.growth)}, Business ${inr(extraSeat.business)} per seat a month, up to the plan's maximum. All prices exclude ${GST_PERCENT}% GST.</p>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="compare-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Compare', title: 'What each plan includes', id: 'compare-title' })}
    <div class="table-wrap" tabindex="0" role="region" aria-label="Plan comparison table">
      <table class="data data--compare">
        <caption>Seats and interviews a month are enforced by the product. Other rows are plan terms.</caption>
        <thead>
          <tr><th scope="col">Capability</th>${plans.map((p) => `<th scope="col">${p.name}</th>`)}</tr>
        </thead>
        <tbody>
          ${comparison.map((group) => html`<tr class="group"><th scope="colgroup" colspan="${plans.length + 1}">${group.group}</th></tr>
          ${group.rows.map((row) => `<tr><th scope="row">${row.label}</th>${row.values.map((v) => `<td>${cell(v)}</td>`).join('')}</tr>`)}`)}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="terms-title" id="calculator">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">The small print, in normal print</p>
        <h2 id="terms-title">How buying works today</h2>
        ${checklist([
          '<strong>Trial:</strong> 14 days, opened by our team after a short call. No payment details are taken.',
          '<strong>Paid plans:</strong> activated against an order. You are invoiced; there is no card checkout yet.',
          '<strong>Limits:</strong> when seats or monthly interviews run out, new invitations or interviews are refused with a clear message until the plan changes or the month rolls over.',
          '<strong>Enterprise:</strong> seats, volume, data region and identity set-up are agreed in a contract and invoiced annually.',
        ])}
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

<section class="section section--subtle" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'Pricing questions', id: 'faq-title' })}
    ${faqList(pricingFaqs)}
    <p style="margin-top:1.5rem">${linkArrow('/faq/', 'All questions and answers', 'pricing_faq')}</p>
  </div>
</section>

${ctaBand({ id: 'cta-pricing', title: 'Not sure which plan fits?', text: 'Tell us how many first-round interviews you run a month and how many people review them. We will point you to a plan, or tell you if you do not need us yet.', primary: { href: '/contact/', label: 'Talk to sales' }, secondary: { href: '/contact/?interest=trial', label: 'Request a trial' } })}
`,
};

const calcPlans = plans.filter((p) => p.id !== 'trial').map((p) => ({ name: p.name, cap: p.interviewsPerMonth, price: p.monthly }));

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
  title: 'How many interviewer hours would this return?',
  lead: 'Move the sliders to match your own hiring. The arithmetic is shown below the result, nothing you enter leaves your browser, and the output is an estimate from your inputs, not a measured customer result.',
})}

<section class="section section--flush-top" aria-labelledby="calc-title">
  <div class="container">
    <h2 class="sr-only" id="calc-title">Calculator</h2>
    <div class="calc" data-calculator data-plans="${esc(JSON.stringify(calcPlans))}">
      <div class="calc__panel" role="group" aria-label="Your assumptions">
        <h3 class="h4" style="margin-bottom:1.25rem">Your assumptions</h3>
        ${slider('interviews', 'First-round interviews a month', 20, 1500, 10, 200, 'All first rounds, across roles.')}
        ${slider('minutes', 'Interviewer time per first round', 20, 120, 5, 60, 'Minutes, including preparation and the write-up.')}
        ${slider('share', 'Share you would move to the AI interviewer', 10, 100, 5, 70, 'Some roles will stay with a human first round.')}
        ${slider('review', 'Reviewer time per AI interview report', 5, 40, 1, 12, 'Minutes a recruiter or manager spends reading the report and recording a review.')}
        ${slider('cost', 'Loaded cost of an interviewer hour', 500, 6000, 100, 1800, 'Salary and overheads, in rupees.')}
      </div>
      <div class="calc__panel calc__panel--result" aria-live="polite">
        <h3 class="h4" style="margin-bottom:1.25rem">Estimate</h3>
        <dl class="calc__results">
          <div><dt>Interviewer hours returned a month</dt><dd data-out="hours">–</dd></div>
          <div><dt>Value of those hours</dt><dd data-out="value">–</dd></div>
          <div><dt>Interviews moved to SenseHire a month: <span data-out="moved">–</span></dt><dd style="font-size:1.25rem"><span data-out="plan">–</span> plan<span class="note" data-out="planPrice"></span></dd></div>
          <div style="border-bottom:0;padding-bottom:0"><dt>Value of hours less the plan price</dt><dd data-out="net">–</dd></div>
        </dl>
        <p class="calc__formula"><strong>How it is worked out.</strong> Hours returned = interviews × share moved × (interviewer minutes − review minutes) ÷ 60. Value = hours × hourly cost. The plan is the smallest one whose monthly interview limit covers the interviews moved. Not included: set-up time, GST, extra seats, and any change in the quality or speed of hiring.</p>
        <div class="btn-row" style="margin-top:1.5rem">
          ${button({ href: '/contact/', label: 'Check these numbers with us', arrow: true, track: 'cta_demo', trackLabel: 'roi' })}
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
  title: 'Request a Demo',
  description: 'Request a SenseHire demo on one of your own open roles, ask for a 14-day trial, or talk to sales about plans, security and deployment.',
  priority: 0.8,
  hideMobileCta: true,
  breadcrumbs: [{ name: 'Contact', path: '/contact/' }],
  render: () => html`
<section class="page-hero" id="sales">
  <div class="page-hero__glow" aria-hidden="true"></div>
  <div class="container">
    <div class="contact-grid" style="margin-top:clamp(1.5rem,1rem + 2.4vw,3rem)">
      <div>
        <p class="eyebrow">Request a demo</p>
        <h1 style="margin-top:1.1rem">See it run on a role you are hiring for</h1>
        <p class="lead" style="margin-top:1.1rem">Send us one open requisition. We will set up the interview, run it with you, and walk through the report your reviewers would receive.</p>
        <ol class="steps" style="margin-top:2rem">
          <li class="steps__item"><h2 class="h4">We reply by e-mail</h2><p>From a person, to agree a time that suits you.</p></li>
          <li class="steps__item"><h2 class="h4">A 30-minute working session</h2><p>Your role, your questions, a live interview and its report.</p></li>
          <li class="steps__item"><h2 class="h4">You decide what is next</h2><p>A 14-day trial, a security review, or nothing at all.</p></li>
        </ol>
        <p style="margin-top:2rem">Prefer e-mail? Write to <a href="mailto:${site.contact.salesEmail}" data-track="email_click" data-track-label="contact">${site.contact.salesEmail}</a>.</p>
      </div>
      <div class="form-card">
        <form class="form" data-lead-form novalidate aria-labelledby="form-title">
          <h2 class="h3" id="form-title">Tell us about your hiring</h2>
          <div class="form__row">
            <div class="field">
              <label for="f-name">Full name</label>
              <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-error">
              <p class="field__error" id="f-name-error">Enter your name.</p>
            </div>
            <div class="field">
              <label for="f-email">Work e-mail</label>
              <input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-error">
              <p class="field__error" id="f-email-error">Enter a valid e-mail address.</p>
            </div>
          </div>
          <div class="form__row">
            <div class="field">
              <label for="f-company">Company</label>
              <input id="f-company" name="company" type="text" autocomplete="organization" required aria-describedby="f-company-error">
              <p class="field__error" id="f-company-error">Enter your company.</p>
            </div>
            <div class="field">
              <label for="f-title">Your role <span class="optional">(optional)</span></label>
              <input id="f-title" name="title" type="text" autocomplete="organization-title">
            </div>
          </div>
          <div class="form__row">
            <div class="field">
              <label for="f-volume">First-round interviews a month <span class="optional">(optional)</span></label>
              <select id="f-volume" name="volume">
                <option value="">Choose…</option>
                <option>Fewer than 50</option>
                <option>50 to 200</option>
                <option>200 to 600</option>
                <option>More than 600</option>
              </select>
            </div>
            <div class="field">
              <label for="f-interest">What would you like?</label>
              <select id="f-interest" name="interest">
                <option value="demo">A demo on one of our roles</option>
                <option value="trial">A 14-day trial</option>
                <option value="starter">Starter plan</option>
                <option value="growth">Growth plan</option>
                <option value="business">Business plan</option>
                <option value="enterprise">Enterprise terms</option>
                <option value="gcc">GCC workforce planning</option>
                <option value="security">A security review</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="f-message">Anything we should know? <span class="optional">(optional)</span></label>
            <textarea id="f-message" name="message" rows="4"></textarea>
          </div>
          <p class="form__status" data-form-status role="status" aria-live="polite"></p>
          <div class="btn-row">
            <button class="btn btn--primary btn--lg" type="submit" data-track="lead_attempt" data-track-label="contact">${site.lead.endpoint ? 'Send request' : 'Prepare e-mail request'}</button>
            <button class="btn btn--secondary btn--lg" type="button" data-copy-request hidden>Copy the request text</button>
          </div>
          <p class="note">${site.lead.endpoint
            ? `We use these details to reply to your request. See the <a href="/legal/privacy/">privacy notice</a>.`
            : `This form does not send anything from this page. It opens a ready-written e-mail to ${site.contact.salesEmail} in your own mail app, and you press send. See the <a href="/legal/privacy/">privacy notice</a>.`}</p>
        </form>
      </div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="bring-title">
  <div class="container">
    ${sectionHead({ title: 'Useful to have ready', id: 'bring-title' })}
    <div class="grid grid--3">
      <div class="card"><span class="card__icon">${icon('briefcase')}</span><h3 class="h4">One open role</h3><p>A job description and the questions you ask in a first round today.</p></div>
      <div class="card"><span class="card__icon">${icon('shield-check')}</span><h3 class="h4">Your security questions</h3><p>Send the questionnaire ahead and we will answer it against what exists in the product.</p></div>
      <div class="card"><span class="card__icon">${icon('plug')}</span><h3 class="h4">Your systems</h3><p>Identity provider, ATS and data region, so we can tell you what is ready and what is not.</p></div>
    </div>
  </div>
</section>
`,
};
