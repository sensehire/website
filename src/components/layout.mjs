// @ts-check
import { createHash } from 'node:crypto';
import { html, esc } from '../lib/html.mjs';
import { absoluteUrl } from '../site.config.mjs';
import { icon } from './icons.mjs';
import { nav, footerNav, legalNav } from '../content/nav.mjs';

/**
 * @typedef {object} Page
 * @property {string} path            Site path with leading and trailing slash ("/pricing/").
 * @property {string} title           Short page title; the site name is appended.
 * @property {string} [fullTitle]     Overrides the composed <title>.
 * @property {string} description     Meta description (aim for 120–160 characters).
 * @property {number} [priority]      Sitemap priority.
 * @property {boolean} [noindex]      Exclude from sitemap and add a robots noindex.
 * @property {string} [file]          Output file override (used by 404.html).
 * @property {{ name: string, path: string }[]} [breadcrumbs]
 * @property {object[]} [jsonLd]      Extra Schema.org objects for this page.
 * @property {string[]} [videos]      Keys in content/videos.mjs, for the sitemap.
 * @property {string} [ogImage]       Site path of a 1200×630 image.
 * @property {boolean} [hideMobileCta]
 * @property {string} [head]          Extra markup for <head> (for example an image preload).
 * @property {string[]} [connectSrc]  Extra origins this page may fetch from (added to its CSP only).
 * @property {(ctx: BuildContext) => string} render
 */

/**
 * @typedef {object} BuildContext
 * @property {typeof import('../site.config.mjs').site} site
 * @property {{ css: string, home: string, js: string, extra?: string }} assets
 * @property {Page[]} pages
 */

/**
 * The official SenseHire wordmark, resized from src/static/images/SenseHire_logo.png by
 * tools/brand-assets.mjs. Let the browser select a rendition for the displayed width.
 * The header copy is fetched at low priority so the stylesheet and font that the hero text (the
 * mobile LCP element) waits for go first; the footer copy loads lazily. width/height reserve the
 * space, so nothing shifts. An official SVG master would be about 10–20 KB lighter than these PNGs.
 * @param {string} alt @param {boolean} [lazy]
 */
function logo(alt, lazy = false) {
  const base = '/assets/img/brand/sensehire-logo';
  return `<img src="${base}-195.png" srcset="${base}-195.png 195w, ${base}-390.png 390w, ${base}-585.png 585w" sizes="min(60vw, 16rem)" alt="${esc(alt)}" width="195" height="24"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="low"'}>`;
}

/** Every "Sign in" link goes through /sign-in/, which forwards to the application when it answers. */
const SIGN_IN_PAGE = '/sign-in/';

/** Footer social links: display name and icon for each key in `site.social`. */
const SOCIAL = {
  linkedin: { name: 'LinkedIn', glyph: 'linkedin' },
  youtube: { name: 'YouTube', glyph: 'youtube' },
  x: { name: 'X', glyph: 'x-social' },
  facebook: { name: 'Facebook', glyph: 'facebook' },
  instagram: { name: 'Instagram', glyph: 'instagram' },
};

/** Runs before first paint: applies the saved or system theme. */
const THEME_SCRIPT = "(function(){var d=document.documentElement,t;try{t=localStorage.getItem('sensehire-site-theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.classList.remove('light','dark');d.classList.add(t)})();";

/**
 * Content Security Policy, delivered as a <meta> tag because GitHub Pages cannot set headers.
 * Scripts: this site's own file plus the one inline theme script (by hash). Inline style
 * attributes are used for a few one-off spacings, hence 'unsafe-inline' for styles only.
 * @param {BuildContext['site']} site @param {Page} page
 */
