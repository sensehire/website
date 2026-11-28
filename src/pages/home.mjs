// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, shotSrcset, sectionHead, button, linkArrow, checklist, card, tabs, ctaBand, faqList, faqJsonLd, callout } from '../components/ui.mjs';
import { plans, inr } from '../content/plans.mjs';
import { pickFaqs } from '../content/faqs.mjs';
import { absoluteUrl } from '../site.config.mjs';

const HERO_SIZES = '(min-width: 1440px) 1360px, 94vw';

const homeFaqs = pickFaqs(['product.decides', 'product.scores', 'integrity.flags-score', 'product.integrations', 'security.models', 'pricing.trial']);

const heroTabs = tabs({
  id: 'hero',
  label: 'Product views',
  tabs: [
    {
      key: 'interview', label: 'Interview room', icon: 'mic',
      panel: shot('interview-room', { alt: 'SenseHire interview room: the AI interviewer Emma on screen, a live transcript of the conversation on the left, the candidate camera tile marked "Face visible", and controls for microphone, camera, repeat and next question.', sizes: HERO_SIZES, eager: true, mobile: 'interview-room-focus', caption: 'The interview room. Product screenshot with a scripted sample conversation.' }),
    },
    {
      key: 'report', label: 'Evaluation report', icon: 'clipboard-check',
      panel: shot('report-verdict', { alt: 'Final evaluation report for a sample candidate: recommendation "Advance", overall score 83 out of 100 against the thresholds, what stood out, what to probe, and questions to ask in the next round.', sizes: HERO_SIZES, caption: 'The evaluation report a reviewer receives. Product screenshot with sample data.' }),
    },
    {
      key: 'map', label: 'Talent map', icon: 'map',
      panel: shot('talent-map', { alt: 'Talent heat map of India with candidate counts by city, a ranked list of hotspots led by Bengaluru, and the selected city\'s experience profile.', sizes: HERO_SIZES, caption: 'The Talent Map. Product screenshot with sample data; map tiles © OpenStreetMap contributors.' }),
    },
  ],
});

const proof = [
  ['mic', 'Voice, code and whiteboard', 'One interview room for all three rounds'],
  ['scan-face', 'Identity and integrity checks', 'Face, voice and environment, with evidence'],
  ['user-check', 'People decide', 'Recruiter, manager and final review are recorded'],
  ['cpu', 'Models you control', 'Runs on self-hosted open models'],
  ['wallet', 'Priced in rupees', 'Published plans from ₹14,999 a month'],
];

const problems = [
  ['Interviewer hours run out before the pipeline does', 'First rounds wait for a free engineer, and strong candidates take another offer while they wait.', 'Every qualified candidate gets a structured first round within the slot you set, without booking an interviewer.'],
  ['Two interviewers, two different interviews', 'Questions and standards change from panel to panel, so scores cannot be compared.', 'One template and one rubric per role. Each graded score points to the words it rests on.'],
  ['You cannot be sure who answered', 'Proxy candidates, hidden helpers and a second device are hard to spot on a video call.', 'Identity photos, face and voice continuity, and environment checks are recorded as evidence for a reviewer.'],
  ['Hiring plans are made without a view of supply', 'A new team or a new centre is approved before anyone knows where the skills are.', 'A talent map by city and a site planner show supply against the seats you need to fill.'],
];

const flow = [
  ['Plan', 'Capabilities, roles, demand plans and skill gaps.', 'Workforce planners', '/platform/workforce-intelligence/'],
  ['Find', 'CV parsing, fit ranking and a map of where skills are.', 'Recruiters', '/platform/talent-intelligence/'],
  ['Interview', 'Voice, coding and whiteboard with an AI interviewer.', 'Candidates', '/platform/ai-interviews/'],
  ['Verify', 'Identity, voice and environment checks during the interview.', 'Recorded as evidence', '/platform/interview-integrity/'],
  ['Decide', 'A scored report, then three recorded human reviews.', 'Recruiters and managers', '/platform/evaluation-reports/'],
  ['Learn', 'Dashboards and an assistant that answers in numbers.', 'TA leaders', '/platform/analytics/'],
];

