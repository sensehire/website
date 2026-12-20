// @ts-check
import { html } from '../lib/html.mjs';
import { button, linkArrow, pageHero, tabs, sectionHead, shot, faqList, faqJsonLd, ctaBand } from '../components/ui.mjs';
import { industries } from '../content/industries.mjs';
import { pickFaqs } from '../content/faqs.mjs';
import { absoluteUrl } from '../site.config.mjs';

const questions = pickFaqs(['product.industries', 'product.presets', 'product.scores', 'product.decides']);
const trail = [{ name: 'Industries', path: '/industries/' }];

/** @param {typeof industries[number]} example */
function roleGuide(example) {
  const { id, name, role, topic, skill, turns, evidence, probe, another } = example;
  return html`<article class="industry-guide" id="${id}" aria-labelledby="guide-${id}">
    <div class="industry-brief">
      <p class="eyebrow">${name} · Sample interview</p>
      <h2 id="guide-${id}">${role}</h2>
      <p class="brief-topic">${topic}</p>
      <div class="brief-quote">
        <img src="/assets/img/product/look-female-4-160.webp" width="48" height="48" loading="lazy" alt="">
        <div><p>Emma · AI interviewer</p><blockquote>${turns[0][0]}</blockquote></div>
      </div>
      <div class="brief-quote">
        <img src="/assets/img/product/look-male-2-160.webp" width="48" height="48" loading="lazy" alt="">
        <div><p>Candidate</p><blockquote>${turns[0][1]}</blockquote></div>
      </div>
      <details class="brief-followups">
        <summary>Read both follow-up answers</summary>
        ${turns.slice(1).map(([question,answer]) => html`<p><strong>${question}</strong></p><blockquote>${answer}</blockquote>`)}
      </details>
      ${linkArrow('/?industry='+id+'#preview', 'Step through the interview', 'industry_preview_'+id)}
    </div>
    <div class="industry-review">
      <p class="eyebrow">Panel guide</p>
      <h3>${skill}</h3>
      <p>${evidence}</p>
      <h4>Ask next</h4>
      <p>${probe}</p>
      <div class="another-role"><h4>Another role · ${another[0]}</h4><p>${another[1]}</p></div>
      ${button({ href:'/contact/?industry='+id, label:'Request a demo', arrow:true, track:'cta_demo', trackLabel:'industry_'+id })}
      ${id==='technology' ? linkArrow('/solutions/technology-hiring/', 'Technical hiring', 'industry_tech') : ''}
    </div>
  </article>`;
}

/** @type {import('../components/layout.mjs').Page} */
export const industryPage = {
  path: '/industries/',
  title: 'AI Interviews by Industry and Role',
  description: 'Explore sample interview questions and review criteria for banking, finance, government, education, manufacturing, retail, healthcare, telecom and more.',
  priority: 0.9,
  breadcrumbs: trail,
  jsonLd: [
    {
      '@context':'https://schema.org', '@type':'ItemList',
      name: 'Sample interviews by industry',
      itemListElement: industries.map((item, index) => ({
        '@type':'ListItem', position:index+1, name:item.name+' · '+item.role, url:absoluteUrl('/industries/#'+item.id),
      })),
    },
    faqJsonLd(questions),
  ],
  render: () => html`
${pageHero({
  trail,
  eyebrow: 'Hiring by industry',
  title: 'Interview for <em>the work people do.</em>',
  lead: 'Choose an industry to explore a sample question, a candidate’s answer and what a hiring panel could ask next.',
})}
<section class="section section--flush-top" aria-label="Industry examples">
  <div class="container">
    ${tabs({id:'industry',label:'Choose an industry',class:'industry-tabs',tabs:industries.map(item=>({
      key:item.id,label:item.name,icon:item.icon,panel:roleGuide(item),
    }))})}
    <p class="note industry-note">These examples use fictional conversations. Adapt the questions and review criteria with people who know the job.</p>
  </div>
</section>
<section class="section section--subtle" aria-labelledby="adapt-heading">
  <div class="container">
    <div class="split split--even">
      <div class="split__copy">
        <p class="eyebrow">Building your interview</p>
        <h2 id="adapt-heading">Start with a decision someone makes <em>on the job.</em></h2>
        <p>Ask a team lead for a situation that comes up often. Agree on what a good answer should cover, then add the question to your bank.</p>
        <p>Use a role preset or build your own template. Choose the sections, their weights and the exercises candidates will see. A scenario lets people describe the situation, their task, the action they took and the result.</p>
        ${linkArrow('/platform/ai-interviews/', 'How interviews work', 'industry_setup')}
      </div>
      ${shot('manufacturing-scenario',{mobile:'manufacturing-response',alt:'The Scenario tab of a production planning interview, with a fictional answer about a late delivery.',sizes:'(min-width: 960px) min(690px, 46vw), 94vw',caption:'Scenario response in SenseHire · Sample manufacturing interview'})}
    </div>
    <div class="split split--even split--top">
      <div class="split__copy"><p class="eyebrow">Human review</p><h2>What still needs <em>a person?</em></h2></div>
      <div class="split__body">
        <p>Have a domain specialist review the questions and sample answers before using a template. A recruiter and a manager review the interview evidence before the hiring team records its decision.</p>
        <p>Keep credential checks, practical demonstrations and any formal selection process with the people responsible for them. For example, a conversation about a clinic schedule cannot establish clinical competence.</p>
        ${linkArrow('/responsible-ai/', 'Review the safeguards', 'industry_responsibility')}
      </div>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="industry-questions">
  <div class="container container--text">
    ${sectionHead({ title:'Questions about hiring across industries',id:'industry-questions' })}
    ${faqList(questions)}
  </div>
</section>
${ctaBand({id:'cta-industries', title:'Hiring for a different role?', text:'Bring a job description and one situation candidates should be able to handle. We’ll show how to build an interview around it.',secondary:{href:'/pricing/', label:'Compare plans'}})}
`,
};
