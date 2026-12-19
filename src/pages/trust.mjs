// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, sectionHead, button, linkArrow, checklist, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { pickFaqs } from '../content/faqs.mjs';

const SPLIT_SIZES = '(min-width: 960px) 640px, 94vw';

function featureGrid(items) {
  return html`<div class="feature-list">
    ${items.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
  </div>`;
}

const securityFaqs = pickFaqs(['security.certified', 'security.models', 'security.residency', 'security.deletion', 'security.deployment']);

const controls = [
  {
    id: 'access', eyebrow: 'Access', title: 'Identity and access',
    items: [
      ['key', 'Sign-in through OpenID Connect', 'Every sign-in is handled by the platform\'s identity service: the in-app sign-in form passes the credentials and any one-time code straight to it, and single sign-on uses the authorization-code flow with PKCE. Your identity provider can be federated during onboarding.'],
      ['lock', 'Two-factor sign-in', 'Time-based one-time passwords, with brute-force protection and a password policy on the identity service.'],
      ['users', 'Roles read from the signed token', 'Every request carries its role and tenant in a short-lived, signed token issued by the identity service, and services take the caller\'s identity from that token.'],
      ['network', 'Separate service identities', 'Services that call each other use their own scoped credentials, and service-only roles are removed from any user token.'],
    ],
  },
  {
    id: 'isolation', eyebrow: 'Isolation', title: 'Tenant isolation',
    items: [
      ['database', 'A tenant on every row', 'Each record carries its tenant, and services check it against the tenant in the caller\'s token before returning or changing the record.'],
      ['layers', 'Row-level security where data is most sensitive', 'The candidate, workforce and skills databases also enforce isolation inside the database.'],
      ['search', 'Filtered search', 'Keyword and semantic search always run with a tenant filter.'],
      ['globe', 'One region per deployment', 'A deployment serves a single data region, and every organisation is tagged to it.'],
    ],
  },
  {
    id: 'data', eyebrow: 'Data protection', title: 'Encryption and data handling',
    items: [
      ['key', 'Encrypted recordings', 'Each recorded segment is encrypted with AES-256-GCM under a key per session, wrapped by a key per tenant, and linked in a hash chain. Playback copies are transcoded separately and rely on storage-level encryption, which is configured per deployment.'],
      ['file-text', 'Field-level encryption', 'Sensitive free-text fields in candidate and workforce records are encrypted with AES-256-GCM under a versioned key ring.'],
      ['shield-check', 'Uploads scanned', 'Uploaded files are scanned for malware, and an upload is refused if the scanner is unavailable.'],
      ['lock', 'No development secrets in production', 'In production configurations, services refuse to start if a required secret is empty or a known development default. Recording key-encryption keys can be held in HashiCorp Vault.'],
    ],
  },
  {
    id: 'privacy', eyebrow: 'Privacy', title: 'Privacy operations',
    items: [
      ['user-check', 'Consent by purpose', 'Recording, AI-assisted evaluation, telemetry, identity photos and biometric analysis are each asked for separately, and each can be declined.'],
      ['file-text', 'Access and erasure requests', 'A tracked workflow with identity verification and a 30-day clock. Candidates can raise requests themselves.'],
      ['history', 'Erasure you can evidence', 'Data is quarantined, checked against legal holds, then deleted. Erasing a recording deletes its only copy of the encryption key along with every file, and a signed certificate is issued.'],
      ['clock', 'Retention policies', 'Retention runs on a schedule and each run is logged. How long recordings are kept is set for your deployment and agreed before go-live.'],
    ],
  },
  {
    id: 'ops', eyebrow: 'Operations', title: 'Audit and platform security',
    items: [
      ['history', 'Hash-chained audit log', 'Platform events are written to an append-only audit log whose entries are hash-chained and checked on a schedule.'],
      ['gauge', 'Rate limits and bot checks', 'The API gateway and the sign-in endpoint apply rate limits. Public sign-up and application forms support a bot challenge, which is switched on per deployment.'],
      ['code', 'Sandboxed code execution', 'Candidate code runs in a hardened, isolated sandbox with per-user and per-tenant limits.'],
      ['search', 'Security scanning in the pipeline', 'Static analysis, dependency and secret scanning, and dynamic scans are defined in the build pipeline.'],
    ],
  },
];

/** @type {import('../components/layout.mjs').Page} */
export const security = {
  path: '/security/',
  title: 'Security and Privacy',
  description: 'How SenseHire isolates tenants, encrypts recordings, records consent, handles erasure requests and keeps a tamper-evident audit log.',
  priority: 0.8,
  breadcrumbs: [{ name: 'Security and privacy', path: '/security/' }],
  jsonLd: [faqJsonLd(securityFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Security and privacy', path: '/security/' }],
  eyebrow: 'Security and privacy',
  title: 'Controls you can inspect, described as they are',
  lead: 'Interview recordings, identity photos and CVs are sensitive data. This page lists the controls that exist in the product today and says plainly what is not in place yet.',
  actions: button({ href: '/contact/?interest=security', label: 'Request a security review', size: 'lg', arrow: true, track: 'cta_security_review', trackLabel: 'security_hero' })
    + button({ href: '/responsible-ai/', label: 'Responsible AI', size: 'lg', variant: 'secondary', track: 'cta_rai', trackLabel: 'security_hero' }),
})}

