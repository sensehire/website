// @ts-check
/**
 * Short product videos. Each one is adapted from a narrated video of Help & Support → Knowledge Base → Videos and shows
 * the application with invented data (tools/product-shots/video). The transcript is the narration, word for word.
 * Files: src/static/assets/video/<slug>.mp4 and .vtt; first picture: <poster> in images.json.
 *
 * @typedef {{ id: string, slug: string, poster: string, title: string, audience: string, description: string, seconds: number, published: string, transcript: string[] }} Video
 */

/** @type {Video[]} */
export const videos = [
  {
    id: 'get-started', slug: 'get-started-with-sensehire', poster: 'video-get-started',
    title: 'Get started with SenseHire', audience: 'For hiring teams', seconds: 76, published: '2026-12-31',
    description: 'From an open role to a hiring decision: find candidates, interview with structure, check the evidence and plan ahead.',
    transcript: [
      'Welcome to SenseHire. In just over a minute, see what it does, and who uses it.',
      'Create a Requirement for the role, then search your candidates in Talent Hub. Each result shows how well the person matches, and why.',
      'SenseHire runs structured first-round interviews with an AI interviewer. Candidates answer aloud in their browser. They can write code or draw when the role needs it.',
      'Your reviewers get an evaluation report with the evidence behind every score.',
      'Every AI result is decision support. SenseHire never rejects anyone automatically: a hiring manager records the final decision.',
      'It also includes a Talent Map, Talent Drives for hiring events, a GCC workspace for capability center planning, and analytics.',
      'Enterprise Admins set up and govern your organization: users, talent sources, billing, reports and planning.',
      'Managers and Recruiters run day-to-day hiring.',
      'Candidates take the interviews they are invited to. Guests browse jobs, check their CV and practice interviewing.',
      'To see it with a role of your own, book a demo, or request a free trial.',
    ],
  },
  {
    id: 'read-a-report', slug: 'read-an-interview-report', poster: 'video-read-a-report',
    title: 'How to read an interview report', audience: 'For reviewers', seconds: 75, published: '2026-12-31',
    description: 'Start with the recommendation, check the evidence, weigh integrity signals in context and record your decision.',
    transcript: [
      'Here is how to read a SenseHire interview report, and record your decision.',
      'The report starts with a recommendation. It is decision support: a recruiter and a hiring manager make the decision. The overall score is the weighted average of the competency scores, adjusted by the integrity score. What stood out and What to probe name the question each point comes from.',
      'In Question by question, read each graded answer instead of taking the number on trust. The highlighted words are the candidate\'s own words that the grade rests on. See what was missing from the answer. If a grade looks wrong, for example because a term was misheard, read the full answer and listen to the recording.',
      'An integrity signal shows that something was observed, not why. A person decides what it means.',
      'At the end of the Final Evaluation Report, the recruiter chooses Approve or Reject and adds notes. The manager chooses Approve, Hold or Reject. Then the manager locks the final decision. Hold and Reject need a reason, and so does a decision that differs from the AI recommendation.',
      'Read the evidence first. The decision stays with your team.',
    ],
  },
  {
    id: 'your-interview', slug: 'your-sensehire-interview', poster: 'video-your-interview',
    title: 'Your SenseHire interview', audience: 'For candidates', seconds: 83, published: '2026-12-31',
    description: 'What to prepare, how to answer, what your report shows, and who makes the hiring decision.',
    transcript: [
      'Invited to a SenseHire interview? Here is what to prepare, and what to expect.',
      'You need a laptop or desktop with a camera, a microphone and speakers. The room asks you to take off earbuds or headphones. Keep your phone nearby. It becomes the side camera, so find a stand or a steady place for it behind you. Choose a quiet, well-lit room, use one screen, and keep your government photo ID ready.',
      'Join about 10 minutes early, because a few setup steps come before the first question. Read each consent item. If you cannot agree to a required one, switch it off and use the link to request an alternative.',
      'Answer aloud after the interviewer finishes the question. A long answer is not cut off while you keep talking. To hear the question again, click Repeat. If you are quiet for a while, the question is repeated, up to two times. Then the interviewer keeps waiting for you.',
      'When your evaluation is ready, click View Feedback on your Dashboard to open your report. It shows your overall score, a score for each competency, and your strengths and areas for improvement. The report is not the hiring decision. People at the hiring organization make it.',
      'For an accommodation or a different language, contact your recruiter as early as you can. There is no penalty for asking.',
    ],
  },
];

/** @param {string} id @returns {Video} */
export function videoById(id) {
  const found = videos.find((v) => v.id === id);
  if (!found) throw new Error(`Unknown video: ${id}`);
  return found;
}
