// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, SPLIT_SIZES, sectionHead, button, linkArrow, checklist, card, tabs, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { video, videoJsonLd } from '../components/video.mjs';
import { site } from '../site.config.mjs';
import { faqGroups, pickFaqs } from '../content/faqs.mjs';

const TOUR_VIDEOS = ['get-started', 'read-a-report', 'your-interview'];
const TOUR_SIZES = '(min-width: 1040px) min(992px, 60vw), 94vw';

/** @type {{ key: string, label: string, icon: string, title: string, body: string, points: string[], shot: string, mobile?: string, alt: string, href: string, more: string, credit?: string }[]} */
const tourStops = [
  { key: 'room', label: 'Interview', icon: 'mic', title: '1. A customer is waiting for a transfer', body: 'After setup and consent, a candidate for a branch service role joins the interview. Emma asks about a worried customer, then follows up on a promised callback.', points: ['Questions from the role template', 'Follow-ups based on what the candidate says', 'Live transcript and time remaining'], shot: 'branch-interview', mobile: 'branch-focus', alt: 'A branch service interview in progress, with a live transcript and on-screen interviewer.', href: '/platform/ai-interviews/', more: 'AI interviews' },
  { key: 'scenario', label: 'Scenario', icon: 'message', title: '2. What happened at four?', body: 'The candidate promised to call by four. When the payments team had no update, what did the candidate do? The scenario panel helps them put it in order before they answer aloud.', points: ['Note the situation and task', 'Explain the action and result aloud', 'Keep the spoken answer in the transcript'], shot: 'branch-scenario', mobile: 'branch-response', alt: 'The candidate notes calling on time and agreeing on a second update.', href: '/industries/#banking', more: 'Explore the banking example' },
  { key: 'report', label: 'Report', icon: 'clipboard-check', title: '3. The reviewer opens the report', body: 'The report suggests advancing this candidate. It also raises a question for the panel. Who would take over the case if the delay continued?', points: ['Recommendation for human review', 'Score against the thresholds', 'Summary of the interview'], shot: 'branch-verdict', alt: 'A sample branch service report recommends advancing the candidate with a score of 83 out of 100.', href: '/platform/evaluation-reports/', more: 'Evaluation reports' },
  { key: 'evidence', label: 'Evidence', icon: 'search', title: '4. Check what the candidate said', body: 'The candidate said they called on time and shared a reference. Compare the highlighted words with the expected answers your team supplied.', points: ['Evidence for each graded answer', 'Points missing from the answer', 'Uncertainty labels'], shot: 'branch-evidence', alt: 'Three answers about a delayed transfer with the supporting phrases, criteria and scores.', href: '/platform/evaluation-reports/', more: 'Evaluation reports' },
  { key: 'review', label: 'Decision', icon: 'user-check', title: '5. People review and decide', body: 'A recruiter and a manager check the answers against the role criteria, investigate fraud flags and record their reviews before deciding.', points: ['Review identity and voice checks', 'Consider other explanations for each incident', 'Record a reason for an override'], shot: 'report-card-review', alt: 'Recruiter review, manager review and final decision steps.', href: '/responsible-ai/', more: 'Responsible AI' },
  { key: 'map', label: 'Talent map', icon: 'map', title: '6. Planners see where the talent is', body: 'Beyond an individual interview, planners can compare the talent in their pool by city, skill and experience.', points: ['Five heat layers', 'Pick cities or draw an area', 'Small numbers hidden'], shot: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent heat map of India with city counts and hotspot ranking.', href: '/platform/talent-intelligence/', more: 'Talent intelligence', credit: 'Map data © OpenStreetMap contributors.' },
  { key: 'planner', label: 'Site planner', icon: 'map-pin', title: '7. A new center is tested against supply', body: 'Enter the seats, skills and seniority a center needs. Cities are ranked by how closely local supply fits your brief.', points: ['Fit from supply, seniority and specialization', 'Weights shown on screen', 'CSV, Excel and PDF exports'], shot: 'site-planner', mobile: 'site-planner-focus', alt: 'Site Planner with a center brief and cities ranked by fit.', href: '/platform/workforce-intelligence/', more: 'Workforce intelligence', credit: 'Map data © OpenStreetMap contributors.' },
  { key: 'code', label: 'Code', icon: 'code', title: 'Optional exercise · Write and run code', body: 'In a separate software engineering interview, the candidate writes, tests and explains a solution to a duplicate order problem.', points: ['Eight languages and frameworks', 'Runs in an isolated sandbox', 'Code saved with the interview'], shot: 'interview-code', mobile: 'interview-code-focus', alt: 'A Python solution in the editor alongside the interview.', href: '/platform/technical-assessments/', more: 'Coding and whiteboard' },
  { key: 'board', label: 'Whiteboard', icon: 'pen', title: 'Optional exercise · Sketch a design', body: 'For a systems design question, the engineer diagrams the order process while talking through the design. Reviewers can revisit the sketch later.', points: ['Shapes, arrows, text and freehand drawing', 'Saved snapshot', 'Shown alongside the transcript'], shot: 'interview-board', mobile: 'interview-board-focus', alt: 'An engineering candidate sketches an order system on the whiteboard.', href: '/solutions/technology-hiring/', more: 'Technology hiring' },
  { key: 'assessment', label: 'Assessment', icon: 'list-checks', title: 'Optional step · Set a task first', body: 'Before an interview, you can ask candidates to work through a task in their own time. Here, an analyst finds the stores with the most returns.', points: ['Ten task types, from numbers to SQL', 'An AI rule for each section', 'A person confirms the scores that need judgment'], shot: 'assessment-task', mobile: 'assessment-task-focus', alt: 'A SQL task in an assessment with the question, the query, its result and the time left.', href: '/platform/assessment-hub/', more: 'Assessment Hub' },
];

/** @type {import('../components/layout.mjs').Page} */
export const tour = {
  path: '/tour/',
  title: 'Product Tour',
  description: 'Follow a banking interview from a workplace scenario to a human decision, watch three short videos and explore assessments, talent planning and coding.',
  priority: 0.8,
  breadcrumbs: [{ name: 'Product tour', path: '/tour/' }],
  videos: TOUR_VIDEOS,
  jsonLd: TOUR_VIDEOS.map(videoJsonLd),
  render: () => html`
${pageHero({
  trail: [{ name: 'Product tour', path: '/tour/' }],
  eyebrow: 'Product tour',
  title: 'Explore an interview <em>from both sides.</em>',
  lead: 'Follow a branch service interview from the first question to the hiring panel. Then explore workforce planning, assessments and optional engineering exercises. All screens use sample data.',
})}

<section class="section section--flush-top" aria-labelledby="tour-title">
  <div class="container container--wide">
    <h2 class="sr-only" id="tour-title">Tour</h2>
    ${tabs({
      id: 'tour',
      label: 'Tour stops', class: 'tour-tabs',
      tabs: tourStops.map((stop, index) => ({
        key: stop.key, label: stop.label, icon: stop.icon,
        panel: html`<div class="tour__panel">
          <div class="tour__notes">
            <h3>${stop.title}</h3>
            <p>${stop.body}</p>
            ${checklist(stop.points)}
            ${linkArrow(stop.href, stop.more, `tour_${stop.key}`)}
            <div class="tour-controls">
              ${index > 0 ? `<a class="btn btn--secondary btn--sm" href="#${tourStops[index-1].key}">Previous</a>` : ''}
              ${index + 1 < tourStops.length ? `<a class="btn btn--primary btn--sm" href="#${tourStops[index+1].key}">Next step ${icon('arrow-right')}</a>` : button({href:'/contact/', label:'Request a demo', size:'sm'})}
            </div>
          </div>
          ${shot(stop.shot, { alt: stop.alt, mobile: stop.mobile, sizes: TOUR_SIZES, eager: stop.key === 'room', caption: `Product screenshot with sample data.${stop.credit ? ` ${stop.credit}` : ''}` })}
        </div>`,
      })),
    })}
  </div>
</section>

<section class="section section--line" id="videos" aria-labelledby="videos-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Short videos', title: 'Prefer to watch?', id: 'videos-title', lead: 'Three videos of a little over a minute each. They have captions and a transcript, and start only when you press play.' })}
    <div class="grid grid--3">
      ${TOUR_VIDEOS.map((id) => video(id, { sizes: '(min-width: 960px) 30vw, 94vw' }))}
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="next-title">
  <div class="container">
    ${sectionHead({ title: 'Continue exploring', id: 'next-title' })}
    <div class="related">
      ${card({ icon: 'briefcase', title: 'Explore other roles', body: 'See how a teacher, a production planner or a store supervisor might handle a situation at work.', href: '/industries/', cta: 'Browse industries' })}
      ${card({ icon: 'wallet', title: 'Check the price', body: 'Compare seats, credits and limits for each organization plan.', href: '/pricing/', cta: 'See pricing' })}
      ${card({ icon: 'scale', title: 'Review the safeguards', body: 'See how scores are calculated and who makes the decision.', href: '/responsible-ai/', cta: 'Responsible AI' })}
    </div>
  </div>
</section>

${ctaBand({ id: 'cta-tour', secondary: { href: '/pricing/', label: 'See pricing' } })}
`,
};

const allFaqs = faqGroups.flatMap((g) => g.items);

/** @type {import('../components/layout.mjs').Page} */
export const faq = {
  path: '/faq/',
  title: 'Questions and Answers',
  description: 'Answers about SenseHire: what the AI scores, who decides, assessments, integrations, integrity checks, candidate consent, security, deployment and pricing.',
  priority: 0.7,
  breadcrumbs: [{ name: 'Questions and answers', path: '/faq/' }],
  jsonLd: [faqJsonLd(allFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Questions and answers', path: '/faq/' }],
  eyebrow: 'Questions and answers',
  title: 'Common questions about SenseHire',
  lead: 'Learn how interviews work, what candidates can control and which details to check before you choose a plan.',
})}

<section class="section section--flush-top" aria-label="Questions by topic" data-faq-directory>
  <div class="container container--text">
    <div class="faq-search-space">
      <div class="faq-search" role="search" aria-label="FAQs" hidden>
        <label for="faq-query" class="sr-only">Search questions and answers</label>
        <div class="faq-search__field">
          ${icon('search')}
          <input type="search" autocomplete="off" id="faq-query" placeholder="Search the FAQs">
          <button type="button" data-faq-reset hidden>Clear search</button>
        </div>
        <p class="faq-search__count" role="status" aria-atomic="true"></p>
      </div>
    </div>
    <nav class="faq-nav" aria-label="Topics">
      ${faqGroups.map((g) => `<a class="pill" href="#${g.id}">${g.title}</a>`)}
    </nav>
    <div class="faq-empty" hidden>
      <h2 class="h3">No matching questions</h2>
      <p>Try a different term or ask our team about your hiring process.</p>
      <div class="btn-row">
        ${button({ href: '/contact/', label: 'Request a demo', track: 'cta_demo', trackLabel: 'faq_empty' })}
        ${button({ href: '/contact/?interest=sales', label: 'Connect us', variant: 'secondary', track: 'cta_sales', trackLabel: 'faq_empty' })}
      </div>
    </div>
    ${faqGroups.map((group) => html`<div class="faq-group" id="${group.id}">
      <h2>${group.title}</h2>
      ${faqList(group.items)}
    </div>`)}
  </div>
</section>

${ctaBand({ id: 'cta-faq' })}
`,
};

const cxFaqs = pickFaqs(['candidates.needs', 'candidates.consent', 'product.scenario', 'assessments.account', 'assessments.ai', 'assessments.adjust', 'candidates.practice', 'candidates.report', 'candidates.jobs', 'candidates.appeal', 'integrity.emotion']);

const journey = [
  ['Choose a time', 'Use the invitation email to confirm your interest and choose an available time. You get a calendar file and reminders before the start.'],
  ['Check your setup', 'Use a desktop browser. Test your connection, webcam and sound. Have your government ID and phone ready.'],
  ['Review the consent options', 'Monitored interviews require recording, AI evaluation, browser checks, identity photos and agreement to both camera and screen checks. You can switch off optional face analysis.'],
  ['Prepare your workspace', 'Close private windows before sharing your entire screen. Connect a phone as a side camera, take a profile photo and show your ID. If you cannot connect a phone, the reviewer sees a note.'],
  ['The interview', 'Answer by voice and follow the transcript. For a scenario, put the situation, your task, your actions and the result in order, then tell the interviewer. Some technical roles also include coding or a drawing exercise.'],
  ['Afterwards', 'See your scores and strengths in your report. People at the organization make the decision. You can appeal an integrity flag, withdraw consent or raise a privacy request.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const candidateExperience = {
  path: '/candidate-experience/',
  title: 'Candidate Experience in an AI Interview',
  description: 'What to prepare for an AI interview or an assessment, what is recorded and who decides. Plus interview practice, CV Analysis, the job board and appeals.',
  priority: 0.7,
  breadcrumbs: [{ name: 'Candidate experience', path: '/candidate-experience/' }],
  videos: ['your-interview'],
  jsonLd: [faqJsonLd(cxFaqs), videoJsonLd('your-interview')],
  render: () => html`
${pageHero({
  trail: [{ name: 'Candidate experience', path: '/candidate-experience/' }],
  eyebrow: 'Candidate experience',
  title: 'What to expect in your AI interview',
  lead: 'See what to prepare, what a monitored interview records and how to ask for a review. A recruiter and hiring manager review the report before a final decision.',
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: 'cx_hero' })
    + button({ href: '/responsible-ai/', label: 'Responsible AI', size: 'lg', variant: 'secondary', track: 'cta_rai', trackLabel: 'cx_hero' }),
  media: shot('education-interview', { alt: 'A teaching candidate sees the interviewer, a live transcript, their own camera tile and controls.', mobile: 'education-focus', eager: true, caption: 'A teaching interview with a scripted conversation.' }),
})}