<section class="section section--tight section--flush-top" aria-label="Status of attestations">
  <div class="container">
    ${callout({ icon: 'award', title: 'Certifications and independent reports', body: 'SenseHire does not hold SOC 2 or ISO 27001 certification today, and has not yet published an independent penetration test or bias audit. We will tell you the current status, and complete your security questionnaire, during evaluation.' })}
  </div>
</section>

${controls.map((group, index) => html`<section class="section${index % 2 === 0 ? ' section--line' : ' section--subtle'}" aria-labelledby="${group.id}-title">
  <div class="container">
    ${sectionHead({ eyebrow: group.eyebrow, title: group.title, id: `${group.id}-title` })}
    ${featureGrid(group.items)}
  </div>
</section>`)}

<section class="section section--line" aria-labelledby="ai-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">AI models</p>
        <h2 id="ai-title">Your candidates' data does not have to leave for an AI provider</h2>
        <p>Every AI call in SenseHire goes through one gateway. It runs open-weight models hosted alongside the platform for language, speech recognition, speech synthesis and search, and can be pointed at any OpenAI-compatible endpoint you approve.</p>
        ${checklist([
          'Prompts are versioned; a new version must pass a regression set before it replaces the current one',
          'Structured outputs are checked against a schema',
          'Text from candidates is passed to the model as untrusted input, separated from instructions',
          'The model and prompt version are recorded with each evaluation',
        ])}
        ${linkArrow('/responsible-ai/', 'How the AI is governed', 'security_ai')}
      </div>
      <div data-reveal>
        ${callout({ icon: 'layers', title: 'Deployment', body: 'SenseHire runs as containerised services and is deployed with your team. Transport encryption at the edge and between internal services, key management and network controls depend on the deployment and are agreed during scoping.' })}
        <div style="height:1rem"></div>
        ${callout({ icon: 'eye', title: 'Accessibility', body: 'The product publishes an accessibility statement and a self-assessed conformance report against WCAG 2.2 A and AA. It has not yet been audited by a third party.' })}
      </div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'Security questions', id: 'faq-title' })}
    ${faqList(securityFaqs)}
  </div>
</section>

