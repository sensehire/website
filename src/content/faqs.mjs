// @ts-check
/**
 * Questions and answers, grouped. Every answer is written against the capability evidence in
 * project-docs/12-FEATURE-TRACEABILITY-MATRIX.md; change an answer only with the product.
 * @typedef {{ id: string, q: string, a: string }} Faq
 */

/** @type {{ id: string, title: string, items: Faq[] }[]} */
export const faqGroups = [
  {
    id: 'product',
    title: 'Product',
    items: [
      { id: 'what', q: 'What is SenseHire?', a: 'SenseHire is an AI interview and talent intelligence platform. An on-screen AI interviewer runs structured voice interviews with coding and whiteboard rounds, integrity checks look at who is answering, and reviewers receive a scored report with the evidence behind it. The same platform manages candidates and requisitions, maps where talent is, and supports workforce planning for Global Capability Centers.' },
      { id: 'decides', q: 'Does the AI decide who gets hired?', a: 'No. The evaluation produces a score and a recommendation as decision support. A recruiter review, a manager review and a final decision are each recorded by a person, and a decision that differs from the AI recommendation is stored with the reviewer\'s reason. There is no automatic rejection anywhere in the product.' },
      { id: 'scores', q: 'What does the AI actually score?', a: 'Each interview is scored on six competencies whose weights your template can adjust: communication, technical depth, problem solving, collaboration, attention and engagement, and integrity. Technical depth and problem solving are graded answer by answer against the expected answers and rubrics in your question bank, with the supporting words highlighted. Coding rounds add the pass rate of hidden test cases. The other competencies come from rule-based measures of the conversation, and the report states which method produced each score.' },
      { id: 'questions', q: 'How are the questions chosen?', a: 'An interview starts from the question deck in your template, sampled by difficulty. When an answer needs probing, or the deck is used up, the interviewer writes follow-up questions from the role, the level, the CV and the conversation so far. The report shows which questions came from your deck and which were generated, with the reason each follow-up was asked.' },
      { id: 'languages', q: 'Which languages are supported?', a: 'Interviews are conducted and evaluated in English. A Hindi interface and Hindi voices exist in the product and are still being validated for graded interviews. Tell us if you need another language.' },
      { id: 'integrations', q: 'Does it integrate with our ATS or HRIS?', a: 'Not through pre-built connectors today. SenseHire has its own requisition, candidate and scheduling modules, REST APIs documented with OpenAPI, sign-in through OpenID Connect, e-mail notifications, and CSV or Excel import. ATS and HRIS connectors, calendar sync and outbound webhooks are on the roadmap. If an integration is a requirement, raise it in the demo and we will tell you plainly where it stands.' },
    ],
  },
  {
    id: 'candidates',
    title: 'Candidates',
    items: [
      { id: 'needs', q: 'What does a candidate need to take an interview?', a: 'A current desktop browser, a camera and a microphone. Nothing is installed. Before the interview a system check tests nine things, including connection speed, camera, microphone, speaker, background noise and face detection.' },
      { id: 'consent', q: 'What do candidates consent to?', a: 'Before the interview starts, candidates are asked to consent to recording, AI-assisted evaluation, browser telemetry and identity photos. Biometric face analysis and screen sharing are separate, optional and off by default. Consent is recorded per purpose and can be withdrawn later from the candidate\'s settings.' },
      { id: 'practice', q: 'Can candidates practise first?', a: 'Yes. Candidates and guests can run practice interviews built from their own CV in the same interview room and receive a coaching report. Practice interviews are kept separate from graded ones.' },
      { id: 'appeal', q: 'Can a candidate contest an integrity flag?', a: 'Yes. A candidate can submit an appeal with an explanation. It goes to the reviewer and never changes a decision automatically.' },
    ],
  },
  {
    id: 'integrity',
    title: 'Integrity and fairness',
    items: [
      { id: 'checks', q: 'What does the integrity review check?', a: 'During an interview the product can record: a face that does not match the start photo, more than one face, no face, looking away, a phone, notes or a second device in view, a covered camera, a different or additional voice, a voice with no lip movement, tab switches, loss of focus, a second monitor and suspicious keyboard shortcuts. Each incident is stored with its time and, where one was taken, a still.' },
      { id: 'flags-score', q: 'Do integrity flags affect the score?', a: 'Yes, and the report shows how. Integrity is one of the six competencies. Each recorded incident takes points off the integrity score, low-severity incidents fewer than others, and a low integrity score reduces the overall score. An answer that could not be verified as the candidate\'s own voice is withheld from scoring and caps the recommendation. Every incident is listed with its evidence for a reviewer to adjudicate, and the product tells reviewers not to take adverse action on signals alone.' },
      { id: 'emotion', q: 'Do you analyse emotion or facial expressions?', a: 'Emotion, sentiment and deception are not scored and are not shown to reviewers; reports mark such signals "not measured". Face tracking is used for integrity checks such as face presence and where the candidate is looking. If a candidate opts in to the optional biometric analysis, the browser can also estimate expression-based signals during the interview; they do not affect the score. Server-side face analytics were retired by an architecture decision.' },
      { id: 'bias', q: 'Is the AI free of bias?', a: 'We do not claim that, and you should be wary of anyone who does. What the product does: every candidate for a role gets the same template and rubric, graded scores cite the words they rest on, reviewers must give a reason to override a recommendation, and an adverse-impact monitor (the four-fifths rule) is built in, although it needs demographic data that the product does not collect today. No independent bias audit has been published yet.' },
    ],
  },
  {
    id: 'security',
    title: 'Security and deployment',
    items: [
      { id: 'models', q: 'Which AI models does SenseHire use?', a: 'Every AI call goes through SenseHire\'s own gateway. It runs open-weight models hosted alongside the platform for language, speech recognition, speech and search, and can use any OpenAI-compatible endpoint you approve. Candidate data does not have to be sent to a third-party AI provider.' },
      { id: 'certified', q: 'Is SenseHire SOC 2 or ISO 27001 certified?', a: 'Not yet. SenseHire does not hold SOC 2 or ISO 27001 certification today. The <a href="/security/">Security and Privacy</a> page lists the controls that exist in the product, and we will work through your security questionnaire with you.' },
      { id: 'residency', q: 'Where is our data stored?', a: 'Each deployment serves one data region, and every organisation is tagged to its region. Tell us where your data must stay and we will scope the deployment with you.' },
      { id: 'deletion', q: 'How are deletion and data-subject requests handled?', a: 'Privacy requests are part of the product. Access and erasure requests follow a tracked workflow with a legal-hold check, erasing a recording deletes its encryption key and all of its files, and an erasure certificate is issued. Candidates can raise requests themselves.' },
      { id: 'deployment', q: 'How is SenseHire deployed?', a: 'SenseHire runs as containerised services. Deployments are set up with your team, so hosting, data region, identity provider and network requirements are agreed before go-live.' },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing',
    items: [
      { id: 'priced', q: 'How is SenseHire priced?', a: 'By plan, in Indian rupees, billed monthly or annually. Each plan includes a number of seats and interviews a month; the <a href="/pricing/">pricing page</a> lists them. Annual billing costs ten months instead of twelve. Prices exclude 18% GST.' },
      { id: 'trial', q: 'Is there a free trial?', a: 'Yes: 14 days, 3 seats and up to 10 interviews of 30 minutes each. Trials are opened by our team, not by self-service sign-up, so <a href="/contact/?interest=trial">request one</a> and we will set it up.' },
      { id: 'pay-online', q: 'Can we pay online?', a: 'Not yet. Plans are activated by our team against an order, and Enterprise is invoiced annually against a purchase order. Online payment is planned.' },
      { id: 'limits', q: 'What happens when we reach a plan limit?', a: 'Seats and monthly interviews are enforced. When a limit is reached, new invitations or new interviews are refused with a clear message until the plan changes or the month rolls over.' },
    ],
  },
];

/** Pick FAQs by "group.id" key, in the order given. @param {string[]} keys @returns {Faq[]} */
export function pickFaqs(keys) {
  return keys.map((key) => {
    const [groupId, id] = key.split('.');
    const item = faqGroups.find((g) => g.id === groupId)?.items.find((i) => i.id === id);
    if (!item) throw new Error(`Unknown FAQ: ${key}`);
    return item;
  });
}
