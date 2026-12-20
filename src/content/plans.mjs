// @ts-check
/**
 * Saved public plans from /api/v1/public/plans/{organizations,individuals},
 * checked 2026-12-20. Amounts are GST-inclusive INR. Keep the service's
 * annual invoices including paise, independent of the rounded monthly display.
 */
export const GST_PERCENT = 18;
export const quarterHourCredits = 50;
export const creditRates = [
  `AI interviews ${quarterHourCredits} credits per started 15 min`,
  'Coding round 20 credits per interview',
  'Whiteboard round 10 credits per interview',
  'Advanced integrity review 10 credits per started 15 min',
  'CV analysis 2 credits per CV',
  'Learning Studio 20 credits per session',
  'WhatsApp and SMS outreach 1 credit per message',
  'Search, dashboards, reports, help Free',
];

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
    monthly: 499, yearly: 4990, credits: 500, minutes: 20,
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
    interviewsPerMonth: 10, minutes: 30, retentionDays: 5,
    highlights: [
      'Coding and whiteboard rounds',
      'Advanced integrity review',
      'Talent drives and Talent Map',
      'Choice of interviewer avatar',
    ],
    upgrade: 'Job board listing and interview requests, Email outreach and templates: Starter',
    cta: 'Request a free trial',
  },
  {
    id: 'starter', name: 'Starter',
    audience: 'For small teams starting out with AI interviews.',
    monthly: 7100, yearly: 71000.01, seats: 10, credits: 4000,
    interviewsPerMonth: 50, minutes: 45, retentionDays: 30,
    highlights: [
      'Coding and whiteboard rounds',
      'Job board listing with interview requests',
      'Email outreach and templates',
      'Reports in PDF and Excel',
    ],
    upgrade: 'Advanced integrity review, Interviewer avatar choice, Talent drives and 5 more: Growth',
    cta: 'Talk to sales',
  },
  {
    id: 'growth', name: 'Growth',
    audience: 'For growing teams that hire at volume.',
    monthly: 14400, yearly: 144000, seats: 100, credits: 10000,
    interviewsPerMonth: 200, minutes: 60, retentionDays: 90,
    featured: true,
    highlights: [
      'Everything in Starter',
      'Talent drives with batch scheduling',
      'Talent Map',
      'Advanced integrity review',
      'Interviewer avatar choice and your logo',
    ],
    cta: 'Talk to sales',
  },
  {
    id: 'business', name: 'Business',
    audience: 'For larger organizations that plan and scale hiring.',
    monthly: 32600, yearly: 326000.02, seats: 200, credits: 25000,
    interviewsPerMonth: 600, minutes: 60, retentionDays: 365,
    highlights: ['Everything in Growth', 'Workforce planning (GCC)'],
    cta: 'Talk to sales',
  },
  {
    id: 'enterprise', name: 'Enterprise',
    audience: 'For enterprises and GCCs, on contract terms.',
    monthly: null, yearly: null, seats: null, credits: null,
    interviewsPerMonth: null, minutes: null, retentionDays: null,
    highlights: ['Everything in Business', 'Committed credits at a volume rate'],
    cta: 'Connect us',
  },
].map(plan => {
  const trial = plan.id === 'trial';
  const seatLimit = plan.seats ? `${plan.seats} seats` : 'Unlimited seats';
  const interviewLimit = plan.interviewsPerMonth
    ? `Up to ${plan.interviewsPerMonth} interviews${trial ? '' : ' a month'}, ${plan.minutes} minutes each`
    : 'No monthly interview cap';
  const recordings = plan.retentionDays
    ? `Recordings kept for ${plan.retentionDays} days` : 'Recording retention set by contract';
  // Scheduling limits are independent of the number of interviews credits can fund.
  const creditTitle = plan.credits ? `${formatter.format(plan.credits)} credits` : 'Committed credits';
  const creditNote = plan.credits
    ? `${trial ? 'once' : 'a month'} · about ${Math.floor(plan.credits / (2 * quarterHourCredits))} half-hour interviews`
    : 'Committed annual pool, trued up each quarter';
  return {
    ...plan, seatLimit, interviewLimit, recordings, creditTitle, creditNote,
    features: [seatLimit, interviewLimit, ...plan.highlights, recordings,
      ...(plan.id === 'enterprise' ? ['Annual invoice with purchase order'] : [])],
  };
});