const segments = [
  { icon: 'building', title: 'Enterprise talent acquisition', body: 'Give every requisition the same first round, and give hiring managers a report they can compare across candidates.', href: '/solutions/enterprise-hiring/' },
  { icon: 'globe', title: 'Global Capability Centers', body: 'Choose the city, plan the roles, hire against the gap and show headquarters the evidence for each hire.', href: '/solutions/gcc/' },
  { icon: 'cpu', title: 'Technology hiring', body: 'Assess system design, code and communication in one sitting, graded against your own question bank.', href: '/solutions/technology-hiring/' },
  { icon: 'graduation-cap', title: 'High-volume and campus drives', body: 'Schedule a whole intake in batches and review the cohort from one drive dashboard.', href: '/solutions/high-volume-hiring/' },
];

const readiness = [
  ['lock', 'Isolation by tenant', 'Every record carries its tenant, taken from the signed token and never from the request.'],
  ['key', 'Encrypted recordings', 'Recorded segments are encrypted under a key per session, and erasing a recording deletes its key and its files.'],
  ['history', 'Tamper-evident audit log', 'Platform events are written to an append-only, hash-chained log.'],
  ['user-check', 'Consent by purpose', 'Candidates consent to each purpose separately and can withdraw it later.'],
  ['file-text', 'Privacy requests built in', 'Access and erasure requests run through a tracked workflow that ends in an erasure certificate.'],
  ['cpu', 'Your choice of models', 'A single AI gateway runs self-hosted open models or any OpenAI-compatible endpoint you approve.'],
];

const pricedPlans = plans.filter((p) => p.monthly);

