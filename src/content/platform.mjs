// @ts-check
/**
 * Platform capability pages. One entry per page; src/pages/platform.mjs renders them all with
 * the same template. Claims here are traced in project-docs/12-FEATURE-TRACEABILITY-MATRIX.md.
 *
 * @typedef {{ name: string, alt: string, mobile?: string, caption?: string }} Shot
 * @typedef {{ eyebrow?: string, title: string, body: string, bullets?: string[], shot?: Shot, link?: { href: string, label: string } }} Section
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
    description: 'An on-screen AI interviewer runs structured voice interviews from your question bank, follows up on answers, and hands the transcript to evaluation.',
    eyebrow: 'AI interviews',
    h1: 'A structured first round for every candidate you invite',
    lead: 'An interviewer with a human face and a natural voice asks from your question deck, follows up on what it hears, and passes the full transcript to evaluation. No interviewer needs to be booked.',
    hero: { name: 'interview-room', mobile: 'interview-room-focus', alt: 'The SenseHire interview room with the AI interviewer on screen, the live transcript on the left, the candidate\'s camera tile and the control dock.', caption: 'The interview room. Product screenshot with a scripted sample conversation.' },
    facts: [
      ['layers', 'Driven by your template', 'Sections, weights, difficulty and duration are yours'],
      ['message', 'Follow-ups with a stated reason', 'The report says why each one was asked'],
      ['clock', 'A clock the server keeps', 'With the extensions your policy allows'],
      ['users', 'Seven interviewer looks', 'Chosen per template, with the voice'],
    ],
    sections: [
      {
        eyebrow: 'Set-up',
        title: 'Start from a template, not a blank prompt',
        body: 'A template fixes what every candidate for a role is asked and how the answers are weighed. Recruiters build it once and reuse it across requisitions.',
        bullets: [
          'Sections with their own weight and difficulty',
          'Questions drawn from your question bank, with categories and bulk import',
          'A scoring rubric per template; the six competencies can be re-weighted and relabelled',
          'Optional rounds per template: coding, whiteboard and scenario questions',
          'The interviewer\'s voice and look, chosen by the recruiter',
        ],
      },
      {
        eyebrow: 'The conversation',
        title: 'An interviewer that listens before it asks again',
        body: 'Speech is transcribed on the server while the candidate talks, and the transcript appears on screen as the interview goes. When an answer needs probing, the interviewer writes a follow-up from the role, the level, the CV and what was just said.',
        bullets: [
          'Questions come from the template deck first, sampled by difficulty',
          'Generated follow-ups are labelled, and each carries the reason it was asked',
          'An unanswered question is repeated before the interview moves on',
          'If the AI service is unavailable, standard questions are used and marked as such in the record',
        ],
        shot: { name: 'interview-transcript', alt: 'Transcript panel of an interview showing alternating turns between the interviewer Emma and the candidate, with timestamps.' },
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
        title: 'Designed so a good candidate is not tripped up by the tool',
        body: 'Before the interview, a system check tests nine things, from connection speed to face detection. During it, candidates control what they can: speaking speed, volume, camera and microphone.',
        bullets: [
          'Consent is asked per purpose before anything is recorded',
          'Speaking speed from 0.25× to 2×, and a repeat-question button',
          'Practice interviews built from the candidate\'s own CV',
        ],
        link: { href: '/candidate-experience/', label: 'The candidate experience' },
      },
    ],
    limits: {
      title: 'What it does not do',
      items: [
        'It does not reject anyone. The interview produces a transcript and a scored report for people to review.',
        'Graded interviews are validated in English. Hindi is in the product and still being validated.',
        'It needs a desktop browser with a camera and microphone. There is no phone-call or mobile-app interview.',
      ],
    },
    faqs: ['product.questions', 'product.languages', 'candidates.needs', 'candidates.consent'],
    related: ['technical-assessments', 'interview-integrity', 'evaluation-reports'],
  },
  {
    slug: 'technical-assessments',
    nav: 'Coding and Whiteboard',
    icon: 'code',
    title: 'Technical Assessment: Coding and Whiteboard Rounds',
    description: 'Run code against hidden test cases and sketch system designs inside the same AI interview. Answers are graded against your question bank with the evidence shown.',
    eyebrow: 'Coding and whiteboard',
    h1: 'Code, system design and conversation in one sitting',
    lead: 'When a question needs working code or a diagram, the interviewer opens the tool beside the conversation. Candidates stay in one room, and reviewers see the answer, the code and the board together.',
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
        title: 'A real editor, run for real',
        body: 'The editor is the one developers know from their own tools, with syntax highlighting and language switching. Code is executed in a sandbox and checked against test cases the candidate cannot see.',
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
        body: 'When a question in your bank carries an expected answer or rubric, the answer is graded criterion by criterion. The report highlights the words that support each score and lists what was not heard.',
        bullets: [
          'Each criterion shows its own score and the phrase it rests on',
          'An uncertainty label on every graded answer',
          'Citations that cannot be matched to the transcript are dropped, not shown',
        ],
        shot: { name: 'report-card-evidence-short', alt: 'Two graded answers with highlighted phrases, the rubric criteria they support and per-criterion scores.' },
        link: { href: '/platform/evaluation-reports/', label: 'Inside the evaluation report' },
      },
    ],
    limits: {
      title: 'What it does not do',
      items: [
        'It is an interview platform, not a library of off-the-shelf tests. Questions and expected answers come from the question bank you manage.',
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
    title: 'Interview Integrity: Identity and Proctoring Checks',
    description: 'Identity photos, face and voice continuity and environment checks run during the AI interview, recorded as evidence for a human reviewer.',
    eyebrow: 'Interview integrity',
    h1: 'Evidence that the person you invited is the person who answered',
    lead: 'Identity, voice and environment checks run during the interview. Each one is recorded with its time and evidence, and a reviewer decides what it means.',
    hero: { name: 'report-card-integrity', alt: 'Integrity panel of a report: signals are flagged for human review, the identity check reads "Same person" with 41 of 41 photos matching, and one low-severity incident awaits review.', caption: 'The integrity panel a reviewer sees. Product screenshot with sample data.' },
    facts: [
      ['id-card', 'Identity', 'Start photo and ID photo, compared with the camera throughout'],
      ['audio-lines', 'Voice', 'A different voice, an extra voice, or speech without lip movement'],
      ['eye', 'Environment', 'Phone, notes, second device, covered camera'],
      ['scale', 'Human review', 'Every incident is adjudicated; candidates can appeal'],
    ],
    sections: [
      {
        eyebrow: 'Identity',
        title: 'The same face from the first photo to the last answer',
        body: 'At the start the candidate takes a photo of themselves and of a government ID held to the camera. The ID photo is checked for being readable and showing a portrait. During the interview, stills from the camera are compared with the start photo, and the start photo is compared with the candidate\'s earlier interviews.',
        bullets: [
          'The report shows a plain verdict: same person, does not match, or not checked',
          'Each photo that does not match is flagged on its own',
          'Face templates are computed for the comparison and are not stored',
        ],
      },
      {
        eyebrow: 'Voice',
        title: 'Whose voice is answering',
        body: 'A voice profile from the start of the interview is compared with later answers, and lip movement is checked against speech in the browser.',
        bullets: [
          'Flags for a different voice, more than one voice, and a voice with no lip movement',
          'An answer that cannot be verified as the candidate\'s own is withheld from scoring',
          'When that happens, the recommendation is capped and the report says why',
        ],
      },
      {
        eyebrow: 'Environment and browser',
        title: 'What else is in the room, and on the screen',
        body: 'Camera stills are checked for a phone, notes, a second device and a covered camera. The browser reports tab switches, loss of focus, a second monitor and suspicious keyboard shortcuts.',
        bullets: [
          'More than one face, no face, and looking away are recorded',
          'Background noise clips can be kept as evidence',
          'A reviewer can open a live view of an interview in progress and see its risk flags',
        ],
      },
      {
        eyebrow: 'Review',
        title: 'Signals for a reviewer, not a verdict from a machine',
        body: 'The report lists each incident with its severity, source and time. Above them, the product reminds reviewers that a signal proves presence, not intent, and that they should not take adverse action on signals alone.',
        bullets: [
          'Reviewers adjudicate each incident and can record a benign explanation',
          'Candidates can submit an appeal; it never changes a decision automatically',
          'If integrity could not be assessed, the report says "not assessed" instead of showing a clean result',
        ],
        shot: { name: 'report-card-integrity', alt: 'Integrity panel with the human-review notice, an identity check marked "Same person" and one "Looking away" incident flagged for review.' },
      },
    ],
    more: {
      title: 'How incidents affect the score',
      lead: 'We would rather tell you than have you find out in a review.',
      items: [
        ['target', 'Integrity is one of six competencies', 'It carries a weight in the rubric (10% by default) that your template can change.'],
        ['minus', 'Incidents take points off', 'Each incident reduces the integrity score, low-severity incidents by less. The report lists the points per incident type.'],
        ['gauge', 'A low integrity score reduces the overall score', 'The overall result is scaled down as integrity falls. The breakdown is printed in the report.'],
      ],
    },
    limits: {
      title: 'What it does not do',
      items: [
        'No emotion, sentiment or deception result is scored or shown to reviewers.',
        'It does not verify that an identity document is genuine. It checks that the photo is readable and matches the person on camera.',
        'It does not detect commercial VPNs, and no remote check is tamper-proof. Treat a clean result as the absence of recorded signals.',
        'It never rejects a candidate. Decisions are made and recorded by people.',
      ],
    },
    faqs: ['integrity.checks', 'integrity.flags-score', 'integrity.emotion', 'candidates.appeal'],
    related: ['evaluation-reports', 'ai-interviews', 'administration'],
  },
  {
    slug: 'evaluation-reports',
    nav: 'Evaluation Reports',
    icon: 'clipboard-check',
    title: 'Interview Evaluation Reports with Cited Evidence',
    description: 'A scored interview report with a recommendation, findings, question-by-question evidence, competencies, integrity signals and a recorded three-step human review.',
    eyebrow: 'Evaluation reports',
    h1: 'A report your hiring manager can read in five minutes and defend in a review',
    lead: 'Every interview ends in a report: a recommendation, the reasons for it, the evidence under each score, and the place where your recruiter and manager record their own decision.',
    hero: { name: 'report-verdict', alt: 'Final evaluation report for a sample candidate: recommendation to advance, score 83 out of 100, findings and next-round questions.', caption: 'The final evaluation report. Product screenshot with sample data.' },
    facts: [
      ['target', 'A recommendation with its thresholds', 'Consider, advance and strong are fixed scores'],
      ['search', 'Evidence under every graded score', 'Highlighted in the candidate\'s own words'],
      ['user-check', 'Three recorded reviews', 'Recruiter, manager, final decision'],
      ['file-text', 'Three levels of detail', 'Evaluation, detailed and final reports'],
    ],
    sections: [
      {
        eyebrow: 'The verdict',
        title: 'A recommendation that explains itself',
        body: 'The top of the report gives the recommendation, the score against its thresholds, and a short summary. It states plainly that the recommendation is decision support and that a recruiter and a hiring manager make the decision.',
        bullets: ['Confidence and risk levels beside the score', 'A "read this result with care" note when something needs attention'],
        shot: { name: 'report-card-verdict', alt: 'Recommendation card: "Recommended — Advance", score 83 out of 100 on a scale marked at 55, 70 and 85, and a caution about one low-severity integrity signal.' },
      },
      {
        eyebrow: 'Findings',
        title: 'What stood out, what to probe, what to ask next',
        body: 'Findings are written from the graded answers. Each point names the question it comes from and its score, so a reviewer can jump to the evidence.',
        bullets: ['Strengths and gaps in plain language', 'Suggested questions for the next round', 'Numbers or quotes that cannot be traced to the interview are dropped'],
        shot: { name: 'report-card-findings', alt: 'Findings: three strengths with question references and scores, one gap to probe, and two questions to ask in the next round.' },
      },
      {
        eyebrow: 'Evidence',
        title: 'Question by question, in the candidate\'s words',
        body: 'For each graded answer the report shows the answer, the rubric criteria it was graded against, the score for each criterion and the exact phrases that earned it.',
        bullets: ['"Not heard" notes for expected points the answer missed', 'An uncertainty label per answer', 'The share of answers that could be graded is stated'],
        shot: { name: 'report-card-evidence', alt: 'Three graded answers with highlighted phrases, criteria, scores and "Not heard" notes.' },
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
      title: 'What it does not do',
      items: [
        'It does not decide. A report without a human review is a draft.',
        'Only technical depth and problem solving are graded answer by answer, and only where your question bank has expected answers. Communication, collaboration and engagement come from rule-based measures.',
        'PDF export uses your browser\'s print-to-PDF. Sharing by e-mail opens a draft in your own mail app.',
      ],
    },
    faqs: ['product.decides', 'product.scores', 'integrity.flags-score'],
    related: ['ai-interviews', 'interview-integrity', 'analytics'],
  },
  {
    slug: 'candidate-management',
    nav: 'Candidate Management',
    icon: 'users',
    title: 'Candidate Management and CV Parsing Software',
    description: 'Requisitions, AI-drafted job descriptions, bulk CV parsing, fit-ranked shortlists, an engagement queue and talent drives, feeding straight into AI interviews.',
    eyebrow: 'Candidate management',
    h1: 'From a requisition to a booked interview, without re-keying anything',
    lead: 'SenseHire has its own requisitions, candidate records, shortlists and scheduling, so the interview is not a separate tool bolted onto your pipeline.',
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
        eyebrow: 'Shortlisting',
        title: 'The strongest fits first, with the reason',
        body: 'For each requirement, the Talent Hub ranks candidates by fit. Recruiters can also describe who they are looking for in a sentence and search the pool that way.',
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
        eyebrow: 'Job board',
        title: 'A job board for signed-in candidates',
        body: 'Candidates with a guest account can search published jobs, see them on a map, check how well their profile matches, and request an interview.',
      },
    ],
    limits: {
      title: 'What it does not do',
      items: [
        'There are no pre-built ATS or HRIS connectors today. SenseHire works as the system of record for the roles you run through it.',
        'E-mail is the outreach channel. WhatsApp and SMS are on the roadmap.',
        'The job board is for signed-in candidates. There is no anonymous public careers page.',
      ],
    },
    faqs: ['product.integrations', 'candidates.practice'],
    related: ['talent-intelligence', 'ai-interviews', 'analytics'],
  },
  {
    slug: 'talent-intelligence',
    nav: 'Talent Intelligence',
    icon: 'map',
    title: 'Talent Intelligence Platform with a Talent Map',
    description: 'A talent heat map by city with supply, demand, skill concentration and experience depth, plus fit ranking and plain-language search across your candidate pool.',
    eyebrow: 'Talent intelligence',
    h1: 'See where the skills are before you decide where to hire',
    lead: 'The Talent Map turns your candidate pool into a picture: how many matching people, in which city, with how much experience, against how many open roles.',
    hero: { name: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent heat map with filters for location, radius, sources, skills and experience, a map of India with counts by city, and a panel describing Bengaluru.', caption: 'The Talent Map. Product screenshot with sample data; map tiles © OpenStreetMap contributors.' },
    facts: [
      ['layers', 'Five heat layers', 'Supply, demand, skills, experience, interview yield'],
      ['filter', 'Filters that match a brief', 'Skill, experience, radius and source'],
      ['map-pin', 'City drill-down', 'Matching count, seniority and top skills'],
      ['file-text', 'Exports', 'CSV, Excel and PDF'],
    ],
    sections: [
      {
        eyebrow: 'The map',
        title: 'Five ways to look at the same pool',
        body: 'Switch the heat layer to answer a different question about the same candidates.',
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
        eyebrow: 'Fit',
        title: 'Rank the people, not just count them',
        body: 'For a requirement, candidates are ranked by fit using their parsed profile. Recruiters can also search the pool by describing the person they need.',
        link: { href: '/platform/candidate-management/', label: 'Candidate management' },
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
      title: 'What it does not do',
      items: [
        'It maps the candidates in your pool and enabled sources. It is not a census of the labour market.',
        'It does not show salary benchmarks, attrition or competitor hiring.',
        'Dots inside a city are spread out for display; only the city comes from the CV.',
      ],
    },
    faqs: ['product.what', 'security.residency'],
    related: ['workforce-intelligence', 'candidate-management', 'analytics'],
  },
  {
    slug: 'workforce-intelligence',
    nav: 'Workforce Intelligence',
    icon: 'network',
    title: 'Workforce Intelligence and Skill-Gap Analysis',
    description: 'Workforce planning for GCCs: capabilities and roles, demand plans, skill-gap analysis, build, buy or transfer decisions, and a site planner.',
    eyebrow: 'Workforce intelligence',
    h1: 'Plan the workforce you need, then hire against the gap',
    lead: 'A workspace for the people who decide what a centre should be able to do: define capabilities and roles, plan demand, see the gaps, and choose how to close each one.',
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
        body: 'Describe what the centre must be able to do as capabilities, the roles that deliver them, and the skills each role needs. Then build a demand plan and compare scenarios before you submit it for approval.',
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
        title: 'Build, buy or transfer: decide, approve, act',
        body: 'For each gap the workspace weighs developing people you have, hiring, and moving people internally, and records the decision with its approval.',
        bullets: [
          '<strong>Buy:</strong> the hiring queue links straight to requisitions',
          '<strong>Transfer:</strong> internal opportunities, matches, interest and transfer approvals',
          '<strong>Build:</strong> learning paths that are proposed, approved and tracked step by step',
        ],
      },
      {
        eyebrow: 'Site Planner',
        title: 'Which city could staff this centre fastest?',
        body: 'Give the planner a brief: seats to fill, skills, experience range, senior mix and catchment radius. It ranks cities by fit and shows the figures behind each rank.',
        bullets: ['Supply per seat, senior share and specialisation make up the fit', 'The weights are shown on screen', 'Export the ranking as CSV, Excel or PDF'],
        shot: { name: 'site-planner-focus', alt: 'Ranking panel: Bengaluru fit 88, Gurugram 72, Hyderabad 70, Pune 70, Chennai 61, with supply per seat and senior share for the selected site.' },
      },
    ],
    limits: {
      title: 'What it does not do',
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
    h1: 'Ask a question about your hiring and get a number you can trace',
    lead: 'Dashboards for each role, a catalogue of reports, and an assistant that answers questions in plain language from calculations you can inspect.',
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
        bullets: ['Live figures from the platform, not a nightly extract', 'Date ranges from this week to all time', 'Interview analytics by trend, pipeline, feedback and score'],
      },
      {
        eyebrow: 'Analytics Assistant',
        title: 'An assistant that does not make up the query',
        body: 'Type a question such as "how many interviews did we complete last month by role?". The assistant picks one of a fixed set of read-only calculations, runs it within your organisation, and returns a chart with a short summary.',
        bullets: [
          'The model chooses the calculation and writes the summary; it never writes or sees SQL',
          'Every answer is limited to your own organisation on the server',
          'Pin answers to a board, revisit history, schedule a board, export to PDF',
        ],
      },
      {
        eyebrow: 'Reports',
        title: 'A catalogue of reports, generated on demand',
        body: 'Choose a report from the catalogue, generate it as PDF or Excel, then download or e-mail it. Lists across the product export to CSV, Excel and PDF.',
      },
    ],
    limits: {
      title: 'What it does not do',
      items: [
        'The assistant answers the questions its catalogue covers. It is not a free-form BI tool.',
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
    h1: 'Run it the way you run the rest of your enterprise software',
    lead: 'Set up the organisation, control who can do what, and handle consent, retention and data requests inside the product instead of in a spreadsheet.',
    facts: [
      ['building', 'Organisation set-up', 'Profile, hierarchy, logo, hiring preferences'],
      ['users', 'Role-based access', 'Enterprise admin, manager, recruiter, candidate, guest'],
      ['file-text', 'Privacy operations', 'Requests, consent and retention'],
      ['history', 'Audit log', 'Append-only and hash-chained'],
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
        body: 'Access is by role: enterprise admin, manager, recruiter, candidate and guest. The role is read from the signed token on every request, and data from another organisation is not found, not merely hidden.',
        bullets: ['Sign-in through OpenID Connect', 'Time-based one-time passwords for two-factor sign-in', 'Your own identity provider can be connected during onboarding'],
      },
      {
        eyebrow: 'Privacy',
        title: 'Privacy requests are a workflow, not an inbox',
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
        eyebrow: 'Operations',
        title: 'Support that knows the product',
        body: 'A help assistant answers questions from the help centre with links to the articles it used, and users can raise tickets from the same page. Notifications keep each role up to date.',
      },
    ],
    more: {
      title: 'Integrations and APIs, as they stand today',
      lead: 'We would rather show a short true list than a wall of logos.',
      items: [
        ['key', 'Sign-in through OpenID Connect · Available', 'Users sign in through the platform\'s identity service.'],
        ['file-text', 'CSV and Excel import · Available', 'Candidates, questions and employee records.'],
        ['mail', 'E-mail notifications · Available', 'Templates, action links and unsubscribe handling.'],
        ['plug', 'REST APIs with OpenAPI · Set up with you', 'Machine credentials are issued by SenseHire during onboarding.'],
        ['users', 'Your identity provider (SAML or OIDC) · Set up with you', 'Federation is configured with your team; it is not self-service yet.'],
        ['route', 'ATS and HRIS connectors, calendar sync, webhooks, WhatsApp and SMS · On the roadmap', 'Not available today. Ask us where each one stands.'],
      ],
    },
    limits: {
      title: 'What it does not do',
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
