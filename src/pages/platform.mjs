// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, sectionHead, button, linkArrow, checklist, card, ctaBand, faqList, faqJsonLd, pageHero, looksStrip } from '../components/ui.mjs';
import { platformPages, platformPage } from '../content/platform.mjs';
import { pickFaqs } from '../content/faqs.mjs';

const SPLIT_SIZES = '(min-width: 960px) 640px, 94vw';

/** Interviewer looks as named in the product (sh-web public/interviewer/avatars.json). */
const INTERVIEWERS = [
  { id: 'female-4', name: 'Emma' }, { id: 'female-1', name: 'Sara' }, { id: 'female-2', name: 'Leila' }, { id: 'female-3', name: 'Nadia' },
  { id: 'male-3', name: 'Daniel' }, { id: 'male-1', name: 'Richard' }, { id: 'male-2', name: 'Ethan' },
];
const HERO_SIZES = '(min-width: 1280px) 1160px, 94vw';

/** @param {import('../content/platform.mjs').PlatformPage} data @returns {import('../components/layout.mjs').Page} */
function capabilityPage(data) {
  const faqs = pickFaqs(data.faqs);
  const path = `/platform/${data.slug}/`;
  const trail = [{ name: 'Platform', path: '/platform/' }, { name: data.nav, path }];
  let mediaIndex = 0;

  return {
    path,
    title: data.title,
    description: data.description,
    priority: 0.8,
    breadcrumbs: trail,
    jsonLd: [faqJsonLd(faqs)],
    render: () => html`
${pageHero({
  trail,
  eyebrow: data.eyebrow,
  title: data.h1,
  lead: data.lead,
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: `platform_${data.slug}_hero` })
    + button({ href: '/tour/', label: 'Take the product tour', size: 'lg', variant: 'secondary', track: 'cta_tour', trackLabel: `platform_${data.slug}_hero` }),
  media: data.hero ? shot(data.hero.name, { alt: data.hero.alt, mobile: data.hero.mobile, caption: data.hero.caption, eager: true, sizes: HERO_SIZES }) : undefined,
})}

<section class="section section--tight section--flush-top" aria-label="At a glance">
  <div class="container">
    <div class="proof" style="--cols:${data.facts.length}" data-reveal>
      ${data.facts.map(([name, title, text]) => `<div class="proof__item">${icon(name)}<div><strong>${title}</strong><span>${text}</span></div></div>`)}
    </div>
  </div>
</section>

${data.slug === 'ai-interviews' ? html`<section class="section section--tight section--flush-top" aria-labelledby="looks-title">
  <div class="container">
    <h2 class="h4" id="looks-title" style="margin-bottom:1rem">Seven interviewers to choose from</h2>
    ${looksStrip(INTERVIEWERS)}
    <p class="note" style="margin-top:0.75rem">The interviewer pictures used in the product. Their names are configurable.</p>
  </div>
</section>` : ''}

<section class="section section--line" aria-label="${data.nav} in detail">
  <div class="container">
    ${data.sections.map((section) => {
      const head = html`${section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : ''}
        <h2>${section.title}</h2>`;
      const rest = html`<p>${section.body}</p>
        ${section.bullets ? checklist(section.bullets) : ''}
        ${section.link ? linkArrow(section.link.href, section.link.label, `platform_${data.slug}`) : ''}`;
      if (!section.shot) {
        return html`<div class="split split--text">
        <div class="split__copy" data-reveal>${head}</div>
        <div class="split__body" data-reveal>${rest}</div>
      </div>`;
      }
      const copy = html`<div class="split__copy" data-reveal>
        ${head}
        ${rest}
      </div>`;
      const reverse = mediaIndex++ % 2 === 1;
      return html`<div class="split${reverse ? ' split--reverse' : ''}">
        ${copy}
        <div data-reveal>${shot(section.shot.name, { alt: section.shot.alt, caption: section.shot.caption, sizes: SPLIT_SIZES })}</div>
      </div>`;
    })}
  </div>
</section>

${data.more ? html`<section class="section section--subtle" aria-labelledby="more-title">
  <div class="container">
    ${sectionHead({ title: data.more.title, lead: data.more.lead, id: 'more-title' })}
    <div class="feature-list feature-list--3">
      ${data.more.items.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
    </div>
  </div>
</section>` : ''}

<section class="section${data.more ? '' : ' section--subtle'}" aria-labelledby="limits-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Said plainly</p>
        <h2 id="limits-title">${data.limits.title}</h2>
        <p>Knowing the edges of a product saves both of us time in a demo.</p>
      </div>
      <ul class="limits" role="list" data-reveal>
        ${data.limits.items.map((item) => `<li>${icon('minus')}<span>${item}</span></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: `${data.nav}: common questions`, id: 'faq-title' })}
    ${faqList(faqs)}
    <p style="margin-top:1.5rem">${linkArrow('/faq/', 'All questions and answers', `platform_${data.slug}_faq`)}</p>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="related-title">
  <div class="container">
    ${sectionHead({ title: 'Works together with', id: 'related-title' })}
    <div class="related">
      ${data.related.map((slug) => {
        const other = platformPage(slug);
        return card({ icon: other.icon, title: other.nav, body: other.description, href: `/platform/${other.slug}/`, cta: `Explore ${other.nav}` });
      })}
    </div>
  </div>
</section>

