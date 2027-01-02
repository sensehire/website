// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from '../components/icons.mjs';
import { industries } from '../content/industries.mjs';
import { preview, PREVIEW_SIZES } from '../components/preview.mjs';
import { shot, shotSrcset, button, linkArrow, tabs, ctaBand, faqList, faqJsonLd } from '../components/ui.mjs';
import { video, videoJsonLd } from '../components/video.mjs';
import { plans, inr } from '../content/plans.mjs';
import { pickFaqs } from '../content/faqs.mjs';
import { absoluteUrl } from '../site.config.mjs';

const homeFaqs = pickFaqs(['product.industries','product.scenario','assessments.what','product.integrations','integrity.fraud','integrity.bias','candidates.support','pricing.trial']);
const SHOWCASE_SIZES = '(min-width: 801px) min(780px, 51vw), 94vw';
/** @type {{ key: string, label: string, icon: string, title: string, copy: string, href: string, more: string, video?: string, image?: string, mobile?: string, alt?: string }[]} */
const stages = [
  {
    key:'overview', label:'Overview', icon:'play', title:'See how a team gets from an open role to a decision.',
    copy:'Search for candidates, interview with structure and check the evidence. In just over a minute, see who does what and where people decide.',
    href:'/tour/', more:'Take the full tour', video:'get-started'
  },
  {
    key:'voice', label:'Voice interviews', icon:'audio-lines', title:'Start with the job. Follow the answer.',
    copy:'A pupil thinks one eighth is bigger than one sixth. A teacher suggests drawing two equal strips. The interviewer asks why they must be equal and keeps the answer for the panel.',
    href:'/platform/ai-interviews/', more:'Explore AI interviews', image:'education-interview', mobile:'education-focus',
    alt:'Nadia interviewing a maths teacher about a common misunderstanding with fractions.'
  },
  {
    key:'assessment', label:'Assessments', icon:'list-checks', title:'See the work before you meet.',
    copy:'Which stores need a visit this week? Give candidates the orders and ask for a query. A rule checks the result, and a reviewer reads the reasoning.',
    href:'/platform/assessment-hub/', more:'Explore Assessment Hub', image:'assessment-task', mobile:'assessment-task-focus',
    alt:'A candidate writes a query for a sample task and checks its result before submitting.'
  },
  {
    key:'review', label:'Human review', icon:'user-check', title:'Check the answer behind the score.',
    copy:'Did the branch officer call back by four as promised? Check the transcript and the evidence behind the score. Apply the same criteria to everyone interviewing for the role.',
    href:'/platform/evaluation-reports/', more:'Explore evaluation reports', image:'branch-findings',
    alt:'The report highlights a promised callback and suggests asking who would take over a longer delay.'
  },
  {
    key:'code', label:'Code &amp; design', icon:'code', title:'Add a practical task when the role calls for it.',
    copy:'For a software role, ask candidates to write and run code or sketch a system on the whiteboard. Review the code and the diagram alongside their explanation.',
    href:'/platform/technical-assessments/', more:'Explore coding and whiteboard', image:'interview-code', mobile:'interview-code-focus',
    alt:'A separate engineering example with a Python order handler in the code editor.'
  },
];
const teams = [
  ['Enterprise hiring', 'Scale first rounds across teams with shared rubrics and recorded reviews.', 'enterprise-hiring'],
  ['Campus hiring', 'Upload the CVs of a drive, send everyone the same assessment and track the results.', 'high-volume-hiring'],
  ['Global Capability Centers', 'See the state of every seat, then hire, move or train to fill it.', 'gcc'],
  ['Recruitment agencies', 'Organize shortlists and interview evidence by role.', 'recruitment-agencies'],
  ['Small teams', 'Run a structured first round without coordinating a panel.', 'small-teams'],
  ['Technology hiring', 'Bring coding, system design and discussion into one interview.', 'technology-hiring'],
];
const pricedPlans = plans.filter(p=>p.monthly);
const platformLinks = [
  ['map','Talent Map','Compare skills and experience by location.', '/platform/talent-intelligence/#talent-map'],
  ['users','Talent Hub','Search your candidate pool and build a shortlist.', '/platform/candidate-management/#talent-hub'],
  ['file-text','CV Analysis','See strengths, gaps and suggested edits to your CV.', '/candidate-experience/#cv-analysis'],
  ['briefcase','Public Job Board','Sign in to explore openings and request an interview.', '/candidate-experience/#job-board'],
  ['send','Engagement Queue','Know whom to contact next, and what to do.', '/platform/candidate-management/#engagement'],
  ['network','GCC workspace','Plan seats by quarter and close skill gaps.', '/platform/workforce-intelligence/'],
  ['sparkles','SenseMate Analytics','Ask about your hiring and check the count.', '/platform/analytics/#assistant'],
  ['plug','Integrations','Connect Greenhouse or Keka and keep your records.', '/platform/integrations/'],
];

