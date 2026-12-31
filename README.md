# SenseHire website

The public website at [sensehire.ai](https://sensehire.ai). Node generates the HTML, CSS and JavaScript from `src/`. GitHub Pages serves the committed `docs/` tree.

> **Build output lives in `docs/`.** Edit the source and rebuild. Internal reports in `project-docs/` and capture scripts in `tools/product-shots/` stay local. The normal build mirrors the redesign report into `docs/.review/` when available. Git ignores that folder and the preview server blocks it. Open `docs/.review/README.md` or `docs/.review/comparison.html` from disk. Always use `node build.mjs --public` before packaging a directory for publication.

## Everyday tasks

Use Node 26.15.0 (`nvm use` from this directory). Dependencies support local builds, captures and tests. The site has no runtime package dependencies.

```bash
npm ci               # fresh checkout
npx playwright install chromium firefox webkit
npm run build        # src/ → docs/
npm run serve        # preview at http://localhost:4321
npm run dev          # rebuild on change and serve
npm run check        # links, anchors, headings, metadata, images
npm test -- --workers=6   # desktop browsers and mobile profiles
npm run lighthouse   # homepage lab run against the running preview
node tools/review.mjs     # route, layout and asset sweep against the preview
node tools/measure-layout.mjs
node tools/measure-interactions.mjs
```

## Where to change things

| To change | Edit |
|---|---|
| Prices, seats, interview and assessment limits, plan features | `src/content/plans.mjs`. `notYetAvailable` lists catalogue lines the application does not offer yet; the cards say so beside them. |
| Industry examples, sample conversations, panel notes and role prompts | `src/content/industries.mjs` feeds the homepage simulation, `/industries/` and the contact selector. Keep each example to three exchanges and maintain a stable id for shared links. |
| Header menus and footer links | `src/content/nav.mjs` |
| Questions and answers | `src/content/faqs.mjs` |
| A capability page (text, sections, limits) | `src/content/platform.mjs` |
| A solution page | `src/pages/solutions.mjs` |
| Short videos: titles, transcripts, durations | `src/content/videos.mjs`; the player is `src/components/video.mjs` and `src/scripts/13-video.js` |
| Home, pricing, contact, trust, company, legal | the matching file in `src/pages/` |
| Scripted interview and report preview | `src/components/preview.mjs` and `src/scripts/10-preview.js` |
| Page-specific bundles | `build.mjs` and `src/components/layout.mjs` |
| Colours, type, spacing | `src/styles/01-tokens.css` |
| Contact address, lead endpoint, sign-in link, analytics, social profiles | `src/site.config.mjs` |
| Logo, favicon, app icons, social card | replace the official files in `src/static/images/`, then `npm run brand-assets` |
| Add a page | create it in `src/pages/`, add it to `src/pages/index.mjs`, link it from `src/content/nav.mjs` |

Then `npm run build && npm run check`.

## Publishing

1. Run `node build.mjs --public && npm run check`. Leave a fresh preview running with `npm run serve` while testing.
2. Run `npm test -- --workers=6`, then `node tools/review.mjs`. Verify the new build uses the intended app, lead and analytics settings.
3. Check the source and generated changes together. Keep `CNAME`, `.nojekyll`, the protected logo files and existing redirects. Exclude all private reports and raw captures.
4. The existing release workflow publishes the committed `docs/` tree on a push to `main`. There is no build step on the server.

## Configuration in `src/site.config.mjs`

- **`plansBaseUrl`** defaults to `http://localhost:8000/api/v1/public/plans/`. The pricing page requests the `organizations` and `individuals` HTML fragments independently. Both need public GET access with CORS and no credentials. The page checks the audience, cards and price cycles before displaying live values. If a request fails, returns invalid markup or exceeds five seconds, that audience keeps its saved plans from `src/content/plans.mjs`. Review these periodically. The saved plans reflect catalogue v16 of December 30, 2026. Paid prices include GST. Preserve annual invoices to the paise and check the homepage and ROI calculator when refreshing organization plans.
- **Before production deployment**, set `SENSEHIRE_PLANS_BASE_URL` to the full HTTPS directory ending in `/api/v1/public/plans/` when running `node build.mjs --public`. The build adds that origin to the pricing page’s connection policy. The published site skips requests to a visitor’s localhost. Configure the billing service’s sign-up links to use the application origin in `app.signInUrl`. Test both audiences and billing periods after rebuilding.

- **`lead.endpoint`** defaults to `null`. The visitor sends their prepared email or copies the request. A configured endpoint accepts JSON with `form`, `fields`, `page` and `submittedAt`. The seven fields are name, email, company, title, volume, interest and message. A selected industry is included in the message. The selector accepts the published industry ids and `other`. Permission to reply is required locally. The page reports receipt only on HTTP 2xx. Check the server contract, allowed origins, timeout and privacy notice before activation.
- **`app.signInUrl`** points to `https://app.sensehire.ai/login`. Header, drawer and footer links use `/sign-in/`. Any HTTP response to the reachability check forwards the visitor. A failed request or five-second timeout offers a retry. Setting the address to `null` removes the links and page.
- **`analytics.provider`** defaults to `null`. Local analytics events remain available. With `plausible` or `gtm` configured, the page asks permission before loading the provider, remembers the choice and offers a footer control. Review tag configuration, privacy wording and content security policy before enabling it.

## Product screenshots

The sample teaching, production planning, retail and branch service interviews use synthetic conversations. The banking report uses invented answers and scores for demonstration. Keep role names, transcript text and panel notes consistent when replacing a capture.

Product screens come from local product components and demonstration fixtures. The interview preview is a scripted simulation. See `project-docs/redesign/implementation.md` and `tools/images.mjs` for sources. Run `npm run images` only with the full raw capture set available. Normal builds use the committed renditions. To replace single pictures, name them: `node tools/images.mjs --only talent-map,gcc-gaps`. All other files stay as they are.

## Short videos

Three videos of 75 to 84 seconds are served from `src/static/assets/video/` as MP4 (H.264, AAC) with English WebVTT captions. They show the application with invented data. Nothing loads before a visitor presses play: the page has a picture, a play button and a transcript. Without JavaScript the browser's own player is shown instead.

- Show one with `video('get-started')`. Add its id to the page's `videos` for the sitemap and `videoJsonLd('get-started')` to its `jsonLd`.
- The captions and the transcript repeat the narration word for word. `tests/videos.spec.mjs` checks that, the length of 30 to 90 seconds, playback, and that nothing loads early.
- Safari asks for videos in byte ranges. GitHub Pages supports that, and so does `tools/serve.mjs`.
- The scripts that make them stay local, in `tools/product-shots/video/`.

## Logo and icons

The only logo sources are the company's official files, `src/static/images/SenseHire_logo.png` (wordmark) and `src/static/images/S_logo.png` (S mark). Never redraw, trace, recolour or filter the logo, and never add another logo file.

`npm run brand-assets` resizes them, unchanged, into `src/static/assets/img/brand/` (header and footer logo at 1×, 2× and 3×, square icons, Apple touch icon), `src/static/favicon.ico` and the social card `src/static/assets/img/og-default.png`, and records hashes in `src/content/brand.json`. `npm run check` fails if a published logo file differs from those hashes, or if any other logo file is published. When the official files change, replace them and run `npm run brand-assets`.

## Rules for content

Check product claims against `project-docs/redesign/product-evidence.md` and the corresponding product sources. Record evidence before adding a claim. Do not add customer names, statistics, certifications or testimonials that cannot be evidenced.
