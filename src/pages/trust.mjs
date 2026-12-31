// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, SPLIT_SIZES, sectionHead, button, linkArrow, checklist, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { pickFaqs } from '../content/faqs.mjs';

function featureGrid(items) {
  return html`<div class="feature-list">
    ${items.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
  </div>`;
}

const securityFaqs = pickFaqs(['security.certified', 'security.models', 'security.residency', 'security.deletion', 'security.audit', 'security.deployment']);

const controls = [
  {
    id: 'access', eyebrow: 'Access', title: 'Identity and access',
    items: [
      ['key', 'Sign-in through OpenID Connect', 'The identity service supports an authorization code flow with PKCE. Discuss identity provider configuration during onboarding.'],
      ['lock', 'Two-factor sign-in', 'Time-based one-time passwords, with brute-force protection and a password policy on the identity service.'],
      ['users', 'Roles read from the signed token', 'Protected services use signed tokens to check the user’s identity, role and organization.'],
      ['network', 'Separate service identities', 'Services that call each other use their own scoped credentials, and service-only roles are removed from any user token.'],
    ],
  },
  {
    id: 'isolation', eyebrow: 'Isolation', title: 'Tenant isolation',
    items: [
      ['database', 'Organization-scoped access', 'Services check the organization associated with a request before returning or changing tenant records.'],
      ['layers', 'Row-level security where data is most sensitive', 'Candidate, workforce and skills databases include row-level security policies.'],
      ['search', 'Filtered search', 'Keyword and semantic searches support filters by organization.'],
      ['globe', 'One region per deployment', 'Each deployment uses a single data region. Verify the region and residency settings before rollout.'],
    ],
  },
  {
    id: 'data', eyebrow: 'Data protection', title: 'Encryption and data handling',
    items: [
      ['key', 'Encrypted recordings', 'Each recorded segment is encrypted with AES-256-GCM under a key per session, wrapped by a key per tenant, and linked in a hash chain. Playback copies are transcoded separately and rely on storage-level encryption, which is configured per deployment.'],
      ['file-text', 'Field-level encryption', 'Sensitive free-text fields in candidate and workforce records are encrypted with AES-256-GCM under a versioned key ring.'],
      ['shield-check', 'Uploads scanned', 'The document service scans uploads for malware and rejects them when it cannot complete the scan.'],
      ['lock', 'Production configuration checks', 'In production configurations, services refuse to start if a required secret is empty or a known development default. Recording key-encryption keys can be held in a separate vault, such as OpenBao or HashiCorp Vault.'],
    ],
  },
  {
    id: 'privacy', eyebrow: 'Candidate privacy', title: 'Control consent and request your records',
    items: [
      ['user-check', 'Consent by purpose', 'Candidates see the required permissions for a monitored interview separately from optional face analysis and co-browsing. Declining a required permission blocks the monitored session.'],
      ['file-text', 'Access and erasure requests', 'Candidates can submit requests directly. Reviewers verify identity and track the request against its deadline.'],
      ['history', 'Erasure records', 'The workflow checks for legal holds before deletion. Recording erasure covers the session key and recording files. Completed erasures generate a certificate.'],
      ['clock', 'Retention policies', 'Retention runs on a schedule and each run is logged. How long recordings are kept is set for your deployment and agreed before go-live.'],
      ['plug', 'What connected systems receive', 'Greenhouse and Keka get interview status, the final decision and a report link, if you allow it. Identity checks, integrity flags, recordings and transcripts are never sent.'],
      ['list-checks', 'Less monitoring in assessments', 'Assessments use no camera, microphone, screen or ID check. They record window changes and pasted text, and show candidates what is recorded before they start.'],
    ],
  },
  {
    id: 'audit', eyebrow: 'Audit trail', title: 'Who reviewed the decision?',
    items: [
      ['user-check', 'A record of each review', 'The hiring report separates the recruiter review, manager review and final decision. Submitted reviews lock, and the team records a reason for overriding the recommendation.'],
      ['history', 'Tamper-evident audit log', 'Authorized SenseHire staff can check recorded platform events. New entries link to earlier ones, and scheduled checks look for changes to the log. There is no audit page or export for customers today.'],
    ],
  },
  {
    id: 'ops', eyebrow: 'Platform security', title: 'How the platform limits abuse',
    items: [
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
  description: 'How SenseHire isolates tenants, encrypts recordings, records consent, limits what connected systems receive and handles erasure requests.',
  priority: 0.8,
  breadcrumbs: [{ name: 'Security and privacy', path: '/security/' }],
  jsonLd: [faqJsonLd(securityFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Security and privacy', path: '/security/' }],
  eyebrow: 'Security and privacy',
  title: 'How SenseHire handles <em>hiring data.</em>',
  lead: 'Review who can access candidate data, how recordings are protected and what happens when someone asks for their information to be erased.',
  actions: button({ href: '/contact/?interest=security', label: 'Request a security review', size: 'lg', arrow: true, track: 'cta_security_review', trackLabel: 'security_hero' })
    + button({ href: '/responsible-ai/', label: 'Responsible AI', size: 'lg', variant: 'secondary', track: 'cta_rai', trackLabel: 'security_hero' }),
})}

<section class="section section--tight section--flush-top" aria-label="Status of attestations">
  <div class="container">
    ${callout({ icon: 'award', title: 'Certifications and independent reports', body: 'We have no SOC 2 report, ISO 27001 certificate, independent penetration test report or bias audit to publish. Send us your security questionnaire to review specific controls.' })}
  </div>
</section>

${controls.map((group, index) => html`<section id="${group.id}" class="section${index % 2 === 0 ? ' section--line' : ' section--subtle'}" aria-labelledby="${group.id}-title">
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
        <h2 id="ai-title">Choose where your language models run</h2>
        <p>The platform can host language, speech and search models alongside its services. The language model gateway can also connect to an approved OpenAI-compatible endpoint.</p>
        ${checklist([
          'Prompt versions can be checked against a regression set',
          'Structured outputs are checked against a schema',
          'Text from candidates is passed to the model as untrusted input, separated from instructions',
          'The model and prompt version are recorded with each evaluation',
        ])}
        ${linkArrow('/responsible-ai/', 'How the AI is governed', 'security_ai')}
      </div>
      <div data-reveal>
        ${callout({ icon: 'layers', title: 'Deployment', body: 'SenseHire runs as containerized services and is deployed with your team. Transport encryption at the edge and between internal services, key management and network controls depend on the deployment and are agreed during scoping.' })}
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

${ctaBand({ id: 'cta-security', title: 'Bring your security questionnaire', text: 'Share your requirements so we can review the controls and deployment settings together.', primary: { href: '/contact/?interest=security', label: 'Request a security review' }, secondary: { href: '/platform/administration/', label: 'Administration and privacy' } })}
`,
};

const raiFaqs = pickFaqs(['product.decides', 'integrity.bias', 'integrity.fraud', 'integrity.emotion', 'integrity.flags-score', 'candidates.consent', 'candidates.appeal']);

const principles = [
  ['user-check', 'People decide', 'The hiring team records the recruiter review, manager review and final decision separately. Overriding a recommendation requires a written reason.'],
  ['search', 'Scores show their evidence', 'Reviewers can check cited phrases and missing evidence. The report identifies graded scores and rule-based measures.'],
  ['eye', 'Expression and tone estimates', 'Where enabled, reports may include expression estimates and an interpretation of answer tone. These estimates do not affect the score or establish intent.'],
  ['file-text', 'Consent before recording', 'A monitored interview requires consent to recording and other checks. Optional face analysis starts on and can be switched off. Co-browsing starts off.'],
  ['scale', 'Integrity and appeals', 'Reviewers examine incidents and supporting evidence. Integrity flags can reduce scores. Candidates can submit an appeal.'],
  ['layers', 'A consistent structure', 'Teams can reuse a template and rubric for a role. Generated questions are labeled with the reason they were asked.'],
  ['sparkles', 'Clear rules when candidates use AI', 'In an assessment, your team sets for each section whether candidates may use AI. They see the rule first, and approved help does not lower a score.'],
  ['list-checks', 'Proposals, not verdicts', 'AI can propose a score for a written answer in an assessment. It counts only after a reviewer confirms or changes it, with the name hidden.'],
  ['cpu', 'Models you can control', 'The language model gateway supports self-hosted models and approved endpoints. It tracks prompt versions and supports regression checks.'],
  ['history', 'A record of the review', 'Evaluations record the model and prompt version. Reviews are locked on submission, and platform events are written to a hash-chained audit log.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const responsibleAi = {
  path: '/responsible-ai/',
  title: 'Responsible AI in Hiring',
  description: 'See how SenseHire scores interviews, how integrity incidents affect results, what candidates can control and how people review hiring decisions.',
  priority: 0.8,
  breadcrumbs: [{ name: 'Responsible AI', path: '/responsible-ai/' }],
  jsonLd: [faqJsonLd(raiFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Responsible AI', path: '/responsible-ai/' }],
  eyebrow: 'Responsible AI',
  title: 'Where AI assists and <em>people decide.</em>',
  lead: 'Set the same criteria for everyone applying for a role. Check the answers behind each score, investigate possible fraud and give candidates a way to challenge a flag.',
})}

<section class="section section--flush-top" aria-labelledby="decides-title">
  <div class="container">
    <h2 class="sr-only" id="decides-title">Who does what</h2>
    <div class="decides">
      <div class="decides__col" data-reveal>
        <h3>${icon('cpu')}What SenseHire does</h3>
        ${checklist([
          'Asks the questions in your template and follows up on the answers',
          'Transcribes what the candidate says aloud',
          'Uses expected answers to grade technical depth and problem solving where available',
          'Records identity, voice and environment signals with their evidence',
          'Proposes scores for written assessment answers, for a reviewer to confirm',
          'Writes a report with a score, a recommendation and its reasons',
        ])}
      </div>
      <div class="decides__col decides__col--people" data-reveal>
        <h3>${icon('user-check')}What your people decide</h3>
        ${checklist([
          'Which job situations to cover, how to weight the criteria and which exercises to include',
          'Which credentials or practical skills need a separate check by a specialist',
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
    ${sectionHead({ eyebrow: 'Principles', title: 'How review works in practice', id: 'principles-title' })}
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
        <h2 id="proof-title">Follow the decision through three steps</h2>
        <p>The final report keeps the recruiter review, manager review and decision in sequence. The decision opens after the manager submits their review.</p>
        ${checklist(['Review notes are for the hiring team', 'An override records the reason for disagreement', 'Submitted sections are locked'])}
        ${linkArrow('/platform/evaluation-reports/', 'Inside the evaluation report', 'rai_report')}
      </div>
      <div data-reveal>${shot('report-card-review', { alt: 'Recruiter review, manager review with Approve, Hold and Reject, and final decision steps in a report.', sizes: SPLIT_SIZES })}</div>
    </div>
    <div class="split split--reverse">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Fraud detection and fairness</p>
        <h2>Check the context of each flag</h2>
        <p>An interruption, a lost connection or a shared workspace can change what the system detects. The report warns reviewers against taking adverse action on a signal alone.</p>
        ${linkArrow('/platform/interview-integrity/', 'How fraud detection works', 'rai_integrity')}
      </div>
      <div data-reveal>${shot('report-card-integrity', { alt: 'Integrity panel with the notice that signals are flagged for human review and are not an automated determination.', sizes: SPLIT_SIZES })}</div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="limits-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Assessment limits</p>
        <h2 id="limits-title">What to check before relying on a score</h2>
        <p>Test the interview with your own roles, questions and candidates’ language needs before using it in hiring.</p>
      </div>
      <ul class="limits" role="list" data-reveal>
        <li>${icon('minus')}<span><strong>No independent bias audit has been published.</strong> We do not claim the system is free of bias.</span></li>
        <li>${icon('minus')}<span><strong>Adverse-impact monitoring needs data we do not collect.</strong> A four-fifths-rule monitor is built in, but the product does not collect demographic data today.</span></li>
        <li>${icon('minus')}<span><strong>Scored incidents can reduce the overall result.</strong> Check the integrity breakdown in the report.</span></li>
        <li>${icon('minus')}<span><strong>Dismissing a flag does not change the score.</strong> It records your judgment. Weigh the score and the dismissal together.</span></li>
        <li>${icon('minus')}<span><strong>We have not published a validity study.</strong> Check that your questions and tasks reflect the job, and compare results with how people do in the role.</span></li>
        <li>${icon('minus')}<span><strong>Not every competency is graded on content.</strong> Communication, collaboration and engagement come from rule-based measures of the conversation.</span></li>
        <li>${icon('minus')}<span><strong>Scoring equivalence across languages has yet to be established.</strong> Review transcripts and check grading against human judgment in each language you use.</span></li>
        <li>${icon('minus')}<span><strong>Accommodations need a person.</strong> Candidates can ask for an alternative in the consent window, or for an adjustment before an assessment. Your team has to reply and arrange it.</span></li>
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
      <li class="steps__item" data-reveal><h3 class="h4">Review the evidence</h3><p>Read the evidence, adjudicate every flag, and record your reasons.</p></li>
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