const integrityChecks = [
  ['scan-face','Photo matching and liveness','Compare camera images with the starting photo. A prompt to turn the head helps check that someone is present.'],
  ['audio-lines','Voice changes and lip movement','A second voice or speech without matching lip movement can prompt a closer look at an answer.'],
  ['eye','Browser and side camera activity','Leaving the interview window can trigger a screenshot. Side camera images can help reviewers check for another device.'],
];

export default {
  path: '/',
  title: 'AI Interviews, Assessments and Talent Intelligence',
  fullTitle: 'SenseHire | AI Interviews, Assessments & Talent Intelligence',
  description: 'Run structured AI interviews and skills assessments in any industry. Check the evidence behind each score, let people decide and plan the seats you need next.',
  priority: 1,
  head: `<link rel="preload" as="image" type="image/avif" imagesrcset="${shotSrcset('interviewer', 'avif')}" imagesizes="${PREVIEW_SIZES}" fetchpriority="high">`,
  videos: ['get-started'],
  jsonLd: [
    {
      '@context':'https://schema.org','@type':'SoftwareApplication', name:'SenseHire',
      applicationCategory:'BusinessApplication', applicationSubCategory:'AI interview and talent intelligence platform',
      operatingSystem:'Web',url:absoluteUrl('/'),screenshot:absoluteUrl('/assets/img/product/branch-interview-1200.webp'),
      description:'Structured AI interviews and skills assessments across industries, with evidence for every score, interview fraud checks, workforce planning and human-reviewed decisions.',
      featureList:['Structured AI interviews in five spoken languages','Skills assessments with ten task types','Evaluation reports with cited answers','Interview integrity checks with human review','Talent Hub, Talent Map and Talent Rediscovery','Engagement Queue and interview scheduling','GCC seat planning and skill gaps','Dashboards, hiring reports and SenseMate Analytics','Greenhouse and Keka connections'],
      offers:pricedPlans.map(p=>({'@type':'Offer', name:p.name, price:String(p.monthly),priceCurrency:'INR',url:absoluteUrl('/pricing/#'+p.id),description:`${p.name} plan, per month including GST`})),
    },
    faqJsonLd(homeFaqs),
    videoJsonLd('get-started'),
  ],
  render:()=>html`
<section class="hero" aria-labelledby="headline">
  <div class="hero__background" aria-hidden="true"></div>
  <div class="container container--wide">
    <div class="hero__copy">
      <h1 class="display" id="headline">AI interviews. <em>Human decisions.</em></h1>
      <p class="lead">From bank branches to classrooms and factory floors, SenseHire asks questions built around the job. Your team reviews the answers and decides.</p>
      <div class="btn-row btn-row--center">
        ${button({href:'/tour/',label:icon('play')+' Take a tour',size:'lg',variant:'secondary',track:'cta_tour',trackLabel:'hero'})}
        ${button({href:'/industries/',label:icon('globe')+' Explore hiring by industry',size:'lg',variant:'teal',arrow:true})}
      </div>
      <nav class="hero-assurance" aria-label="Interview safeguards">
        <a href="#fraud-detection">${icon('shield-check')} Fraud detection</a>
        <a href="/responsible-ai/">${icon('scale')} Fair evaluation</a>
        <a href="/security/#privacy">${icon('lock')} Privacy controls</a>
      </nav>
    </div>
    ${preview()}
  </div>
</section>
<section class="section home-industries" aria-labelledby="industries-title">
  <div class="container">
    <div class="section-head section-head--center">
      <p class="eyebrow">Industries</p>
      <h2 id="industries-title">What would you ask <em>in your industry?</em></h2>
    </div>
    <nav class="industry-links" aria-label="Sample questions by industry">
      ${industries.map(({id,name,icon:symbol})=>html`<a href="/industries/#${id}" data-track="industry" data-track-label="${id}">${icon(symbol)} ${name}</a>`)}
    </nav>
    <p class="industry-note">Hiring for another field? ${linkArrow('/contact/?industry=other','Bring your own role','home_custom_role')}</p>
  </div>
</section>
<section class="section section--subtle" id="fraud-detection" aria-labelledby="fraud-heading">
  <div class="container integrity-feature">
    <div>
      <p class="eyebrow">Interview fraud detection</p>
      <h2 id="fraud-heading">Spot a warning sign. <em>Check the evidence.</em></h2>
      <p>In a monitored interview, SenseHire can flag possible impersonation or outside help. Reviewers see when each flag appeared and what triggered it.</p>
      <div class="integrity-checks">
        ${integrityChecks.map(([symbol,title,body],i)=>html`<details name="fraud-check"${i===0?' open':''}>
          <summary>${icon(symbol)}<span>${title}</span>${icon('chevron-down')}</summary>
          <p>${body}</p>
        </details>`)}
      </div>
      ${linkArrow('/platform/interview-integrity/','Explore all fraud checks','home_fraud_checks')}
    </div>
    <div class="integrity-example">
      ${shot('report-card-integrity',{alt:'Sample integrity report. All 41 identity photos match, and one low-severity incident for looking away awaits review.',sizes:'(min-width: 871px) min(730px, 48vw), 94vw',caption:'Sample interview report · Integrity review'})}
      <h3>What if a candidate looks away?</h3>
      <p>A noise in the room might explain it. Flags can affect scores, so reviewers should check the evidence and hear the candidate’s explanation before deciding. Candidates can appeal.</p>
      ${linkArrow('/candidate-experience/#rights','How candidates can respond','home_appeal')}
    </div>
  </div>
</section>
<section class="section section--line home-product" aria-labelledby="product-title">
  <div class="container">
    <div class="section-head section-head--center">
      <p class="eyebrow">Inside the platform</p>
      <h2 id="product-title">Choose what fits <em>the role.</em></h2>
    </div>
    ${tabs({id:'room',label:'Interview rounds',tabs:stages.map(s=>({
      ...s,panel:html`<div class="showcase">
        <div><h3>${s.title}</h3><p>${s.copy}</p>${linkArrow(s.href,s.more,'round_'+s.key)}</div>
        ${s.video ? video(s.video,{sizes:SHOWCASE_SIZES}) : shot(s.image,{alt:s.alt,mobile:s.mobile,sizes:SHOWCASE_SIZES,caption:'SenseHire product screen with sample data.'})}
      </div>`
    }))})}
    <nav class="capabilities" aria-label="More of the platform">
      ${platformLinks.map(([symbol,title,text,href])=>html`<a href="${href}">
        ${icon(symbol)}<span><strong>${title}</strong>${text}</span>${icon('arrow-up-right')}
      </a>`)}
    </nav>
  </div>
</section>
<section class="section for-teams section--subtle" aria-labelledby="teams-title">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Solutions</p><h2 id="teams-title">Where does hiring <em>slow down?</em></h2>
      <p class="lead">See where candidates get stuck and estimate how much time your team could save on first rounds.</p>
      <div class="help-links">
        ${linkArrow('/platform/analytics/#reports','Explore hiring reports','home_reports')}
        ${linkArrow('/roi-calculator/','Estimate time saved','home_roi')}
      </div>
      ${shot('manager-dashboard', {alt:'Manager dashboard with reviews to do now, the health of each open requirement and the interviews of the day.',mobile:'manager-dashboard-focus',sizes:'(min-width: 801px) min(562px, 37vw), 94vw',caption:'Manager dashboard with sample data.'})}
    </div>
    <div class="team-list">${teams.map(([title,text,path])=>html`<a href="/solutions/${path}/"><span><strong>${title}</strong>${text}</span>${icon('arrow-up-right')}</a>`)}</div>
  </div>
</section>
<section class="section" aria-labelledby="start-title">
  <div class="container">
    <div class="decision-grid">
      <div class="decision-trust">
        ${icon('shield-check')}<h2 id="start-title">Privacy and audit trails</h2>
        <p>Candidates can review consent and request their data. Hiring teams record decisions and reasons for overrides. A tamper-evident audit log helps authorized staff investigate changes.</p>
        <div>${linkArrow('/security/#privacy','Privacy controls')}${linkArrow('/security/#audit','Audit trail')}</div>
      </div>
      <div class="decision-price">
        ${icon('wallet')}<h2>Start with a 14-day trial</h2>
        <p>Try one of your open roles. Paid organization plans start at ${inr(pricedPlans[0].monthly ?? 0)} a month including GST.</p>
        <div>${linkArrow('/contact/?interest=trial','Request a free trial','home_trial')}${linkArrow('/pricing/','Compare plans','home_plans')}</div>
      </div>
    </div>
    <div class="home-faq">
      <div class="section-head"><p class="eyebrow">FAQs</p><h2>Common questions</h2><div class="help-links">${linkArrow('/faq/','Browse all FAQs')}${linkArrow('/candidate-experience/#support','Help and Support')}</div></div>
      ${faqList(homeFaqs)}
    </div>
  </div>
</section>
${ctaBand({id:'cta-home',title:'See your own role in SenseHire',text:'Bring a job description. We’ll walk through the interview and the report your hiring team would review.',secondary:{href:'/contact/#sales',label:'Connect us'}})}
`,
};