function contentSecurityPolicy(site, page) {
  const hash = createHash('sha256').update(THEME_SCRIPT).digest('base64');
  const scripts = ["'self'", `'sha256-${hash}'`];
  const connect = ["'self'", ...(page.connectSrc ?? [])];
  const { provider } = site.analytics;
  if (provider === 'plausible') { scripts.push('https://plausible.io'); connect.push('https://plausible.io'); }
  if (provider === 'gtm') { scripts.push('https://www.googletagmanager.com'); connect.push('https://www.google-analytics.com', 'https://www.googletagmanager.com'); }
  if (site.lead.endpoint) connect.push(new URL(site.lead.endpoint).origin);
  return [
    "default-src 'self'",
    `script-src ${scripts.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src ${connect.join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

/** @param {Page} page @param {BuildContext} ctx */
export function renderDocument(page, ctx) {
  const { site, assets } = ctx;
  const title = page.fullTitle ?? `${page.title} | ${site.name}`;
  const canonical = absoluteUrl(page.path);
  const ogImage = absoluteUrl(page.ogImage ?? '/assets/img/og-default.png');
  const main = page.render(ctx);

  const jsonLd = [...baseJsonLd(page, ctx), ...(page.jsonLd ?? [])];

  return html`<!doctype html>
<html lang="${site.locale}" class="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy(site, page)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="${site.themeColor.light}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="${site.themeColor.dark}" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(page.fullTitle ?? page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="/assets/img/brand/sensehire-mark-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/img/brand/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/inter-var-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>${THEME_SCRIPT}</script>
<link rel="stylesheet" href="${assets.css}">
${page.path === '/' ? `<link rel="stylesheet" href="${assets.home}">` : ''}
${jsonLd.map((data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`).join('\n')}
${page.head ?? ''}
</head>
<body data-sales-email="${esc(site.contact.supportEmail)}"${site.lead.endpoint ? ` data-lead-endpoint="${esc(site.lead.endpoint)}"` : ''}>
<a class="skip-link" href="#main">Skip to main content</a>
${header(page, ctx)}
<main id="main" tabindex="-1">
${main}
</main>
${footer(ctx)}
${analyticsPreferences(site)}
${page.hideMobileCta ? '' : mobileCta()}
<script src="${assets.js}" defer></script>
${assets.extra ? `<script src="${assets.extra}" defer></script>` : ''}
</body>
</html>
`;
}

/** @param {BuildContext['site']} site */
function analyticsPreferences(site) {
  const { provider, domain, id } = site.analytics;
  if (!provider || (provider === 'gtm' && !id)) return '';
  const service = provider === 'gtm' ? 'Google Tag Manager' : 'Plausible';
  return html`<aside class="consent" data-analytics="${provider}" data-setting="${esc(provider === 'gtm' ? id : domain)}" aria-label="Analytics preferences" hidden>
    <strong>Allow optional analytics?</strong>
    <p>With your permission, we use ${service} to understand page visits and interactions. You can change this choice in the footer. <a href="/legal/privacy/">Privacy notice</a></p>
    <div class="btn-row">
      <button class="btn btn--secondary btn--sm" type="button" value="deny">Decline</button>
      <button class="btn btn--primary btn--sm" type="button" value="allow">Allow analytics</button>
    </div>
  </aside>`;
}

/** @param {Page} page @param {BuildContext} ctx */
function baseJsonLd(page, ctx) {
  const { site } = ctx;
  /** @type {object[]} */
  const out = [];
  if (page.path === '/') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      url: site.origin + '/',
      logo: absoluteUrl('/assets/img/brand/sensehire-mark-512.png'),
      email: site.contact.supportEmail,
      sameAs: Object.values(site.social),
    });
    out.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.origin + '/' });
  }
  if (!page.noindex) {
    out.push({
      '@context': 'https://schema.org',
      '@type': page.path === '/contact/' ? 'ContactPage' : page.path === '/company/' ? 'AboutPage' : 'WebPage',
      name: page.fullTitle ?? page.title, description: page.description,
      url: absoluteUrl(page.path), inLanguage: site.locale,
      isPartOf: { '@type': 'WebSite', name: site.name, url: absoluteUrl('/') },
    });
  }
  if (page.breadcrumbs?.length) {
    const trail = [{ name: 'Home', path: '/' }, ...page.breadcrumbs];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    });
  }
  return out;
}

/** True when `href` is the current page or one of its ancestors. @param {string} href @param {string} current */
function isCurrent(href, current) {
  if (href === '/') return current === '/';
  return current === href || current.startsWith(href);
}

