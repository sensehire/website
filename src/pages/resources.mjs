// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, sectionHead, button, linkArrow, checklist, card, tabs, ctaBand, faqList, faqJsonLd, pageHero, callout } from '../components/ui.mjs';
import { faqGroups, pickFaqs } from '../content/faqs.mjs';

const TOUR_SIZES = '(min-width: 1040px) 720px, 94vw';

/** @type {{ key: string, label: string, icon: string, title: string, body: string, points: string[], shot: string, mobile?: string, alt: string, href: string, more: string, credit?: string }[]} */
const tourStops = [
  { key: 'room', label: 'Interview', icon: 'mic', title: '1. The candidate meets the interviewer', body: 'After a system check and consent, the candidate joins a room with an on-screen interviewer. The conversation is transcribed as it happens.', points: ['Questions come from your template', 'Follow-ups respond to the last answer', 'The clock is kept by the server'], shot: 'interview-room', mobile: 'interview-room-focus', alt: 'Interview room with the AI interviewer, live transcript, candidate camera tile and control dock.', href: '/platform/ai-interviews/', more: 'AI interviews' },
  { key: 'code', label: 'Code', icon: 'code', title: '2. The interviewer asks for working code', body: 'The editor opens beside the conversation. The candidate writes, runs and explains the code without leaving the room.', points: ['Nine languages and frameworks', 'Hidden test cases', 'Code saved with the interview'], shot: 'interview-code', mobile: 'interview-code-focus', alt: 'Interview room with the code editor open and a Python solution in it.', href: '/platform/technical-assessments/', more: 'Coding and whiteboard' },
  { key: 'board', label: 'Whiteboard', icon: 'pen', title: '3. A design question goes to the whiteboard', body: 'The candidate sketches the system while talking it through. The diagram is saved and shown to reviewers.', points: ['Shapes, arrows, text, freehand', 'Saved with a snapshot', 'Shown next to the transcript'], shot: 'interview-board', mobile: 'interview-board-focus', alt: 'Interview room with the whiteboard open and a system diagram drawn on it.', href: '/platform/technical-assessments/', more: 'Coding and whiteboard' },
  { key: 'report', label: 'Report', icon: 'clipboard-check', title: '4. The reviewer opens the report', body: 'A recommendation, the score against fixed thresholds, what stood out, what to probe, and questions for the next round.', points: ['Decision support, stated as such', 'Each finding names its question', 'Confidence and risk beside the score'], shot: 'report-verdict', alt: 'Final evaluation report with recommendation, score, findings and next-round questions.', href: '/platform/evaluation-reports/', more: 'Evaluation reports' },
  { key: 'evidence', label: 'Evidence', icon: 'search', title: '5. Every graded score shows its evidence', body: 'Each answer is graded against the expected answer in your question bank. The words that earned each point are highlighted.', points: ['Score per rubric criterion', '"Not heard" notes', 'Uncertainty label per answer'], shot: 'report-card-evidence', alt: 'Three graded answers with highlighted phrases, criteria and scores.', href: '/platform/evaluation-reports/', more: 'Evaluation reports' },
  { key: 'review', label: 'Decision', icon: 'user-check', title: '6. People review and decide', body: 'Integrity signals are listed with their evidence. The recruiter and the manager each record a review before the final decision.', points: ['Identity check verdict', 'Incidents adjudicated by a reviewer', 'Override needs a reason'], shot: 'report-card-review', alt: 'Recruiter review, manager review and final decision steps.', href: '/responsible-ai/', more: 'Responsible AI' },
  { key: 'map', label: 'Talent map', icon: 'map', title: '7. Planners see where the talent is', body: 'The same candidate data becomes a map of supply by city, with experience depth and demand against supply.', points: ['Five heat layers', 'Filter by skill, experience and radius', 'Small numbers hidden'], shot: 'talent-map', mobile: 'talent-map-focus', alt: 'Talent heat map of India with city counts and hotspot ranking.', href: '/platform/talent-intelligence/', more: 'Talent intelligence', credit: 'Map tiles © OpenStreetMap contributors.' },
  { key: 'planner', label: 'Site planner', icon: 'map-pin', title: '8. A new centre is tested against supply', body: 'Enter the seats, skills and seniority a centre needs. Cities are ranked by how fast they could be staffed.', points: ['Fit from supply, seniority and specialisation', 'Weights shown on screen', 'Exports for a board paper'], shot: 'site-planner', mobile: 'site-planner-focus', alt: 'Site Planner with a centre brief and cities ranked by fit.', href: '/platform/workforce-intelligence/', more: 'Workforce intelligence' },
];

