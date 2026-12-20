// @ts-check
/**
 * Platform capability pages. One entry per page; src/pages/platform.mjs renders them all with
 * the same template. Claims here are traced in project-docs/redesign/product-evidence.md.
 *
 * @typedef {{ name: string, alt: string, mobile?: string, caption?: string }} Shot
 * @typedef {{ id?: string, eyebrow?: string, title: string, body: string, bullets?: string[], shot?: Shot, link?: { href: string, label: string } }} Section
 * @typedef {object} PlatformPage
 * @property {string} slug
 * @property {string} nav              Short name used in breadcrumbs and related links.
 * @property {string} icon
 * @property {string} title            Meta title.
 * @property {string} description      Meta description.
 * @property {string} eyebrow
 * @property {string} h1
 * @property {string} lead
 * @property {Shot} [hero]
 * @property {[string, string, string][]} facts       [icon, title, text]
 * @property {Section[]} sections
 * @property {{ title: string, lead?: string, items: [string, string, string][] }} [more]
 * @property {{ title: string, items: string[] }} limits   Stated plainly: what this does not do.
 * @property {string[]} faqs           Keys into content/faqs.mjs.
 * @property {string[]} related        Slugs of related platform pages.
 */

/** @type {PlatformPage[]} */
export const platformPages = [
  {
    slug: 'ai-interviews',
    nav: 'AI Interviews',
    icon: 'mic',
    title: 'AI Interview Platform: Structured Voice Interviews',
    description: 'Build structured AI interviews for your industry with role templates, workplace scenarios, follow-up questions and transcripts for human review.',
    eyebrow: 'AI interviews',
    h1: 'An AI interviewer that <em>follows the answer.</em>',
    lead: 'Ask a teacher how they spot a misunderstanding or a planner how they handle a late delivery. The AI interviewer follows up on the answer and gives your team a transcript to review.',
    hero: { name: 'education-interview', mobile: 'education-focus', alt: 'Nadia interviewing a maths teacher, with a live transcript and camera tile.', caption: 'Teaching interview with a scripted conversation.' },
    facts: [
      ['layers', 'Reusable templates', 'Set the sections, weights and difficulty'],
      ['message', 'Adaptive follow-ups', 'The report says why each one was asked'],
      ['clock', 'Interview timing', 'Set a duration and allow extensions'],
      ['users', 'Ten interviewer avatars', 'Choose a look on eligible plans'],
    ],
    sections: [
      {
        eyebrow: 'Set-up',
        title: 'Define the role before the first question',
        body: 'Create a role or start with a preset such as finance and accounting, healthcare and nursing, or hospitality and retail. Add your own questions and reuse the template across openings.',
        bullets: [
          'Sections with their own weight and difficulty',
          'Questions drawn from your question bank, with categories and bulk import',
          'Adjustable weights and labels for six competencies',
          'Workplace scenarios and optional tools for coding or drawing',
          'Spoken interviews in English, Hinglish, Mandarin, Spanish or French',
        ],
      },
      {
        eyebrow: 'Workplace scenarios',
        title: 'Ask about a decision the person made',
        body: 'A promotion is slowing down every till and shoppers are leaving the queue. Ask a store supervisor how they handled it. The Scenario tab lets them describe the situation, their task, what they did and the result.',
        bullets: [
          'Enable scenarios for the roles that need them',
          'Review the structured response alongside the conversation',
          'Compare the answer with criteria your team agreed on in advance',
        ],
        shot: { name: 'retail-scenario', mobile: 'retail-response', alt: 'A sample response about handling a queue during a promotion in the Scenario tab.' },
        link: { href: '/industries/', label: 'Explore scenarios by industry' },
      },
      {
        eyebrow: 'The conversation',
        title: 'Follow a thread in the conversation',
        body: 'Candidates see a live transcript. If an answer needs more detail, the interviewer draws on the role, seniority, CV and conversation to ask a follow-up.',
        bullets: [
          'Questions come from the template deck first, sampled by difficulty',
          'Generated follow-ups are labelled, and each carries the reason it was asked',
          'An unanswered question is repeated before the interview moves on',
          'If the AI service is unavailable, standard questions are used and marked as such in the record',
        ],
        shot: { name: 'education-transcript', alt: 'Transcript of a teaching interview. Nadia asks why the teacher would use equal strips to explain fractions.' },
      },
      {
        eyebrow: 'Scheduling',
        title: 'Slots, reminders and reschedules in one calendar',
        body: 'Interviews are scheduled inside SenseHire. Candidates receive an e-mail with links to confirm interest, give consent and pick a slot from the windows you publish.',
        bullets: [
          'Day, week and month views, with reschedule and cancel',
          'Batch scheduling for a whole drive',
          'Interview requests from the job board, accepted or declined by your team',
          'No-shows are recorded automatically after the slot passes',
        ],
      },
      {
        eyebrow: 'For the candidate',
        title: 'Give candidates time to prepare',
        body: 'A system check covers the browser, connection, sound and camera. A monitored interview also asks for ID, full-screen sharing and a phone side camera.',
        bullets: [
          'Candidates review required and optional monitoring before recording',
          'Speaking speed from 0.25× to 2×, and a repeat-question button',
          'Practice interviews built from the candidate\'s own CV',
        ],
        link: { href: '/candidate-experience/', label: 'The candidate experience' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'It does not reject anyone. The interview produces a transcript and a scored report for people to review.',
        'Room controls and hiring reports are in English. Grading equivalence across spoken languages has yet to be established.',
        'It needs a desktop browser with a camera and microphone. There is no phone-call or mobile-app interview.',
      ],
    },
    faqs: ['product.presets', 'product.scenario', 'product.questions', 'product.languages', 'candidates.needs', 'candidates.consent'],
    related: ['evaluation-reports', 'interview-integrity', 'technical-assessments'],
  },
  {
    slug: 'technical-assessments',
    nav: 'Coding and Whiteboard',
    icon: 'code',
    title: 'Technical Assessment: Coding and Whiteboard Rounds',
    description: 'Run code against hidden test cases and sketch system designs inside the same AI interview. Answers are graded against your question bank with the evidence shown.',
    eyebrow: 'Coding and whiteboard',
    h1: 'See the code and <em>hear the reasoning.</em>',
    lead: 'Candidates run code and draw system designs while explaining their choices. Reviewers see the submitted work alongside the conversation.',
    hero: { name: 'interview-code', mobile: 'interview-code-focus', alt: 'Interview room with the code editor open beside the interviewer: a Python handler, language tabs from Python to C++, and a Run button.', caption: 'The code editor inside the interview room. Product screenshot with sample data.' },
    facts: [
      ['code', 'Nine languages and frameworks', 'Python, JavaScript, TypeScript, Java, C#, C, C++, React, Angular'],
      ['shield-check', 'Sandboxed execution', 'Candidate code runs in an isolated sandbox'],
      ['clipboard-check', 'Hidden test cases', 'The pass rate feeds the technical score'],
      ['pen', 'A whiteboard that is saved', 'The diagram appears in the report'],
    ],
    sections: [
      {
        eyebrow: 'Coding',
        title: 'Run solutions against hidden tests',
        body: 'Candidates switch languages and run code in an editor with syntax highlighting. An isolated runner checks the solution against your test cases.',
        bullets: [
          'The pass rate of hidden tests is blended into technical depth',
          'Runs without test cases are recorded but not graded',
          'The final code is saved with the interview and shown in the report',
        ],
        shot: { name: 'interview-code-focus', alt: 'Code editor showing a Python class that processes each order exactly once using an idempotency key.' },
      },
      {
        eyebrow: 'System design',
        title: 'Draw the architecture while you explain it',
        body: 'For design questions the candidate sketches on a board with shapes, arrows, text and freehand drawing, and talks the interviewer through it.',
        bullets: [
          'The diagram and a snapshot are saved with the interview',
          'Reviewers see the board next to the transcript',
        ],
        shot: { name: 'interview-board-focus', alt: 'Whiteboard with a hand-drawn diagram: order API, queue, consumer, key store, payments and read replicas connected by arrows.' },
      },
      {
        eyebrow: 'Scenario questions',
        title: 'Structured answers to behavioural questions',
        body: 'Where a template turns scenario questions on, the candidate can lay out an answer as situation, task, action and result. The structured answer becomes part of the transcript.',
      },
      {
        eyebrow: 'Grading',
        title: 'Graded against your expected answers',
        body: 'When a question in your bank carries an expected answer or rubric, the answer is graded criterion by criterion. The report highlights supporting phrases where available and lists expected points the answer missed.',
        bullets: [
          'Criterion scores with supporting excerpts where available',
          'An uncertainty label on every graded answer',
          'Citations checked against the transcript',
        ],
        shot: { name: 'report-card-evidence-short', alt: 'Two graded answers with highlighted phrases, the rubric criteria they support and per-criterion scores.' },
        link: { href: '/platform/evaluation-reports/', label: 'Inside the evaluation report' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'Supply the questions, expected answers and test cases in your own question bank.',
        'Answer-by-answer grading needs expected answers or rubrics in the bank. Without them, technical scores fall back to rule-based measures and the report says so.',
        'There is no take-home or asynchronous coding test outside an interview.',
      ],
    },
    faqs: ['product.scores', 'product.questions'],
    related: ['ai-interviews', 'evaluation-reports', 'interview-integrity'],
  },
  {
    slug: 'interview-integrity',
    nav: 'Interview Integrity',
    icon: 'scan-face',
    title: 'Interview Fraud Detection and Integrity Checks',
    description: 'Review possible interview fraud with identity, liveness, voice, screen and side camera checks. See how flags affect scores and how candidates can appeal.',
    eyebrow: 'Interview integrity',
    h1: 'Interview fraud detection <em>with human review.</em>',
    lead: 'Spot possible impersonation or outside help during a monitored interview. Reviewers can check each incident against its timestamp, source and available evidence before deciding what it means.',
    hero: { name: 'report-card-integrity', alt: 'Integrity panel of a report: signals are flagged for human review, the identity check reads "Same person" with 41 of 41 photos matching, and one low-severity incident awaits review.', caption: 'The integrity panel a reviewer sees. Product screenshot with sample data.' },
    facts: [
      ['id-card', 'Identity', 'Profile photo, government ID and camera checks'],
      ['audio-lines', 'Voice', 'A different voice, an extra voice, or speech without lip movement'],
      ['eye', 'Environment', 'Phone, notes, second device, covered camera'],
      ['scale', 'Human review', 'Reviewers check incidents and candidates can appeal'],
    ],
    sections: [
      {
        eyebrow: 'Identity',
        title: 'Check identity and liveness',
        body: 'The candidate takes a profile photo and shows a government ID. Checks look for a readable portrait and compare camera stills with the starting photo. The interviewer can also ask the candidate to turn their head or show the ID again.',
        bullets: [
          'The report distinguishes matches, mismatches and incomplete checks',
          'Each photo that does not match is flagged on its own',
          'Checks can compare the photo with other interviews at the same organisation',
        ],
      },
      {
        eyebrow: 'Voice',
        title: 'Check for changes in voice',
        body: 'Checks compare answers with a voice profile and can flag a possible match across interviews at the same organisation. Voice fingerprints can be retained for comparison.',
        bullets: [
          'Flags for a different voice, more than one voice, and a voice with no lip movement',
          'Unverified speech can be excluded from grading or receive a capped score',
          'A voice mismatch can limit the recommendation and trigger a review',
        ],
      },
      {
        eyebrow: 'Environment and browser',
        title: 'Review the screen and the surrounding workspace',
        body: 'Monitored interviews ask candidates to share their entire screen and connect a phone as a side camera. The browser also reports changes of focus, monitor activity and certain shortcuts.',
        bullets: [
          'Leaving the interview window can trigger a saved screenshot',
          'The side camera sends periodic still images and selected images are retained',
          'Continuing without a connected phone is flagged for review',
        ],
      },
      {
        eyebrow: 'Review',
        title: 'Give each incident a human review',
        body: 'A tab switch might be a minimised window. A second voice could come from a shared room. Consider the candidate’s explanation and any agreed accommodations before drawing a conclusion.',
        bullets: [
          'Reviewers can record why an incident has an innocent explanation',
          'Candidates can submit an appeal for a person to review',
          'If integrity could not be assessed, the report says "not assessed" instead of showing a clean result',
        ],
        link: { href: '/candidate-experience/#rights', label: 'Candidate privacy and appeals' },
        shot: { name: 'report-card-review', alt: 'A hiring report with separate steps for the recruiter, the manager and the final decision.' },
      },
    ],
    more: {
      title: 'How incidents affect the score',
      lead: 'An incident can affect more than one part of the evaluation.',
      items: [
        ['target', 'Integrity is one of six competencies', 'It carries a weight in the rubric (10% by default) that your template can change.'],
        ['minus', 'Incidents take points off', 'Scored incidents reduce the integrity score. The report breaks down the deductions.'],
        ['gauge', 'A low integrity score reduces the overall score', 'The overall result is scaled down as integrity falls. The breakdown is printed in the report.'],
      ],
    },
    limits: {
      title: 'Scope and availability',
      items: [
        'Where enabled, a report can include estimated expressions and answer tone. These estimates are separate from scoring.',
        'Photo checks cannot establish that an identity document is genuine.',
        'Checks can miss fraud or flag innocent activity. A flag alone cannot prove misconduct.',
        'It never rejects a candidate. Decisions are made and recorded by people.',
      ],
    },
    faqs: ['integrity.fraud', 'integrity.checks', 'integrity.flags-score', 'integrity.bias', 'candidates.appeal'],
    related: ['evaluation-reports', 'ai-interviews', 'administration'],
  },
  {
    slug: 'evaluation-reports',
    nav: 'Evaluation Reports',
    icon: 'clipboard-check',
    title: 'Interview Evaluation Reports with Cited Evidence',
    description: 'A scored interview report with a recommendation, findings, question-by-question evidence, competencies, integrity signals and a recorded three-step human review.',
    eyebrow: 'Evaluation reports',
    h1: 'An interview report you can trace back <em>to the answers.</em>',
    lead: 'Use the same criteria for each candidate in a role. Check the answers behind the score, review integrity flags and record the reasons for the hiring decision.',
    hero: { name: 'branch-findings', alt: 'A branch officer promised a callback and followed through. The report asks who would own a longer delay.', caption: 'Sample findings for a branch service role. All answers and scores are fictional.' },
    facts: [
      ['target', 'A recommendation with its thresholds', 'See where the score falls on the scale'],
      ['search', 'Answer-level evidence', 'Highlighted in the candidate\'s own words'],
      ['user-check', 'Three review steps', 'Recruiter, manager, final decision'],
      ['file-text', 'Three levels of detail', 'Evaluation, detailed and final reports'],
    ],
    sections: [
      {
        eyebrow: 'The verdict',
        title: 'A recommendation that explains itself',
        body: 'The top of the report gives the recommendation, the score against its thresholds, and a short summary. It states plainly that the recommendation is decision support and that a recruiter and a hiring manager make the decision.',
        bullets: ['Confidence and risk levels beside the score', 'A "read this result with care" note when something needs attention'],
        shot: { name: 'branch-verdict', alt: 'Recommendation card: "Recommended — Advance", score 83 out of 100 on a scale marked at 55, 70 and 85, and a caution about one low-severity integrity signal.' },
      },
      {
        eyebrow: 'Findings',
        title: 'What stood out, what to probe, what to ask next',
        body: 'The branch service candidate kept a promise to call, but who would take over if the delay continued? Each finding links back to a graded question so the reviewer can check the answer.',
        bullets: ['Strengths and gaps in plain language', 'Suggested questions for the next round', 'Numbers or quotes that cannot be traced to the interview are dropped'],
        link: { href: '/industries/#banking', label: 'Read the sample interview' },
      },
      {
        eyebrow: 'Evidence',
        title: 'Question by question, in the candidate\'s words',
        body: 'Compare the answer with each rubric criterion. Supporting phrases are highlighted where available. Scores can be capped if a citation cannot be verified.',
        bullets: ['"Not heard" notes for expected points the answer missed', 'An uncertainty label per answer', 'The share of answers that could be graded is stated'],
        shot: { name: 'branch-evidence', alt: 'Three graded answers about a delayed transfer, with evidence of follow-through and missing details flagged for review.' },
      },
      {
        eyebrow: 'Method',
        title: 'How each competency score was formed',
        body: 'The report lists the inputs to every competency, and marks signals that were not captured as "not measured" instead of leaving a blank.',
        bullets: ['Graded competencies name how many answers were graded', 'Rule-based competencies name the measures used', 'Which questions came from your deck and which were generated'],
        shot: { name: 'report-card-competencies', alt: 'List of competencies with scores, weights and the measures behind each one, followed by signal provenance.' },
      },
      {
        eyebrow: 'The decision',
        title: 'Three steps, each with a name against it',
        body: 'The recruiter reviews first, then the manager, then the final decision to hire, hold or reject is recorded. A decision that differs from the AI recommendation needs a short reason, stored as an override.',
        bullets: ['Submitted sections are locked', 'Notes are seen by the hiring team only, never by the candidate', 'Download the report as a PDF, or open an e-mail draft to share it'],
        shot: { name: 'report-card-review', alt: 'Review steps: recruiter review not yet submitted, manager review with Approve, Hold and Reject, and a final decision that opens after step two.' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'A report supports the hiring team. A person must review it and record the decision.',
        'Only technical depth and problem solving are graded answer by answer, and only where your question bank has expected answers. Communication, collaboration and engagement come from rule-based measures.',
        'PDF export uses your browser\'s print-to-PDF. Sharing by e-mail opens a draft in your own mail app.',
      ],
    },
    faqs: ['product.decides', 'product.scores', 'integrity.flags-score', 'candidates.report', 'security.audit'],
    related: ['ai-interviews', 'interview-integrity', 'analytics'],
  },
  {
    slug: 'candidate-management',
    nav: 'Candidate Management',
    icon: 'users',
    title: 'Talent Hub, CV Parsing and Candidate Management',
    description: 'Requisitions, AI-drafted job descriptions, bulk CV parsing, fit-ranked shortlists, an engagement queue and talent drives, feeding straight into AI interviews.',
    eyebrow: 'Candidate management',
    hero: { name: 'hiring-queue', alt: 'GCC hiring queue for a sample analyst role. The recruiter can create a requisition or link one to approved demand.', caption: 'From a workforce plan to a requisition. GCC hiring queue with sample data.' },
    h1: 'Move a shortlist from CV review <em>to interview.</em>',
    lead: 'Open a role, find matches in Talent Hub and publish it on the Public Job Board. Track replies and schedule interviews from the same hiring workflow.',
    facts: [
      ['briefcase', 'Requisitions with approval', 'Draft, approve, publish'],
      ['file-text', 'Bulk CV parsing', 'Upload in batches, with progress'],
      ['target', 'Fit-ranked shortlists', 'Per requirement, with plain-language search'],
      ['send', 'An engagement queue', 'From shortlisted to scheduled'],
    ],
    sections: [
      {
        eyebrow: 'Requisitions',
        title: 'Requirements and job descriptions in one place',
        body: 'Managers raise requirements, send them for approval and publish them to the job board. Job descriptions can be drafted with AI in two versions to compare and edit.',
        bullets: ['Approve or reject with a record of who did it', 'Publish and unpublish to the job board', 'Extract text from an existing JD file to start from'],
      },
      {
        eyebrow: 'Candidates',
        title: 'CVs in, structured profiles out',
        body: 'Upload CVs one at a time or in bulk. Each one is scanned for malware, parsed into a structured profile with skills, experience and location, and analysed against a requirement on request.',
        bullets: ['Batch upload with retries and a progress indicator', 'Your organisation\'s talent pool, searchable in plain language', 'Portal invitations so candidates can see their own status'],
      },
      {
        id: 'talent-hub', eyebrow: 'Talent Hub',
        title: 'Build a shortlist from your candidate pool',
        body: 'Search for a skill or describe a role in plain language. Compare ranked matches with the job requirements, inspect the profiles and decide whom to shortlist. For past applicants, check permission before considering them for another role.',
        link: { href: '/platform/talent-intelligence/', label: 'Talent intelligence' },
      },
      {
        eyebrow: 'Engagement',
        title: 'A queue that moves candidates to a slot',
        body: 'Shortlisted candidates enter a queue with clear stages. Recruiters validate contact details, log call outcomes, and send links that let the candidate confirm interest, give consent and pick an interview time.',
        bullets: ['Publish availability windows for candidates to choose from', 'Park or reassign candidates', 'A funnel view of every stage', 'E-mail templates your enterprise admin controls'],
      },
      {
        eyebrow: 'Volume',
        title: 'Talent drives for a whole intake',
        body: 'Group candidates into a drive, schedule their interviews in batches and follow the cohort on a drive dashboard.',
        link: { href: '/solutions/high-volume-hiring/', label: 'High-volume and campus drives' },
      },
      {
        id: 'job-board', eyebrow: 'Public Job Board',
        title: 'Let candidates find your openings',
        body: 'Eligible candidates and guests sign in to search published jobs by location, compare their profile with an opening and request an interview. Your team decides which requests to accept.',
        link: { href: '/candidate-experience/#job-board', label: 'See the candidate experience' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'There are no pre-built ATS or HRIS connectors today. SenseHire works as the system of record for the roles you run through it.',
        'Candidate links are sent by email. WhatsApp and SMS outreach are unavailable today.',
        'The job board is for signed-in candidates. There is no anonymous public careers page.',
      ],
    },
    faqs: ['candidates.jobs', 'product.integrations', 'candidates.practice'],
    related: ['talent-intelligence', 'ai-interviews', 'analytics'],
  },
  {
    slug: 'talent-intelligence',
    nav: 'Talent Intelligence',
    icon: 'map',
    title: 'Talent Intelligence, Skills Graph and Rediscovery',
    description: 'Explore talent supply by city, compare demonstrated skills with a new role and rediscover past candidates who agreed to be considered again.',
    eyebrow: 'Talent intelligence',
    h1: 'Find skills your team has <em>already assessed.</em>',
    lead: 'Compare a role with skills demonstrated in past interviews. Revisit candidates who opted in, or look at the Talent Map to decide where to source next.',
    hero: { name: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent heat map with filters for location, radius, sources, skills and experience, a map of India with counts by city, and a panel describing Bengaluru.', caption: 'The Talent Map. Product screenshot with sample data; map tiles © OpenStreetMap contributors.' },
    facts: [
      ['layers', 'Five heat layers', 'Supply, demand, skills, experience, interview yield'],
      ['filter', 'Filters that match a brief', 'Skill, experience, radius and source'],
      ['network', 'Skills Graph', 'Skill coverage from scored interviews'],
      ['repeat', 'Talent Rediscovery', 'Past candidates who opted in'],
    ],
    sections: [
      {
        eyebrow: 'Skills Graph',
        title: 'Measure coverage for a new role',
        body: 'Choose the skills and levels a role needs. The graph shows how many candidates in your organisation have demonstrated them and which skills often appear together.',
        bullets: ['Explore evidence from answers, code and diagrams', 'Check how recently the skills were assessed', 'Small groups are suppressed to protect privacy'],
      },
      {
        eyebrow: 'Talent Rediscovery',
        title: 'Return to a strong candidate with a better fit',
        body: 'A candidate who missed out on one role may suit the next. Compare the new brief with past interview evidence for people who agreed to be considered again.',
        bullets: ['Separate required skills from preferences', 'Check for evidence that needs refreshing', 'Identify topics for a follow-up interview'],
      },
      {
        id: 'talent-map', eyebrow: 'Talent Map',
        title: 'Where could you find the skills you need?',
        body: 'Compare locations for a new branch or service team. Five map views show different aspects of the candidates in your available sources.',
        bullets: [
          '<strong>Talent supply:</strong> hireable candidates matching the filters',
          '<strong>Supply against demand:</strong> matching candidates per open role',
          '<strong>Skill concentration:</strong> where a skill is densest',
          '<strong>Experience depth:</strong> median experience and senior share',
          '<strong>Interview yield:</strong> how interviews from an area have gone, once there are enough to count',
        ],
        shot: { name: 'talent-map-focus', alt: 'Map with labelled city counts and a ranked list of top hotspots led by Bengaluru.' },
      },
      {
        eyebrow: 'Filters',
        title: 'Ask the map the question in your brief',
        body: 'Filter by skill, years of experience, talent source and location. Set a search radius or pin a centre on the map to see the commutable market around a site.',
        bullets: ['A plain-language summary of what the current view shows', 'Open requisitions overlaid on supply', 'Click a city to see who matches'],
      },
      {
        eyebrow: 'Talent Passport',
        title: 'Give candidates a view of their own skills',
        body: 'Candidates can see the skills their interview evidence supports, check what needs more evidence and choose whether to be considered for other roles.',
        link: { href: '/candidate-experience/', label: 'The candidate experience' },
      },
    ],
    more: {
      title: 'How the numbers are made',
      lead: 'A map is only useful if you know what it counts.',
      items: [
        ['database', 'Source', 'Counts are candidates in your organisation\'s pool and the talent sources you enable, located by the city on their CV.'],
        ['filter', 'Who is counted', 'Active candidates who match the filters. Hired, duplicate and disabled profiles never count.'],
        ['eye', 'Small numbers are hidden', 'Cities below a minimum number of candidates are not shown, and the threshold is on screen.'],
      ],
    },
    limits: {
      title: 'Scope and availability',
      items: [
        'Map counts cover your pool and enabled sources only. The Skills Graph uses scored interviews from your organisation.',
        'It does not show salary benchmarks, attrition or competitor hiring.',
        'Map points within a city are approximate. Only the city comes from the CV.',
      ],
    },
    faqs: ['product.rediscovery', 'product.what', 'security.residency'],
    related: ['workforce-intelligence', 'candidate-management', 'analytics'],
  },
  {
    slug: 'workforce-intelligence',
    nav: 'Workforce Intelligence',
    icon: 'network',
    title: 'Workforce Intelligence and Skill-Gap Analysis',
    description: 'Workforce planning for GCCs: capabilities and roles, demand plans, skill-gap analysis, build, buy or transfer decisions, and a site planner.',
    eyebrow: 'Workforce intelligence',
    h1: 'Decide which skills to <em>build, move or hire.</em>',
    lead: 'Plan roles for each Global Capability Center. Compare demand with skills on record, then choose reskilling, internal mobility or an external hire for each gap.',
    hero: { name: 'site-planner', mobile: 'site-planner-focus', alt: 'GCC Site Planner: a centre brief with seats, skills, experience and catchment radius, a map of candidate markets, and cities ranked by fit for a 1,500-seat centre.', caption: 'The Site Planner. Product screenshot with sample data.' },
    facts: [
      ['layers', 'Capabilities and roles', 'With the skills each role needs'],
      ['line-chart', 'Demand plans', 'Baseline, growth and constrained scenarios'],
      ['git-compare', 'Gap decisions', 'Build, buy or transfer, with approval'],
      ['map-pin', 'Site Planner', 'Cities ranked for a centre brief'],
    ],
    sections: [
      {
        eyebrow: 'Plan',
        title: 'From capabilities to seats',
        body: 'Switch between centres and define each one’s capabilities, roles and skills. Compare demand scenarios before submitting a plan for approval.',
        bullets: ['Role profiles with the skills they need', 'Baseline, growth and constrained scenarios', 'Submit, approve and revise, with positions generated from the approved plan'],
      },
      {
        eyebrow: 'Gaps',
        title: 'Where demand outruns the skills you have',
        body: 'Gap analysis compares the plan with the people and skills on record, capability by capability, as a ranked list or a heat map.',
        bullets: ['Employee records imported from CSV or Excel', 'Skills attested against a shared skills library', 'Critical gaps called out first'],
      },
      {
        eyebrow: 'Actions',
        title: 'Turn the gap analysis into an action plan',
        body: 'For each gap the workspace weighs developing people you have, hiring, and moving people internally, and records the decision with its approval.',
        bullets: [
          '<strong>Hire</strong> through requisitions linked to the hiring queue',
          '<strong>Transfer</strong> people through internal matches and approvals',
          '<strong>Reskill</strong> employees with learning paths you approve and track',
        ],
      },
      {
        eyebrow: 'Site Planner',
        title: 'Which city has the right talent pool?',
        body: 'Enter seats to fill, skills, experience range, senior mix and a commuting radius. The planner ranks cities by fit and explains each ranking.',
        bullets: ['Supply per seat, senior share and specialisation make up the fit', 'The weights are shown on screen', 'Export the ranking as CSV, Excel or PDF'],
        shot: { name: 'site-planner-focus', alt: 'Ranking panel: Bengaluru fit 88, Gurugram 72, Hyderabad 70, Pune 70, Chennai 61, with supply per seat and senior share for the selected site.' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'The planning logic is rule-based and visible. There is no forecasting model yet.',
        'The Site Planner ranks on talent supply. It does not model cost, real estate or attrition.',
        'Employee data arrives by CSV or Excel import. HRIS feeds are on the roadmap.',
        'Workforce planning is included in the Business and Enterprise plans.',
      ],
    },
    faqs: ['product.integrations', 'security.residency'],
    related: ['talent-intelligence', 'analytics', 'candidate-management'],
  },
  {
    slug: 'analytics',
    nav: 'Analytics and Reporting',
    icon: 'bar-chart',
    title: 'Recruitment Analytics and Reporting',
    description: 'Hiring dashboards by role, a report catalogue with PDF and Excel export, and an analytics assistant that answers from traceable calculations.',
    eyebrow: 'Analytics and reporting',
    hero: { name: 'hiring-analytics', alt: 'Manager dashboard with interview trends over six months, hiring funnel, outcomes and score distributions.', caption: 'Manager dashboard with sample data.' },
    h1: 'See where your hiring pipeline <em>slows down.</em>',
    lead: 'Track progress from open roles to completed interviews. Ask the Analytics Assistant a question and inspect the calculation behind the chart.',
    facts: [
      ['gauge', 'Dashboards by role', 'Enterprise admin, manager, recruiter'],
      ['sparkles', 'Analytics Assistant', 'Plain-language questions, charted answers'],
      ['file-text', 'Report catalogue', 'PDF and Excel'],
      ['layers', 'Boards', 'Pin answers and schedule them'],
    ],
    sections: [
      {
        eyebrow: 'Dashboards',
        title: 'The figures each role needs on one screen',
        body: 'Enterprise admins see the organisation: interviews scheduled, in progress and completed, open requirements, candidates and plan usage. Managers and recruiters see their own pipeline.',
        bullets: ['Figures drawn from the platform', 'Date ranges from this week to all time', 'Interview analytics by trend, pipeline, feedback and score'],
      },
      {
        eyebrow: 'Analytics Assistant',
        title: 'Ask about your hiring activity',
        body: '“How many interviews did we complete last month?” The assistant selects a read-only calculation and returns a chart with a short summary.',
        bullets: [
          'The model selects from a set of predefined calculations',
          'Organisation-scoped access for enterprise admins',
          'Pin answers to a board, revisit history, schedule a board, export to PDF',
        ],
      },
      {
        id: 'reports', eyebrow: 'Reports',
        title: 'Take hiring activity into your next review',
        body: 'Choose a report from the catalogue, generate it as PDF or Excel, then download or e-mail it. Lists across the product export to CSV, Excel and PDF.',
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'The assistant can answer questions covered by its catalogue of calculations.',
        'The assistant is available to enterprise admins.',
        'There is no data warehouse connector or scheduled export to your BI stack today.',
      ],
    },
    faqs: ['security.models', 'product.what'],
    related: ['evaluation-reports', 'workforce-intelligence', 'administration'],
  },
  {
    slug: 'administration',
    nav: 'Administration and Privacy',
    icon: 'settings',
    title: 'Enterprise Administration and Privacy Operations',
    description: 'Organisation set-up, role-based access, OpenID Connect sign-in, consent records, privacy requests with erasure certificates, and an audit log.',
    eyebrow: 'Administration and privacy',
    hero: { name: 'gcc-members', alt: 'Members of a sample Global Capability Center, with enterprise, owner and recruiter roles.', caption: 'Access to one Global Capability Center. Sample members and roles.' },
    h1: 'Manage hiring access and <em>candidate privacy.</em>',
    lead: 'Invite recruiters and managers, control access by role and track requests for data access or deletion.',
    facts: [
      ['building', 'Organisation set-up', 'Profile, hierarchy, logo, hiring preferences'],
      ['users', 'Role-based access', 'Enterprise admin, manager, recruiter, candidate, guest'],
      ['file-text', 'Privacy operations', 'Requests, consent and retention'],
      ['history', 'Audit trail', 'Tamper-evident log for authorised operators'],
    ],
    sections: [
      {
        eyebrow: 'Organisation',
        title: 'Set up once, with a wizard',
        body: 'An enterprise admin completes the organisation profile, hiring preferences and logo, builds the reporting hierarchy, and invites managers and recruiters.',
        bullets: ['Invite, activate and disable users', 'Seats are checked against your plan when you invite', 'A talent hierarchy view of the whole organisation'],
      },
      {
        eyebrow: 'Access',
        title: 'Roles that match how hiring teams work',
        body: 'Enterprise admins, managers, recruiters, candidates and guests each have a defined scope. Services check the role and organisation in a signed token.',
        bullets: ['Sign-in through OpenID Connect', 'Time-based one-time passwords for two-factor sign-in', 'Your own identity provider can be connected during onboarding'],
      },
      {
        eyebrow: 'Privacy',
        title: 'Track each privacy request to completion',
        body: 'Candidates can raise access and erasure requests themselves, and admins can raise them on a candidate\'s behalf. Each request is verified, tracked against its deadline and closed with a record.',
        bullets: [
          'Erasure quarantines data first, checks for a legal hold, then deletes',
          'Erasing a recording deletes its encryption key and all of its files',
          'A signed erasure certificate is issued',
          'Retention policies run on a schedule and log each run',
          'A consent centre where candidates see and withdraw each consent',
        ],
        link: { href: '/security/', label: 'Security and privacy in detail' },
      },
      {
        id: 'support', eyebrow: 'Help and Support',
        title: 'Find a guide or ask for help',
        body: 'Search the knowledge base for guides, videos and FAQs. The AI assistant can cite relevant articles. If you still need help, write to the support team from your account.',
        link: { href: '/candidate-experience/#support', label: 'Get help with an interview' },
      },
    ],
    more: {
      title: 'Plan your integrations',
      lead: 'Review identity, data imports and any external systems your team depends on.',
      items: [
        ['key', 'Sign-in through OpenID Connect · Available', 'Users sign in through the platform\'s identity service.'],
        ['file-text', 'CSV and Excel import · Available', 'Candidates, questions and employee records.'],
        ['mail', 'E-mail notifications · Available', 'Templates, action links and unsubscribe handling.'],
        ['plug', 'REST APIs with OpenAPI · Discuss with us', 'Confirm the endpoints and access needed for your workflow with our team.'],
        ['users', 'Your identity provider · Discuss with us', 'Identity federation requires configuration with your team.'],
        ['route', 'External systems · Unavailable today', 'Prebuilt ATS and HRIS connectors, calendar sync, outbound webhooks, WhatsApp and SMS are unavailable.'],
      ],
    },
    limits: {
      title: 'Scope and availability',
      items: [
        'Roles are fixed. There are no custom roles or field-level permissions.',
        'The audit log viewer is operated by SenseHire today. A customer-facing audit page is on the roadmap.',
        'Branding is your logo on the job board and in lists. There is no white-label theme or custom domain.',
        'User provisioning through SCIM is not complete. Users are invited from the product.',
      ],
    },
    faqs: ['security.certified', 'security.deletion', 'security.deployment', 'product.integrations'],
    related: ['interview-integrity', 'analytics', 'evaluation-reports'],
  },
];

/** @param {string} slug */
export function platformPage(slug) {
  const page = platformPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown platform page: ${slug}`);
  return page;
}
