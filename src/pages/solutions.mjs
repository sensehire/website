// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, sectionHead, button, linkArrow, checklist, card, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { pickFaqs } from '../content/faqs.mjs';
import { platformPage } from '../content/platform.mjs';

const SPLIT_SIZES = '(min-width: 960px) 640px, 94vw';
const HERO_SIZES = '(min-width: 1280px) 1160px, 94vw';

/**
 * @typedef {{ name: string, alt: string, mobile?: string, caption?: string }} Shot
 * @typedef {object} Solution
 * @property {string} slug
 * @property {string} nav
 * @property {string} title
 * @property {string} description
 * @property {string} h1
 * @property {string} lead
 * @property {Shot} hero
 * @property {{ title: string, items: [string, string][] }} situation       [problem, consequence]
 * @property {{ eyebrow: string, title: string, body: string, bullets: string[], shot?: Shot, link: { href: string, label: string } }[]} answers
 * @property {{ title: string, items: [string, string][] }} people          [role, what changes]
 * @property {{ title: string, body: string }} note
 * @property {string} plan
 * @property {string[]} faqs
 * @property {string[]} platform
 */

/** @type {Solution[]} */
const solutions = [
  {
    slug: 'enterprise-hiring',
    nav: 'Enterprise Talent Acquisition',
    title: 'AI Interview Software for Enterprise Hiring',
    description: 'Give every requisition the same structured first-round interview, with an evidence-based report and a recorded human decision, across business units and locations.',
    h1: 'The same first round for every requisition, in every business unit',
    lead: 'When hiring runs across teams and cities, the first interview is where consistency is lost. SenseHire gives each role one template, one rubric and one report format, whoever the hiring manager is.',
    hero: { name: 'report-verdict', alt: 'Final evaluation report with recommendation, score against thresholds, findings and next-round questions.', caption: 'One report format for every candidate. Product screenshot with sample data.' },
    situation: {
      title: 'What talent leaders tell us',
      items: [
        ['First rounds depend on who is free', 'Engineers and managers are pulled off their work, and candidates wait for a slot.'],
        ['Scores are not comparable', 'Each panel asks different questions, so a 7 from one manager is not a 7 from another.'],
        ['Decisions are hard to reconstruct', 'Months later, nobody can show why one candidate advanced and another did not.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Consistency',
        title: 'One template per role, used everywhere',
        body: 'Managers define the sections, questions and rubric once. Every candidate for that role gets the same interview, and follow-up questions are logged with the reason they were asked.',
        bullets: ['A shared question bank with categories', 'Rubric weights set per template', 'Interviewer voice and look chosen per template'],
        shot: { name: 'interview-room', mobile: 'interview-room-focus', alt: 'Interview room with the AI interviewer and live transcript.' },
        link: { href: '/platform/ai-interviews/', label: 'AI interviews' },
      },
      {
        eyebrow: 'Evidence',
        title: 'A report hiring managers can compare',
        body: 'Every interview produces the same report: recommendation, findings, graded answers with the words they rest on, and integrity signals.',
        bullets: ['Thresholds for consider, advance and strong are fixed', 'Next-round questions suggested from the gaps', 'Transcript, code and whiteboard in one place'],
        shot: { name: 'report-card-evidence-short', alt: 'Graded answers with highlighted evidence and criterion scores.' },
        link: { href: '/platform/evaluation-reports/', label: 'Evaluation reports' },
      },
      {
        eyebrow: 'Accountability',
        title: 'A decision trail that survives a review',
        body: 'The recruiter review, the manager review and the final decision are recorded separately. Overriding the AI recommendation needs a written reason.',
        bullets: ['Submitted reviews are locked', 'Platform events are written to an append-only, hash-chained audit log', 'Consent is recorded per purpose for every candidate'],
        shot: { name: 'report-card-review', alt: 'Recruiter review, manager review and final decision steps.' },
        link: { href: '/responsible-ai/', label: 'Responsible AI' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['Head of talent acquisition', 'One standard for first rounds, and dashboards that show interviews, pipeline and outcomes across the organisation.'],
        ['Hiring manager', 'A five-minute report instead of an hour on a call, with the evidence to back a decision.'],
        ['Recruiter', 'A queue that moves candidates to a slot, and no chasing interviewers for availability.'],
        ['Candidate', 'An interview at a time they choose, the same questions as everyone else, and a route to appeal.'],
      ],
    },
    note: { title: 'About integrations', body: 'SenseHire has its own requisitions, candidates and scheduling. Pre-built ATS and HRIS connectors are on the roadmap, so plan for SenseHire to own the roles you run through it, with CSV and Excel import for existing data.' },
    plan: 'Growth, Business or Enterprise, depending on seats and interviews a month.',
    faqs: ['product.decides', 'product.integrations', 'security.certified', 'pricing.limits'],
    platform: ['ai-interviews', 'evaluation-reports', 'administration'],
  },
  {
    slug: 'gcc',
    nav: 'Global Capability Centers',
    title: 'GCC Recruitment and Workforce Planning Platform',
    description: 'For GCCs in India: choose the city, plan capabilities and roles, hire against skill gaps with AI interviews, and evidence every hire.',
    h1: 'Plan the centre, find the city, hire against the gap',
    lead: 'A Global Capability Center answers to a headquarters that wants to know three things: where to build, whom you hired, and how you know they are good. SenseHire connects the plan, the talent supply and the interview evidence.',
    hero: { name: 'site-planner', mobile: 'site-planner-focus', alt: 'Site Planner ranking Indian cities for a 1,500-seat centre by talent fit.', caption: 'The Site Planner. Product screenshot with sample data.' },
    situation: {
      title: 'The questions a GCC leader is asked',
      items: [
        ['Where should the next team sit?', 'The site is chosen on reputation and a consultant\'s slide, not on who can actually be hired there.'],
        ['Are we hiring for the right skills?', 'The headcount plan and the requisitions live in different files and drift apart.'],
        ['How do we know the hire is who we interviewed?', 'Headquarters has read about proxy candidates and wants proof, not reassurance.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Where',
        title: 'Rank cities against the centre you need to staff',
        body: 'Enter the seats, skills, experience range and senior mix. The Site Planner ranks cities by how fast they could be staffed from your pool and enabled talent sources, and shows the figures behind each rank.',
        bullets: ['Supply per seat, senior share and specialisation', 'A catchment radius you set', 'Exports for the board paper'],
        shot: { name: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent Map of India with candidate counts by city and hotspot ranking.', caption: 'The Talent Map behind the planner. Product screenshot with sample data; map tiles © OpenStreetMap contributors.' },
        link: { href: '/platform/talent-intelligence/', label: 'Talent intelligence' },
      },
      {
        eyebrow: 'What',
        title: 'Turn the capability plan into requisitions',
        body: 'Define capabilities and roles, build a demand plan with scenarios, and see the skill gaps. Each gap gets a build, buy or transfer decision with an approval, and "buy" decisions feed the hiring queue.',
        bullets: ['Baseline, growth and constrained scenarios', 'Internal moves and learning paths alongside hiring', 'One view of plan, gaps, actions and hiring'],
        link: { href: '/platform/workforce-intelligence/', label: 'Workforce intelligence' },
      },
      {
        eyebrow: 'Who',
        title: 'Interview at volume, with proof of who answered',
        body: 'Every candidate gets the same structured interview, with coding and whiteboard rounds where the role needs them. Identity, voice and environment checks are recorded with the report.',
        bullets: ['Start photo and ID photo compared with the camera throughout', 'Flags for another voice or a second device', 'A reviewer adjudicates every incident'],
        shot: { name: 'report-card-integrity', alt: 'Integrity panel showing an identity check marked "Same person" and one incident for review.' },
        link: { href: '/platform/interview-integrity/', label: 'Interview integrity' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['GCC head', 'A site and capability plan backed by supply data, and an evidence file for each hire to show headquarters.'],
        ['Workforce planner', 'Plans, gaps and decisions in one workspace instead of a chain of spreadsheets.'],
        ['Head of talent acquisition', 'Requisitions that come from the approved plan, and first rounds that do not need an interviewer.'],
        ['Hiring manager', 'Reports that compare candidates on the same rubric, with code and design work attached.'],
      ],
    },
    note: { title: 'What the planner is, and is not', body: 'Site ranking uses talent supply in your pool and enabled sources. It does not model cost, real estate, attrition or the wider labour market, and the planning logic is rule-based with no forecasting model yet. Use it to test a shortlist of cities, not to replace location advisory.' },
    plan: 'Business or Enterprise. Workforce planning is included from the Business plan.',
    faqs: ['integrity.checks', 'integrity.flags-score', 'security.residency', 'security.models'],
    platform: ['workforce-intelligence', 'talent-intelligence', 'interview-integrity'],
  },
  {
    slug: 'technology-hiring',
    nav: 'Technology Hiring',
    title: 'Technical Interview Platform for Engineering Hiring',
    description: 'Assess system design, code and communication in one AI interview: hidden tests, a whiteboard, and grading against your question bank.',
    h1: 'System design, code and communication, assessed in one sitting',
    lead: 'A coding test tells you whether someone can code. A conversation tells you whether they understand what they built. SenseHire runs both in the same interview and grades them against your own expected answers.',
    hero: { name: 'interview-code', mobile: 'interview-code-focus', alt: 'Interview room with the code editor open next to the AI interviewer and the transcript.', caption: 'Voice interview with the code editor open. Product screenshot with sample data.' },
    situation: {
      title: 'What engineering leaders tell us',
      items: [
        ['Senior engineers spend their week interviewing', 'Every first round costs an hour of someone who should be shipping.'],
        ['A passed test does not mean a good hire', 'Candidates clear the coding screen and then cannot explain their own design.'],
        ['Someone else may be doing the test', 'Unproctored assessments are easy to hand to a friend or a tool.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Design',
        title: 'Talk through an architecture, then draw it',
        body: 'The interviewer asks about a system the candidate built and follows up on the weak points. For design questions, the candidate sketches on a whiteboard that is saved with the interview.',
        bullets: ['Follow-ups built from the CV and the previous answer', 'The reason for each follow-up is recorded', 'The diagram appears in the report'],
        shot: { name: 'interview-board', mobile: 'interview-board-focus', alt: 'Interview room with the whiteboard open showing a system diagram.' },
        link: { href: '/platform/technical-assessments/', label: 'Coding and whiteboard' },
      },
      {
        eyebrow: 'Code',
        title: 'Working code, checked against hidden tests',
        body: 'The editor supports Python, JavaScript, TypeScript, Java, C#, C and C++, plus React and Angular. Code runs in a sandbox, and the pass rate of hidden tests feeds the technical score.',
        bullets: ['The final code is saved and shown to reviewers', 'Runs without test cases are recorded, not graded'],
        shot: { name: 'interview-code-focus', alt: 'Code editor with a Python handler and a Run button.' },
        link: { href: '/platform/technical-assessments/', label: 'Coding and whiteboard' },
      },
      {
        eyebrow: 'Grading',
        title: 'Graded against the answers your engineers wrote',
        body: 'Put expected answers and rubrics in the question bank. Each answer is graded criterion by criterion, with the candidate\'s own words highlighted as evidence and missing points listed.',
        bullets: ['Per-criterion scores with an uncertainty label', '"Not heard" notes for missed points', 'Questions to ask in the next round'],
        shot: { name: 'report-card-evidence-short', alt: 'Graded answers with highlighted phrases and per-criterion scores.' },
        link: { href: '/platform/evaluation-reports/', label: 'Evaluation reports' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['Head of engineering', 'Senior engineers interview the shortlist, not the long list.'],
        ['Technical interviewer', 'Arrives at the second round knowing what was covered and what to probe.'],
        ['Recruiter', 'Can run a technical first round without booking an engineer.'],
        ['Candidate', 'One session instead of a test, a wait and a call.'],
      ],
    },
    note: { title: 'Bring your own questions', body: 'SenseHire is not a library of ready-made coding tests. Its grading is strongest when your question bank contains expected answers and rubrics; without them, technical scores fall back to rule-based measures and the report says so.' },
    plan: 'Any plan. Coding and whiteboard rounds are included in all of them.',
    faqs: ['product.scores', 'product.questions', 'integrity.checks', 'candidates.needs'],
    platform: ['technical-assessments', 'ai-interviews', 'interview-integrity'],
  },
  {
    slug: 'high-volume-hiring',
    nav: 'High-Volume and Campus Drives',
    title: 'High-Volume and Campus Hiring with AI Interviews',
    description: 'Interview a whole intake with talent drives: group candidates, schedule interviews in batches, verify identity, and review the cohort from one dashboard.',
    h1: 'Interview the whole intake, not the first hundred',
    lead: 'In a drive, the constraint is interviewer time, so most applicants are filtered on a CV. Talent drives let you give every shortlisted candidate a structured interview and review the cohort together.',
    hero: { name: 'interview-room', mobile: 'interview-room-focus', alt: 'Interview room with the AI interviewer, transcript and candidate camera tile.', caption: 'Every candidate in the drive gets the same interview. Product screenshot with sample data.' },
    situation: {
      title: 'What drive organisers tell us',
      items: [
        ['Panels cannot scale to the intake', 'Hundreds of candidates, a handful of interviewers and a fixed window.'],
        ['Scheduling eats the week', 'Slots are juggled by hand, and no-shows leave panels idle.'],
        ['Impersonation is a known risk', 'At volume, checking who is on camera by eye does not work.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Drives',
        title: 'One drive, one cohort, one schedule',
        body: 'Create a drive, add its candidates, and schedule their interviews in batches. Candidates receive links to confirm interest, give consent and pick a slot from the windows you publish.',
        bullets: ['Batch scheduling across a drive', 'A drive dashboard and a programme summary', 'No-shows recorded automatically'],
        link: { href: '/platform/candidate-management/', label: 'Candidate management' },
      },
      {
        eyebrow: 'Interviews',
        title: 'The same interview for candidate one and candidate five hundred',
        body: 'Each candidate takes the interview in their own browser after a nine-point system check. The template fixes the questions and the rubric for the whole drive.',
        bullets: ['Candidates interview in their own time, without a panel', 'Coding and whiteboard rounds where the role needs them', 'Practice interviews so candidates know what to expect'],
        shot: { name: 'interview-code', mobile: 'interview-code-focus', alt: 'Interview room with the code editor open.' },
        link: { href: '/platform/ai-interviews/', label: 'AI interviews' },
      },
      {
        eyebrow: 'Integrity',
        title: 'Know who took each interview',
        body: 'A start photo and an ID photo are compared with the face on camera throughout, and voice and environment checks are recorded as evidence for a reviewer.',
        bullets: ['Identity verdict on every report', 'Each incident listed with time and evidence', 'Reviewers adjudicate; candidates can appeal'],
        shot: { name: 'report-card-integrity', alt: 'Integrity panel with identity check and one incident for review.' },
        link: { href: '/platform/interview-integrity/', label: 'Interview integrity' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['Campus or volume hiring lead', 'A cohort view of the drive, with scores on one rubric.'],
        ['Recruiter', 'Batch scheduling and automatic no-show handling.'],
        ['Hiring manager', 'A ranked, evidenced shortlist to interview in person.'],
        ['Candidate', 'A real interview instead of a CV filter.'],
      ],
    },
    note: { title: 'Plan the load with us', body: 'Interview capacity depends on how the platform is deployed for you. Tell us the size of the intake and the window, and we will size the deployment and confirm what it can run in parallel before you commit to a date. We do not publish a concurrency figure we have not measured for your set-up.' },
    plan: 'Growth and above. Talent drives are included from the Growth plan.',
    faqs: ['candidates.needs', 'candidates.practice', 'integrity.checks', 'pricing.limits'],
    platform: ['candidate-management', 'ai-interviews', 'interview-integrity'],
  },
];

/** @param {Solution} data @returns {import('../components/layout.mjs').Page} */
function solutionPage(data) {
  const path = `/solutions/${data.slug}/`;
  const faqs = pickFaqs(data.faqs);
  return {
    path,
    title: data.title,
    description: data.description,
    priority: 0.8,
    breadcrumbs: [{ name: data.nav, path }],
    jsonLd: [faqJsonLd(faqs)],
    render: () => html`
${pageHero({
  trail: [{ name: data.nav, path }],
  eyebrow: `Solutions · ${data.nav}`,
  title: data.h1,
  lead: data.lead,
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: `solution_${data.slug}_hero` })
    + button({ href: '/pricing/', label: 'See pricing', size: 'lg', variant: 'secondary', track: 'cta_pricing', trackLabel: `solution_${data.slug}_hero` }),
  media: shot(data.hero.name, { alt: data.hero.alt, mobile: data.hero.mobile, caption: data.hero.caption, eager: true, sizes: HERO_SIZES }),
})}

<section class="section section--subtle" aria-labelledby="situation-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'The situation', title: data.situation.title, id: 'situation-title' })}
    <div class="grid grid--3">
      ${data.situation.items.map(([title, text]) => `<div class="card" data-reveal><h3 class="h4">${title}</h3><p>${text}</p></div>`)}
    </div>
  </div>
</section>

<section class="section" aria-label="How SenseHire helps">
  <div class="container">
    ${data.answers.map((answer, index) => {
      const head = html`<p class="eyebrow">${answer.eyebrow}</p>
        <h2>${answer.title}</h2>`;
      const rest = html`<p>${answer.body}</p>
        ${checklist(answer.bullets)}
        ${linkArrow(answer.link.href, answer.link.label, `solution_${data.slug}`)}`;
      if (!answer.shot) {
        return html`<div class="split split--text">
        <div class="split__copy" data-reveal>${head}</div>
        <div class="split__body" data-reveal>${rest}</div>
      </div>`;
      }
      const copy = html`<div class="split__copy" data-reveal>
        ${head}
        ${rest}
      </div>`;
      return html`<div class="split${index % 2 === 1 ? ' split--reverse' : ''}">
        ${copy}
        <div data-reveal>${shot(answer.shot.name, { alt: answer.shot.alt, mobile: answer.shot.mobile, caption: answer.shot.caption, sizes: SPLIT_SIZES })}</div>
      </div>`;
    })}
  </div>
</section>

<section class="section section--subtle" aria-labelledby="people-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">By role</p>
        <h2 id="people-title">${data.people.title}</h2>
        ${callout({ icon: 'compass', title: data.note.title, body: data.note.body })}
        <p class="small"><strong>Plan:</strong> ${data.plan} ${linkArrow('/pricing/', 'Compare plans', `solution_${data.slug}_plan`)}</p>
      </div>
      <dl class="roles" data-reveal>
        ${data.people.items.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`)}
      </dl>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'Common questions', id: 'faq-title' })}
    ${faqList(faqs)}
  </div>
</section>

<section class="section section--subtle" aria-labelledby="related-title">
  <div class="container">
    ${sectionHead({ title: 'The capabilities behind this', id: 'related-title' })}
    <div class="related">
      ${data.platform.map((slug) => {
        const p = platformPage(slug);
        return card({ icon: p.icon, title: p.nav, body: p.description, href: `/platform/${p.slug}/`, cta: `Explore ${p.nav}` });
      })}
    </div>
  </div>
</section>

${ctaBand({ id: `cta-${data.slug}` })}
`,
  };
}

export const solutionPages = solutions.map(solutionPage);
