// @ts-check
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { videos, videoById } from '../src/content/videos.mjs';
import { site } from '../src/site.config.mjs';

/** Which videos each page shows. */
const PAGES = {
  '/': ['get-started'],
  '/platform/evaluation-reports/': ['read-a-report'],
  '/candidate-experience/': ['your-interview'],
  '/tour/': ['get-started', 'read-a-report', 'your-interview'],
};
const file = (path) => readFileSync(new URL(`../docs${path}`, import.meta.url), 'utf8');
const seconds = (stamp) => stamp.split(':').reduce((total, part) => total * 60 + Number(part), 0);

for (const [path, ids] of Object.entries(PAGES)) {
  test(`${path} offers its video without loading or starting it`, async ({ page }) => {
    const media = [];
    page.on('request', (request) => { if (/\.(mp4|vtt)(\?|$)/.test(request.url())) media.push(request.url()); });
    await page.goto(path);
    await expect(page.locator('[data-video]')).toHaveCount(ids.length);
    for (const id of ids) {
      const film = page.locator(`#video-${id}`);
      await film.scrollIntoViewIfNeeded();
      const { title, seconds: length } = videoById(id);
      await expect(film.getByRole('button', { name: /^Play video/ })).toHaveAccessibleName(`Play video ${Math.floor(length / 60)}:${String(length % 60).padStart(2, '0')}: ${title}`);
      await expect(film.locator('.video__cover img')).toHaveAttribute('loading', 'lazy');
      // There is no player in the page before somebody asks for it.
      await expect(film.locator('video')).toHaveCount(0);
      await film.getByText('Read the transcript').click();
      for (const text of videoById(id).transcript) await expect(film.locator('.video__transcript')).toContainText(text);
    }
    expect(media).toEqual([]);
  });
}

test('the player that replaces the picture has controls and captions, and waits for the visitor', async ({ page }) => {
  await page.route('**/*.mp4', (route) => route.abort());
  await page.goto('/tour/');
  await page.locator('#video-get-started').getByRole('button', { name: /^Play video/ }).press('Enter');
  const video = page.locator('#video-get-started video');
  await expect(video).toHaveJSProperty('controls', true);
  await expect(video).toHaveJSProperty('autoplay', false);
  await expect(video).toHaveAttribute('playsinline', '');
  await expect(video.locator('track[kind="captions"][srclang="en"]')).toHaveCount(1);
  await expect(video).toBeFocused();
  await expect(page.locator('[data-video] video')).toHaveCount(1);
});

test('a video plays with captions after a click, and starting another one stops it', async ({ page }) => {
  await page.goto('/tour/');
  // Some Chromium test builds come without an H.264 decoder. Chrome, Edge, Safari and Firefox have one.
  const decodes = await page.evaluate(() => document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"') !== '');
  test.skip(!decodes, 'This browser build cannot decode H.264');
  const first = page.locator('#video-get-started'), second = page.locator('#video-your-interview');
  const playing = (film) => film.locator('video').evaluate((v) => !v.paused && v.currentTime > 0.2);
  await first.getByRole('button', { name: /^Play video/ }).click();
  await expect(first.locator('.video__cover')).toBeHidden();
  await expect(first.locator('video')).toBeFocused();
  await expect.poll(() => playing(first), { timeout: 15_000 }).toBe(true);
  expect(await first.locator('video').evaluate((v) => [v.videoWidth, v.videoHeight, Math.floor(v.duration), v.textTracks[0].mode]))
    .toEqual([1920, 1080, videoById('get-started').seconds, 'showing']);
  await expect.poll(() => first.locator('video').evaluate((v) => v.textTracks[0].cues?.length ?? 0)).toBeGreaterThan(10);
  await second.getByRole('button', { name: /^Play video/ }).click();
  await expect.poll(() => playing(second), { timeout: 15_000 }).toBe(true);
  expect(await first.locator('video').evaluate((v) => v.paused)).toBe(true);
});

test('switching the tab on the home page stops the video in it', async ({ page }) => {
  await page.goto('/');
  const decodes = await page.evaluate(() => document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"') !== '');
  test.skip(!decodes, 'This browser build cannot decode H.264');
  const video = page.locator('#video-get-started video');
  await page.locator('#video-get-started').getByRole('button', { name: /^Play video/ }).click();
  await expect.poll(() => video.evaluate((v) => !v.paused && v.currentTime > 0), { timeout: 15_000 }).toBe(true);
  await page.getByRole('tab', { name: 'Assessments' }).click();
  await expect(page.locator('#room-panel-assessment')).toBeVisible();
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true);
});

test('a video that cannot load says so and opens its transcript', async ({ page }) => {
  await page.route('**/*.mp4', (route) => route.abort());
  await page.goto('/platform/evaluation-reports/');
  const film = page.locator('#video-read-a-report');
  await film.getByRole('button', { name: /^Play video/ }).click();
  await expect(film.getByRole('status')).toHaveText('The video did not load. The transcript has everything it says.');
  await expect(film.locator('details')).toHaveAttribute('open', '');
});

test('without scripts the browser player is there from the start', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto('http://localhost:4321/candidate-experience/');
  await expect(page.locator('#video-your-interview video')).toBeVisible();
  await expect(page.locator('#video-your-interview .video__cover')).toBeHidden();
  await expect(page.locator('#video-your-interview video')).toHaveAttribute('controls', '');
  await expect(page.locator('#video-your-interview video source')).toHaveAttribute('src', '/assets/video/your-sensehire-interview.mp4');
  await page.close();
});

test('captions repeat the transcript in short, ordered cues', () => {
  for (const video of videos) {
    const cues = file(`/assets/video/${video.slug}.vtt`).trim().split(/\n\n+/).slice(1).map((block) => {
      const [time, ...lines] = block.split('\n');
      const [from, to] = time.split(' --> ').map(seconds);
      return { from, to, lines };
    });
    let last = 0;
    for (const { from, to, lines } of cues) {
      expect(from, video.slug).toBeGreaterThanOrEqual(last);
      expect(to).toBeGreaterThan(from);
      expect(lines.length).toBeLessThanOrEqual(2);
      for (const line of lines) expect(line.length).toBeLessThanOrEqual(46);
      last = to;
    }
    expect(last).toBeLessThanOrEqual(video.seconds + 1);
    expect(video.seconds).toBeGreaterThanOrEqual(30);
    expect(video.seconds).toBeLessThanOrEqual(90);
    expect(cues.map((cue) => cue.lines.join(' ')).join(' ')).toBe(video.transcript.join(' '));
  }
});

test('search engines find every video on its page and in the sitemap', () => {
  const sitemap = file('/sitemap.xml');
  for (const [path, ids] of Object.entries(PAGES)) {
    const html = file(`${path}index.html`);
    const data = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1])).filter((d) => d['@type'] === 'VideoObject');
    expect(data.map((d) => d.name)).toEqual(ids.map((id) => videoById(id).title));
    for (const d of data) {
      for (const url of [d.contentUrl, ...d.thumbnailUrl]) readFileSync(new URL('../docs' + url.slice(site.origin.length), import.meta.url));
      expect(d.duration).toMatch(/^PT\dM\d+S$/);
    }
    const entry = sitemap.split('<url>').find((part) => part.includes(`<loc>${site.origin}${path}</loc>`));
    expect(entry?.match(/<video:video>/g)?.length).toBe(ids.length);
  }
});
