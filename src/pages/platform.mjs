// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { shot, HERO_SIZES, SPLIT_SIZES, sectionHead, button, linkArrow, checklist, card, ctaBand, faqList, faqJsonLd, pageHero, looksStrip } from '../components/ui.mjs';
import { video, videoJsonLd } from '../components/video.mjs';
import { platformPages, platformPage } from '../content/platform.mjs';
import { pickFaqs } from '../content/faqs.mjs';

/** Interviewer looks as named in the product (sh-web public/interviewer/avatars.json). */
const INTERVIEWERS = [
  { id: 'female-4', name: 'Emma' }, { id: 'female-1', name: 'Sara' }, { id: 'female-2', name: 'Leila' }, { id: 'female-3', name: 'Nadia' },
  { id: 'female-5', name: 'Ellie' }, { id: 'male-3', name: 'Daniel' }, { id: 'male-1', name: 'Richard' }, { id: 'male-2', name: 'Ethan' },
  { id: 'male-4', name: 'Rohan' }, { id: 'male-5', name: 'Akash' },
];

/** @param {import('../content/platform.mjs').PlatformPage} data @returns {import('../components/layout.mjs').Page} */
function capabilityPage(data) {
  const faqs = pickFaqs(data.faqs);
  const path = `/platform/${data.slug}/`;
  const trail = [{ name: 'Platform', path: '/platform/' }, { name: data.nav, path }];
  const videos = data.sections.flatMap((section) => (section.video ? [section.video] : []));

  return {
    path,
    title: data.title,
    description: data.description,
    priority: 0.8,
    breadcrumbs: trail,
    videos,
    jsonLd: [faqJsonLd(faqs), ...videos.map(videoJsonLd)],
    render: () => {
      let mediaIndex = 0;
      return html`
${pageHero({
  trail,
  eyebrow: data.eyebrow,
  title: data.h1,
  lead: data.lead,
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: `platform_${data.slug}_hero` })
    + button({ href: '/tour/', label: 'Take a tour', size: 'lg', variant: 'secondary', track: 'cta_tour', trackLabel: `platform_${data.slug}_hero` }),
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
    <h2 class="h4" id="looks-title" style="margin-bottom:1rem">Choose a face for your AI interviewer</h2>
    ${looksStrip(INTERVIEWERS)}
    <p class="note" style="margin-top:0.75rem">Available avatars in the product. Avatar selection depends on your plan.</p>
  </div>
</section>` : ''}

<section class="section section--line" aria-label="${data.nav} in detail">
  <div class="container">
    ${data.sections.map((section) => {
      const anchor = section.id ? ` id="${section.id}"` : '';
      const head = html`${section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : ''}
        <h2>${section.title}</h2>`;
      const rest = html`<p>${section.body}</p>
        ${section.bullets ? checklist(section.bullets) : ''}
        ${section.link ? linkArrow(section.link.href, section.link.label, `platform_${data.slug}`) : ''}`;
      if (!section.shot && !section.video) {
        return html`<div class="split split--text"${anchor}>
        <div class="split__copy" data-reveal>${head}</div>
        <div class="split__body" data-reveal>${rest}</div>
      </div>`;
      }
      const copy = html`<div class="split__copy" data-reveal>
        ${head}
        ${rest}
      </div>`;
      const reverse = mediaIndex++ % 2 === 1;
      return html`<div class="split${reverse ? ' split--reverse' : ''}"${anchor}>
        ${copy}
        <div data-reveal>${section.video ? video(section.video, { sizes: SPLIT_SIZES }) : shot(section.shot.name, { alt: section.shot.alt, mobile: section.shot.mobile, caption: section.shot.caption, sizes: SPLIT_SIZES })}</div>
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
        <p class="eyebrow">Before you start</p>
        <h2 id="limits-title">${data.limits.title}</h2>
      </div>
      <ul class="limits" role="list" data-reveal>
        ${data.limits.items.map((item) => `<li>${icon('minus')}<span>${item}</span></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="faq-title">
  <div class="container container--text">
    ${sectionHead({ eyebrow: 'Questions', title: `Common questions about ${data.nav}`, id: 'faq-title' })}
    ${faqList(faqs)}
    <p style="margin-top:1.5rem">${linkArrow('/faq/', 'All questions and answers', `platform_${data.slug}_faq`)}</p>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="related-title">
  <div class="container">
    ${sectionHead({ title: 'Related capabilities', id: 'related-title' })}
    <div class="related">
      ${data.related.map((slug) => {
        const other = platformPage(slug);
        return card({ icon: other.icon, title: other.nav, body: other.description, href: `/platform/${other.slug}/`, cta: `Explore ${other.nav}` });
      })}
    </div>
  </div>
</section>

${ctaBand({ id: `cta-${data.slug}` })}
`;
    },
  };
}

export const platformDetailPages = platformPages.map(capabilityPage);

const groups = [
  { title: 'Interview and assess', slugs: ['ai-interviews', 'assessment-hub', 'evaluation-reports', 'interview-integrity', 'technical-assessments'] },
  { title: 'Source and hire', slugs: ['candidate-management', 'talent-intelligence', 'analytics'] },
  { title: 'Plan and govern', slugs: ['workforce-intelligence', 'integrations', 'administration'] },
];

const roles = [
  ['Enterprise admin', 'Sets up the organization and its connections, invites managers and recruiters, and sees dashboards, reports, billing and the GCC workspace.'],
  ['Manager', 'Owns requirements, templates and tests, plans seats, reviews reports and records the final decision.'],
  ['Recruiter', 'Works the engagement queue, schedules interviews and records the recruiter review.'],
  ['Candidate', 'Takes interviews and assessments, reviews skills in Talent Passport and manages consent and privacy requests.'],
  ['Guest', 'Browses the job board, analyzes their CV, practices interviews and requests a real one.'],
];

const foundations = [
  ['lock', 'One identity service', 'Sign-in through OpenID Connect, with short-lived tokens and roles read from the token on every request.'],
  ['database', 'A database per service', 'Each service manages its own records and checks the organization on requests.'],
  ['cpu', 'One AI gateway', 'The language model gateway supports versioned prompts, structured output checks and usage records.'],
  ['key', 'Encrypted recordings', 'Recorded segments are encrypted under a key per session and linked in a hash chain.'],
  ['history', 'Tamper-evident audit log', 'Append-only, hash-chained and verified on a schedule.'],
  ['layers', 'Containers throughout', 'Your team can review hosting and deployment requirements with us.'],
];

/** @type {import('../components/layout.mjs').Page} */
export const platformOverview = {
  path: '/platform/',
  title: 'Platform: AI Interviews, Hiring, Workforce Planning',
  description: 'How SenseHire connects workforce planning, sourcing, skills assessments, AI interviews, integrity checks, evaluation reports and analytics on one platform.',
  priority: 0.9,
  breadcrumbs: [{ name: 'Platform', path: '/platform/' }],
  render: () => html`
${pageHero({
  trail: [{ name: 'Platform', path: '/platform/' }],
  eyebrow: 'Platform overview',
  title: 'From a hiring plan to a <em>reviewed decision.</em>',
  lead: 'Whether you’re hiring for a hospital, a public service team or a factory, start with the work the role involves. Build an interview around it and review the candidate’s answers before deciding.',
  actions: button({ href: '/contact/', label: 'Request a demo', size: 'lg', arrow: true, track: 'cta_demo', trackLabel: 'platform_hero' })
    + button({ href: '/tour/', label: 'Take a tour', size: 'lg', variant: 'secondary', track: 'cta_tour', trackLabel: 'platform_hero' }),
  media: shot('manufacturing-scenario', { alt: 'A production planner describes reworking a shift after a late parts delivery.', mobile: 'manufacturing-response', eager: true, sizes: HERO_SIZES, caption: 'Workplace scenario in a sample manufacturing interview.' }),
})}

<section class="section section--line" aria-labelledby="flow-title">
  <div class="container container--wide">
    ${sectionHead({ eyebrow: 'How it fits together', title: 'Follow a role through the hiring process', id: 'flow-title', lead: 'A plan can lead to a requirement, an assessment, an interview and a decision. Start with the steps your team needs.' })}
    <div class="flow" data-reveal>
      ${[
        ['Plan', 'Seats by quarter, skill gaps and how to fill them.', '/platform/workforce-intelligence/'],
        ['Find', 'Talent Hub, the Talent Map and past interviews.', '/platform/talent-intelligence/'],
        ['Assess', 'Job-like tasks in the candidate’s own time.', '/platform/assessment-hub/'],
        ['Interview', 'Role-specific questions, with checks for fraud.', '/platform/ai-interviews/'],
        ['Decide', 'Two human reviews and a final decision.', '/platform/evaluation-reports/'],
        ['Learn', 'Dashboards, reports and the Analytics Assistant.', '/platform/analytics/'],
      ].map(([title, text, href]) => `<a class="flow__step" href="${href}"><h3 class="h4">${title}</h3><p>${text}</p></a>`)}
    </div>
    <p class="industry-note">${linkArrow('/industries/', 'See interview examples by industry', 'platform_industries')}</p>
  </div>
</section>

<section class="section section--subtle" aria-labelledby="modules-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Capabilities', title: 'Explore the platform by task', id: 'modules-title' })}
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
        <h2 id="roles-title">The people behind each decision</h2>
        <p>Each role has its own workspace and permissions. Recruiters follow their candidates while enterprise admins see activity across the organization.</p>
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