/** @type {import('../components/layout.mjs').Page} */
export const tour = {
  path: '/tour/',
  title: 'Product Tour',
  description: 'Walk through SenseHire in eight screens: the AI interview room, code editor, whiteboard, evaluation report, human review and the Talent Map.',
  priority: 0.8,
  breadcrumbs: [{ name: 'Product tour', path: '/tour/' }],
  render: () => html`
${pageHero({
  trail: [{ name: 'Product tour', path: '/tour/' }],
  eyebrow: 'Product tour',
  title: 'Eight screens, from the first question to the hiring decision',
  lead: 'These are screenshots of the product, not mock-ups. The candidate, the conversation and the figures are sample data made for this tour.',
})}

<section class="section section--flush-top" aria-labelledby="tour-title">
  <div class="container container--wide">
    <h2 class="sr-only" id="tour-title">Tour</h2>
    ${tabs({
      id: 'tour',
      label: 'Tour stops',
      tabs: tourStops.map((stop) => ({
        key: stop.key, label: stop.label, icon: stop.icon,
        panel: html`<div class="tour__panel">
          <div class="tour__notes">
            <h3>${stop.title}</h3>
            <p>${stop.body}</p>
            ${checklist(stop.points)}
            ${linkArrow(stop.href, stop.more, `tour_${stop.key}`)}
          </div>
          ${shot(stop.shot, { alt: stop.alt, mobile: stop.mobile, sizes: TOUR_SIZES, eager: stop.key === 'room', caption: `Product screenshot with sample data.${stop.credit ? ` ${stop.credit}` : ''}` })}
        </div>`,
      })),
    })}
  </div>
</section>

<section class="section section--subtle" aria-labelledby="next-title">
  <div class="container">
    ${sectionHead({ title: 'Where to go from here', id: 'next-title' })}
    <div class="related">
      ${card({ icon: 'play', title: 'See it live', body: 'A 30-minute session on one of your own roles, with a real interview and its report.', href: '/contact/', cta: 'Request a demo' })}
      ${card({ icon: 'wallet', title: 'Check the price', body: 'Five plans in rupees, with the seats and interviews each one includes.', href: '/pricing/', cta: 'See pricing' })}
      ${card({ icon: 'scale', title: 'Read the fine print', body: 'What the AI scores, what it never does, and who makes the decision.', href: '/responsible-ai/', cta: 'Responsible AI' })}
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
  description: 'Answers about SenseHire: what the AI scores, who decides, integrity checks, candidate consent, AI models, security, deployment, integrations and pricing.',
  priority: 0.7,
  breadcrumbs: [{ name: 'Questions and answers', path: '/faq/' }],
  jsonLd: [faqJsonLd(allFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Questions and answers', path: '/faq/' }],
  eyebrow: 'Questions and answers',
  title: 'Straight answers, including the ones that are "not yet"',
  lead: 'If your question is not here, ask it in a demo. We would rather say "not yet" on a call than have you find out later.',
})}

<section class="section section--flush-top" aria-label="Questions by topic">
  <div class="container container--text">
    <nav class="faq-nav" aria-label="Topics">
      ${faqGroups.map((g) => `<a class="pill" href="#${g.id}">${g.title}</a>`)}
    </nav>
    ${faqGroups.map((group) => html`<div class="faq-group" id="${group.id}">
      <h2>${group.title}</h2>
      ${faqList(group.items)}
    </div>`)}
  </div>
</section>

${ctaBand({ id: 'cta-faq' })}
`,
};

const cxFaqs = pickFaqs(['candidates.needs', 'candidates.consent', 'candidates.practice', 'candidates.appeal', 'integrity.emotion']);

