// @ts-check
/**
 * Commercial plans.
 *
 * Source: the plan catalogue published in the product (billing-service `GET /billing/plans`,
 * catalogue version 4, read on 2026-11-28). Prices are in Indian rupees before 18% GST.
 * Change a price or limit here and every page that shows plans follows on the next build.
 *
 * Seats and interviews a month are enforced by the product. Interview length is a plan
 * term shown as the catalogue states it. Per-plan recording retention is in the catalogue
 * but is NOT published here: the product keeps recordings for one deployment-wide period,
 * so a per-plan promise would not match what happens to the data. Catalogue rows for
 * capabilities that are not delivered yet (WhatsApp/SMS outreach, audit export, API keys
 * and webhooks) and the credit mechanics are deliberately left out of the public pages.
 */

export const GST_PERCENT = 18;

/**
 * @typedef {object} Plan
 * @property {string} id
 * @property {string} name
 * @property {string} audience
 * @property {number | null} monthly      Price per month in INR, or null for contract pricing.
 * @property {number | null} yearly       Price per year in INR.
 * @property {string} seats
 * @property {number | null} interviewsPerMonth
 * @property {string} interviewLength
 * @property {string} retention    Catalogue value, kept for reference. NOT shown on the site (see the note above).
 * @property {boolean} [featured]
 * @property {string[]} highlights
 * @property {{ label: string, interest: string }} cta
 */

/** @type {Plan[]} */
export const plans = [
  {
    id: 'trial',
    name: 'Trial',
    audience: 'Try SenseHire on your own roles for 14 days.',
    monthly: 0,
    yearly: null,
    seats: '3 seats',
    interviewsPerMonth: 10,
    interviewLength: '30 minutes',
    retention: '5 days',
    highlights: [
      '3 seats for 14 days',
      'Up to 10 interviews, 30 minutes each',
      'Coding and whiteboard rounds',
      'Advanced integrity review',
      'Talent drives and Talent Map',
      'Choice of interviewer',
    ],
    cta: { label: 'Request a trial', interest: 'trial' },
  },
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For small teams starting out with AI interviews.',
    monthly: 14999,
    yearly: 149990,
    seats: '3 seats, up to 5',
    interviewsPerMonth: 50,
    interviewLength: '45 minutes',
    retention: '30 days',
    highlights: [
      '3 seats (up to 5)',
      'Up to 50 interviews a month, 45 minutes each',
      'Coding and whiteboard rounds',
      'Job board listing with interview requests',
      'Candidate engagement emails and templates',
      'Reports in PDF and Excel',
    ],
    cta: { label: 'Talk to sales', interest: 'starter' },
  },
  {
    id: 'growth',
    name: 'Growth',
    audience: 'For growing teams that hire at volume.',
    monthly: 39999,
    yearly: 399990,
    seats: '10 seats, up to 20',
    interviewsPerMonth: 200,
    interviewLength: '60 minutes',
    retention: '90 days',
    featured: true,
    highlights: [
      '10 seats (up to 20)',
      'Up to 200 interviews a month, 60 minutes each',
      'Everything in Starter',
      'Talent drives with batch scheduling',
      'Talent Map',
      'Advanced integrity review',
      'Choice of interviewer, and your logo on the job board',
    ],
    cta: { label: 'Talk to sales', interest: 'growth' },
  },
  {
    id: 'business',
    name: 'Business',
    audience: 'For larger organisations that plan and scale hiring.',
    monthly: 99999,
    yearly: 999990,
    seats: '25 seats, up to 60',
    interviewsPerMonth: 600,
    interviewLength: '60 minutes',
    retention: '365 days',
    highlights: [
      '25 seats (up to 60)',
      'Up to 600 interviews a month, 60 minutes each',
      'Everything in Growth',
      'Workforce planning for GCCs',
    ],
    cta: { label: 'Talk to sales', interest: 'business' },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For enterprises and GCCs, on contract terms.',
    monthly: null,
    yearly: null,
    seats: 'Negotiated',
    interviewsPerMonth: null,
    interviewLength: '60 minutes',
    retention: 'Set by contract',
    highlights: [
      'Negotiated seats',
      'No monthly interview cap',
      'Everything in Business',
      'Annual invoice with purchase order',
      'Deployment and identity set up with your team',
    ],
    cta: { label: 'Contact sales', interest: 'enterprise' },
  },
];

/** Extra-seat prices per month, in INR. */
export const extraSeat = { starter: 3999, growth: 3499, business: 2999 };

/**
 * Comparison rows. `true` included, `false` not included, string = the limit as text.
 * Order of values follows `plans`.
 * @type {{ group: string, rows: { label: string, values: (boolean | string)[] }[] }[]}
 */
export const comparison = [
  {
    group: 'Interviews',
    rows: [
      { label: 'AI voice interviews', values: [true, true, true, true, true] },
      { label: 'Interviews a month', values: ['10 in total', '50', '200', '600', 'No monthly cap'] },
      { label: 'Longest interview', values: ['30 min', '45 min', '60 min', '60 min', '60 min'] },
      { label: 'Coding round', values: [true, true, true, true, true] },
      { label: 'Whiteboard round', values: [true, true, true, true, true] },
      { label: 'Advanced integrity review', values: [true, false, true, true, true] },
      { label: 'Choice of interviewer', values: [true, false, true, true, true] },
    ],
  },
  {
    group: 'Hiring',
    rows: [
      { label: 'Job board listing and interview requests', values: [false, true, true, true, true] },
      { label: 'Candidate engagement emails and templates', values: [false, true, true, true, true] },
      { label: 'Talent drives', values: [true, false, true, true, true] },
      { label: 'Talent Map', values: [true, false, true, true, true] },
      { label: 'Reports (PDF and Excel)', values: ['10 max', '100 max', '500 max', true, true] },
      { label: 'Your logo on the job board', values: [false, false, true, true, true] },
    ],
  },
  {
    group: 'Planning',
    rows: [
      { label: 'Workforce planning for GCCs', values: [false, false, false, true, true] },
    ],
  },
  {
    group: 'Team',
    rows: [
      { label: 'Seats included', values: ['3', '3', '10', '25', 'Negotiated'] },
      { label: 'Most seats', values: ['3', '5', '20', '60', 'Negotiated'] },
      { label: 'Extra seat, a month', values: [false, '₹3,999', '₹3,499', '₹2,999', 'Negotiated'] },
    ],
  },
];

const formatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

/** Format rupees in Indian digit grouping. @param {number} amount */
export function inr(amount) {
  return `₹${formatter.format(amount)}`;
}