${ctaBand({ id: 'cta-security', title: 'Bring your security questionnaire', text: 'Send it ahead of the call. We will answer each question against what exists in the product, and mark what does not.', primary: { href: '/contact/?interest=security', label: 'Request a security review' }, secondary: { href: '/platform/administration/', label: 'Administration and privacy' } })}
`,
};

const raiFaqs = pickFaqs(['product.decides', 'integrity.bias', 'integrity.emotion', 'integrity.flags-score', 'candidates.consent', 'candidates.appeal']);

const principles = [
  ['user-check', 'People decide', 'A report carries a recommendation, never a decision. The recruiter review, the manager review and the final decision are recorded separately, and overriding the recommendation needs a written reason. Nothing rejects a candidate automatically.'],
  ['search', 'Scores show their evidence', 'Graded answers highlight the words each criterion rests on and list what was not heard. The report states which scores were graded and which came from rule-based measures.'],
  ['eye', 'Emotion is not scored', 'No emotion, sentiment or deception result is scored or shown to reviewers. Signals that were not captured are marked "not measured".'],
  ['file-text', 'Consent before recording', 'Candidates consent to each purpose separately before the interview and can withdraw later. Biometric analysis is optional and off by default.'],
  ['scale', 'Integrity signals are evidence', 'Incidents are listed with their evidence for a reviewer to adjudicate, the product warns against acting on signals alone, and candidates can appeal.'],
  ['layers', 'The same interview for the same role', 'One template and one rubric per role. Generated follow-up questions are labelled and recorded with the reason they were asked.'],
  ['cpu', 'Models you can control', 'AI runs through one gateway on self-hosted open models or an endpoint you approve. Prompts are versioned and must pass a regression set before release.'],
  ['history', 'A record of everything', 'Evaluations record the model and prompt version. Reviews are locked on submission, and platform events are written to a hash-chained audit log.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const responsibleAi = {
  path: '/responsible-ai/',
  title: 'Responsible AI in Hiring',
  description: 'What the AI in SenseHire does and does not do: people make every decision, scores cite their evidence, emotion is not scored, limits are stated.',
  priority: 0.8,
  breadcrumbs: [{ name: 'Responsible AI', path: '/responsible-ai/' }],
  jsonLd: [faqJsonLd(raiFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Responsible AI', path: '/responsible-ai/' }],
  eyebrow: 'Responsible AI',
  title: 'What the AI does, what it never does, and who decides',
  lead: 'An interview affects someone\'s livelihood. We think the honest way to sell AI for hiring is to show exactly where it sits in the decision, and where it does not.',
})}

<section class="section section--flush-top" aria-labelledby="decides-title">
  <div class="container">
    <h2 class="sr-only" id="decides-title">Who does what</h2>
    <div class="decides">
      <div class="decides__col" data-reveal>
        <h3>${icon('cpu')}What SenseHire does</h3>
        ${checklist([
          'Asks the questions in your template and follows up on the answers',
          'Transcribes the conversation and runs the candidate\'s code',
          'Grades technical answers against your expected answers, and shows the evidence',
          'Records identity, voice and environment signals with their evidence',
          'Writes a report with a score, a recommendation and its reasons',
        ])}
      </div>
      <div class="decides__col decides__col--people" data-reveal>
        <h3>${icon('user-check')}What your people decide</h3>
        ${checklist([
          'What is asked, how it is weighted, and which rounds are used',
          'What each integrity incident means, including whether it is benign',
          'Whether the recommendation is right, with a reason if they disagree',
          'Whether to hire, hold or reject',
          'How to respond to a candidate\'s appeal or accommodation request',
        ])}
      </div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="principles-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Principles', title: 'Eight commitments, each one visible in the product', id: 'principles-title' })}
    <div class="feature-list">
      ${principles.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="proof-title">
  <div class="container">
    <div class="split">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">In the product</p>
        <h2 id="proof-title">The human review is a screen, not a slogan</h2>
        <p>This is the bottom of every final report. The recruiter and the manager each record a review, and the final decision opens only after the manager's step.</p>
        ${checklist(['"Seen by the hiring team only. Never shown to the candidate."', '"A decision that differs from the AI recommendation needs a short reason, stored as an override."', '"Submitted sections are permanently locked and auditable."'])}
        ${linkArrow('/platform/evaluation-reports/', 'Inside the evaluation report', 'rai_report')}
      </div>
      <div data-reveal>${shot('report-card-review', { alt: 'Recruiter review, manager review with Approve, Hold and Reject, and final decision steps in a report.', sizes: SPLIT_SIZES })}</div>
    </div>
    <div class="split split--reverse">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">In the product</p>
        <h2>The warning reviewers read before any integrity flag</h2>
        <p>Above the list of incidents, every report tells the reviewer that signals are flagged for human review and are not an automated determination, that each proves presence and not intent, and not to take adverse action on signals alone.</p>
        ${linkArrow('/platform/interview-integrity/', 'What integrity checks record', 'rai_integrity')}
      </div>
      <div data-reveal>${shot('report-card-integrity', { alt: 'Integrity panel with the notice that signals are flagged for human review and are not an automated determination.', sizes: SPLIT_SIZES })}</div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="limits-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Said plainly</p>
        <h2 id="limits-title">What we have not done yet</h2>
        <p>If you are assessing an AI hiring tool, these are the questions to ask every vendor. Here are our answers.</p>
      </div>
      <ul class="limits" role="list" data-reveal>
        <li>${icon('minus')}<span><strong>No independent bias audit has been published.</strong> We do not claim the system is free of bias.</span></li>
        <li>${icon('minus')}<span><strong>Adverse-impact monitoring needs data we do not collect.</strong> A four-fifths-rule monitor is built in, but the product does not collect demographic data today.</span></li>
        <li>${icon('minus')}<span><strong>Integrity incidents do reduce scores.</strong> They lower the integrity competency and, through it, the overall score. The report shows the arithmetic.</span></li>
        <li>${icon('minus')}<span><strong>Not every competency is graded on content.</strong> Communication, collaboration and engagement come from rule-based measures of the conversation.</span></li>
        <li>${icon('minus')}<span><strong>English is the validated language</strong> for graded interviews.</span></li>
        <li>${icon('minus')}<span><strong>There is no in-product accommodation workflow yet.</strong> Hiring teams should offer another route to candidates who need one.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="you-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Your part', title: 'What we ask of the teams who use it', id: 'you-title', lead: 'A tool cannot make a hiring process fair on its own. These are the practices we ask customers to keep.' })}
    <ol class="steps steps--row" style="--cols:4">
      <li class="steps__item" data-reveal><h3 class="h4">Tell candidates</h3><p>Say that an AI interviewer is used, what is recorded, and who reviews it.</p></li>
      <li class="steps__item" data-reveal><h3 class="h4">Offer an alternative</h3><p>Give candidates who cannot or will not use it another way to be assessed.</p></li>
      <li class="steps__item" data-reveal><h3 class="h4">Review, do not rubber-stamp</h3><p>Read the evidence, adjudicate every flag, and record your reasons.</p></li>
      <li class="steps__item" data-reveal><h3 class="h4">Check your obligations</h3><p>Employment and data-protection law varies by place. Take your own legal advice.</p></li>
    </ol>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'Fairness and oversight', id: 'faq-title' })}
    ${faqList(raiFaqs)}
  </div>
</section>

${ctaBand({ id: 'cta-rai' })}
`,
};