<section class="section section--line" aria-labelledby="journey-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Step by step', title: 'From invitation to decision', id: 'journey-title' })}
    <ol class="steps steps--grid">
      ${journey.map(([title, text]) => `<li class="steps__item" data-reveal><h3 class="h4">${title}</h3><p>${text}</p></li>`)}
    </ol>
    <div class="split split--after">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Watch</p>
        <h2>Your interview in 83 seconds</h2>
        <p>See what to have ready, how to answer and what your report shows. The video has captions and a transcript.</p>
      </div>
      <div data-reveal>${video('your-interview')}</div>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="control-title">
  <div class="container">
    <div class="split">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">In the room</p>
        <h2 id="control-title">Follow the conversation at your pace</h2>
        <p>The interview room keeps the questions, transcript and controls together.</p>
        ${checklist([
          'Live transcription of questions and answers',
          'A repeat-question button, and an automatic repeat when a question goes unanswered',
          'Speaking speed from 0.25× to 2×, and volume',
          'Microphone and camera switches in plain view',
          'Time left, shown throughout, and ten more minutes when you need them, up to three times',
        ])}
      </div>
      <div data-reveal>${shot('education-transcript', { alt: 'Transcript panel with the interviewer\'s questions and the candidate\'s answers, time-stamped.', sizes: '(min-width: 960px) 420px, 80vw', class: 'shot--narrow' })}</div>
    </div>
  </div>
