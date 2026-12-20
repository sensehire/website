// @ts-check
/**
 * Page registry. The order here is the order in sitemap.xml.
 * `redirects` maps URLs published by the previous site to their new homes
 * (GitHub Pages cannot send 301s, so each one becomes a small redirect page).
 */
import { industryPage } from './industries.mjs';
import home from './home.mjs';
import { platformOverview, platformDetailPages } from './platform.mjs';
import { solutionPages } from './solutions.mjs';
import { pricing, roiCalculator, contact } from './commercial.mjs';
import { security, responsibleAi } from './trust.mjs';
import { tour, faq, candidateExperience } from './resources.mjs';
import { company, privacy, terms, notFound } from './company.mjs';
import { signIn } from './signin.mjs';
import { site } from '../site.config.mjs';

/** @type {import('../components/layout.mjs').Page[]} */
export const pages = [
  home,
  platformOverview,
  ...platformDetailPages,
  industryPage,
  ...solutionPages,
  candidateExperience,
  pricing,
  roiCalculator,
  tour,
  security,
  responsibleAi,
  faq,
  company,
  contact,
  privacy,
  terms,
  // Built only when a sign-in address is configured; every "Sign in" link points here.
  ...(site.app.signInUrl ? [signIn] : []),
  notFound,
];

/** @type {Record<string, string>} */
export const redirects = {
  'platform.html': '/platform/',
  'features.html': '/platform/',
  'pricing.html': '/pricing/',
  'security.html': '/security/',
  'company.html': '/company/',
  'contact.html': '/contact/',
};
