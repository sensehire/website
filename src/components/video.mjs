// @ts-check
import { html, esc, cx } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { shotSrcset } from './ui.mjs';
import { videoById } from '../content/videos.mjs';
import { absoluteUrl } from '../site.config.mjs';

const FILES = '/assets/video/';
const minutes = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/**
 * A short video that loads only when a visitor asks for it. The page holds a picture with one play button;
 * scripts/13-video.js puts the player from <noscript> in its place when it is pressed. Without JavaScript that
 * player is simply there. The track has no `default`, because browsers would then fetch the captions at once.
 * @param {string} id   Key in content/videos.mjs.
 * @param {{ sizes?: string, class?: string }} [opts]
 */
export function video(id, opts = {}) {
  const v = videoById(id);
  const sizes = opts.sizes ?? '(min-width: 960px) min(816px, 54vw), 94vw';
  // The spoken name starts with the words on the button.
  const label = `Play video ${minutes(v.seconds)}: ${v.title}`;
  return html`<div class="${cx('video', opts.class)}" id="video-${v.id}" data-video>
  <figure>
    <div class="video__frame">
      <button class="video__cover" type="button" aria-label="${esc(label)}" data-track="video_play" data-track-label="${v.id}" hidden>
        <picture>
          <source type="image/avif" srcset="${shotSrcset(v.poster, 'avif')}" sizes="${sizes}">
          <img src="/assets/img/product/${v.poster}-800.webp" srcset="${shotSrcset(v.poster, 'webp')}" sizes="${sizes}" width="1920" height="1080" alt="" loading="lazy" decoding="async">
        </picture>
        <span class="video__play">${icon('play')} Play video</span>
        <span class="video__time">${minutes(v.seconds)}</span>
      </button>
      <noscript><video controls playsinline preload="none" width="1920" height="1080" aria-label="${esc(v.title)}">
        <source src="${FILES}${v.slug}.mp4" type="video/mp4">
        <track kind="captions" src="${FILES}${v.slug}.vtt" srclang="en" label="English">
        <a href="${FILES}${v.slug}.mp4">Download the video</a>
      </video></noscript>
    </div>
    <figcaption><strong>${v.title}</strong> ${v.audience} · Captions · Shown with demo data</figcaption>
  </figure>
  <p class="video__error" role="status" hidden>The video did not load. The transcript has everything it says.</p>
  <details class="video__transcript">
    <summary>Read the transcript${icon('chevron-down')}</summary>
    <div>${v.transcript.map((text) => `<p>${esc(text)}</p>`)}</div>
  </details>
</div>`;
}

/** Structured data for a page that shows the video. @param {string} id */
export function videoJsonLd(id) {
  const v = videoById(id);
  return {
    '@context': 'https://schema.org', '@type': 'VideoObject',
    name: v.title, description: v.description,
    thumbnailUrl: [absoluteUrl(`/assets/img/product/${v.poster}-1200.webp`)],
    contentUrl: absoluteUrl(`${FILES}${v.slug}.mp4`),
    uploadDate: `${v.published}T00:00:00+05:30`,
    duration: `PT${Math.floor(v.seconds / 60)}M${v.seconds % 60}S`,
    inLanguage: 'en',
  };
}

/** Sitemap entry of a video. @param {string} id */
export function videoSitemap(id) {
  const v = videoById(id);
  return `<video:video><video:thumbnail_loc>${absoluteUrl(`/assets/img/product/${v.poster}-1200.webp`)}</video:thumbnail_loc><video:title>${esc(v.title)}</video:title><video:description>${esc(v.description)}</video:description><video:content_loc>${absoluteUrl(`${FILES}${v.slug}.mp4`)}</video:content_loc><video:duration>${v.seconds}</video:duration></video:video>`;
}