</section>

<section class="section section--line" id="assessments" aria-labelledby="assess-title">
  <div class="container">
    <div class="split split--reverse">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Assessments</p>
        <h2 id="assess-title">Invited to an assessment instead?</h2>
        <p>An assessment is a set of tasks you complete on your own, within the dates in your invitation.</p>
        ${checklist([
          'Open it with a code sent to your email. You need no account',
          'Practice questions first. They do not start the clock',
          'Read the time and the AI rule of each section before you begin',
          'Ask for extra time, breaks or larger text before you start',
          'No camera, microphone or ID check',
          'Keep the receipt. If a result is shared, you can ask once for a re-check',
        ])}
      </div>
      <div data-reveal>${shot('assessment-task', { alt: 'An assessment task with the question on the left, a workspace on the right and the time left at the top.', mobile: 'assessment-task-focus', sizes: SPLIT_SIZES })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="more-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Beyond the interview', title: 'Practice and explore open roles', id: 'more-title', lead: 'Tools depend on account access. Practice, CV analysis and Learning Studio use personal credits.' })}
    <div class="grid grid--4">
      ${card({ icon: 'repeat', title: 'Practice interviews', body: 'Practice with questions based on your CV and get a private coaching report.' })}
      ${card({ icon: 'file-text', id: 'cv-analysis', title: 'CV Analysis', body: 'Review strengths and missing sections. Try rewriting a bullet point and check how your CV fits a target role.' })}
      ${card({ icon: 'book-open', title: 'Learning Studio', body: 'Work through a topic from your own materials with a tutor by chat, voice, code or whiteboard.' })}
      ${card({ icon: 'briefcase', id: 'job-board', title: 'Public Job Board', body: 'Sign in with an eligible candidate or guest account to find jobs on a map, check your profile match and request an interview.' })}
    </div>
  </div>
</section>

<section class="section section--subtle" id="rights" aria-labelledby="rights-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Candidate rights</p>
        <h2 id="rights-title">Your reports and privacy</h2>
        <p>When your evaluation is ready, open your report to see your overall score, a score for each competency and where you can improve. You can download a PDF. Detailed hiring notes stay with the reviewers.</p>
        ${checklist([
          'See and withdraw consent by purpose',
          'Request a copy of your data or ask for its erasure',
          'Open the interview details to appeal an integrity flag and explain what happened',
          'Review skills in Talent Passport and choose whether to be considered for future roles',
        ])}
        ${linkArrow('/security/#privacy','How privacy requests work','cx_privacy')}
      </div>
      <div data-reveal>
        ${callout({ icon: 'scale', title: 'What reviewers can see', body: 'A monitored interview can retain screen captures when you leave the interview window and selected photos from the side camera. Integrity flags can lower your score. Where enabled, expression and tone estimates can appear in the report but do not affect your score.' })}
        <div style="height:1rem"></div>
        ${callout({ icon: 'help-circle', title: 'Which checks can I turn off?', body: 'Optional face analysis starts on. You can switch it off before you start. Identity photos, recording and full-screen sharing are still required for a monitored interview.' })}
      </div>
    </div>
  </div>
</section>

<section class="section" id="support" aria-labelledby="support-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy">
        <p class="eyebrow">Help and Support</p>
        <h2 id="support-title">Need help with an interview?</h2>
        <p>Open Help and Support in your account. Search the guides and FAQs, ask SenseMate, the AI assistant, or use Contact Support to write to the team.</p>
        <p>Can’t sign in? Email <a href="mailto:${site.contact.supportEmail}">${site.contact.supportEmail}</a>. Leave out passwords, ID photos and interview recordings.</p>
      </div>
      <div class="split__copy">
        <h3 class="h4">For a change of time or an accommodation</h3>
        <p>Contact the recruiter who sent your invitation. They can discuss a different slot or an alternative way to interview.</p>
        <h3 class="h4">For a disputed integrity flag</h3>
        <p>Use the appeal option in your interview details. Include the time of the incident and what was happening so a reviewer can check the context.</p>
        ${linkArrow('/platform/interview-integrity/', 'How fraud detection works', 'cx_integrity')}
      </div>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'What candidates ask', id: 'faq-title' })}
    ${faqList(cxFaqs)}
  </div>
</section>

${ctaBand({ id: 'cta-cx' })}
`,
};