const journey = [
  ['An invitation, not a surprise', 'The candidate gets an e-mail with links to confirm interest, give consent and choose a time from the slots the hiring team has published.'],
  ['A system check before the day', 'Nine checks: connection speed, camera, microphone, speaker, background noise, display, browser, browser environment and face detection.'],
  ['Consent, purpose by purpose', 'Recording, AI-assisted evaluation, browser telemetry and identity photos are explained and agreed to separately. Biometric analysis and screen sharing are optional and off by default.'],
  ['A photo and an ID', 'The candidate takes a photo of themselves and of a government ID, so a reviewer can confirm the same person stayed on camera.'],
  ['The interview', 'A conversation with an on-screen interviewer. The candidate can read the transcript, hear a question again, slow the voice down, and open the code editor or whiteboard when asked.'],
  ['Afterwards', 'People review the report and make the decision. The candidate can see and withdraw consents, raise a privacy request, and appeal an integrity flag.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const candidateExperience = {
  path: '/candidate-experience/',
  title: 'Candidate Experience in an AI Interview',
  description: 'What candidates experience in a SenseHire AI interview: a system check, consent by purpose, an on-screen interviewer, practice, and appeals.',
  priority: 0.7,
  breadcrumbs: [{ name: 'Candidate experience', path: '/candidate-experience/' }],
  jsonLd: [faqJsonLd(cxFaqs)],
  render: () => html`
${pageHero({
  trail: [{ name: 'Candidate experience', path: '/candidate-experience/' }],
  eyebrow: 'Candidate experience',
  title: 'An interview a good candidate would choose to take',
  lead: 'Candidates judge your company by how it interviews. This is what they see, what they agree to, and what they can do if something goes wrong.',
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: 'cx_hero' })
    + button({ href: '/responsible-ai/', label: 'Responsible AI', size: 'lg', variant: 'secondary', track: 'cta_rai', trackLabel: 'cx_hero' }),
  media: shot('interview-room', { alt: 'What a candidate sees: the interviewer, a readable transcript, their own camera tile and simple controls.', mobile: 'interview-room-focus', eager: true, caption: 'What the candidate sees. Product screenshot with a scripted sample conversation.' }),
})}

<section class="section section--line" aria-labelledby="journey-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Step by step', title: 'From invitation to decision', id: 'journey-title' })}
    <ol class="steps steps--grid">
      ${journey.map(([title, text]) => `<li class="steps__item" data-reveal><h3 class="h4">${title}</h3><p>${text}</p></li>`)}
    </ol>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="control-title">
  <div class="container">
    <div class="split">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">In the room</p>
        <h2 id="control-title">Controls that put the candidate at ease</h2>
        <p>An interview is stressful enough without fighting the tool. Candidates control the things that help them answer well.</p>
        ${checklist([
          'A transcript that follows the conversation, so nothing is misheard',
          'A repeat-question button, and an automatic repeat when a question goes unanswered',
          'Speaking speed from 0.25× to 2×, and volume',
          'Microphone and camera switches in plain view',
          'Time left, shown throughout, with extensions where the hiring team allows',
        ])}
      </div>
      <div data-reveal>${shot('interview-transcript', { alt: 'Transcript panel with the interviewer\'s questions and the candidate\'s answers, time-stamped.', sizes: '(min-width: 960px) 420px, 80vw', class: 'shot--narrow' })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="more-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Beyond the interview', title: 'Tools candidates can use for themselves', id: 'more-title', lead: 'Guests, and candidates without an interview pending, can use these from their own account.' })}
    <div class="grid grid--4">
      ${card({ icon: 'repeat', title: 'Practice interviews', body: 'A practice round built from their own CV, in the same room, with a coaching report.' })}
      ${card({ icon: 'file-text', title: 'CV analysis', body: 'A review of their CV with strengths, gaps, missing sections and suggested rewrites.' })}
      ${card({ icon: 'book-open', title: 'Learning Studio', body: 'A tutor that works through a topic by chat, voice, code or whiteboard, from their own materials.' })}
      ${card({ icon: 'briefcase', title: 'Job board', body: 'Published jobs on a list and a map, with a profile-match indicator and interview requests.' })}
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="rights-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Candidate rights</p>
        <h2 id="rights-title">What a candidate can always do</h2>
        ${checklist([
          'See each consent they gave and withdraw it',
          'Ask for a copy of their data, or for it to be erased',
          'Appeal an integrity flag with their own explanation',
          'Know that a person, not the AI, makes the hiring decision',
        ])}
      </div>
      <div data-reveal>
        ${callout({ icon: 'scale', title: 'What the interview does not do', body: 'No emotion, sentiment or deception result is scored or shown to reviewers, and nothing in the product rejects a candidate automatically.' })}
        <div style="height:1rem"></div>
        ${callout({ icon: 'help-circle', title: 'If a candidate needs an alternative', body: 'There is no in-product accommodation workflow yet. Hiring teams should give candidates another route and say so in the invitation.' })}
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: 'What candidates ask', id: 'faq-title' })}
    ${faqList(cxFaqs)}
  </div>
</section>

${ctaBand({ id: 'cta-cx' })}
`,
};
