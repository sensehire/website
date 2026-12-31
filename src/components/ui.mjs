// @ts-check
import { readFileSync } from 'node:fs';
import { html, esc, cx, slug } from '../lib/html.mjs';
import { icon } from './icons.mjs';

/** @type {Record<string, { width: number, height: number, widths: number[] }>} */
const IMAGES = JSON.parse(readFileSync(new URL('../content/images.json', import.meta.url), 'utf8'));
const IMG_BASE = '/assets/img/product/';

export const SAMPLE_NOTE = 'Product screenshot with sample data.';

// Match the image columns in .page-hero__grid and .split, including the desktop gutters.
export const HERO_SIZES = '(min-width: 960px) min(756px, 50vw), 94vw';
export const SPLIT_SIZES = '(min-width: 960px) min(816px, 54vw), 94vw';

/**
 * Responsive product screenshot (AVIF + WebP). Width and height are always set, so the
 * image reserves its space before it loads.
 * @param {string} name   Key in src/content/images.json.
 * @param {{ alt: string, sizes?: string, eager?: boolean, caption?: string | false, class?: string, fallbackWidth?: number, mobile?: string }} opts
 *        `mobile`: a tighter crop (another image key) served below 640px.
 */
export function shot(name, opts) {
  const meta = IMAGES[name];
  if (!meta) throw new Error(`Unknown image: ${name}`);
  const sizes = opts.sizes ?? 'min(1440px, 94vw)';
  const set = (ext) => meta.widths.map((w) => `${IMG_BASE}${name}-${w}.${ext} ${w}w`).join(', ');
  let mobileSources = '';
  if (opts.mobile) {
    const m = IMAGES[opts.mobile];
    if (!m) throw new Error(`Unknown image: ${opts.mobile}`);
    const mset = (ext) => m.widths.map((w) => `${IMG_BASE}${opts.mobile}-${w}.${ext} ${w}w`).join(', ');
    mobileSources = `<source media="(max-width: 640px)" type="image/avif" srcset="${mset('avif')}" sizes="94vw" width="${m.width}" height="${m.height}">
    <source media="(max-width: 640px)" type="image/webp" srcset="${mset('webp')}" sizes="94vw" width="${m.width}" height="${m.height}">
    `;
  }
  const fallback = opts.fallbackWidth ?? meta.widths[Math.min(1, meta.widths.length - 1)];
  const caption = opts.caption === false ? '' : `<figcaption>${opts.caption ?? SAMPLE_NOTE}</figcaption>`;
  // Tall crops are capped in width so they do not tower over the text beside them.
  const ratio = meta.height / meta.width;
  const shape = ratio > 1.9 ? 'shot--narrow' : ratio > 1.2 ? 'shot--portrait' : '';
  const isLight = /^(talent-|site-planner|gcc-|assessment-|manager-|engagement-|interview-schedule|analytics-)/.test(name);
  return html`<figure class="${cx('shot', shape, isLight && 'shot--light', opts.class)}">
  <picture>
    ${mobileSources}<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
    <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
    <img src="${IMG_BASE}${name}-${fallback}.webp" width="${meta.width}" height="${meta.height}" alt="${esc(opts.alt)}"${opts.eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'}>
  </picture>
  ${name !== 'interviewer' ? `<button type="button" class="expand-shot" data-full="${IMG_BASE}${name}-${meta.widths.at(-1)}.webp" aria-label="Enlarge product screenshot" aria-haspopup="dialog">${icon('expand')}</button>` : ''}
  ${caption}
</figure>`;
}

/** URL of one rendition, for preload hints. @param {string} name @param {'avif'|'webp'} ext */
export function shotSrcset(name, ext) {
  const meta = IMAGES[name];
  return meta.widths.map((w) => `${IMG_BASE}${name}-${w}.${ext} ${w}w`).join(', ');
}

/**
 * Section heading block.
 * @param {{ eyebrow?: string, title: string, lead?: string, center?: boolean, wide?: boolean, level?: 1 | 2 | 3, id?: string }} o
 */
export function sectionHead(o) {
  const tag = `h${o.level ?? 2}`;
  return html`<div class="${cx('section-head', o.center && 'section-head--center', o.wide && 'section-head--wide')}" data-reveal>
  ${o.eyebrow ? `<p class="eyebrow">${o.eyebrow}</p>` : ''}
  <${tag}${o.id ? ` id="${o.id}"` : ''}>${o.title}</${tag}>
  ${o.lead ? `<p class="lead">${o.lead}</p>` : ''}
</div>`;
}