${ctaBand({ id: `cta-${data.slug}` })}
`,
  };
}

export const platformDetailPages = platformPages.map(capabilityPage);

const groups = [
  { title: 'Interview and assess', slugs: ['ai-interviews', 'technical-assessments', 'interview-integrity', 'evaluation-reports'] },
  { title: 'Source and hire', slugs: ['candidate-management', 'talent-intelligence', 'analytics'] },
  { title: 'Plan and govern', slugs: ['workforce-intelligence', 'administration'] },
];

const roles = [
  ['Enterprise admin', 'Sets up the organisation, invites managers and recruiters, sees organisation-wide dashboards, plans and billing, and the workforce workspace.'],
  ['Manager', 'Owns requirements, templates and the question bank, reviews reports and records the manager review.'],
  ['Recruiter', 'Works the candidate queue, schedules interviews, and records the recruiter review.'],
  ['Candidate', 'Takes the system check, consents, interviews, and can see and withdraw consent or raise a privacy request.'],
  ['Guest', 'Browses the job board, analyses their CV, practises interviews and requests a real one.'],
];

const foundations = [
  ['lock', 'One identity service', 'Sign-in through OpenID Connect, with short-lived tokens and roles read from the token on every request.'],
  ['database', 'A database per service', 'Each service owns its data. Every row carries its tenant.'],
  ['cpu', 'One AI gateway', 'All model calls pass through one gateway with versioned prompts, schema-checked output and usage records.'],
  ['key', 'Encrypted recordings', 'Recorded segments are encrypted under a key per session and linked in a hash chain.'],
  ['history', 'An audit log that cannot be edited', 'Append-only, hash-chained and verified on a schedule.'],
  ['layers', 'Containers throughout', 'Every service ships as a container image and is deployed with your team.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const platformOverview = {
  path: '/platform/',
  title: 'Platform: AI Interviews, Hiring, Workforce Planning',
  description: 'How SenseHire connects workforce planning, sourcing, AI interviews, integrity checks, evaluation reports and analytics on one platform.',
  priority: 0.9,
  breadcrumbs: [{ name: 'Platform', path: '/platform/' }],
  render: () => html`
${pageHero({
  trail: [{ name: 'Platform', path: '/platform/' }],
  eyebrow: 'Platform overview',
  title: 'One platform for interviewing, hiring and workforce planning',
  lead: 'Most teams stitch together an ATS, a video tool, a coding test and a spreadsheet of headcount. SenseHire keeps the role, the candidate, the interview and the decision in one record.',
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: 'platform_hero' })
    + button({ href: '/tour/', label: 'Take the product tour', size: 'lg', variant: 'secondary', track: 'cta_tour', trackLabel: 'platform_hero' }),
  media: shot('interview-code', { alt: 'Interview room with the AI interviewer, the live transcript and the code editor open side by side.', mobile: 'interview-room-focus', eager: true, sizes: HERO_SIZES, caption: 'Voice interview and code editor in one room. Product screenshot with sample data.' }),
})}

<section class="section section--line" aria-labelledby="flow-title">
  <div class="container container--wide">
    ${sectionHead({ eyebrow: 'How it fits together', title: 'Six stages, one record', id: 'flow-title', lead: 'Each stage hands the next one structured data, so a skill named in a workforce plan is the same skill a candidate is interviewed on.' })}
    <div class="flow" data-reveal>
      ${[
        ['Plan', 'Capabilities, roles, demand plans and skill gaps.', '/platform/workforce-intelligence/'],
        ['Find', 'CV parsing, fit ranking and the Talent Map.', '/platform/talent-intelligence/'],
        ['Interview', 'Voice, coding and whiteboard rounds.', '/platform/ai-interviews/'],
        ['Verify', 'Identity, voice and environment checks.', '/platform/interview-integrity/'],
        ['Decide', 'A scored report and three recorded reviews.', '/platform/evaluation-reports/'],
        ['Learn', 'Dashboards, reports and the Analytics Assistant.', '/platform/analytics/'],
      ].map(([title, text, href]) => `<a class="flow__step" href="${href}"><h3 class="h4">${title}</h3><p>${text}</p></a>`)}
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="modules-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Capabilities', title: 'Nine capabilities, each on its own page', id: 'modules-title' })}
    ${groups.map((group) => html`<h3 class="group-title">${group.title}</h3>
    <div class="grid grid--3" style="margin-bottom:2.5rem">
      ${group.slugs.map((slug) => {
        const p = platformPage(slug);
        return card({ icon: p.icon, title: p.nav, body: p.lead, href: `/platform/${p.slug}/`, cta: `Explore ${p.nav}`, level: 4 });
      })}
    </div>`)}
  </div>
</section>

<section class="section" aria-labelledby="roles-title">
  <div class="container">
    <div class="split split--even split--top">
      <div class="split__copy" data-reveal>
        <p class="eyebrow">Who uses it</p>
        <h2 id="roles-title">Five roles, each with its own workspace</h2>
        <p>Access follows the role in the user's signed token. A recruiter does not see what an enterprise admin sees, and nobody sees another organisation's data.</p>
        ${linkArrow('/platform/administration/', 'Administration and privacy', 'platform_roles')}
      </div>
      <dl class="roles" data-reveal>
        ${roles.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`)}
      </dl>
    </div>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="found-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Foundations', title: 'What every capability is built on', id: 'found-title' })}
    <div class="feature-list feature-list--3">
      ${foundations.map(([name, title, text]) => `<div class="feature-list__item" data-reveal><span class="feature-list__icon">${icon(name)}</span><div><h3 class="h4">${title}</h3><p>${text}</p></div></div>`)}
    </div>
    <div class="btn-row" style="margin-top:2.25rem">
      ${button({ href: '/security/', label: 'Security and privacy', variant: 'secondary', track: 'cta_security', trackLabel: 'platform' })}
      ${button({ href: '/responsible-ai/', label: 'Responsible AI', variant: 'ghost', arrow: true, track: 'cta_rai', trackLabel: 'platform' })}
    </div>
  </div>
</section>

${ctaBand({ id: 'cta-platform' })}
`,
};
