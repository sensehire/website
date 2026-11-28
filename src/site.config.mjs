// @ts-check
/**
 * Single place for everything that differs between environments or needs a business decision.
 * Nothing here is secret: the site is static and every value ships to the browser.
 */
export const site = {
  name: 'SenseHire',
  /** Canonical origin, no trailing slash. Used for canonical URLs, Open Graph, sitemap, JSON-LD. */
  origin: 'https://sensehire.ai',
  locale: 'en',
  /** Shown in <meta name="theme-color">. */
  themeColor: { light: '#ffffff', dark: '#080C18' },

  contact: {
    /** Existing public sales inbox (already published on the previous site). */
    salesEmail: 'sales@sensehire.ai',
    /** Default support inbox used by the product (sh-web VITE_SUPPORT_EMAIL default). */
    supportEmail: 'support@sensehire.ai',
  },

  /**
   * Lead capture.
   * `endpoint: null`  → the form composes an email in the visitor's own mail app (nothing is sent
   *                     from the page, and the page says so).
   * `endpoint: 'https://…'` → the form POSTs JSON `{ form, fields, page, submittedAt }` and shows
   *                     success only on a 2xx response.
   * See project-docs/08-SEO-AND-CONVERSION-STRATEGY.md for the payload contract.
   */
  lead: {
    endpoint: /** @type {string | null} */ (null),
  },

  /**
   * Product application links. `signInUrl` adds "Sign in" before "Request a demo" in the header
   * (from 640 px wide), first in the mobile menu, and in the footer's Company column. All three
   * go to /sign-in/ (src/pages/signin.mjs), which forwards to this address when it answers and
   * otherwise says sign-in will be back online soon. `null` removes the links and the page.
   * On 28 November 2026 `app.sensehire.ai` had no DNS record, so visitors see that message until
   * the application is live at this address; nothing here needs to change when it is.
   */
  app: {
    signInUrl: /** @type {string | null} */ ('https://app.sensehire.ai/login'),
  },

  /**
   * Analytics. The site always emits provider-neutral events to `window.dataLayer` and as a
   * `sh:track` DOM event. Nothing leaves the browser until a provider script is configured here.
   * `provider: 'plausible'` adds the Plausible script for `domain`; `provider: 'gtm'` adds
   * Google Tag Manager with `id`. Both are third-party requests: review the privacy notice first.
   */
  analytics: {
    provider: /** @type {null | 'plausible' | 'gtm'} */ (null),
    domain: 'sensehire.ai',
    id: '',
  },

  /**
   * Official social profiles, as published on the previous site. Shown in the footer (in this
   * order) and listed as `sameAs` in the Organization structured data. Remove a line to hide it.
   */
  social: {
    linkedin: 'https://www.linkedin.com/company/sensehire',
    youtube: 'https://www.youtube.com/@sensehire',
    x: 'https://x.com/sensehire',
    facebook: 'https://www.facebook.com/sensehire/',
    instagram: 'https://www.instagram.com/sensehire',
  },
};

/** Absolute URL for a site path. @param {string} path */
export function absoluteUrl(path) {
  return site.origin + (path.startsWith('/') ? path : '/' + path);
}