/** @param {Page} page @param {BuildContext} ctx */
function header(page, ctx) {
  const { site } = ctx;
  const signIn = site.app.signInUrl;

  const desktopItems = nav.map((item) => {
    if (!item.groups) {
      return html`<li><a class="nav-link" href="${item.href}"${isCurrent(item.href ?? '', page.path) ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    }
    const id = `menu-${item.id}`;
    return html`<li data-menu>
        <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="${id}">${item.label}${icon('chevron-down')}</button>
        <div class="mega" id="${id}" hidden>
          <div class="container container--wide mega__inner">
            <div class="mega__groups" style="--cols:${item.groups.length}">
              ${item.groups.map((group) => html`<div class="mega__group">
                <p class="mega__label" id="${id}-${group.id}">${group.label}</p>
                <ul aria-labelledby="${id}-${group.id}">
                  ${group.links.map((link) => html`<li><a class="mega__link" href="${link.href}"${link.href === page.path ? ' aria-current="page"' : ''}>
                    <span class="mega__icon">${icon(link.icon)}</span>
                    <span><span class="mega__title">${link.title}</span><span class="mega__desc">${link.desc}</span></span>
                  </a></li>`)}
                </ul>
              </div>`)}
            </div>
            ${item.feature ? html`<aside class="mega__feature" aria-label="${esc(item.feature.eyebrow)}">
              <p class="mega__label" style="margin-left:0">${item.feature.eyebrow}</p>
              <p class="h4" style="color:var(--text)">${item.feature.title}</p>
              <p>${item.feature.text}</p>
              <a class="link-arrow" href="${item.feature.href}" data-track="nav_feature" data-track-label="${esc(item.id)}">${item.feature.cta}${icon('arrow-right')}</a>
            </aside>` : ''}
          </div>
        </div>
      </li>`;
  });

  const drawerItems = nav.map((item) => {
    if (!item.groups) return html`<a class="drawer__link" href="${item.href}">${item.label}</a>`;
    return html`<details>
        <summary>${item.label}${icon('chevron-down')}</summary>
        <div class="drawer__group">
          ${item.feature ? `<a class="drawer__sublink" href="${item.feature.href}">${item.feature.cta}</a>` : ''}
          ${item.groups.map((group) => html`<p class="drawer__label">${group.label}</p>
            ${group.links.map((link) => html`<a class="drawer__sublink" href="${link.href}">${link.title}</a>`)}`)}
        </div>
      </details>`;
  });

  return html`<header class="site-header" data-header>
  <div class="container container--wide site-header__bar">
    <a class="brand" href="/" aria-label="${site.name} home">${logo(site.name)}</a>
    <nav class="primary-nav" aria-label="Primary">
      <ul role="list">
        ${desktopItems}
      </ul>
    </nav>
    <div class="header-actions">
      <a class="nav-link basic-menu" href="#directory">Menu</a>
      <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme">${icon('moon', { class: 'icon-moon' })}${icon('sun', { class: 'icon-sun' })}</button>
      ${signIn ? `<a class="btn btn--ghost btn--sm hide-md" href="${SIGN_IN_PAGE}"${page.path === SIGN_IN_PAGE ? ' aria-current="page"' : ''} data-track="sign_in" data-track-label="header">Sign in</a>` : ''}
      <a class="btn btn--primary btn--sm hide-sm" href="/contact/" data-track="cta_demo" data-track-label="header">Request a demo${icon('arrow-up-right')}</a>
      <button class="icon-btn menu-toggle" type="button" data-drawer-toggle aria-expanded="false" aria-controls="site-drawer" aria-label="Open menu">${icon('menu', { class: 'icon-open' })}${icon('x', { class: 'icon-close' })}</button>
    </div>
  </div>
</header>
<div class="drawer" id="site-drawer" data-drawer hidden>
  <nav aria-label="Mobile">
    ${drawerItems}
  </nav>
  <div class="drawer__actions">
    ${signIn ? `<a class="btn btn--secondary btn--lg" href="${SIGN_IN_PAGE}" data-track="sign_in" data-track-label="drawer">Sign in</a>` : ''}
    <a class="btn btn--primary btn--lg" href="/contact/" data-track="cta_demo" data-track-label="drawer">Request a demo</a>
  </div>
</div>`;
}

/** @param {BuildContext} ctx */
function footer(ctx) {
  const { site } = ctx;
  const year = new Date().getFullYear();
  const signIn = site.app.signInUrl;
  return html`<footer class="site-footer" id="directory">
  <div class="container container--wide">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${site.name} home">${logo(site.name, true)}</a>
        <p>Structured AI interviews, role-specific assessments and workforce planning across industries.</p>
      </div>
      ${footerNav.map((col) => html`<nav class="footer-col" aria-label="${esc(col.label)}">
        <h2>${col.label}</h2>
        <ul role="list">
          ${col.links.map((link) => `<li><a href="${link.href}">${link.title}</a></li>`)}
          ${col.id === 'company' && signIn ? `<li><a href="${SIGN_IN_PAGE}" data-track="sign_in" data-track-label="footer">Sign in</a></li>` : ''}
        </ul>
      </nav>`)}
    </div>
    <div class="footer-bottom">
      <p>© ${year} ${site.name}. All rights reserved.</p>
      <ul class="footer-legal" role="list">
        ${site.analytics.provider && (site.analytics.provider !== 'gtm' || site.analytics.id) ? '<li><button type="button" class="privacy-settings" data-privacy-settings>Analytics preferences</button></li>' : ''}
        ${legalNav.map((link) => `<li><a href="${link.href}">${link.title}</a></li>`)}
      </ul>
      <ul class="footer-social" role="list">
        ${Object.entries(site.social).map(([key, url]) => {
          const { name, glyph } = SOCIAL[/** @type {keyof typeof SOCIAL} */ (key)];
          return `<li><a href="${esc(url)}" rel="noopener" aria-label="${site.name} on ${name}">${icon(glyph)}</a></li>`;
        })}
      </ul>
    </div>
  </div>
</footer>`;
}

function mobileCta() {
  return html`<div class="mobile-cta" data-mobile-cta>
  <a class="btn btn--primary" href="/contact/" data-track="cta_demo" data-track-label="sticky_mobile">Request a demo</a>
  <a class="btn btn--secondary" href="/pricing/" data-track="cta_pricing" data-track-label="sticky_mobile">See pricing</a>
</div>`;
}
