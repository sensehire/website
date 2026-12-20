// @ts-check
/**
 * Questions and answers, grouped. Every answer is written against the capability evidence in
 * project-docs/redesign/product-evidence.md; change an answer only with the product.
 * @typedef {{ id: string, q: string, a: string }} Faq
 */

/** @type {{ id: string, title: string, items: Faq[] }[]} */
export const faqGroups = [
  {
    id: 'product',
    title: 'Product',
    items: [
      { id: 'what', q: 'What is SenseHire?', a: 'SenseHire brings recruiting, structured AI interviews and workforce planning together. Teams choose questions for a role, review the answers and use the skills they find to plan future hiring.' },
      { id: 'industries', q: 'Which industries can use SenseHire?', a: 'You can build interviews for government and public services, banking, finance, education, manufacturing, retail, healthcare, telecommunications, insurance, hospitality, logistics, technology and other sectors. <a href="/industries/">Explore example questions by industry</a> or bring your own role and criteria.' },
      { id: 'presets', q: 'Can we use our own roles and questions?', a: 'Yes. Create a role and choose your own questions, sections and weights. Optional starting templates cover sales, customer support, finance and accounting, healthcare and nursing, operations and administration, hospitality and retail, and software engineering. Your team supplies the questions and checks the criteria for each job.' },
      { id: 'scenario', q: 'Does every interview include a coding test?', a: 'No. A voice interview can focus on work experience and situations the person might face. If the team enables the Scenario tab, candidates can organise an example into situation, task, action and result. Coding and whiteboard exercises are optional.' },
      { id: 'decides', q: 'Does the AI decide who gets hired?', a: 'No. A recruiter and a manager review the report. The hiring team records the final decision and gives a reason if it differs from the recommendation. An interview score alone cannot reject a candidate.' },
      { id: 'scores', q: 'What does the AI actually score?', a: 'The six areas are communication, technical depth, problem solving, collaboration, attention and engagement, and integrity. Templates set their weights. Technical and problem-solving scores can draw on expected answers, rubric criteria and hidden code tests. The report distinguishes graded answers from rule-based measures and flags gaps in the evidence.' },
      { id: 'questions', q: 'How are the questions chosen?', a: 'The interviewer draws questions from the template by difficulty. It can ask follow-ups based on the role, CV and conversation. Reviewers can see which questions were generated and why.' },
      { id: 'languages', q: 'Which languages are supported?', a: 'Recruiters can choose English, Hinglish (Hindi with English terms), Mandarin, Spanish or French for the spoken interview. The room controls and reports for hiring teams stay in English. Review transcripts and grading carefully, as equivalent scoring across languages has yet to be established.' },
      { id: 'rediscovery', q: 'Can we consider a previous candidate for a new role?', a: 'Yes. <a href="/platform/talent-intelligence/">Talent Rediscovery</a> compares the skills a candidate demonstrated in earlier interviews with the new requirements. Candidates must agree to be considered for other roles. Recruiters can review gaps and decide what to ask next.' },
      { id: 'integrations', q: 'Does it integrate with our ATS or HRIS?', a: 'SenseHire includes requisitions, candidate tracking and scheduling. It supports OpenID Connect sign-in, email notifications and file imports. Prebuilt ATS and HRIS connectors, external calendar sync and outbound webhooks are unavailable today. <a href="/contact/">Discuss your integration needs</a> before planning a rollout.' },
    ],
  },
  {
    id: 'candidates',
    title: 'Candidates',
    items: [
      { id: 'needs', q: 'What does a candidate need to take an interview?', a: 'Use a desktop browser with a webcam, microphone and speakers. For monitored interviews, have a government ID and a phone ready, close private windows and prepare to share your entire screen. If you cannot connect a phone as the side camera, you can continue and the reviewer will see a note.' },
      { id: 'consent', q: 'What do candidates consent to?', a: 'Monitored interviews require agreement to audio and video recording, AI evaluation, browser activity checks, identity photos, full-screen sharing and a phone side camera. Optional face analysis starts on and can be switched off. Co-browsing starts off. Candidates can withdraw consent in settings or contact the hiring team about alternatives.' },
      { id: 'practice', q: 'Can candidates practise first?', a: 'Eligible candidates and guests can practise with questions based on their CV and get a coaching report. Practice uses personal credits and is separate from a hiring assessment.' },
      { id: 'report', q: 'Which reports can candidates see?', a: 'When feedback is available, you can open your interview summary and download a PDF. It shows strengths and areas to improve. The hiring team’s detailed evaluation and review notes stay private. Your practice report is for you.' },
      { id: 'support', q: 'Where can I get help with my interview?', a: 'Open Help and Support in your account to search the guides, ask the AI assistant or write to support. For scheduling or an alternative interview arrangement, contact the team that invited you. <a href="/candidate-experience/#support">See support options</a>.' },
      { id: 'jobs', q: 'How do I use CV Analysis and the Public Job Board?', a: 'Sign in with an eligible candidate or guest account. CV Analysis uses personal credits and suggests improvements to your CV. On the Public Job Board, search published jobs by location, review your profile match and request an interview. The hiring team reviews the request.' },
      { id: 'appeal', q: 'Can a candidate contest an integrity flag?', a: 'Yes. A candidate can submit an appeal with an explanation. It goes to the reviewer and never changes a decision automatically.' },
    ],
  },
  {
    id: 'integrity',
    title: 'Integrity and fairness',
    items: [
      { id: 'fraud', q: 'How does interview fraud detection work?', a: 'Depending on the interview setup, checks can flag a change of speaker, a face mismatch or activity outside the interview window. Reviewers examine the available evidence and consider other explanations. A flag alone cannot prove fraud, and some incidents may go undetected. <a href="/platform/interview-integrity/">Explore the checks</a>.' },
      { id: 'checks', q: 'What does the integrity review check?', a: 'Checks can flag changes in face or voice, other devices, unexpected apps and browser activity. A monitored interview can retain screenshots when the candidate leaves the interview window and photos from the side camera. Reviewers see timestamps and available evidence.' },
      { id: 'flags-score', q: 'Do integrity flags affect the score?', a: 'Yes. Scored incidents can reduce both the integrity score and the overall result. A voice mismatch can exclude an answer from grading and limit the recommendation. Reviewers should examine the evidence and consider other explanations before acting. Candidates can appeal.' },
      { id: 'emotion', q: 'Do you analyse emotion or facial expressions?', a: 'Where enabled, hiring reports can show estimated expressions and an AI interpretation of the tone of answers. These estimates do not change the score or establish intent. Candidates can switch off optional face analysis. Identity and integrity checks are separate and can affect scores.' },
      { id: 'bias', q: 'Is the AI free of bias?', a: 'No system can guarantee that. We have no published independent bias audit. Use a consistent rubric, check individual answers and monitor outcomes across your hiring process. <a href="/responsible-ai/">Read about human oversight</a>.' },
    ],
  },
  {
    id: 'security',
    title: 'Security and deployment',
    items: [
      { id: 'models', q: 'Which AI models does SenseHire use?', a: 'SenseHire can run language, speech and search models alongside the platform. Its language model gateway can also use an approved OpenAI-compatible endpoint. Confirm which providers will process your data when you plan deployment.' },
      { id: 'certified', q: 'Is SenseHire SOC 2 or ISO 27001 certified?', a: 'We have no SOC 2 report or ISO 27001 certificate to share. Review our <a href="/security/">security and privacy controls</a> or send us your security questionnaire.' },
      { id: 'residency', q: 'Where is our data stored?', a: 'Each deployment uses one data region. Share your residency requirements so we can confirm the hosting location and configuration with you.' },
      { id: 'audit', q: 'Who can see the audit trail?', a: 'Hiring teams can review the recorded decision and the reason for an override. Access to platform audit logs is restricted to authorised operators. Candidates can review their consent choices and submit requests for access or erasure. <a href="/security/#audit">See audit and privacy controls</a>.' },
      { id: 'deletion', q: 'How are deletion and data-subject requests handled?', a: 'Privacy requests are part of the product. Access and erasure requests follow a tracked workflow with a legal-hold check, erasing a recording deletes its encryption key and all of its files, and an erasure certificate is issued. Candidates can raise requests themselves.' },
      { id: 'deployment', q: 'How is SenseHire deployed?', a: 'SenseHire runs as containerised services. Deployments are set up with your team, so hosting, data region, identity provider and network requirements are agreed before go-live.' },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing',
    items: [
      { id: 'priced', q: 'How is SenseHire priced?', a: '<a href="/pricing/">Organization plans</a> combine seats, interview scheduling and usage credits. Individual plans cover interview practice, CV analysis and Learning Studio. Select monthly or annual billing and check the GST details on the plan before signing up.' },
      { id: 'trial', q: 'Is there a free trial?', a: 'Yes. <a href="/contact/?interest=trial">Request a 14-day trial</a> for five seats with 1,000 credits and up to ten scheduled interviews of 30 minutes each. Usage draws on the credit balance.' },
      { id: 'pay-online', q: 'Can we pay online?', a: 'This website takes no payments. Select <a href="/contact/#sales">Connect us</a> to confirm billing options and arrange an organisation plan.' },
      { id: 'limits', q: 'What happens when we reach a plan limit?', a: 'At the seat limit you cannot invite another user. Interview scheduling has its own cap, and usage credits can run out earlier depending on interview length and the rounds you run. Check your usage before scheduling a large intake.' },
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
