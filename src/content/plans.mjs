// @ts-check
/**
 * Saved public plans from /api/v1/public/plans/{organizations,individuals}:
 * catalogue v16 of 2026-12-30, line by line as the service words them. Amounts
 * are GST-inclusive INR. Keep the service's annual invoices including paise,
 * independent of the rounded monthly display.
 */
export const GST_PERCENT = 18;
export const quarterHourCredits = 50;
export const creditRates = [
  `AI Interviews ${quarterHourCredits} credits per started 15 min`,
  'Coding round 20 credits per interview',
  'Whiteboard round 10 credits per interview',
  'Advanced integrity review 10 credits per started 15 min',
  'CV Analysis 2 credits per CV',
  'Learning Studio 20 credits per session',
  'Assessment Hub 25 credits per Assessment',
  'Search, dashboards, reports, help Free',
];

/**
 * Lines of the plan catalogue that the application does not offer yet. The cards keep the wording of the service and
 * say so beside it, also when the current plans are loaded (scripts/08-pricing.js). Remove a line when it goes live.
 */
export const notYetAvailable = ['WhatsApp and SMS outreach', 'Audit Export'];

const formatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });

/** @param {number} amount */
export function inr(amount) {
  return `₹${formatter.format(amount)}`;
}

export const individualPlans = [
  {
    id: 'free', name: 'Free', audience: "Try SenseHire's practice tools on your own.",
    monthly: 0, yearly: 0, credits: 100, minutes: 5,
  },
  {
    id: 'plus', name: 'Plus', audience: 'Regular practice while you look for a role.',
    monthly: 199, yearly: 1990, credits: 200, minutes: 10,
  },
  {
    id: 'pro', name: 'Pro', audience: 'Everything you need to prepare seriously.',
    monthly: 499, yearly: 4990, credits: 500, minutes: 15,
  },
].map(plan => ({
  ...plan,
  creditTitle: `${plan.credits} credits`,
  creditNote: plan.monthly ? 'Per month' : 'One-time grant',
  features: [
    `Interviews up to ${plan.minutes} minutes`,
    `Learning Studio up to ${plan.minutes} minutes per session`,
    'Shared credits for interviews, CV analysis and Learning Studio',
    ...(plan.monthly ? ['Talent Passport'] : []),
  ],
}));

export const plans = [
  {
    id: 'trial', name: 'Trial',
    audience: 'Try SenseHire on your own roles for 14 days.',
    monthly: 0, yearly: 0, seats: 5, credits: 1000,
    interviewsPerMonth: 10, minutes: 30,
    highlights: [
      'AI Interviews',
      'Coding round',
      'Whiteboard round',
      'Advanced integrity review',
      'Interviewer Avatar choice',
      'Recording Retention · 7 days',
      'CV Analysis · Up to 10 CVs',
      'Learning Studio · Up to 5 sessions · 5 min each',
      'Talent Drives',
      'Talent Map',
      'Reports · 10 max',
    ],
    upgrade: 'Job Board listing and interview requests, Outreach and templates, Assessment Hub: Starter',
    cta: 'Request a free trial',
  },
  {
    id: 'starter', name: 'Starter',
    audience: 'For small teams starting out with AI interviews.',
    monthly: 7100, yearly: 71000.01, seats: 10, credits: 4000,
    interviewsPerMonth: 40, minutes: 45,
    highlights: [
      'AI Interviews',
      'Coding round',
      'Whiteboard round',
      'Recording Retention · 30 days',
      'CV Analysis · Up to 500 CVs a month',
      'Learning Studio · Up to 50 sessions a month · 10 min each',
      'Job Board listing and interview requests',
      'Outreach and templates',
      'Reports · 200 max',
      'Assessment Hub · Up to 50 assessments a month',
    ],
    upgrade: 'Advanced integrity review, Interviewer Avatar choice, Talent Drives and 5 more: Growth',
    cta: 'Sign in to get started',
  },
  {
    id: 'growth', name: 'Growth',
    audience: 'For growing teams that hire at volume.',
    monthly: 14400, yearly: 144000, seats: 50, credits: 10000,
    interviewsPerMonth: 100, minutes: 60,
    featured: true,
    highlights: [
      'Everything in Starter',
      'Advanced integrity review',
      'Interviewer Avatar choice',
      'Recording Retention · 90 days',
      'CV Analysis · Up to 1,000 CVs a month',
      'Learning Studio · Up to 200 sessions a month · 15 min each',
      'Talent Drives',
      'Talent Map',
      'Reports · 1000 max',
      'Workforce Planning (GCC)',
      'Custom Branding · Logo on job board',
      'WhatsApp and SMS outreach',
      'Audit Export',
      'Assessment Hub · Up to 200 assessments a month',
      '25% of unused credits carry over',
    ],
    cta: 'Sign in to get started',
  },
  {
    id: 'business', name: 'Business',
    audience: 'For larger organizations that plan and scale hiring.',
    monthly: 32600, yearly: 326000.02, seats: 100, credits: 25000,
    interviewsPerMonth: 250, minutes: 60,
    highlights: [
      'Everything in Growth',
      'Recording Retention · 365 days',
      'CV Analysis · Up to 3,000 CVs a month',
      'Learning Studio · Up to 500 sessions a month · 30 min each',
      'Reports · 2000 max',
      'Assessment Hub · Up to 500 assessments a month',
      '50% of unused credits carry over',
    ],
    cta: 'Sign in to get started',
  },
  {
    id: 'enterprise', name: 'Enterprise',
    audience: 'For enterprises and GCCs, on contract terms.',
    monthly: null, yearly: null, seats: null, credits: null,
    interviewsPerMonth: null, minutes: 60,
    highlights: [
      'Everything in Business',
      'Recording Retention · Set by contract',
      'CV Analysis · No monthly cap',
      'Learning Studio · No monthly cap',
      'Reports · No limit',
      'Assessment Hub · No limit',
      'Committed credits at a volume rate',
      'Annual invoice with purchase order',
    ],
    cta: 'Connect us',
  },
].map(plan => {
  const trial = plan.id === 'trial';
  const seatLimit = plan.seats ? `${plan.seats} seats` : 'Unlimited seats';
  const interviewLimit = `${plan.interviewsPerMonth
    ? `Up to ${plan.interviewsPerMonth} interviews${trial ? '' : ' a month'}` : 'No monthly interview cap'}, ${plan.minutes} minutes each`;
  const recordings = plan.highlights.find(line => line.startsWith('Recording Retention'));
  const assessments = plan.highlights.find(line => line.startsWith('Assessment Hub ·'))?.split(' · ')[1] ?? 'Not included';
  // Scheduling limits are independent of the number of interviews credits can fund.
  const creditTitle = plan.credits ? `${formatter.format(plan.credits)} credits` : 'Committed credits';
  const creditNote = plan.credits
    ? `${trial ? 'once' : 'a month'} · about ${Math.floor(plan.credits / (2 * quarterHourCredits))} half-hour interviews`
    : 'Committed annual pool, trued up each quarter';
  return {
    ...plan, seatLimit, interviewLimit, recordings, assessments, creditTitle, creditNote,
    features: [seatLimit, interviewLimit, ...plan.highlights],
  };
});
