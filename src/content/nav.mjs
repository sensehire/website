// @ts-check
/**
 * Navigation: one source for the header mega menus, the mobile drawer and the footer.
 * Every href must be a page in src/pages/index.mjs (tools/check-site.mjs verifies this).
 */

/**
 * @typedef {{ title: string, desc: string, href: string, icon: string }} NavLink
 * @typedef {{ id: string, label: string, links: NavLink[] }} NavGroup
 * @typedef {{ eyebrow: string, title: string, text: string, href: string, cta: string }} NavFeature
 * @typedef {{ id: string, label: string, href?: string, groups?: NavGroup[], feature?: NavFeature }} NavItem
 */

/** @type {NavItem[]} */
export const nav = [
  {
    id: 'platform',
    label: 'Platform',
    groups: [
      {
        id: 'interview',
        label: 'Interview and assess',
        links: [
          { title: 'AI Interviews', desc: 'Structured voice interviews and workplace scenarios', href: '/platform/ai-interviews/', icon: 'mic' },
          { title: 'Assessment Hub', desc: 'Skills tests your reviewers score with clear rules', href: '/platform/assessment-hub/', icon: 'list-checks' },
          { title: 'Interview Integrity', desc: 'Fraud detection with identity, voice and screen checks', href: '/platform/interview-integrity/', icon: 'scan-face' },
          { title: 'Evaluation Reports', desc: 'Check scores against the answers behind them', href: '/platform/evaluation-reports/', icon: 'clipboard-check' },
          { title: 'Coding and Whiteboard', desc: 'Optional exercises for technical roles', href: '/platform/technical-assessments/', icon: 'code' },
        ],
      },
      {
        id: 'hire',
        label: 'Source and hire',
        links: [
          { title: 'Candidate Management', desc: 'Talent Hub, engagement queue and the job board', href: '/platform/candidate-management/', icon: 'users' },
          { title: 'Talent Intelligence', desc: 'Talent Map, skills and past interviews', href: '/platform/talent-intelligence/', icon: 'map' },
          { title: 'Analytics and Reporting', desc: 'Dashboards, hiring reports and an assistant', href: '/platform/analytics/', icon: 'bar-chart' },
        ],
      },
      {
        id: 'plan',
        label: 'Plan and govern',
        links: [
          { title: 'Workforce Intelligence', desc: 'Plan seats, close skill gaps and compare cities', href: '/platform/workforce-intelligence/', icon: 'network' },
          { title: 'Integrations', desc: 'Greenhouse, Keka, job boards and file imports', href: '/platform/integrations/', icon: 'plug' },
          { title: 'Administration and Privacy', desc: 'Roles, audit trail, consent and data requests', href: '/platform/administration/', icon: 'settings' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Overview',
      title: 'From a skills gap to a hire',
      text: 'Follow a role through planning, shortlisting, assessment and review.',
      href: '/platform/',
      cta: 'Platform overview',
    },
  },
  {
    id: 'solutions',
    label: 'Solutions',
    groups: [
      {
        id: 'teams',
        label: 'By team',
        links: [
          { title: 'Enterprise Talent Acquisition', desc: 'Give first rounds one standard across teams', href: '/solutions/enterprise-hiring/', icon: 'building' },
          { title: 'Global Capability Centers', desc: 'Plan each center seat by seat', href: '/solutions/gcc/', icon: 'globe' },
          { title: 'Technology Hiring', desc: 'Assess code and system design together', href: '/solutions/technology-hiring/', icon: 'cpu' },
          { title: 'Small Teams', desc: 'Run a first round without booking a panel', href: '/solutions/small-teams/', icon: 'users' },
          { title: 'Recruitment Agencies', desc: 'Revisit past interviews for a new brief', href: '/solutions/recruitment-agencies/', icon: 'briefcase' },
        ],
      },
      {
        id: 'programs',
        label: 'By program',
        links: [
          { title: 'High-Volume and Campus Drives', desc: 'Assess a whole intake and track the results', href: '/solutions/high-volume-hiring/', icon: 'graduation-cap' },
          { title: 'Candidate Experience', desc: 'What candidates see, consent to and can practice', href: '/candidate-experience/', icon: 'user-check' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Industries',
      title: 'What would you ask?',
      text: 'Try questions for a teacher, a branch officer, a production planner and more.',
      href: '/industries/',
      cta: 'Explore industry examples',
    },
  },
  {
    id: 'industries', label: 'Industries', href: '/industries/',
  },
  {
    id: 'resources',
    label: 'Resources',
    groups: [
      {
        id: 'guides',
        label: 'Explore',
        links: [
          { title: 'Product Tour', desc: 'Follow an interview into review, or watch a video', href: '/tour/', icon: 'play' },
          { title: 'Sample Report', desc: 'Inspect the evidence behind an answer', href: '/tour/#evidence', icon: 'file-text' },
          { title: 'ROI Calculator', desc: 'Estimate time and cost from your inputs', href: '/roi-calculator/', icon: 'line-chart' },
        ],
      },
      {
        id: 'help',
        label: 'Help',
        links: [
          { title: 'Candidate Experience', desc: 'CV Analysis, jobs, practice and reports', href: '/candidate-experience/', icon: 'user-check' },
          { title: 'Help and Support', desc: 'Get help with access, interview setup or a flag', href: '/candidate-experience/#support', icon: 'help-circle' },
          { title: 'FAQs', desc: 'Product, data and pricing questions', href: '/faq/', icon: 'help-circle' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Get started',
      title: 'Try your own questions',
      text: 'Request a 14-day trial for your hiring team.',
      href: '/contact/?interest=trial',
      cta: 'Request a free trial',
    },
  },
  { id: 'pricing', label: 'Pricing', href: '/pricing/' },
  {
    id: 'trust',
    label: 'Trust',
    groups: [
      {
        id: 'trust',
        label: 'Trust',
        links: [
          { title: 'Fraud Detection', desc: 'Investigate identity, voice and device flags', href: '/platform/interview-integrity/', icon: 'scan-face' },
          { title: 'Security and Privacy', desc: 'Access controls, consent, audit trails and erasure', href: '/security/', icon: 'shield-check' },
          { title: 'Responsible AI', desc: 'What the AI scores, what it never does, and who decides', href: '/responsible-ai/', icon: 'scale' },
        ],
      },
      {
        id: 'company',
        label: 'Company',
        links: [
          { title: 'About SenseHire', desc: 'Why we built it and the principles we hold to', href: '/company/', icon: 'compass' },
          { title: 'Contact', desc: 'Request a demo or talk to sales', href: '/contact/', icon: 'mail' },
        ],
      },
    ],
  },
];

/** @type {{ id: string, label: string, links: { title: string, href: string }[] }[]} */
export const footerNav = [
  {
    id: 'platform',
    label: 'Platform',
    links: [
      { title: 'Platform overview', href: '/platform/' },
      { title: 'AI Interviews', href: '/platform/ai-interviews/' },
      { title: 'Assessment Hub', href: '/platform/assessment-hub/' },
      { title: 'Coding and Whiteboard', href: '/platform/technical-assessments/' },
      { title: 'Interview Integrity', href: '/platform/interview-integrity/' },
      { title: 'Evaluation Reports', href: '/platform/evaluation-reports/' },
      { title: 'Candidate Management', href: '/platform/candidate-management/' },
      { title: 'Talent Intelligence', href: '/platform/talent-intelligence/' },
      { title: 'Workforce Intelligence', href: '/platform/workforce-intelligence/' },
      { title: 'Analytics and Reporting', href: '/platform/analytics/' },
      { title: 'Integrations', href: '/platform/integrations/' },
      { title: 'Administration and Privacy', href: '/platform/administration/' },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    links: [
      { title: 'Hiring by industry', href: '/industries/' },
      { title: 'Enterprise Talent Acquisition', href: '/solutions/enterprise-hiring/' },
      { title: 'Global Capability Centers', href: '/solutions/gcc/' },
      { title: 'Technology Hiring', href: '/solutions/technology-hiring/' },
      { title: 'Small Teams', href: '/solutions/small-teams/' },
      { title: 'Recruitment Agencies', href: '/solutions/recruitment-agencies/' },
      { title: 'High-Volume and Campus Drives', href: '/solutions/high-volume-hiring/' },
      { title: 'Candidate Experience', href: '/candidate-experience/' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    links: [
      { title: 'Product tour', href: '/tour/' },
      { title: 'Short videos', href: '/tour/#videos' },
      { title: 'ROI calculator', href: '/roi-calculator/' },
      { title: 'Pricing', href: '/pricing/' },
      { title: 'Questions and answers', href: '/faq/' },
      { title: 'Help and Support', href: '/candidate-experience/#support' },
      { title: 'Candidate reports', href: '/candidate-experience/#rights' },
      { title: 'Fraud detection', href: '/platform/interview-integrity/' },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    links: [
      { title: 'About SenseHire', href: '/company/' },
      { title: 'Security and Privacy', href: '/security/' },
      { title: 'Responsible AI', href: '/responsible-ai/' },
      { title: 'Request a demo', href: '/contact/' },
      { title: 'Connect us', href: '/contact/#sales' },
    ],
  },
];

export const legalNav = [
  { title: 'Privacy', href: '/legal/privacy/' },
  { title: 'Terms', href: '/legal/terms/' },
];
