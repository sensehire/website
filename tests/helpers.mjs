// @ts-check
import { readFileSync } from 'node:fs';

/** Every indexable page path, read from the built sitemap, plus the 404 page. */
export function sitePaths() {
  const xml = readFileSync(new URL('../docs/sitemap.xml', import.meta.url), 'utf8');
  const paths = [...xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]);
  return paths;
}

/** Collect console errors and failed requests for a page. */
export function watch(page) {
  const problems = [];
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
  page.on('requestfailed', (request) => problems.push(`requestfailed: ${request.url()}`));
  page.on('response', (response) => { if (response.status() >= 400) problems.push(`http ${response.status()}: ${response.url()}`); });
  return problems;
}
