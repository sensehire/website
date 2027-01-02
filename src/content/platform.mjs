// @ts-check
/**
 * Platform capability pages. One entry per page; src/pages/platform.mjs renders them all with
 * the same template. Claims here are traced in project-docs/redesign/product-evidence.md.
 *
 * @typedef {{ name: string, alt: string, mobile?: string, caption?: string }} Shot
 * @typedef {{ id?: string, eyebrow?: string, title: string, body: string, bullets?: string[], shot?: Shot, video?: string, link?: { href: string, label: string } }} Section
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
      ['clock', '15 to 60 minutes', 'Candidates can add ten more, up to three times'],
      ['languages', 'Five spoken languages', 'Ten interviewer looks on eligible plans'],
    ],
    sections: [
      {
        eyebrow: 'Set-up',
        title: 'Define the role before the first question',
        body: 'Create a role or start with a preset such as finance and accounting, healthcare and nursing, or hospitality and retail. Add your own questions and reuse the template across openings.',
        bullets: [
          'Sections with their own weight and difficulty',
          'Questions from your question bank, with categories and bulk upload of up to 200 at a time',
          'Adjustable weights and labels for six competencies',
          'Workplace scenarios and optional tools for coding or drawing',
          'Spoken interviews in English, Hinglish, Mandarin, Spanish or French',
        ],
      },
      {
        eyebrow: 'Workplace scenarios',
        title: 'Ask about a decision the person made',
        body: 'A promotion is slowing down every till and shoppers are leaving the queue. Ask a store supervisor how they handled it. The Scenario tab helps them put the situation, their task, what they did and the result in order before they answer aloud.',
        bullets: [
          'Turn scenarios on for the roles that need them',
          'Candidates speak their answer, and the transcript and the grading use what they say',
          'Compare the answer with criteria your team agreed on in advance',
        ],
        shot: { name: 'retail-scenario', mobile: 'retail-response', alt: 'Notes about handling a queue during a promotion in the Scenario tab.' },
        link: { href: '/industries/', label: 'Explore scenarios by industry' },
      },
      {
        eyebrow: 'The conversation',
        title: 'Follow a thread in the conversation',
        body: 'Candidates see a live transcript. If an answer needs more detail, the interviewer draws on the role, seniority, CV and conversation to ask a follow-up.',
        bullets: [
          'The questions you picked are asked first, section by section',
          'Generated questions are labeled, and each carries the reason it was asked',
          'A missed question is asked once more in other words. If the candidate stays quiet, the interviewer repeats it and then waits',
          'If the AI service drops out, the answers so far are saved while the room reconnects',
        ],
        shot: { name: 'education-transcript', alt: 'Transcript of a teaching interview. Nadia asks why the teacher would use equal strips to explain fractions.' },
      },
      {
        eyebrow: 'Scheduling',
        title: 'Slots, reminders and reschedules in one calendar',
        body: 'Candidates get an email with links to confirm interest, give consent and pick one of the times you offer. Once it is booked, the invitation carries a calendar file they can add to their own calendar.',
        bullets: [
          'Day, week, month and agenda views, with reschedule and cancel',
          'Reminders one day and one hour before the start',
          'Interview requests from the job board, accepted or declined by your team',
          'No-shows are recorded automatically about 30 minutes after the start time',
        ],
        shot: { name: 'interview-schedule', mobile: 'interview-schedule-focus', alt: 'Interview Schedule for one week with interviews at different times, and buttons to switch between day, week, month and agenda.' },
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
        'The AI interviewer leads the conversation. Your team can follow the live transcript, but there is no panel mode for people to join in.',
      ],
    },
    faqs: ['product.presets', 'product.scenario', 'product.questions', 'product.languages', 'candidates.needs', 'candidates.consent'],
    related: ['evaluation-reports', 'assessment-hub', 'interview-integrity'],
  },
  {
    slug: 'assessment-hub',
    nav: 'Assessment Hub',
    icon: 'list-checks',
    title: 'Assessment Hub: Skills Tests Your Reviewers Score',
    description: 'Build skills assessments from ten task types, set an AI rule for each section and invite candidates by email. People confirm the scores that need judgment.',
    eyebrow: 'Assessment Hub',
    h1: 'See the work <em>before the interview.</em>',
    lead: 'Ask candidates to query a table, fix a bug, plan a case or write the reply a customer needs. Rules check the exact answers. Your reviewers judge the rest.',
    hero: { name: 'assessment-task', mobile: 'assessment-task-focus', alt: 'A candidate works on a SQL task: the question on the left, the query and its result on the right, and the time left at the top.', caption: 'A task written for this page. Product screenshot with sample data.' },
    facts: [
      ['list-checks', 'Ten task types', 'Choices, numbers, writing, code, SQL, design, files and tables'],
      ['sparkles', 'An AI rule per section', 'No AI, hints only or full approved help'],
      ['mail', 'No account to create', 'A personal link and a code by email'],
      ['user-check', 'People confirm the scores', 'An AI proposal never counts on its own'],
    ],
    sections: [
      {
        eyebrow: 'Build',
        title: 'Start with the work, then choose the questions',
        body: 'Pick the skills the role needs and build sections from ten kinds of task. Begin with a template such as Data Analyst, Finance and Accounts or Customer Support, copy a test you trust, or let AI draft questions for you to check.',
        bullets: [
          'Time, weight and a scoring guide where a task needs one',
          'Hidden tests for coding, debugging and SQL tasks',
          'A second person can approve a test before it goes out',
          'A published version never changes, so everyone is judged by the rules they were given',
        ],
        shot: { name: 'assessment-tests', mobile: 'assessment-tests-focus', alt: 'The Tests list of Assessment Hub: five published tests with their type, length, AI rule and number of candidates.' },
      },
      {
        eyebrow: 'AI rules',
        title: 'Decide where candidates may use AI',
        body: 'Some skills should be shown unaided. Others are done with AI every day at work. Set the rule for each section, and candidates read it before they start.',
        bullets: [
          '<strong>No AI:</strong> there is no assistant in that section',
          '<strong>Restricted:</strong> the built-in assistant gives hints and explanations',
          '<strong>Full approved:</strong> it can also draft and edit',
          'Your enterprise admin sets the most any test may allow',
        ],
      },
      {
        eyebrow: 'Invite',
        title: 'Send it without asking for a sign-up',
        body: 'Choose people from a requirement or a talent drive, upload a CSV or add one person. Each invitation is personal and opens with a code sent to that address.',
        bullets: [
          'Opening and closing times, with reminders',
          'Extra time, breaks, larger text or less monitoring, agreed before the start',
          'Practice questions before the clock starts',
          'Follow progress and connection problems live, without seeing the answers',
        ],
      },
      {
        id: 'review', eyebrow: 'Review',
        title: 'Rules score the facts. People judge the rest.',
        body: 'A number, a query result or a hidden test is checked by a rule. For written and design answers, AI can propose a level with its reasons. A reviewer confirms or changes it before it counts. Names stay hidden until the review is finished.',
        bullets: [
          'Ask a second reviewer for an independent score',
          'Compare two to six people who took the same version',
          'Choose what candidates see: a receipt, the outcome with bands, or scores',
          'Candidates can ask once for a re-check of a released result',
        ],
        shot: { name: 'assessment-review', mobile: 'assessment-review-focus', alt: 'A reviewer scores an anonymous candidate with three criteria: the AI proposal is 15.5 of 20, the reviewer gives 17 and writes down why.' },
      },
      {
        eyebrow: 'Integrity',
        title: 'Signals to ask about, never a penalty',
        body: 'Leaving the window or pasting a block of text is recorded with its time. A signal does not change the score, and help from the approved assistant is not held against anyone. A reviewer decides what a signal means.',
        link: { href: '/responsible-ai/', label: 'How we use AI responsibly' },
      },
      {
        eyebrow: 'Next step',
        title: 'Take the open questions into the interview',
        body: 'After the review, invite the person to an interview, hold or decline. The topics that stayed open can go to the AI interviewer, so the conversation starts where the test left off. The score is not passed on.',
        link: { href: '/platform/ai-interviews/', label: 'See the AI interview' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'Assessment Hub comes with the Starter, Growth, Business and Enterprise plans, and our team switches it on for your organization. It is not part of the trial.',
        'An assessment never rejects anyone or books an interview. A person decides the next step.',
        'The assessment screens are in English. Coding, SQL and design tasks need a computer.',
        'There are no camera, microphone, screen or ID checks in assessments.',
        'Check that each task fits the job. We have not published a study that links test scores to performance at work.',
      ],
    },
    faqs: ['assessments.what', 'assessments.ai', 'assessments.scored', 'assessments.account', 'assessments.adjust'],
    related: ['ai-interviews', 'technical-assessments', 'evaluation-reports'],
  },
  {
    slug: 'technical-assessments',
    nav: 'Coding and Whiteboard',
    icon: 'code',
    title: 'Technical Assessment: Coding and Whiteboard Rounds',
    description: 'Candidates write and run code or sketch a system design inside the same AI interview. Reviewers see the work, the reasoning and the evidence behind each grade.',
    eyebrow: 'Coding and whiteboard',
    h1: 'See the code and <em>hear the reasoning.</em>',
    lead: 'Candidates run code and draw system designs while explaining their choices. Reviewers see the submitted work alongside the conversation.',
    hero: { name: 'interview-code', mobile: 'interview-code-focus', alt: 'Interview room with the code editor open beside the interviewer: a Python handler, language tabs from Python to C++, and a Run button.', caption: 'The code editor inside the interview room. Product screenshot with sample data.' },
    facts: [
      ['code', 'Eight languages and frameworks', 'Python, JavaScript, TypeScript, React, Angular, Java, C++ and C'],
      ['shield-check', 'Sandboxed execution', 'Candidate code runs in an isolated sandbox'],
      ['clipboard-check', 'Explained, then graded', 'The code and the reasoning count together'],
      ['pen', 'A whiteboard that is saved', 'The diagram appears in the report'],
    ],
    sections: [
      {
        eyebrow: 'Coding',
        title: 'Write it, run it, explain it',
        body: 'Candidates switch languages and run code in an editor with syntax highlighting, and talk the interviewer through their choices. Every run happens in an isolated sandbox.',
        bullets: [
          'The code is graded with the explanation, against your expected answer',
          'Where a question has hidden tests, their pass rate counts as much as the explanation',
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
        title: 'A clear structure for behavioral questions',
        body: 'Where a template turns scenarios on, candidates can note the situation, task, action and result before they answer. The notes help them prepare. What they say aloud is transcribed and graded.',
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
        'Supply the questions and expected answers in your own question bank. Our team adds hidden tests to interview questions for you.',
        'Answer-by-answer grading needs expected answers or rubrics in the bank. Without them, technical scores fall back to rule-based measures and the report says so.',
        'This is a live round inside an interview. For a coding or SQL test in the candidate\'s own time, use <a href="/platform/assessment-hub/">Assessment Hub</a>.',
      ],
    },
    faqs: ['product.scores', 'product.questions', 'assessments.what'],
    related: ['assessment-hub', 'ai-interviews', 'evaluation-reports'],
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
      ['audio-lines', 'Voice', 'A different voice, an extra voice or speech without lip movement'],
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
          'The same face under another name at your organization is flagged for review',
        ],
      },
      {
        eyebrow: 'Voice',
        title: 'Check for changes in voice',
        body: 'Each answer is compared with the voice the candidate started with, so a change of speaker during the interview stands out. Comparing voices between interviews is off by default.',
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
        body: 'A tab switch might be a minimized window. A second voice could come from a shared room. Consider the candidate’s explanation and any agreed accommodations before drawing a conclusion.',
        bullets: [
          'Record each review as upheld, dismissed or inconclusive, with a note',
          'Jump to each flagged moment in the recording',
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
        'Dismissing a flag records your judgment. It does not recalculate the score, so read the two together.',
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
        eyebrow: 'Watch',
        title: 'Read a report in just over a minute',
        body: 'See where to start, how to check a score against the answer and where the recruiter, the manager and the final decision come in.',
        video: 'read-a-report',
        link: { href: '/tour/#evidence', label: 'Open the sample report' },
      },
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
        bullets: ['Submitted steps are locked', 'Notes are seen by the hiring team only, never by the candidate', 'Telling the candidate by email is a separate choice, off each time', 'Download the report as a PDF, or open an email draft to share it'],
        shot: { name: 'report-card-review', alt: 'Review steps: recruiter review not yet submitted, manager review with Approve, Hold and Reject, and a final decision that opens after step two.' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'A report supports the hiring team. A person must review it and record the decision.',
        'Only technical depth and problem solving are graded answer by answer, and only where your question bank has expected answers. Communication, collaboration and engagement come from rule-based measures.',
        'Sharing by email opens a draft in your own mail app. Attach the PDF yourself, and send it only to people who may see it.',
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
    description: 'Open a role, bring in CVs or connect Greenhouse and Keka, rank matches with the reasons shown, and follow each candidate from first contact to interview.',
    eyebrow: 'Candidate management',
    hero: { name: 'talent-hub-matches', mobile: 'talent-hub-matches-focus', alt: 'Talent Hub results for a sample role: candidate cards with a match percentage, the reasons for it and what is missing.', caption: 'Talent Hub shows why each person matches. Product screenshot with sample data.' },
    h1: 'Move a shortlist from CV review <em>to interview.</em>',
    lead: 'Open a role, find matches in Talent Hub and publish it on the Public Job Board. Track replies and schedule interviews from the same hiring workflow.',
    facts: [
      ['briefcase', 'Requirements with approval', 'Draft, approve, publish'],
      ['file-text', 'Bulk CV import', 'Files, a ZIP or up to 2,000 links'],
      ['target', 'Matches with reasons', 'What fits, and what is missing'],
      ['send', 'An engagement queue', 'Overdue, due today, waiting for a reply'],
    ],
    sections: [
      {
        eyebrow: 'Requirements',
        title: 'Requirements and job descriptions in one place',
        body: 'Managers and recruiters raise requirements. A manager approves what a recruiter has drafted and publishes it to the job board. Job descriptions can be drafted with AI in two versions to compare and edit.',
        bullets: ['Approve or reject with a record of who did it', 'Publish and unpublish to the job board', 'Extract text from an existing JD file to start from'],
      },
      {
        eyebrow: 'Candidates',
        title: 'CVs in, structured profiles out',
        body: 'Upload CVs one at a time or in bulk, or let a connected system bring them in. Each file is checked for malware and read into a profile with skills, experience and location.',
        bullets: ['Import from files, a ZIP archive or shared links, with progress and a list of failures', 'Duplicates are recognized by email and phone', 'Connect <a href="/platform/integrations/">Greenhouse or Keka</a> to keep candidates up to date'],
      },
      {
        id: 'talent-hub', eyebrow: 'Talent Hub',
        title: 'Build a shortlist from your candidate pool',
        body: 'Choose a requirement and search. Each card shows a match, the reasons behind it and what is missing, so you know whom to read first. You decide whom to shortlist.',
        bullets: ['The same search gives the same result: the match follows a fixed method', 'Find people you have interviewed before, if they agreed to be considered again', 'See the same search on the Talent Map'],
        link: { href: '/platform/talent-intelligence/', label: 'Talent intelligence' },
      },
      {
        id: 'engagement', eyebrow: 'Engagement',
        title: 'Know whom to contact next',
        body: 'The queue sorts shortlisted candidates into overdue, due today, due later and waiting for a reply. Each row names the next step, from checking contact details to offering times.',
        bullets: ['Links let candidates confirm interest, give consent and pick a time without signing in', 'Times can be offered only after consent', 'Park or reassign a candidate, with the history kept', 'Outreach templates your team can edit'],
        shot: { name: 'engagement-queue', mobile: 'engagement-queue-focus', alt: 'Engagement Queue with candidates grouped by overdue, due today and waiting, and a next step button on each row.' },
      },
      {
        eyebrow: 'Volume',
        title: 'Talent drives for a hiring event',
        body: 'Set up a drive with its target and dates, upload the CVs in one go, email an assessment to everyone and record the results by candidate.',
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
        'SenseHire covers the way to a hiring decision. Offers, background checks and onboarding stay in your other tools.',
        'Candidates are contacted by email. WhatsApp and SMS outreach are not available today.',
        'The job board is for signed-in candidates. There is no anonymous public careers page.',
        'People added to a talent drive stay in that drive. They can take an assessment by email. For an AI interview, add them as a candidate and schedule it from Talent Hub.',
      ],
    },
    faqs: ['product.integrations', 'candidates.jobs', 'candidates.practice'],
    related: ['integrations', 'talent-intelligence', 'ai-interviews'],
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
    hero: { name: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent heat map with filters for location, radius, sources, skills and experience, a map of India with counts by city, and a panel describing Bengaluru.', caption: 'The Talent Map. Product screenshot with sample data; map data © OpenStreetMap contributors.' },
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
        body: 'Choose a requirement. The graph shows how many people your team has interviewed can show each skill, which are missing and which skills often go together.',
        bullets: ['Built from scored interviews, not from claims in a CV', 'Go from a skill to the people behind it', 'A skill appears once enough people have shown it'],
      },
      {
        eyebrow: 'Talent Rediscovery',
        title: 'Return to a strong candidate with a better fit',
        body: 'A candidate who missed out on one role may suit the next. Compare the new brief with past interview evidence for people who agreed to be considered again.',
        bullets: ['<strong>Ready to shortlist:</strong> every must-have skill was shown recently enough', '<strong>Top-up interview:</strong> ask only about what is missing or out of date', '<strong>Fresh interview:</strong> start again when too much has changed'],
      },
      {
        id: 'talent-map', eyebrow: 'Talent Map',
        title: 'Where could you find the skills you need?',
        body: 'Compare locations for a new branch or service team. Five map views show different aspects of the candidates in your available sources.',
        bullets: [
          '<strong>Talent supply:</strong> hireable candidates matching the filters',
          '<strong>Supply against demand:</strong> matching candidates per open role',
          '<strong>Skill concentration:</strong> where a skill is densest',
          '<strong>Experience depth:</strong> the share of people in your experience range, or with eight years and more',
          '<strong>Interview yield:</strong> the share of interviews with a hire recommendation in the last 12 months, once there are enough to count',
        ],
      },
      {
        eyebrow: 'Your area',
        title: 'Pick the cities, or draw the area',
        body: 'Combine the cities you would hire in or draw a boundary around a commuting area. The total counts each city once and leaves out the places between them.',
        bullets: ['Filter by skill, years of experience, talent source and radius', 'See open roles over the available talent', 'Open the people behind a number, and shortlist them for a role', 'Export city totals as CSV, Excel or a PDF report'],
        shot: { name: 'talent-map-cities', mobile: 'talent-map-cities-focus', alt: 'Talent Map with Pune, Hyderabad and Chennai selected: 24k matches in three cities, a total for each city and a button to view all candidates.' },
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
        ['database', 'Source', 'Counts are candidates in your organization\'s pool and the talent sources you enable, located by the city on their CV.'],
        ['filter', 'Who is counted', 'Active candidates who match the filters. Hired, duplicate and disabled profiles never count.'],
        ['eye', 'Small numbers are hidden', 'Cities below a minimum number of candidates are not shown, and the threshold is on screen.'],
      ],
    },
    limits: {
      title: 'Scope and availability',
      items: [
        'Map counts cover your pool and enabled sources only. The Skills Graph uses scored interviews from your organization.',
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
    title: 'Workforce Planning and Skill Gaps for GCCs',
    description: 'Plan seats by quarter for a Global Capability Center, see which skills are missing and decide to hire, move or train. Each step has a named approver.',
    eyebrow: 'Workforce intelligence',
    h1: 'Decide which skills to <em>build, move or hire.</em>',
    lead: 'Give every seat in your capability center one clear state. See which are ready, which are on the way and which still need a decision, then hire, move or train to fill them.',
    hero: { name: 'gcc-overview', mobile: 'gcc-overview-focus', alt: 'Overview of a sample capability center: every seat by role as a colored square, a list of items that need a decision and the seats expected next.', caption: 'One square is one seat. GCC workspace with sample data.' },
    facts: [
      ['layers', 'Every seat has one state', 'Ready, needs skills, on the way, waiting or not decided'],
      ['line-chart', 'A plan by quarter', 'Approved plans create seats with a due date'],
      ['git-compare', 'Hire, move or grow', 'A suggested mix you can change'],
      ['map-pin', 'Site Planner', 'Cities ranked by the talent around them'],
    ],
    sections: [
      {
        eyebrow: 'Plan',
        title: 'From capabilities to seats',
        body: 'Describe what the center is built around, the roles it needs and the level of each skill. Plan the seats by quarter and send the plan to one approver.',
        bullets: ['Role templates with skills and levels', 'Seats exist once the plan is approved, each with a due date', 'What-if views for 30% growth or a 75% cap'],
      },
      {
        eyebrow: 'Gaps',
        title: 'See which seats and skills are missing',
        body: 'Choose a role to see its people, their level in each skill and the seats nobody has decided on. Switch to skills to find a gap that runs across roles.',
        bullets: ['Overdue seats come first', 'Skills shown in interviews and assessments count most', 'Bring in employees from a CSV file or from Keka'],
        shot: { name: 'gcc-gaps', mobile: 'gcc-gaps-focus', alt: 'Gaps by role: a table of people with their skill levels, and below it a request to fill empty seats by hiring, moving a colleague or training one.' },
      },
      {
        eyebrow: 'Decide',
        title: 'Hire, move a colleague or help one grow',
        body: 'SenseHire suggests how to fill the empty seats and shows when each way would lead to a person. You change the mix, give a reason and send it for approval. Nobody can approve their own request.',
        bullets: [
          '<strong>Hire:</strong> an approved request becomes a requirement for recruiters',
          '<strong>Move:</strong> see which colleagues match an internal opening',
          '<strong>Grow:</strong> plan a learning path that starts when the person agrees',
        ],
      },
      {
        eyebrow: 'Hiring',
        title: 'From an approved seat to a filled one',
        body: 'Recruiters open the hire, read the brief and create the requirement from it. The plan follows its progress until a manager fills the seat with the person who was hired.',
        bullets: ['Title, openings, location and must-have skills come from the plan', 'Colleagues appear to recruiters as numbers, never by name', 'Skills shown in the interviews come along with the new hire'],
        shot: { name: 'gcc-hiring', mobile: 'gcc-hiring-focus', alt: 'Hiring page of a sample capability center: approved hires to start now with a Create Requisition button, and hires that are running.' },
      },
      {
        id: 'site-planner', eyebrow: 'Site Planner',
        title: 'Which city has the right talent pool?',
        body: 'Enter seats to fill, skills, experience, senior mix and a commuting radius. The planner ranks cities by fit and explains each ranking.',
        bullets: ['Supply per seat, senior share and specialization make up the fit', 'The weights are shown on screen', 'Export the ranking as CSV, Excel or PDF'],
        shot: { name: 'site-planner', mobile: 'site-planner-focus', alt: 'Site Planner for a 1,500-seat center: the brief on the left, a map with city counts, and a ranking led by Bengaluru with a fit of 88.', caption: 'Map data © OpenStreetMap contributors.' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'The figures come from your own records and from fixed rules you can read. They are not forecasts.',
        'Cost is not counted. The Site Planner ranks talent supply and leaves out salaries, property and attrition.',
        'Employees arrive from a CSV file or a connected Keka account. Other HR systems need an export first.',
        'Workforce planning is included in the Growth, Business and Enterprise plans.',
      ],
    },
    faqs: ['product.workforce', 'product.integrations', 'security.residency'],
    related: ['talent-intelligence', 'integrations', 'analytics'],
  },
  {
    slug: 'analytics',
    nav: 'Analytics and Reporting',
    icon: 'bar-chart',
    title: 'Recruitment Analytics and Reporting',
    description: 'Dashboards that show what needs attention now, hiring reports in PDF and Excel, and SenseMate Analytics, which shows how each figure was worked out.',
    eyebrow: 'Analytics and reporting',
    hero: { name: 'manager-dashboard', mobile: 'manager-dashboard-focus', alt: 'Manager dashboard: reviews and requirements that need attention now, the health of each open requirement and the interviews of the day.', caption: 'Manager dashboard with sample data.' },
    h1: 'See where your hiring pipeline <em>slows down.</em>',
    lead: 'Start the day with what needs you right now. Then look at how hiring went, ask a question in plain words and check how the answer was worked out.',
    facts: [
      ['gauge', 'A dashboard for each role', 'Enterprise admin, manager and recruiter'],
      ['bell', 'What needs you now', 'Reviews, approvals, stalled roles, replies'],
      ['sparkles', 'SenseMate Analytics', 'Plain questions, exact counts'],
      ['file-text', 'Hiring reports', 'PDF and Excel'],
    ],
    sections: [
      {
        eyebrow: 'Dashboards',
        title: 'Find the role that needs help',
        body: 'Every open requirement carries a health label. You see at a glance which one has no pipeline, which has stalled and which is waiting for a decision.',
        bullets: ['Managers see reviews to do, requirements to approve and the workload of the team', 'Recruiters see what is overdue, what is due today and who has not replied', 'Enterprise admins see hiring by manager, seats, credits and plan usage', 'The rules behind each label are shown beside it'],
      },
      {
        id: 'assistant', eyebrow: 'SenseMate Analytics',
        title: 'Ask about your hiring activity',
        body: '“Where are candidates dropping off?” Type the question or say it. The assistant picks a ready-made calculation, counts your records and shows how the figure was worked out.',
        bullets: [
          'If there is no calculation for a question, it says so and offers the closest one',
          'Answers cover your organization only',
          'Pin answers to a board and email it every week to up to ten people',
          'Export an answer as an image, CSV, Excel or PDF',
        ],
        shot: { name: 'analytics-assistant', mobile: 'analytics-assistant-focus', alt: 'SenseMate Analytics with a question box, a few figures at a glance and suggested questions about interviews and drop-off.' },
      },
      {
        id: 'reports', eyebrow: 'Reports',
        title: 'Take hiring activity into your next review',
        body: 'Choose the report by the question you have: where candidates drop out, how long decisions take, how often people overrule the recommendation or which sources work. Generate it as PDF, Excel or both.',
        bullets: ['Hiring funnel, time to hire, fill risk and decision backlog', 'Recommendation oversight, fairness across score ranges and interview integrity', 'A shared report opens after sign-in, so the file is not sent around'],
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'The assistant answers questions covered by its list of calculations. It does not write its own.',
        'Reports and the assistant are for enterprise admins. Managers and recruiters have their own dashboards.',
        'The fairness report compares scores and reviews. It holds no demographic data and is not a bias audit.',
        'Reports cannot be scheduled, and there is no connector to a data warehouse or BI tool.',
      ],
    },
    faqs: ['security.models', 'product.what'],
    related: ['evaluation-reports', 'workforce-intelligence', 'administration'],
  },
  {
    slug: 'integrations',
    nav: 'Integrations',
    icon: 'plug',
    title: 'Integrations: Greenhouse, Keka and Job Boards',
    description: 'Bring candidates, jobs and CVs in from Greenhouse or Keka and send interview results back. See what is shared, what never leaves and how a trial run works.',
    eyebrow: 'Integrations',
    h1: 'Keep your hiring system. <em>Add the interviews.</em>',
    lead: 'Connect your Greenhouse or Keka account and your candidates and jobs come in without a file. Interview results go back, so recruiters can stay in the tool they know.',
    hero: { name: 'talent-sources', mobile: 'talent-sources-focus', alt: 'Talent Sources with connected systems and pools: for each one its status, the last sync and the records that wait for a decision.', caption: 'Talent Sources. Product screenshot with sample connections.' },
    facts: [
      ['download', 'Candidates, jobs and CVs in', 'Imported CVs use no credits'],
      ['send', 'Interview results back', 'Booked, done, decided, with a report link'],
      ['shield-check', 'A trial run first', 'Nothing comes in before you start the import'],
      ['history', 'Undo within seven days', 'People your team has worked with stay'],
    ],
    sections: [
      {
        eyebrow: 'What comes in',
        title: 'New applicants arrive without a file import',
        body: 'Sign in to your own account, choose what to sync and check how the fields match. From then on, SenseHire follows new applicants, CVs and changes to jobs.',
        bullets: [
          '<strong>Greenhouse:</strong> candidates with their applications and CVs, and jobs as requirements',
          '<strong>Keka:</strong> candidates and jobs, and employees for workforce planning',
          'Someone you already know is linked by email instead of added twice',
          'Details your team has changed stay as they are',
        ],
      },
      {
        eyebrow: 'What goes back',
        title: 'Recruiters see the outcome where they work',
        body: 'SenseHire adds a note to the application when an interview is booked, moved, completed, missed or canceled, and when a person records the final decision. The note can link to the report.',
        bullets: [
          'You choose whether results go back at all',
          'The AI score is sent only if you switch it on',
          'Identity checks, integrity flags, recordings, transcripts and decision reasons are never sent',
        ],
      },
      {
        eyebrow: 'In control',
        title: 'See what would happen before it does',
        body: 'Set-up has four steps: sign in, what to sync, matching, and check and start. The trial run lists what would come in and what needs your decision.',
        bullets: [
          'Pause, resume or disconnect at any time',
          'Decide which system wins when two hold the same person',
          'Sync Activity shows what came in, what went back and what waits for you',
          'A person deleted in the other system is not deleted here without your decision',
        ],
      },
      {
        id: 'job-boards', eyebrow: 'Job boards',
        title: 'Post a role and collect the applications',
        body: 'Publish an open requirement on the SenseHire job board. If you use Naukri with Zwayam Amplify, a manager can post it there too, and the people who apply come in with their CVs.',
        bullets: [
          'Nothing is posted by itself. A manager decides for each role',
          'Naukri receives the status of an application, never a score or a report',
          'Answers about gender, health or origin are not stored',
        ],
      },
      {
        eyebrow: 'Files and calendars',
        title: 'No connection? Bring a file.',
        body: 'Upload CVs from your computer, a ZIP archive or shared links. Import employees and interview questions from CSV, and export your lists as CSV, Excel or PDF.',
        bullets: [
          'Candidates get a calendar file with each interview invitation',
          'Your team can download the same invitation from the schedule',
        ],
      },
    ],
    more: {
      title: 'What you can connect today',
      lead: 'Tell us which systems you use, and we will check the set-up with you.',
      items: [
        ['plug', 'Greenhouse and Keka · Guided set-up', 'We run the first trial with you, on your own account.'],
        ['briefcase', 'Naukri · Guided set-up', 'Needs Zwayam Amplify, a paid addition to your Naukri subscription.'],
        ['key', 'Company sign-in · Guided set-up', 'Your identity provider, through OpenID Connect.'],
        ['file-text', 'CSV, ZIP and link imports · Ready to use', 'CVs, employees and interview questions.'],
        ['clock', 'LinkedIn job posts · Waiting for approval', 'Not available until LinkedIn approves the connection.'],
        ['minus', 'Calendar sync, webhooks and API keys · Not available', 'WhatsApp and SMS are not available either.'],
      ],
    },
    limits: {
      title: 'Scope and availability',
      items: [
        'Each connection uses your own account with the vendor and the access you grant. The first trial run confirms that it works with your set-up.',
        'Employees from Keka need a plan with workforce planning: Growth, Business or Enterprise.',
        'Searches in LinkedIn Recruiter and the Naukri Resdex database cannot be connected.',
        'Greenhouse, Keka, Naukri and LinkedIn are trademarks of their owners. A connection does not mean that they endorse SenseHire.',
      ],
    },
    faqs: ['product.integrations', 'integrations.back', 'integrations.trial', 'integrations.calendar', 'integrations.sso'],
    related: ['candidate-management', 'workforce-intelligence', 'administration'],
  },
  {
    slug: 'administration',
    nav: 'Administration and Privacy',
    icon: 'settings',
    title: 'Enterprise Administration and Privacy Operations',
    description: 'Organization set-up, role-based access, OpenID Connect sign-in, consent records, privacy requests with erasure certificates, and an audit log.',
    eyebrow: 'Administration and privacy',
    h1: 'Manage hiring access and <em>candidate privacy.</em>',
    lead: 'Invite recruiters and managers, control access by role and track requests for data access or deletion.',
    facts: [
      ['building', 'Organization set-up', 'Profile, hierarchy, logo, hiring preferences'],
      ['users', 'Role-based access', 'Enterprise admin, manager, recruiter, candidate, guest'],
      ['file-text', 'Privacy operations', 'Requests, consent and retention'],
      ['history', 'Audit trail', 'Tamper-evident log for authorized operators'],
    ],
    sections: [
      {
        eyebrow: 'Organization',
        title: 'Set up once, with a wizard',
        body: 'An enterprise admin completes the organization profile, hiring preferences and logo, and invites managers and recruiters.',
        bullets: ['Invite, activate and deactivate users', 'Seats are checked against your plan when you invite', 'See which recruiters report to which manager'],
      },
      {
        eyebrow: 'Access',
        title: 'Roles that match how hiring teams work',
        body: 'Enterprise admins, managers, recruiters, candidates and guests each have a defined scope. Services check the role and organization in a signed token.',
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
          'A consent center where candidates see and withdraw each consent',
        ],
        link: { href: '/security/', label: 'Security and privacy in detail' },
      },
      {
        id: 'support', eyebrow: 'Help and Support',
        title: 'Find a guide or ask for help',
        body: 'Search the knowledge base for guides, videos and FAQs. SenseMate, the AI assistant, can cite relevant articles. If you still need help, write to the support team from your account.',
        link: { href: '/candidate-experience/#support', label: 'Get help with an interview' },
      },
    ],
    limits: {
      title: 'Scope and availability',
      items: [
        'Roles are fixed. There are no custom roles or field-level permissions.',
        'The audit log is viewed by the SenseHire team. There is no audit page or audit export for customers today.',
        'Branding is your logo on the job board and in lists. There is no white-label theme or custom domain.',
        'User provisioning through SCIM is not complete. Users are invited from the product.',
      ],
    },
    faqs: ['security.certified', 'security.deletion', 'security.audit', 'integrations.sso'],
    related: ['integrations', 'interview-integrity', 'analytics'],
  },
];

/** @param {string} slug */
export function platformPage(slug) {
  const page = platformPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown platform page: ${slug}`);
  return page;
}
