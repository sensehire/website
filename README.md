# SenseHire website

The public website at [sensehire.ai](https://sensehire.ai). Static HTML, CSS and JavaScript, generated from `src/` into `docs/`, which GitHub Pages serves.

> **`docs/` is build output. Never edit it by hand:** the next build overwrites it.
> Internal documents live in `project-docs/` and the screenshot capture tools in `tools/product-shots/`. Both are kept locally and listed in `.gitignore`, so they are not in this public repository; references to them below apply to the local copy.

## Everyday tasks

Use Node 26.15.0 (`nvm use` from this directory). Dependencies are for building and testing only; nothing from `node_modules` ships.

```bash
npm install          # once
npm run build        # src/ → docs/
npm run serve        # preview at http://localhost:4321
npm run dev          # rebuild on change and serve
npm run check        # links, anchors, headings, metadata, images
npm test             # Playwright: Chromium, Firefox, WebKit, mobile
npm run lighthouse   # lab performance runs against the local server
```

## Where to change things

| To change | Edit |
|---|---|
| Prices, seats, interview limits, plan features | `src/content/plans.mjs` |
| Header menus and footer links | `src/content/nav.mjs` |
| Questions and answers | `src/content/faqs.mjs` |
| A capability page (text, sections, limits) | `src/content/platform.mjs` |
| A solution page | `src/pages/solutions.mjs` |
| Home, pricing, contact, trust, company, legal | the matching file in `src/pages/` |
| Colours, type, spacing | `src/styles/01-tokens.css` |
| Contact address, lead endpoint, sign-in link, analytics, social profiles | `src/site.config.mjs` |
| Logo, favicon, app icons, social card | replace the official files in `src/static/images/`, then `npm run brand-assets` |
| Add a page | create it in `src/pages/`, add it to `src/pages/index.mjs`, link it from `src/content/nav.mjs` |

Then `npm run build && npm run check`.

## Publishing

1. `npm run build && npm run check && npm test`
2. Commit `src/` and `docs/` together.
3. Push to `main`. GitHub Pages publishes `docs/` to the domain in `CNAME`.

There is no build step on the server. What is in `docs/` is what is served.

## Three switches in `src/site.config.mjs`

- **`lead.endpoint`**: `null` means the demo form opens the visitor's e-mail application with the request written out. Set a URL and the form posts JSON to it and reports success only on a 2xx response. The payload is described in `project-docs/08-SEO-AND-CONVERSION-STRATEGY.md`.
- **`app.signInUrl`**: the application's sign-in address, now `https://app.sensehire.ai/login`. "Sign in" appears before "Request a demo" in the header (from 640 px wide), first in the mobile menu, and in the footer; all three go to `/sign-in/`. That page asks the address for a response: any answer sends the visitor straight on; no answer within 5 seconds shows "Sign-in will be back online soon" with a Try again button. `null` removes the links and the page.
- **`analytics.provider`**: `null` sends nothing anywhere. `plausible` or `gtm` adds the provider's script and updates the Content Security Policy. Update the privacy notice first.

## Product screenshots

Screenshots are the real product, captured by `tools/product-shots/` from a running `sh-web` development server without adding any file to it, then processed by `npm run images`. People, conversations and reports in them are synthetic. See `project-docs/07-IMPLEMENTATION-SUMMARY.md` before regenerating.

## Logo and icons

The only logo sources are the company's official files, `src/static/images/SenseHire_logo.png` (wordmark) and `src/static/images/S_logo.png` (S mark). Never redraw, trace, recolour or filter the logo, and never add another logo file.

`npm run brand-assets` resizes them, unchanged, into `src/static/assets/img/brand/` (header and footer logo at 1×, 2× and 3×, square icons, Apple touch icon), `src/static/favicon.ico` and the social card `src/static/assets/img/og-default.png`, and records hashes in `src/content/brand.json`. `npm run check` fails if a published logo file differs from those hashes, or if any other logo file is published. When the official files change, replace them and run `npm run brand-assets`.

## Rules for content

Every product claim on the site is traced to the code in `project-docs/12-FEATURE-TRACEABILITY-MATRIX.md`. Before adding a claim, add its evidence there. Do not add customer names, statistics, certifications or testimonials that cannot be evidenced.
