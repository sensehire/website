// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, HERO_SIZES, SPLIT_SIZES, sectionHead, button, linkArrow, checklist, card, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { pickFaqs } from '../content/faqs.mjs';
import { platformPage } from '../content/platform.mjs';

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
    description: 'Run the same assessments and structured AI interviews across locations, review answers against one rubric and record who decided and why for each role.',
    h1: 'A shared hiring standard <em>across teams.</em>',
    lead: 'Set a rubric for each role. Give recruiters across locations the same interview structure and let managers see the answers behind each score.',
    hero: { name: 'branch-findings', alt: 'Sample findings on a branch service candidate, with evidence and questions for the next round.', caption: 'A branch interview report with sample data.' },
    situation: {
      title: 'Where first rounds lose consistency',
      items: [
        ['First rounds depend on who is free', 'Branch leads, department heads and shift supervisors have limited time for first interviews.'],
        ['Scores are not comparable', 'Panels may give the same score for very different reasons.'],
        ['Decisions are hard to reconstruct', 'Scattered notes make it hard to explain a decision months later.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Consistency',
        title: 'One template per role, used everywhere',
        body: 'A branch manager can set a consistent question about delayed transfers across locations. A factory team can use a different template to ask every planner about a late delivery.',
        bullets: ['A shared question bank with categories', 'Rubric weights set per template', 'Interviewer voice and look chosen per template'],
        shot: { name: 'branch-interview', mobile: 'branch-focus', alt: 'Interview room with the AI interviewer and live transcript.' },
        link: { href: '/industries/', label: 'Explore roles and interview questions' },
      },
      {
        eyebrow: 'Evidence',
        title: 'A report hiring managers can compare',
        body: 'See the recommendation, supporting answers and integrity signals together. Use the findings to plan the next round.',
        bullets: ['Recommendation thresholds shown alongside the score', 'Next-round questions suggested from the gaps', 'The full transcript, with a recording to check'],
        shot: { name: 'branch-evidence', alt: 'Graded answers with highlighted evidence and criterion scores.' },
        link: { href: '/platform/evaluation-reports/', label: 'Evaluation reports' },
      },
      {
        eyebrow: 'Skills',
        title: 'The same task for every applicant',
        body: 'Send an assessment before the interview when the role depends on a skill you can see at work. Reviewers score it without the name, and a second reviewer can score it independently.',
        bullets: ['Ten task types, from written cases to SQL', 'An AI rule for each section', 'Every proposed score is confirmed by a person'],
        shot: { name: 'assessment-review', mobile: 'assessment-review-focus', alt: 'A reviewer scores an anonymous candidate against three criteria and gives a reason for a different score.' },
        link: { href: '/platform/assessment-hub/', label: 'Assessment Hub' },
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
        ['Head of talent acquisition', 'One standard for first rounds, and a dashboard that shows which roles are at risk across the organization.'],
        ['Hiring manager', 'A report with cited answers and questions for the next conversation.'],
        ['Recruiter', 'A queue that names the next step for each candidate, from first contact to a booked time.'],
        ['Candidate', 'A choice of available slots, a consistent format and a route to appeal.'],
      ],
    },
    note: { title: 'About integrations', body: 'Connect Greenhouse or Keka to bring in candidates and jobs and send interview results back. We start with a trial run on your own account. For other systems, use CV and CSV imports.' },
    plan: 'Compare Growth, Business and Enterprise by seats, interview volume and credit needs.',
    faqs: ['product.decides', 'product.integrations', 'security.certified', 'pricing.limits'],
    platform: ['assessment-hub', 'integrations', 'administration'],
  },
  {
    slug: 'gcc',
    nav: 'Global Capability Centers',
    title: 'GCC Recruitment and Workforce Planning Platform',
    description: 'Plan a Global Capability Center seat by seat: see what is filled and what is late, close skill gaps by hiring, moving or training, and compare cities.',
    h1: 'Plan your next <em>Global Capability Center.</em>',
    lead: 'See the state of every seat and compare cities by the talent around them. Decide which gaps to close by hiring, moving or training, and hand approved hires to your recruiters.',
    hero: { name: 'gcc-overview', mobile: 'gcc-overview-focus', alt: 'Overview of a sample capability center with every seat by role, items that need a decision and the seats expected next.', caption: 'One square is one seat. GCC workspace with sample data.' },
    situation: {
      title: 'Decisions for GCC leaders',
      items: [
        ['Where should the next team sit?', 'Compare matching candidates within commuting distance of each proposed site.'],
        ['Are we hiring for the right skills?', 'Compare demand for a skill with the employees who already have it.'],
        ['What did the shortlist demonstrate?', 'Check answers against the role criteria and investigate identity flags before making a decision.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Where',
        title: 'Rank cities against the center you need to staff',
        body: 'Enter the seats, skills, experience range and senior mix. The Site Planner ranks cities using your available talent pool and shows the figures behind each rank.',
        bullets: ['Supply per seat, senior share and specialization', 'A catchment radius you set', 'Exports for the board paper'],
        shot: { name: 'site-planner', mobile: 'site-planner-focus', alt: 'Site Planner ranking Indian cities for a 1,500-seat center by talent fit.', caption: 'The Site Planner with sample data. Map data © OpenStreetMap contributors.' },
        link: { href: '/platform/talent-intelligence/', label: 'Talent intelligence' },
      },
      {
        eyebrow: 'What',
        title: 'Decide how each empty seat is filled',
        body: 'Choose a role to see who is ready, who still needs a skill and which seats nobody has decided on. Set how many to hire, move or train, and send the request to one approver.',
        bullets: ['Plans by quarter, with a due date for every seat', 'A suggested mix that you can change', 'Nobody can approve their own request'],
        shot: { name: 'gcc-gaps', mobile: 'gcc-gaps-focus', alt: 'Skill gaps of a sample role with the people in it, their skill levels and a request to fill the empty seats.' },
        link: { href: '/platform/workforce-intelligence/', label: 'Workforce intelligence' },
      },
      {
        eyebrow: 'How',
        title: 'Hand approved hires to your recruiters',
        body: 'Approved hires appear on the recruiter’s own page with a brief for each role. They create the requirement from the plan, and its progress shows up on the seats.',
        bullets: ['Title, openings, location and must-have skills are filled in', 'A reminder when an approved hire has not been started', 'Colleagues are shown as numbers, never by name'],
        shot: { name: 'gcc-hiring', mobile: 'gcc-hiring-focus', alt: 'Hiring page of a sample capability center with approved hires to start now and hires that are running.' },
        link: { href: '/platform/candidate-management/', label: 'Candidate management' },
      },
      {
        eyebrow: 'Who',
        title: 'Review the answers and identity checks',
        body: 'Reuse the same role template across locations. Ask finance teams about reconciliation, support teams about escalation and engineering teams about system design. Review flagged incidents alongside the answers.',
        bullets: ['Profile photo, ID and camera checks', 'Flags for another voice or a second device', 'Reviewers can record explanations for incidents'],
        shot: { name: 'report-card-integrity', alt: 'Integrity panel showing an identity check marked "Same person" and one incident for review.' },
        link: { href: '/platform/interview-integrity/', label: 'Interview integrity' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['GCC head', 'One view of each center: seats filled, seats late and decisions waiting.'],
        ['Workforce planner', 'Plans, gaps and decisions in one workspace instead of a chain of spreadsheets.'],
        ['Head of talent acquisition', 'Requisitions that come from the approved plan, and first rounds that do not need an interviewer.'],
        ['Hiring manager', 'Reports that compare candidates on the same rubric, with code and design work attached.'],
      ],
    },
    note: { title: 'What a site ranking means', body: 'Rankings reflect your candidate pool and enabled sources. Assess property costs, attrition, hiring timelines and the wider labor market separately.' },
    plan: 'Growth, Business and Enterprise include workforce planning.',
    faqs: ['product.workforce', 'product.integrations', 'integrity.checks', 'security.residency'],
    platform: ['workforce-intelligence', 'talent-intelligence', 'interview-integrity'],
  },
  {
    slug: 'technology-hiring',
    nav: 'Technology Hiring',
    title: 'Technical Interview Platform for Engineering Hiring',
    description: 'Review code, system design and the reasoning behind both. Run a live round in the AI interview, or send a coding or SQL test first.',
    h1: 'See how engineers code and <em>explain a design.</em>',
    lead: 'Ask candidates to implement a solution and draw the architecture. Review their reasoning alongside the work before deciding what your engineers should probe next.',
    hero: { name: 'interview-code', mobile: 'interview-code-focus', alt: 'Interview room with the code editor open next to the AI interviewer and the transcript.', caption: 'Voice interview with the code editor open. Product screenshot with sample data.' },
    situation: {
      title: 'What a technical screen needs to capture',
      items: [
        ['Engineering time', 'First-round interviews compete with design reviews and delivery.'],
        ['Design decisions', 'A passing test leaves open questions about scaling, reliability and trade-offs.'],
        ['Work in context', 'Reviewers need to see the work and hear how the candidate reached a solution.'],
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
        title: 'Working code, with the reasoning behind it',
        body: 'Candidates write Python, JavaScript, TypeScript, Java, C++ or C, or build in React and Angular. The code runs in a sandbox while they talk the interviewer through their choices.',
        bullets: ['The explanation is graded together with the code', 'The final code is saved and shown to reviewers'],
        shot: { name: 'interview-code-focus', alt: 'Code editor with a Python handler and a Run button.' },
        link: { href: '/platform/technical-assessments/', label: 'Coding and whiteboard' },
      },
      {
        eyebrow: 'Before the interview',
        title: 'Send a coding or SQL test first',
        body: 'Ask for a function, a fix in a broken program or a query on a small database, in the candidate’s own time. Hidden tests check the result, and you set whether AI may help.',
        bullets: ['Java, Python, JavaScript, TypeScript, C, C++ and SQL', 'Design questions with a board and written reasoning', 'Topics that stayed open can go to the interviewer'],
        shot: { name: 'assessment-task', mobile: 'assessment-task-focus', alt: 'A SQL task in an assessment with the question, the query and its result.' },
        link: { href: '/platform/assessment-hub/', label: 'Assessment Hub' },
      },
      {
        eyebrow: 'Grading',
        title: 'Graded against the answers your engineers wrote',
        body: 'Add expected answers and rubrics to the question bank. Inspect graded answers against each criterion, with supporting quotes where available and missing points listed.',
        bullets: ['Per-criterion scores with an uncertainty label', '"Not heard" notes for missed points', 'Questions to ask in the next round'],
        shot: { name: 'report-card-evidence-short', alt: 'Graded answers with highlighted phrases and per-criterion scores.' },
        link: { href: '/platform/evaluation-reports/', label: 'Evaluation reports' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['Head of engineering', 'Focuses engineering interviews on the shortlist.'],
        ['Technical interviewer', 'Arrives at the second round knowing what was covered and what to probe.'],
        ['Recruiter', 'Can run a technical first round without booking an engineer.'],
        ['Candidate', 'One session for code, design and discussion.'],
      ],
    },
    note: { title: 'Bring your own questions', body: 'Add expected answers and rubrics to your question bank for answer-level grading. When the bank lacks that context, the report identifies the rule-based measures used.' },
    plan: 'Every organization plan includes the coding and whiteboard rounds. Assessment Hub starts with Starter. Usage credits apply.',
    faqs: ['product.scores', 'product.questions', 'integrity.checks', 'candidates.needs'],
    platform: ['technical-assessments', 'assessment-hub', 'interview-integrity'],
  },
  {
    slug: 'small-teams',
    nav: 'Small Teams',
    title: 'AI Interview Software for Small Hiring Teams',
    description: 'Set up a first interview for one role, invite candidates and review their work with the hiring manager. Explore the SenseHire trial for small teams.',
    h1: 'Run the first round with <em>a small team.</em>',
    lead: 'When the hiring manager is also the interviewer, finding a shared hour can hold up a shortlist. Let candidates choose a slot and bring the answers to the manager for review.',
    hero: { name: 'branch-findings', alt: 'Sample findings with strengths, a gap to investigate and questions for a second interview.', caption: 'Suggested follow-up questions in the report. Product screenshot with sample data.' },
    situation: {
      title: 'What to try with your next opening',
      items: [
        ['One job description', 'Pick the skills your first hire needs to demonstrate.'],
        ['One interview template', 'Agree on questions and expected answers before inviting candidates.'],
        ['One review session', 'Check the evidence together and choose what to explore in person.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Preparation',
        title: 'Start with the work someone will do',
        body: 'For a first support hire, ask how they would handle a customer worried about a delayed payment. Agree on what a good answer should cover.',
        bullets: ['Build a reusable question bank', 'Set the difficulty, and book the same length for everyone', 'Invite your shortlist to pick a time'],
        shot: { name: 'branch-transcript', alt: 'In a sample support interview, a candidate describes agreeing a callback time with a customer.' },
        link: { href: '/platform/ai-interviews/', label: 'Set up an AI interview' },
      },
      {
        eyebrow: 'Review',
        title: 'Give the manager a question to follow up',
        body: 'Who would take over if the payment was still pending the next day? Review the transcript and identify the step you still want them to explain. Record the decision after the team reviews the report.',
        bullets: ['Read the answer behind a score', 'Review any integrity flags', 'Record a reason for an override'],
        shot: { name: 'report-card-review', alt: 'A sample report with the recruiter review, manager review and final decision.' },
        link: { href: '/tour/#review', label: 'See a sample review' },
      },
    ],
    people: {
      title: 'Who needs a seat?',
      items: [
        ['Organization admin', 'Invites the team and checks usage against the plan.'],
        ['Recruiter', 'Schedules interviews and records the first review.'],
        ['Hiring manager', 'Reviews the evidence and discusses the final decision.'],
      ],
    },
    note: { title: 'Try a role first', body: 'Use the 14-day trial to test a role and its review process. Schedule a walkthrough if the same person currently handles both recruiting and hiring decisions.' },
    plan: 'Trial includes five seats. Starter includes ten. Check usage credits against your interview length.',
    faqs: ['pricing.trial', 'pricing.limits', 'product.decides', 'candidates.needs'],
    platform: ['candidate-management', 'ai-interviews', 'evaluation-reports'],
  },
  {
    slug: 'recruitment-agencies',
    nav: 'Recruitment Agencies',
    title: 'Candidate Screening for Recruitment Agencies',
    description: 'Compare a new brief with skills from earlier interviews, revisit candidates who opted in and use targeted follow-ups to fill gaps in their assessment.',
    h1: 'Find past candidates for <em>a new brief.</em>',
    lead: 'A new role may call for skills your team has already assessed. Search past interviews for candidates who agreed to be considered again, then check what still needs a conversation.',
    hero: { name: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent Map showing candidate supply by city, skill and experience.', caption: 'Candidate supply by location. Product screenshot with sample data. Map data © OpenStreetMap contributors.' },
    situation: {
      title: 'Three questions before you start sourcing',
      items: [
        ['Who is open to another role?', 'Consult Talent Rediscovery for past candidates who opted in.'],
        ['Which skills have they shown?', 'Review evidence from prior interviews against the new brief.'],
        ['What still needs checking?', 'Look for missing or dated evidence before recommending a follow-up.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Rediscovery',
        title: 'Search by the skills the role requires',
        body: 'A bank needs someone who can explain delays and coordinate with a payments team. Review what past customer service interviews tell you about those skills.',
        bullets: ['Set the level each skill needs', 'Check when the evidence was collected', 'See who is ready and who needs a short top-up interview'],
        link: { href: '/platform/talent-intelligence/', label: 'Explore Talent Rediscovery' },
      },
      {
        eyebrow: 'Assessment',
        title: 'Use the next interview to fill a gap',
        body: 'If the earlier interview covered customer communication, ask how the candidate involved the payments team and kept track of a promised callback.',
        bullets: ['Choose questions for this brief', 'Read the answer in the transcript', 'Review the work before shortlisting'],
        shot: { name: 'branch-scenario', mobile: 'branch-response', alt: 'The Scenario tab with sample notes about a promised callback.' },
        link: { href: '/industries/#banking', label: 'Read the sample interview' },
      },
    ],
    people: {
      title: 'How the agency team works together',
      items: [
        ['Recruitment lead', 'Defines the skills and interview criteria for each role.'],
        ['Recruiter', 'Checks eligibility, reviews matches and schedules the next conversation.'],
        ['Manager', 'Reviews the assessment and makes a shortlist decision with the team.'],
      ],
    },
    note: { title: 'Plan for client boundaries', body: 'SenseHire supports an internal recruiting team. It has no dedicated agency client portals or client-specific access model. Confirm permissions and candidate consent before using information for a different client.' },
    plan: 'Discuss candidate access, plan features and interview volume with sales.',
    faqs: ['product.rediscovery', 'product.integrations', 'candidates.consent', 'security.deletion'],
    platform: ['talent-intelligence', 'candidate-management', 'administration'],
  },
  {
    slug: 'high-volume-hiring',
    nav: 'High-Volume and Campus Drives',
    title: 'High-Volume and Campus Hiring Software',
    description: 'Import CVs in bulk, send a whole intake the same assessment and run first interviews without booking interviewers. Track each drive against its target.',
    h1: 'Run first rounds for <em>a whole intake.</em>',
    lead: 'Hiring graduates for bank branches, seasonal retail teams or trainees for a factory? Bring the CVs in together, give everyone the same task and interview the shortlist without waiting for a free panel.',
    hero: { name: 'retail-interview', mobile: 'retail-focus', alt: 'A store supervisor answers a question about queues during a promotion.', caption: 'Retail interview for a sample intake.' },
    situation: {
      title: 'Where busy hiring drives need support',
      items: [
        ['Limited interviewer availability', 'A fixed intake window leaves little room for panel conflicts.'],
        ['Hundreds of CVs at once', 'Someone has to read, sort and answer them before the first conversation.'],
        ['Identity checks', 'Reviewers need a consistent way to investigate a possible identity mismatch.'],
      ],
    },
    answers: [
      {
        eyebrow: 'Drives',
        title: 'One drive, one list, one target',
        body: 'Set up a talent drive for a campus visit, a walk-in or a bulk hiring day with its dates, venue and the number of hires you need. Upload the CVs together and record each result as you go.',
        bullets: ['Campus, fresher, walk-in, referral and internship drives', 'Progress against the target on the dashboard', 'Drives at risk and decisions that are waiting'],
        link: { href: '/platform/candidate-management/', label: 'Candidate management' },
      },
      {
        eyebrow: 'Assessments',
        title: 'Give everyone the same task on the same day',
        body: 'Assign a test to a whole drive. Each person gets a personal link by email and needs no account. Rules score the exact answers at once, so reviewers spend their time on the written ones.',
        bullets: ['Opening and closing times for the whole group', 'Follow who has started and who needs help', 'Compare people who took the same version'],
        shot: { name: 'assessment-tests', mobile: 'assessment-tests-focus', alt: 'A list of published tests with their type, length and number of candidates.' },
        link: { href: '/platform/assessment-hub/', label: 'Assessment Hub' },
      },
      {
        eyebrow: 'Interviews',
        title: 'Interview the shortlist without a panel',
        body: 'For a retail intake, ask each supervisor about managing queues during a promotion. The structure stays the same while follow-up questions adapt to each answer. No interviewer has to be free.',
        bullets: ['Candidates pick from the times you offer', 'Shared workplace scenarios for the role', 'No-shows recorded automatically'],
        shot: { name: 'retail-scenario', mobile: 'retail-response', alt: 'A store supervisor notes how they kept the tills moving during a promotion.' },
        link: { href: '/platform/ai-interviews/', label: 'AI interviews' },
      },
      {
        eyebrow: 'Integrity',
        title: 'Review identity signals for each interview',
        body: 'Reviewers can check an ID photo, compare camera images with the profile photo and examine voice and environment flags.',
        bullets: ['Identity check status in the report', 'Each incident listed with time and evidence', 'A review and appeal process'],
        shot: { name: 'report-card-integrity', alt: 'Integrity panel with identity check and one incident for review.' },
        link: { href: '/platform/interview-integrity/', label: 'Interview integrity' },
      },
    ],
    people: {
      title: 'What changes for each role',
      items: [
        ['Campus or volume hiring lead', 'Every drive against its target, with the ones at risk on top.'],
        ['Recruiter', 'A queue of candidates by next step, and automatic no-show handling.'],
        ['Hiring manager', 'Evidence on one rubric to choose whom to meet.'],
        ['Candidate', 'A chance to explain their work in their own words.'],
      ],
    },
    note: { title: 'Plan a drive with us', body: 'People uploaded to a drive can take assessments by email. AI interviews are booked for candidates in your talent pool, not from inside a drive. Tell us your numbers and dates so that we can check limits, credits and how many interviews can run at once.' },
    plan: 'Growth, Business and Enterprise include talent drives and Assessment Hub. You can try a small drive on Trial.',
    faqs: ['assessments.account', 'assessments.scored', 'candidates.needs', 'pricing.limits'],
    platform: ['candidate-management', 'assessment-hub', 'ai-interviews'],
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
        <p class="small"><strong>Plan options</strong> · ${data.plan} ${linkArrow('/pricing/', 'Compare plans', `solution_${data.slug}_plan`)}</p>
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
