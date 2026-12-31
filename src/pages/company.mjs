// @ts-check
import { html, esc } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { sectionHead, button, linkArrow, card, ctaBand, pageHero } from '../components/ui.mjs';
import { site } from '../site.config.mjs';

const principles = [
  ['user-check', 'People make the decision', 'Recruiters and hiring managers record their reviews before the final decision.'],
  ['search', 'Show the evidence', 'Reviewers can trace a graded answer to the words behind it and see where the evidence falls short.'],
  ['minus', 'Explain the limits', 'We describe the coverage, requirements and limits of each capability before you start a trial.'],
  ['eye', 'Separate estimates from scores', 'Reports can include estimates of expression or tone. Those estimates stay separate from the score.'],
  ['lock', 'Privacy is a feature', 'Candidates can review their consent choices and request access to or erasure of their information.'],
  ['wallet', 'Prices in the open', 'Plans are published in rupees with their limits, so you can decide whether to talk to us.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const company = {
  path: '/company/',
  title: 'About SenseHire',
  description: 'Learn how SenseHire helps teams across industries use role-specific interviews, assessments, human review and workforce planning to decide whom to hire.',
  priority: 0.6,
  breadcrumbs: [{ name: 'About', path: '/company/' }],
  render: () => html`
${pageHero({
  trail: [{ name: 'About', path: '/company/' }],
  eyebrow: 'About SenseHire',
  title: 'Give more candidates a <em>first conversation.</em>',
  lead: 'We build AI interview and talent intelligence tools for teams that want to hear how applicants think, see their work and make a decision they can explain.',
})}

<section class="section section--line" aria-labelledby="mission-title" id="vision">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Mission</p>
        <h2 id="mission-title">Make structured interviews easier to offer</h2>
        <p>A teacher can explain how they reached a struggling class. A shift supervisor can describe how they handled a missing delivery. We want hiring teams to hear those stories even when calendars are full.</p>
        ${linkArrow('/industries/', 'Explore interviews by industry', 'about_industries')}
      </div>
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Vision</p>
        <h2>Put interview evidence to work again</h2>
        <p>Skills demonstrated today can matter for another role tomorrow. We want hiring teams to find that evidence again, with the candidate’s permission, and workforce planners to understand the skills their organization needs next.</p>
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
        <p class="eyebrow">Evaluating SenseHire</p>
        <h2 id="stage-title">Bring one role to a working session</h2>
        <p>Choose a role and bring the questions you use today. We can walk through a sample interview, inspect the report together and discuss how your team would review it.</p>
        <p>For a closer look, ask about a 14-day trial.</p>
        <div class="btn-row">
          ${button({ href: '/contact/', label: 'Request a demo', arrow: true, track: 'cta_demo', trackLabel: 'company' })}
          ${button({ href: '/tour/', label: 'Take the product tour', variant: 'secondary', track: 'cta_tour', trackLabel: 'company' })}
        </div>
      </div>
      <div data-reveal>
        <h3 class="h4" style="margin-bottom:1rem">What to check during a trial</h3>
        <ul class="limits" role="list">
          <li>${icon('route')}<span>How your question bank maps to the role</span></li>
          <li>${icon('route')}<span>How a candidate experiences a monitored interview</span></li>
          <li>${icon('route')}<span>Which evidence a hiring manager can review</span></li>
          <li>${icon('route')}<span>Which security controls depend on deployment</span></li>
          <li>${icon('route')}<span>Which systems need a separate integration</span></li>
          <li>${icon('route')}<span>How your interview length affects credit usage</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="reach-title" id="customers">
  <div class="container">
    ${sectionHead({ title: 'Get in touch', id: 'reach-title' })}
    <div class="related">
      ${card({ icon: 'play', title: 'Sales and demos', body: `Write to ${site.contact.supportEmail}, or use the form.`, href: '/contact/', cta: 'Request a demo' })}
      ${card({ icon: 'shield-check', title: 'Security reviews', body: 'Send your questionnaire and we will answer it against the product.', href: '/contact/?interest=security', cta: 'Request a security review' })}
      ${card({ icon: 'help-circle', title: 'Product support', body: `Existing users can reach support from Help and Support inside the product, or at ${site.contact.supportEmail}.`, href: '/faq/', cta: 'Questions and answers' })}
    </div>
  </div>
</section>

${ctaBand({ id: 'cta-company' })}
`,
};

const UPDATED = '31 December 2026';

function leadSentence() {
  return site.lead.endpoint
    ? 'When you submit the demo request form, the details you enter (name, work email, organization, request type and any optional industry or hiring details) are sent to us so that we can reply.'
    : 'The demo request form does not transmit anything from this website. It prepares an email in your own mail application, addressed to us. If you send that email, we receive what you wrote and your email address, as with any email.';
}

function analyticsSentence() {
  if (site.analytics.provider === 'plausible') return 'With your permission, Plausible Analytics receives page views and interaction events. We save your choice in local storage. You can change it in the footer.';
  if (site.analytics.provider === 'gtm') return 'With your permission, Google Tag Manager loads analytics tags. Tags may set cookies and process your IP address. We save your choice in local storage. Change it in the footer to stop future loads.';
  return 'Interaction events, such as opening a question, stay in the page’s memory. No analytics provider or advertising scripts are enabled. FAQ searches and interview examples run locally.';
}

/** @type {import('../components/layout.mjs').Page} */
export const privacy = {
  path: '/legal/privacy/',
  title: 'Website Privacy Notice',
  description: 'How the SenseHire website handles contact requests, preferences and sign-in checks, and how to reach the team about privacy.',
  priority: 0.3,
  breadcrumbs: [{ name: 'Privacy', path: '/legal/privacy/' }],
  render: () => html`
${pageHero({ trail: [{ name: 'Privacy', path: '/legal/privacy/' }], eyebrow: 'Legal', title: 'Website privacy notice', lead: 'This notice covers this website, sensehire.ai. It explains what happens to your contact details and preferences.' })}
<section class="section section--flush-top">
  <div class="container">
    <div class="prose">
      <p class="updated">Last updated ${UPDATED}.</p>
      <h2>Who we are</h2>
      <p>This website is operated by SenseHire Private Limited ("SenseHire", "we"). You can reach us about privacy at <a href="mailto:${site.contact.supportEmail}">${site.contact.supportEmail}</a>; please put "Privacy" in the subject line.</p>
      <h2>What this website collects</h2>
      <ul>
        <li><strong>Preferences:</strong> The site saves your choice of light or dark theme in your browser’s local storage. It never leaves your device.</li>
        <li><strong>Analytics and tracking:</strong> ${analyticsSentence()}</li>
        <li><strong>The demo request form:</strong> ${leadSentence()}</li>
        <li><strong>Videos:</strong> the short product videos come from this website, not from a video platform. A video loads only when you press play and sets no cookies.</li>
        <li><strong>The ROI calculator:</strong> the numbers you enter are used in your browser only and are not sent anywhere.</li>
        ${site.app.signInUrl ? `<li><strong>Signing in:</strong> before sending you on, the Sign in page checks that the SenseHire application at ${esc(new URL(site.app.signInUrl).host)} answers. That check is a plain request from your browser to our application's server, which, like any web server, sees technical data such as your IP address. Nothing you type on this website is sent with it.</li>` : ''}
        <li><strong>Server logs:</strong> the site is served by GitHub Pages. Like any web host, GitHub processes technical data such as your IP address when you request a page, under its own privacy statement.</li>
      </ul>
      <h2>If you email us</h2>
      <p>We use what you send us to reply and to follow up on your inquiry. We do not sell personal data. Our email is hosted by a third-party provider, which processes it on our behalf.</p>
      <h2>The SenseHire product</h2>
      <p>This notice does not cover the SenseHire product. When an organization uses SenseHire to interview you, that organization decides why and how your data is used, and its own privacy notice applies. Candidates can see and withdraw their consents and raise access or erasure requests from inside the product, or by contacting the organization that invited them.</p>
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
      <p>Access to and use of the SenseHire product is governed by the written agreement between SenseHire and the customer organization, including its commercial and data-protection terms. Nothing on this website changes that agreement.</p>
      <h2>Information on this website</h2>
      <p>We describe the product as accurately as we can at the date shown on each page, including what it does not do. The product changes, so a description here is not a warranty that a capability will be available to you. Screenshots show sample data.</p>
      <p>Prices are shown in Indian rupees and include GST unless we say otherwise. They are an invitation to discuss an order, not an offer capable of acceptance. The price and terms that apply to you are those in your order or agreement.</p>
      <p>The ROI calculator produces an estimate from the numbers you enter. It is not a forecast or a guarantee of results.</p>
      <h2>Using the website</h2>
      <p>You may view, link to and quote from this website. You may not attempt to disrupt it, gain unauthorized access to it, or use it to mislead others about SenseHire.</p>
      <h2>Intellectual property</h2>
      <p>The SenseHire name and logo, and the text, images and software on this website, belong to SenseHire or its licensors. Fonts and icons are used under open-source licenses.</p>
      <h2>Liability</h2>
      <p>The website is provided as it is. To the extent the law allows, SenseHire is not liable for loss arising from reliance on the website alone. Nothing in these terms limits liability that cannot be limited by law.</p>
      <h2>Contact</h2>
      <p>Questions about these terms can be sent to <a href="mailto:${site.contact.supportEmail}">${site.contact.supportEmail}</a>.</p>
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