/** Button link. @param {{ href: string, label: string, variant?: 'primary'|'secondary'|'teal'|'ghost', size?: 'lg'|'sm', track?: string, trackLabel?: string, arrow?: boolean }} o */
export function button(o) {
  const variant = o.variant ?? 'primary';
  return `<a class="${cx('btn', `btn--${variant}`, o.size && `btn--${o.size}`)}" href="${o.href}"${o.track ? ` data-track="${o.track}" data-track-label="${esc(o.trackLabel ?? '')}"` : ''}>${o.label}${o.arrow ? icon('arrow-right', { class: 'arrow' }) : ''}</a>`;
}

/** Text link with arrow. @param {string} href @param {string} label @param {string} [trackLabel] */
export function linkArrow(href, label, trackLabel) {
  return `<a class="link-arrow" href="${href}"${trackLabel ? ` data-track="link" data-track-label="${esc(trackLabel)}"` : ''}>${label}${icon('arrow-right')}</a>`;
}

/** Tick list. @param {string[]} items @param {{ class?: string }} [o] */
export function checklist(items, o = {}) {
  return html`<ul class="${cx('checklist', o.class)}" role="list">
  ${items.map((item) => `<li>${icon('check')}<span>${item}</span></li>`)}
</ul>`;
}

/** Card with icon, title, body and optional link. @param {{ id?: string, icon?: string, title: string, body: string, href?: string, cta?: string, level?: number }} o */
export function card(o) {
  const tag = `h${o.level ?? 3}`;
  return html`<div class="card"${o.id ? ` id="${esc(o.id)}"` : ''} data-reveal>
  ${o.icon ? `<span class="card__icon">${icon(o.icon)}</span>` : ''}
  <${tag} class="h4">${o.title}</${tag}>
  <p>${o.body}</p>
  ${o.href ? linkArrow(o.href, o.cta ?? 'Learn more', o.title) : ''}
</div>`;
}

/** Breadcrumb trail. @param {{ name: string, path: string }[]} trail */
export function breadcrumbs(trail) {
  const all = [{ name: 'Home', path: '/' }, ...trail];
  return html`<nav class="breadcrumbs" aria-label="Breadcrumb">
  <ol role="list">
    ${all.map((c, i) => (i === all.length - 1 ? `<li aria-current="page">${c.name}</li>` : `<li><a href="${c.path}">${c.name}</a></li>`))}
  </ol>
</nav>`;
}

/**
 * FAQ list using native <details>. Returns markup plus the FAQPage JSON-LD for the same items.
 * @param {{ q: string, a: string }[]} items
 */
export function faqList(items) {
  return html`<div class="faq">
  ${items.map((item) => html`<details class="faq__item" id="${slug(item.q).slice(0, 60)}">
    <summary><span>${item.q}</span>${icon('chevron-down')}</summary>
    <div class="faq__answer"><p>${item.a}</p></div>
  </details>`)}
</div>`;
}

/** @param {{ q: string, a: string }[]} items */
export function faqJsonLd(items) {
  const strip = (text) => text.replace(/<[^>]+>/g, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: strip(item.q),
      acceptedAnswer: { '@type': 'Answer', text: strip(item.a) },
    })),
  };
}

/**
 * Closing call to action band.
 * @param {{ title?: string, text?: string, primary?: { href: string, label: string, track?: string }, secondary?: { href: string, label: string }, id?: string }} [o]
 */
export function ctaBand(o = {}) {
  const primary = o.primary ?? { href: '/contact/', label: 'Request a demo' };
  const secondary = o.secondary ?? { href: '/tour/', label: 'Take the product tour' };
  const id = o.id ?? 'cta';
  return html`<section class="cta-band ink" aria-labelledby="${id}-title">
  <div class="cta-band__glow" aria-hidden="true"></div>
  <div class="container cta-band__inner" data-reveal>
    <h2 id="${id}-title">${o.title ?? 'Bring a role to your demo'}</h2>
    <p class="lead">${o.text ?? 'See how your questions become an interview and a report your hiring team can review together.'}</p>
    <div class="btn-row btn-row--center">
      ${button({ href: primary.href, label: primary.label, size: 'lg', arrow: true, track: primary.track ?? 'cta_demo', trackLabel: `${id}_band` })}
      ${button({ href: secondary.href, label: secondary.label, size: 'lg', variant: 'secondary', track: 'cta_secondary', trackLabel: `${id}_band` })}
    </div>
  </div>
</section>`;
}

