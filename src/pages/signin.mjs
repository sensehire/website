// @ts-check
import { html, esc } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { site } from '../site.config.mjs';

/** How long the check may take before sign-in is treated as unavailable. */
const TIMEOUT_MS = 5000;

/**
 * /sign-in/: every "Sign in" link on the site points here.
 * With JavaScript the page asks the application's sign-in address for a response. Any response
 * sends the visitor straight on to it; no response within TIMEOUT_MS (an unknown host, a refused
 * connection or a timeout) shows "Sign-in will be back online soon" with a Try again button.
 * Without JavaScript it offers the direct link and the same note.
 * Elements carry data-show="<states>" (checking, down, nojs); src/scripts/09-signin.js does the rest.
 * Only built when `site.app.signInUrl` is set.
 * @type {import('../components/layout.mjs').Page}
 */
export const signIn = {
  path: '/sign-in/',
  title: 'Sign in',
  description: 'Sign in to the SenseHire application.',
  noindex: true,
  hideMobileCta: true,
  connectSrc: site.app.signInUrl ? [new URL(site.app.signInUrl).origin] : [],
  render: ({ site: config }) => {
    const url = config.app.signInUrl ?? '/';
    const support = config.contact.supportEmail;
    return html`
<section class="section signin" data-signin data-signin-url="${esc(url)}" data-signin-timeout="${TIMEOUT_MS}">
  <div class="container container--text">
    <div class="signin__panel">
      <div class="signin__badge" aria-hidden="true">
        <span class="signin__spinner" data-show="checking" hidden></span>
        <span data-show="down" hidden>${icon('clock')}</span>
        <span data-show="nojs">${icon('lock')}</span>
      </div>
      <div aria-live="polite">
        <h1 tabindex="-1" data-signin-title>Sign in</h1>
        <p class="lead" data-show="checking" hidden>Opening the SenseHire application…</p>
        <p class="lead" data-show="down" hidden>We can't reach the SenseHire application right now. Please try again in a few minutes.</p>
        <p class="lead" data-show="nojs">Continue to the SenseHire application to sign in.</p>
      </div>
      <div class="btn-row btn-row--center signin__actions">
        <a class="btn btn--primary" href="${esc(url)}" data-show="nojs">Continue to sign in</a>
        <button class="btn btn--primary" type="button" data-show="down" data-signin-retry hidden>Try again</button>
        <a class="btn btn--secondary" href="/" data-show="nojs down">Back to home</a>
      </div>
      <p class="signin__note" data-show="nojs">If the sign-in page does not open, it is temporarily unavailable and will be back online soon.</p>
      <p class="signin__note" data-show="down" hidden>Need help in the meantime? Write to <a href="mailto:${esc(support)}">${esc(support)}</a>.</p>
    </div>
  </div>
</section>
`;
  },
};
