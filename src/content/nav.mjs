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
          { title: 'AI Interviews', desc: 'Structured voice interviews with an on-screen interviewer', href: '/platform/ai-interviews/', icon: 'mic' },
          { title: 'Coding and Whiteboard', desc: 'Run code against hidden tests and sketch designs, in the same session', href: '/platform/technical-assessments/', icon: 'code' },
          { title: 'Interview Integrity', desc: 'Identity, voice and environment checks, each with evidence', href: '/platform/interview-integrity/', icon: 'scan-face' },
          { title: 'Evaluation Reports', desc: 'Rubric scores with cited answers, decided by a reviewer', href: '/platform/evaluation-reports/', icon: 'clipboard-check' },
        ],
      },
      {
        id: 'hire',
        label: 'Source and hire',
        links: [
          { title: 'Candidate Management', desc: 'CV parsing, requisitions, shortlists, drives and outreach', href: '/platform/candidate-management/', icon: 'users' },
          { title: 'Talent Intelligence', desc: 'A map of where skills are, and who fits each role', href: '/platform/talent-intelligence/', icon: 'map' },
          { title: 'Analytics and Reporting', desc: 'Role dashboards and an assistant that answers in numbers', href: '/platform/analytics/', icon: 'bar-chart' },
        ],
      },
      {
        id: 'plan',
        label: 'Plan and govern',
        links: [
          { title: 'Workforce Intelligence', desc: 'Skills, gaps and build, buy or transfer decisions', href: '/platform/workforce-intelligence/', icon: 'network' },
          { title: 'Administration and Privacy', desc: 'Roles, audit trail, consent and data requests', href: '/platform/administration/', icon: 'settings' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Overview',
      title: 'One platform, from requisition to workforce plan',
      text: 'See how interviewing, hiring and planning share the same candidates, skills and audit trail.',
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
          { title: 'Enterprise Talent Acquisition', desc: 'Consistent first-round interviews across every requisition', href: '/solutions/enterprise-hiring/', icon: 'building' },
          { title: 'Global Capability Centers', desc: 'Plan the centre, find the city, hire against the gap', href: '/solutions/gcc/', icon: 'globe' },
          { title: 'Technology Hiring', desc: 'Voice, code and system design assessed in one sitting', href: '/solutions/technology-hiring/', icon: 'cpu' },
        ],
      },
      {
        id: 'programmes',
        label: 'By programme',
        links: [
          { title: 'High-Volume and Campus Drives', desc: 'Interview a whole intake in scheduled waves', href: '/solutions/high-volume-hiring/', icon: 'graduation-cap' },
          { title: 'Candidate Experience', desc: 'What candidates see, consent to and can practise', href: '/candidate-experience/', icon: 'user-check' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Estimate',
      title: 'How many interviewer hours would this return?',
      text: 'A calculator with every assumption visible and editable. Estimates, not promises.',
      href: '/roi-calculator/',
      cta: 'Open the ROI calculator',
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
          { title: 'Security and Privacy', desc: 'How data is isolated, encrypted, audited and erased', href: '/security/', icon: 'shield-check' },
          { title: 'Responsible AI', desc: 'What the AI scores, what it never does, and who decides', href: '/responsible-ai/', icon: 'scale' },
        ],
      },
      {
        id: 'resources',
        label: 'Resources',
        links: [
          { title: 'Product Tour', desc: 'Walk through the product with sample data', href: '/tour/', icon: 'play' },
          { title: 'Questions and Answers', desc: 'Capabilities, deployment, data and pricing', href: '/faq/', icon: 'help-circle' },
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
      { title: 'Coding and Whiteboard', href: '/platform/technical-assessments/' },
      { title: 'Interview Integrity', href: '/platform/interview-integrity/' },
      { title: 'Evaluation Reports', href: '/platform/evaluation-reports/' },
      { title: 'Candidate Management', href: '/platform/candidate-management/' },
      { title: 'Talent Intelligence', href: '/platform/talent-intelligence/' },
      { title: 'Workforce Intelligence', href: '/platform/workforce-intelligence/' },
      { title: 'Analytics and Reporting', href: '/platform/analytics/' },
      { title: 'Administration and Privacy', href: '/platform/administration/' },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    links: [
      { title: 'Enterprise Talent Acquisition', href: '/solutions/enterprise-hiring/' },
      { title: 'Global Capability Centers', href: '/solutions/gcc/' },
      { title: 'Technology Hiring', href: '/solutions/technology-hiring/' },
      { title: 'High-Volume and Campus Drives', href: '/solutions/high-volume-hiring/' },
      { title: 'Candidate Experience', href: '/candidate-experience/' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    links: [
      { title: 'Product tour', href: '/tour/' },
      { title: 'ROI calculator', href: '/roi-calculator/' },
      { title: 'Pricing', href: '/pricing/' },
      { title: 'Questions and answers', href: '/faq/' },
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
      { title: 'Contact sales', href: '/contact/#sales' },
    ],
  },
];

export const legalNav = [
  { title: 'Privacy', href: '/legal/privacy/' },
  { title: 'Terms', href: '/legal/terms/' },
];