/**
 * Accessible tabs. The first tab is selected in the markup, so the content reads correctly
 * without JavaScript (all panels are visible until scripts/tabs.js enhances the widget).
 * @param {{ id: string, label: string, tabs: { key: string, label: string, icon?: string, panel: string }[], class?: string }} o
 */
export function tabs(o) {
  return html`<div class="${cx('tabs', o.class)}" data-tabs>
  ${o.id === 'tour' ? o.tabs.map(tab=>`<span id="${tab.key}" class="tour-anchor"></span>`) : ''}
  <div class="tabs__list" role="tablist" aria-label="${esc(o.label)}">
    ${o.tabs.map((tab, i) => `<button class="tabs__tab" type="button" role="tab" id="${o.id}-tab-${tab.key}" aria-controls="${o.id}-panel-${tab.key}" aria-selected="${i === 0}" ${i === 0 ? '' : 'tabindex="-1"'} data-track="tab" data-track-label="${esc(`${o.id}:${tab.key}`)}">${tab.icon ? icon(tab.icon) : ''}<span>${tab.label}</span></button>`)}
  </div>
  ${o.tabs.map((tab, i) => `<div class="tabs__panel" role="tabpanel" id="${o.id}-panel-${tab.key}" aria-labelledby="${o.id}-tab-${tab.key}" tabindex="0"${i === 0 ? '' : ' data-tab-hidden'}>${tab.panel}</div>`)}
</div>`;
}

/** Compact inner-page hero. @param {{ eyebrow?: string, title: string, lead: string, actions?: string, trail?: { name: string, path: string }[], media?: string, note?: string }} o */
export function pageHero(o) {
  return html`<section class="page-hero">
  <div class="page-hero__glow" aria-hidden="true"></div>
  <div class="container">
    ${o.trail ? breadcrumbs(o.trail) : ''}
    <div class="${cx('page-hero__grid', !o.media && 'page-hero__grid--solo')}">
      <div class="page-hero__copy">
        ${o.eyebrow ? `<p class="eyebrow">${o.eyebrow}</p>` : ''}
        <h1>${o.title}</h1>
        <p class="lead">${o.lead}</p>
        ${o.actions ? `<div class="btn-row">${o.actions}</div>` : ''}
        ${o.note ? `<p class="note">${o.note}</p>` : ''}
      </div>
      ${o.media ? `<div class="page-hero__media">${o.media}</div>` : ''}
    </div>
  </div>
</section>`;
}

/** Callout with icon. @param {{ icon?: string, title: string, body: string, tone?: 'accent'|'neutral' }} o */
export function callout(o) {
  return html`<aside class="${cx('callout', o.tone === 'accent' && 'callout--accent')}" data-reveal>
  <span class="callout__icon">${icon(o.icon ?? 'user-check')}</span>
  <div><p class="h4">${o.title}</p><p>${o.body}</p></div>
</aside>`;
}

/** Status pill used in honest capability tables. @param {'available'|'onboarding'|'planned'} status */
export function statusPill(status) {
  const map = {
    available: ['Available', 'pill--ok'],
    onboarding: ['Set up with you', 'pill--mid'],
    planned: ['On the roadmap', 'pill--muted'],
  };
  const [text, cls] = map[status];
  return `<span class="pill ${cls}">${text}</span>`;
}

/** Strip of the product's interviewer looks. @param {{ id: string, name: string }[]} looks */
export function looksStrip(looks) {
  return html`<ul class="looks" role="list">
  ${looks.map((look) => {
    const name = `look-${look.id}`;
    return `<li><picture><source type="image/avif" srcset="${IMG_BASE}${name}-160.avif 160w, ${IMG_BASE}${name}-320.avif 320w" sizes="(min-width: 640px) 150px, 24vw"><img src="${IMG_BASE}${name}-320.webp" srcset="${IMG_BASE}${name}-160.webp 160w, ${IMG_BASE}${name}-320.webp 320w" sizes="(min-width: 640px) 150px, 24vw" width="600" height="750" alt="Interviewer look: ${esc(look.name)}" loading="lazy" decoding="async"></picture><span>${esc(look.name)}</span></li>`;
  })}
</ul>`;
}
