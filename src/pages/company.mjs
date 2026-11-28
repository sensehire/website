// @ts-check
import { html, esc } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { sectionHead, button, linkArrow, card, ctaBand, pageHero } from '../components/ui.mjs';
import { site } from '../site.config.mjs';

const principles = [
  ['user-check', 'A person signs every decision', 'We build tools that inform a hiring decision and record who made it. We will not build one that makes it.'],
  ['search', 'Show the evidence', 'A score without its reasons is an opinion. Every graded score in the product points to the words it rests on.'],
  ['minus', 'Say what it does not do', 'Each product page on this site ends with the limits of that capability, because that is what buyers need to know.'],
  ['eye', 'Feelings are not scored', 'No emotion, sentiment or deception estimate is scored or shown to a reviewer. That is a design rule, recorded as an architecture decision.'],
  ['lock', 'Privacy is a feature', 'Consent, erasure and retention are built into the product, not handled in a separate tool.'],
  ['wallet', 'Prices in the open', 'Plans are published in rupees with their limits, so you can decide whether to talk to us.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const company = {
  path: '/company/',
  title: 'About SenseHire',
  description: 'SenseHire builds an AI interview and talent intelligence platform: interview every qualified candidate, show the evidence, let people decide.',
  priority: 0.6,
  breadcrumbs: [{ name: 'About', path: '/company/' }],
  render: () => html`
${pageHero({
  trail: [{ name: 'About', path: '/company/' }],
  eyebrow: 'About SenseHire',
  title: 'Interview every qualified candidate. Show the evidence. Let people decide.',
  lead: 'Most candidates are filtered out by a CV scan because there are not enough interviewer hours to talk to them. We are building the platform that makes a real first conversation possible for all of them, and makes the decision that follows easier to defend.',
})}

<section class="section section--line" aria-labelledby="mission-title" id="vision">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Mission</p>
        <h2 id="mission-title">Make a fair first interview something every candidate gets</h2>
        <p>A structured interview is one of the better predictors of how someone will do in a job, and one of the first things to go when hiring gets busy. Our mission is to make it routine: the same questions for the same role, an interviewer that does not need to be booked, and a record of what was said.</p>
      </div>
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Vision</p>
        <h2>One record from the workforce plan to the hire</h2>
        <p>We think planning, sourcing, interviewing and deciding belong in one system, so the skill a planner asks for is the skill a candidate is interviewed on. We started with the interview and the evidence behind it, and we are extending that record back into workforce planning for Global Capability Centers.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="principles-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Principles', title: 'What we hold ourselves to', id: 'principles-title' })}
    <div class="feature-list feature-list--3">
      ${principles.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="stage-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Where we are</p>
        <h2 id="stage-title">An early company with a working product</h2>
        <p>SenseHire is at an early stage. The product on this site exists and the screenshots are real, but we do not yet have customer logos, case studies or certifications to show you, and you will not find invented ones here.</p>
        <p>What we can offer is a working session on one of your own roles, a trial, and direct answers about what is built and what is not.</p>
        <div class="btn-row">
          ${button({ href: '/contact/', label: 'Request a demo', arrow: true, track: 'cta_demo', trackLabel: 'company' })}
          ${button({ href: '/tour/', label: 'Take the product tour', variant: 'secondary', track: 'cta_tour', trackLabel: 'company' })}
        </div>
      </div>
      <div data-reveal>
        <h3 class="h4" style="margin-bottom:1rem">On the roadmap</h3>
        <ul class="limits" role="list">
          <li>${icon('route')}<span>Connectors for applicant tracking and HR systems, and calendar sync</span></li>
          <li>${icon('route')}<span>Online payment and self-service sign-up</span></li>
          <li>${icon('route')}<span>WhatsApp and SMS for candidate outreach</span></li>
          <li>${icon('route')}<span>Independent security attestation and a published bias audit</span></li>
          <li>${icon('route')}<span>More interview languages, starting with Hindi</span></li>
          <li>${icon('route')}<span>Forecasting in workforce planning</span></li>
        </ul>
        <p class="note" style="margin-top:0.75rem">A roadmap is a statement of intent, not a commitment to dates.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="reach-title" id="customers">
  <div class="container">
    ${sectionHead({ title: 'Get in touch', id: 'reach-title' })}
    <div class="related">
      ${card({ icon: 'play', title: 'Sales and demos', body: `Write to ${site.contact.salesEmail}, or use the form.`, href: '/contact/', cta: 'Request a demo' })}
      ${card({ icon: 'shield-check', title: 'Security reviews', body: 'Send your questionnaire and we will answer it against the product.', href: '/contact/?interest=security', cta: 'Request a security review' })}
      ${card({ icon: 'help-circle', title: 'Product support', body: `Existing users can reach support from Help and Support inside the product, or at ${site.contact.supportEmail}.`, href: '/faq/', cta: 'Questions and answers' })}
    </div>
  </div>
</section>

${ctaBand({ id: 'cta-company' })}
`,
};

const UPDATED = '28 November 2026';

function leadSentence() {
  return site.lead.endpoint
    ? 'When you submit the demo request form, the details you enter (name, work e-mail, company and anything you write) are sent to us so that we can reply.'
    : 'The demo request form does not transmit anything from this website. It prepares an e-mail in your own mail application, addressed to us. If you send that e-mail, we receive what you wrote and your e-mail address, as with any e-mail.';
}

function analyticsSentence() {
  if (site.analytics.provider === 'plausible') return 'We use Plausible Analytics to count page views. It does not use cookies and does not collect personal data.';
  if (site.analytics.provider === 'gtm') return 'We use Google Tag Manager to load analytics tags. These may set cookies and process your IP address; you will be asked for consent where the law requires it.';
  return 'This website does not use analytics, advertising or tracking scripts, and it does not load anything from third-party servers.';
}

/** @type {import('../components/layout.mjs').Page} */
export const privacy = {
  path: '/legal/privacy/',
  title: 'Website Privacy Notice',
  description: 'How the SenseHire website handles personal data: no cookies or trackers, a demo form that opens your own e-mail application, and how to contact us about privacy.',
  priority: 0.3,
  breadcrumbs: [{ name: 'Privacy', path: '/legal/privacy/' }],
  render: () => html`
${pageHero({ trail: [{ name: 'Privacy', path: '/legal/privacy/' }], eyebrow: 'Legal', title: 'Website privacy notice', lead: 'This notice covers this website, sensehire.ai. It is written to be read.' })}
<section class="section section--flush-top">
  <div class="container">
    <div class="prose">
      <p class="updated">Last updated ${UPDATED}.</p>
      <h2>Who we are</h2>
      <p>This website is operated by SenseHire Private Limited ("SenseHire", "we"). You can reach us about privacy at <a href="mailto:${site.contact.salesEmail}">${site.contact.salesEmail}</a>; please put "Privacy" in the subject line.</p>
      <h2>What this website collects</h2>
      <ul>
        <li><strong>Cookies:</strong> none. The site stores one setting in your browser's local storage, your choice of light or dark theme. It never leaves your device.</li>
        <li><strong>Analytics and tracking:</strong> ${analyticsSentence()}</li>
        <li><strong>The demo request form:</strong> ${leadSentence()}</li>
        <li><strong>The ROI calculator:</strong> the numbers you enter are used in your browser only and are not sent anywhere.</li>
        ${site.app.signInUrl ? `<li><strong>Signing in:</strong> before sending you on, the Sign in page checks that the SenseHire application at ${esc(new URL(site.app.signInUrl).host)} answers. That check is a plain request from your browser to our application's server, which, like any web server, sees technical data such as your IP address. Nothing you type on this website is sent with it.</li>` : ''}
        <li><strong>Server logs:</strong> the site is served by GitHub Pages. Like any web host, GitHub processes technical data such as your IP address when you request a page, under its own privacy statement.</li>
      </ul>
      <h2>If you e-mail us</h2>
      <p>We use what you send us to reply and to follow up on your enquiry. We do not sell personal data. Our e-mail is hosted by a third-party provider, which processes it on our behalf.</p>
      <h2>The SenseHire product</h2>
      <p>This notice does not cover the SenseHire product. When an organisation uses SenseHire to interview you, that organisation decides why and how your data is used, and its own privacy notice applies. Candidates can see and withdraw their consents and raise access or erasure requests from inside the product, or by contacting the organisation that invited them.</p>
      <h2>Your choices</h2>
      <p>You can ask us what personal data we hold about you from your contact with us, and ask us to correct or delete it, by writing to the address above. Depending on where you live, data-protection law may give you further rights.</p>
      <h2>Changes</h2>
      <p>If we change how this website handles personal data, for example by adding an analytics service, we will update this notice and its date before the change takes effect.</p>
    </div>
  </div>
</section>
`,
};

/** @type {import('../components/layout.mjs').Page} */
export const terms = {
  path: '/legal/terms/',
  title: 'Website Terms of Use',
  description: 'Terms for using the SenseHire website. Use of the SenseHire product is governed by the agreement between SenseHire and each customer.',
  priority: 0.3,
  breadcrumbs: [{ name: 'Terms', path: '/legal/terms/' }],
  render: () => html`
${pageHero({ trail: [{ name: 'Terms', path: '/legal/terms/' }], eyebrow: 'Legal', title: 'Website terms of use', lead: 'These terms cover this website. They do not cover the SenseHire product.' })}
<section class="section section--flush-top">
  <div class="container">
    <div class="prose">
      <p class="updated">Last updated ${UPDATED}.</p>
      <h2>About these terms</h2>
      <p>This website is operated by SenseHire Private Limited. By using it you accept these terms. If you do not accept them, please do not use the website.</p>
      <h2>The product is covered by its own agreement</h2>
      <p>Access to and use of the SenseHire product is governed by the written agreement between SenseHire and the customer organisation, including its commercial and data-protection terms. Nothing on this website changes that agreement.</p>
      <h2>Information on this website</h2>
      <p>We describe the product as accurately as we can at the date shown on each page, including what it does not do. The product changes, so a description here is not a warranty that a capability will be available to you. Screenshots show sample data.</p>
      <p>Prices are shown in Indian rupees before tax and are an invitation to discuss an order, not an offer capable of acceptance. The price and terms that apply to you are those in your order or agreement.</p>
      <p>The ROI calculator produces an estimate from the numbers you enter. It is not a forecast or a guarantee of results.</p>
      <h2>Using the website</h2>
      <p>You may view, link to and quote from this website. You may not attempt to disrupt it, gain unauthorised access to it, or use it to mislead others about SenseHire.</p>
      <h2>Intellectual property</h2>
      <p>The SenseHire name and logo, and the text, images and software on this website, belong to SenseHire or its licensors. Fonts and icons are used under open-source licences.</p>
      <h2>Liability</h2>
      <p>The website is provided as it is. To the extent the law allows, SenseHire is not liable for loss arising from reliance on the website alone. Nothing in these terms limits liability that cannot be limited by law.</p>
      <h2>Contact</h2>
      <p>Questions about these terms can be sent to <a href="mailto:${site.contact.salesEmail}">${site.contact.salesEmail}</a>.</p>
    </div>
  </div>
</section>
`,
};

/** @type {import('../components/layout.mjs').Page} */
export const notFound = {
  path: '/404/',
  file: '404.html',
  title: 'Page not found',
  description: 'The page you were looking for is not here.',
  noindex: true,
  hideMobileCta: true,
  render: () => html`
<section class="section notfound">
  <div class="container container--text">
    <div>
      <p class="eyebrow" style="justify-content:center">404</p>
      <h1>This page is not here</h1>
      <p class="lead">The address may have changed when the site was rebuilt. These will get you back on track.</p>
      <div class="btn-row btn-row--center" style="margin-top:2rem">
        ${button({ href: '/', label: 'Home', arrow: true })}
        ${button({ href: '/platform/', label: 'Platform overview', variant: 'secondary' })}
        ${button({ href: '/contact/', label: 'Contact', variant: 'secondary' })}
      </div>
    </div>
  </div>
</section>
`,
};