export default {
  path: '/',
  title: 'AI Interview and Talent Intelligence Platform',
  fullTitle: 'SenseHire: AI Interview and Talent Intelligence Platform',
  description: 'AI interview platform: structured voice, coding and whiteboard interviews, integrity checks, and evidence-based reports. People make the hiring decision.',
  priority: 1,
  head: `<link rel="preload" as="image" type="image/avif" imagesrcset="${shotSrcset('interview-room', 'avif')}" imagesizes="${HERO_SIZES}" media="(min-width: 641px)" fetchpriority="high">
<link rel="preload" as="image" type="image/avif" imagesrcset="${shotSrcset('interview-room-focus', 'avif')}" imagesizes="94vw" media="(max-width: 640px)" fetchpriority="high">`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'SenseHire',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'AI interview and talent intelligence platform',
      operatingSystem: 'Web',
      url: absoluteUrl('/'),
      description: 'AI interview platform with voice, coding and whiteboard rounds, integrity checks, evidence-based evaluation reports, a talent map and workforce planning for Global Capability Centers.',
      offers: pricedPlans.map((p) => ({ '@type': 'Offer', name: p.name, price: String(p.monthly), priceCurrency: 'INR', url: absoluteUrl('/pricing/'), description: `${p.name} plan, per month before GST` })),
    },
    faqJsonLd(homeFaqs),
  ],
  render: () => html`
<section class="hero">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="hero__grid-lines" aria-hidden="true"></div>
  <div class="container container--wide">
    <div class="hero__copy">
      <p class="eyebrow">AI interviews · Integrity · Talent intelligence</p>
      <h1 class="display">Interview every candidate. <span class="grad">Decide on evidence.</span></h1>
      <p class="lead">SenseHire's on-screen AI interviewer runs structured voice, coding and whiteboard rounds, checks who is answering, and hands your reviewers a scored report with the transcript behind every point. Your people make the hiring decision.</p>
      <div class="btn-row btn-row--center">
        ${button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: 'hero' })}
        ${button({ href: '/tour/', label: 'Take the product tour', size: 'lg', variant: 'secondary', track: 'cta_tour', trackLabel: 'hero' })}
      </div>
      <p class="hero__for">For enterprise talent teams and Global Capability Centers in India.</p>
    </div>
    <div class="hero__stage">
      ${heroTabs}
    </div>
  </div>
</section>

<section class="section section--tight section--flush-top" aria-label="What SenseHire does">
  <div class="container container--wide">
    <div class="proof" data-reveal>
      ${proof.map(([name, title, text]) => `<div class="proof__item">${icon(name)}<div><strong>${title}</strong><span>${text}</span></div></div>`)}
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="problems-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Why teams change how they interview', title: 'Four problems a calendar invite cannot fix', id: 'problems-title', lead: 'Each row is a problem talent leaders describe, and what SenseHire does about it.' })}
    <div class="contrast">
      ${problems.map(([title, pain, answer]) => html`<div class="contrast__row" data-reveal>
        <div class="contrast__cell"><span class="contrast__label">Today</span><h3 class="h4">${title}</h3><p>${pain}</p></div>
        <div class="contrast__cell"><span class="contrast__label">With SenseHire</span><p><strong>${answer}</strong></p></div>
      </div>`)}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="platform-title">
  <div class="container container--wide">
    ${sectionHead({ eyebrow: 'The platform', title: 'One record, from the workforce plan to the hiring decision', id: 'platform-title', center: true, wide: true, lead: 'Planning, sourcing, interviewing and review share the same roles, skills and candidates, so nothing is re-keyed between stages.' })}
    <div class="flow" data-reveal>
      ${flow.map(([title, text, who, href]) => `<a class="flow__step" href="${href}"><h3 class="h4">${title}</h3><p>${text}</p><span class="flow__who">${who}</span></a>`)}
    </div>
    <div class="flow__base" data-reveal>
      <strong>Underneath every stage</strong>
      <span>${icon('lock')}Tenant isolation</span>
      <span>${icon('history')}Audit log</span>
      <span>${icon('user-check')}Consent records</span>
      <span>${icon('users')}Role-based access</span>
    </div>
    <p class="center" style="margin-top:1.75rem">${linkArrow('/platform/', 'See the whole platform', 'home_platform')}</p>
  </div>
</section>

<section class="section band ink" aria-labelledby="interview-title">
  <div class="band__glow" aria-hidden="true"></div>
  <div class="container container--wide">
    ${sectionHead({ eyebrow: 'The interview', title: 'A first round that feels like a conversation, not a form', id: 'interview-title', lead: 'Candidates talk to an interviewer with a face and a natural voice. The interviewer listens, follows up on what was said, and opens a code editor or a whiteboard when the question calls for it.' })}
    ${tabs({
      id: 'room',
      label: 'Interview rounds',
      class: 'tabs--left',
      tabs: [
        { key: 'voice', label: 'Voice', icon: 'audio-lines', panel: html`<div class="split split--even split--top">
            <div class="split__copy">
              <h3>Structured questions, real follow-ups</h3>
              <p>The interview starts from your template's question deck. When an answer needs probing, the interviewer asks a follow-up built from the role, the CV and what the candidate just said.</p>
              ${checklist(['A live transcript the candidate can read as they go', 'An unanswered question is repeated before the interview moves on', 'Speaking speed the candidate can change, from 0.25× to 2×', 'A server-enforced clock, with extensions your policy allows'])}
              ${linkArrow('/platform/ai-interviews/', 'How AI interviews work', 'home_room_voice')}
            </div>
            ${shot('interview-room', { alt: 'Interview room with the AI interviewer speaking and the transcript showing a follow-up question about processing an order twice.', sizes: '(min-width: 960px) 640px, 94vw', mobile: 'interview-room-focus' })}
          </div>` },
        { key: 'code', label: 'Code', icon: 'code', panel: html`<div class="split split--even split--top">
            <div class="split__copy">
              <h3>Write and run code without leaving the room</h3>
              <p>The interviewer can ask for working code. The editor opens beside the conversation, runs in a sandbox, and checks the answer against hidden test cases.</p>
              ${checklist(['Python, JavaScript, TypeScript, Java, C#, C and C++, plus React and Angular', 'Hidden test cases; the pass rate feeds the technical score', 'The code is saved with the interview and shown in the report'])}
              ${linkArrow('/platform/technical-assessments/', 'Coding and whiteboard rounds', 'home_room_code')}
            </div>
            ${shot('interview-code', { alt: 'Interview room with the code editor open beside the interviewer, showing a Python handler that processes each order exactly once, language tabs and a Run button.', sizes: '(min-width: 960px) 640px, 94vw', mobile: 'interview-code-focus' })}
          </div>` },
        { key: 'board', label: 'Whiteboard', icon: 'pen', panel: html`<div class="split split--even split--top">
            <div class="split__copy">
              <h3>Sketch the design you are describing</h3>
              <p>For architecture and system-design questions the candidate draws on a shared board while they talk it through.</p>
              ${checklist(['Shapes, arrows, text and freehand drawing', 'The diagram is saved with the interview', 'Reviewers see the board next to the transcript in the report'])}
              ${linkArrow('/platform/technical-assessments/', 'Coding and whiteboard rounds', 'home_room_board')}
            </div>
            ${shot('interview-board', { alt: 'Interview room with the whiteboard open, showing a hand-drawn diagram of an order API, a queue, a consumer, a key store, payments and read replicas.', sizes: '(min-width: 960px) 640px, 94vw', mobile: 'interview-board-focus' })}
          </div>` },
      ],
    })}
  </div>
</section>

<section class="section" aria-labelledby="evidence-title">
  <div class="container">
    <div class="split">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">The report</p>
        <h2 id="evidence-title">Every score shows the words it rests on</h2>
        <p>Technical answers are graded against the expected answers in your question bank. The report highlights the exact phrases that earned each point and says what was not heard.</p>
        ${checklist(['A recommendation with the thresholds it was measured against', 'What stood out, what to probe, and questions for the next round', 'Six competencies, with the method behind each score stated', 'Transcript, code, whiteboard and timeline in one place'])}
        ${linkArrow('/platform/evaluation-reports/', 'Inside the evaluation report', 'home_report')}
      </div>
      <div data-reveal>${shot('report-card-evidence-short', { alt: 'Question-by-question section of the report: the candidate\'s answer with highlighted phrases, the rubric criteria each phrase supports, per-criterion scores and a "Not heard" note.', sizes: '(min-width: 960px) 640px, 94vw' })}</div>
    </div>
    <div class="split split--reverse">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">The decision</p>
        <h2>The AI recommends. Three people sign.</h2>
        <p>A report is not a decision. The recruiter reviews it, the hiring manager reviews it, and the final decision to hire, hold or reject is recorded with a name against it.</p>
        ${checklist(['Disagreeing with the AI recommendation requires a written reason, stored as an override', 'Submitted reviews are locked and auditable', 'Nothing in the product rejects a candidate automatically'])}
        ${linkArrow('/responsible-ai/', 'How we approach responsible AI', 'home_decision')}
      </div>
      <div data-reveal>${shot('report-card-review', { alt: 'Review steps in the report: recruiter review, manager review with Approve, Hold and Reject options and a notes field marked "Your turn".', sizes: '(min-width: 960px) 640px, 94vw' })}</div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="integrity-title">
  <div class="container">
    <div class="split">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Integrity</p>
        <h2 id="integrity-title">Know that the person you interviewed is the person you invited</h2>
        <p>Remote interviews make impersonation easy. SenseHire records what it sees and hears as evidence, and leaves the judgement to your reviewer.</p>
        ${checklist(['<strong>Identity:</strong> a start photo and an ID photo, compared with the face on camera throughout', '<strong>Voice:</strong> a different voice, an extra voice, or speech without lip movement', '<strong>Environment:</strong> a phone, notes, a second device or a covered camera', '<strong>Browser:</strong> tab switches, lost focus and a second monitor'])}
        ${linkArrow('/platform/interview-integrity/', 'What integrity checks record', 'home_integrity')}
      </div>
      <div data-reveal>
        ${shot('report-card-integrity', { alt: 'Integrity section of a report: a notice that signals are flagged for human review and not an automated determination, an identity check marked "Same person" with 41 of 41 photos matching, and one low-severity "Looking away" incident awaiting review.', sizes: '(min-width: 960px) 640px, 94vw' })}
        ${callout({ icon: 'scale', title: 'Evidence, not a verdict', body: 'Incidents lower the integrity score and the report shows by how much. Reviewers adjudicate each one, and candidates can appeal.' })}
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="intel-title">
  <div class="container container--wide">
    ${sectionHead({ eyebrow: 'Talent and workforce intelligence', title: 'Know where the talent is before you open the role', id: 'intel-title', wide: true, lead: 'The same candidate and skills data that feeds interviews also answers planning questions: which city, which skills, how many seats, build or buy.' })}
    <div class="bento">
      <div class="bento__cell bento__cell--4" data-reveal>
        <div class="bento__copy">
          <h3>Talent Map</h3>
          <p>Matching candidates by city, with experience depth, skill concentration and demand against supply. Filter by skill, experience and radius.</p>
          ${linkArrow('/platform/talent-intelligence/', 'Talent intelligence', 'home_bento_map')}
        </div>
        <div class="bento__media">${shot('talent-map-focus', { alt: 'Map of India with candidate counts for Bengaluru, Hyderabad, Pune, Chennai, Gurugram and Kolkata, beside a ranked hotspot list.', sizes: '(min-width: 900px) 800px, 90vw', caption: false })}</div>
      </div>
      <div class="bento__cell bento__cell--2" data-reveal>
        <div class="bento__copy">
          <h3>Site Planner</h3>
          <p>Enter the seats, skills and seniority a new centre needs. Cities are ranked by how fast they could be staffed.</p>
          ${linkArrow('/solutions/gcc/', 'For Global Capability Centers', 'home_bento_planner')}
        </div>
        <div class="bento__media">${shot('site-planner-focus', { alt: 'Site Planner ranking for a 1,500-seat centre: Bengaluru fit 88, Gurugram 72, Hyderabad 70, Pune 70, Chennai 61.', sizes: '(min-width: 900px) 380px, 90vw', caption: false })}</div>
      </div>
      <div class="bento__cell bento__cell--3" data-reveal>
        <div class="bento__copy">
          <h3>Workforce planning</h3>
          <p>Define capabilities and roles, build demand plans with scenarios, see skill gaps, and record a build, buy or transfer decision for each one, with approvals.</p>
          ${linkArrow('/platform/workforce-intelligence/', 'Workforce intelligence', 'home_bento_workforce')}
        </div>
      </div>
      <div class="bento__cell bento__cell--3" data-reveal>
        <div class="bento__copy">
          <h3>Fit ranking and search</h3>
          <p>CVs are parsed on upload. For each requirement, candidates are ranked by fit, and recruiters can search the pool in plain language.</p>
          ${linkArrow('/platform/candidate-management/', 'Candidate management', 'home_bento_fit')}
        </div>
      </div>
    </div>
    <p class="note center" style="margin-top:1.25rem">Screenshots show sample data. Site ranking uses talent supply only; it does not model cost or real estate.</p>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="segments-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Who it is for', title: 'Built around how your team hires', id: 'segments-title' })}
    <div class="grid grid--2">
      ${segments.map((s) => card({ ...s, cta: 'See the solution' }))}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ready-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Enterprise readiness', title: 'Controls you can inspect, not badges', id: 'ready-title', lead: 'SenseHire does not hold SOC 2 or ISO 27001 certification yet, and we say so. These are the controls that exist in the product today.' })}
    <div class="feature-list feature-list--3">
      ${readiness.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
    </div>
    <div class="btn-row" style="margin-top:2.25rem">
      ${button({ href: '/security/', label: 'Security and privacy', variant: 'secondary', track: 'cta_security', trackLabel: 'home' })}
      ${button({ href: '/responsible-ai/', label: 'Responsible AI', variant: 'ghost', arrow: true, track: 'cta_rai', trackLabel: 'home' })}
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="pricing-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Pricing', title: 'Plans you can read without a sales call', id: 'pricing-title', lead: 'Monthly prices in rupees before GST. Each plan sets the seats and interviews a month it includes.' })}
    <div class="grid grid--3">
      ${pricedPlans.map((p) => html`<a class="card" href="/pricing/#${p.id}" data-reveal data-track="plan_teaser" data-track-label="${p.id}">
        <h3 class="h4">${p.name}</h3>
        <p class="plan__price">${inr(p.monthly ?? 0)}<small>a month</small></p>
        <p>${p.seats} · ${p.interviewsPerMonth} interviews a month</p>
        <span class="link-arrow">See what is included${icon('arrow-right')}</span>
      </a>`)}
    </div>
    <div class="btn-row" style="margin-top:2rem">
      ${button({ href: '/pricing/', label: 'Compare all five plans', variant: 'secondary', track: 'cta_pricing', trackLabel: 'home' })}
      ${button({ href: '/roi-calculator/', label: 'Estimate interviewer hours returned', variant: 'ghost', arrow: true, track: 'cta_roi', trackLabel: 'home' })}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'What buyers ask first', id: 'faq-title' })}
    ${faqList(homeFaqs)}
    <p style="margin-top:1.5rem">${linkArrow('/faq/', 'All questions and answers', 'home_faq')}</p>
  </div>
</section>

${ctaBand()}
`,
};
