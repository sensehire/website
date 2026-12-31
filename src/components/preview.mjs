// @ts-check
import { html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { shot, tabs, linkArrow } from './ui.mjs';

import { industries, industryOptions } from '../content/industries.mjs';

// Share this hint with the homepage preload so the browser downloads one portrait.
export const PREVIEW_SIZES = '(max-width: 720px) 92vw, min(800px, 50vw)';

// Each interview and its panel notes use the same fictional role throughout.
const initial = industries[0];
const clock = [['01:02', '01:18'], ['01:36', '01:54'], ['02:21', '02:40']];
export const examples = industries.map(({id, name, role, turns, evidence, probe, skill}) => ({id, name, role, turns, evidence, probe, skill}));

const portrait = (id) => `<img alt="" src="/assets/img/product/look-${id}-160.webp" width="32" height="40" decoding="async">`;
const waveform = () => html`<span class="wave" aria-hidden="true">${[6,10,6,14,22,12,28,34,15,22,8,14,6,8,18,26,12,20,33,42,28,16,8,18,24,12,20,8,10,6,14,18,9,12,6].map((h,i)=>`<i style="height:${h}px;animation-delay:${i*30}ms"></i>`)}</span>`;

function interview() {
  return html`<div class="interview">
    <div class="interview__stage">
      ${shot('interviewer', {eager:true, sizes:PREVIEW_SIZES, alt:'Emma, the SenseHire AI interviewer, wearing a burgundy blazer at her desk.', caption:false})}
      <span class="interview__name">${icon('audio-lines')} Emma <span>· AI Interviewer</span></span>
      <span class="interview__guest">${portrait('male-2')}</span>
      ${waveform()}
    </div>
    <div class="transcript">
      <div class="transcript__head">${icon('message')} Transcript <span>${icon('briefcase')} <b data-role>${initial.role}</b></span></div>
      <div aria-live="polite" aria-atomic="true">
        ${initial.turns.map(([question,answer],i)=>html`<div class="exchange" data-step="${i}">
          <div class="speech">
            ${portrait('female-4')}
            <div><strong>Emma <span>AI Interviewer</span></strong><time>${clock[i][0]}</time><p>${question}</p></div>
          </div>
          <div class="speech">
            ${portrait('male-2')}
            <div><strong>Candidate</strong><time>${clock[i][1]}</time><p>${answer}</p></div>
          </div>
        </div>`)}
      </div>
      <div class="transcript__nav">
        <button type="button" data-back aria-label="Previous question" disabled>${icon('arrow-right')}</button>
        <span data-progress>1 / ${initial.turns.length}</span>
        <button type="button" data-next><span>Next question</span>${icon('arrow-right')}</button>
      </div>
    </div>
  </div>`;
}

function report() {
  return html`<div class="demo-detail demo-report">
    ${shot('branch-findings',{alt:'Sample findings on a branch service officer’s customer care, the steps they took and a question for the next round.', sizes:PREVIEW_SIZES,caption:'Sample product report · Banking'})}
    <figure class="answer-note" hidden>
      ${icon('message')}
      <figcaption>Candidate answer · <span data-skill></span></figcaption>
      <p data-question></p>
      <blockquote></blockquote>
    </figure>
    <div>
      <p class="eyebrow" data-role>${initial.role}</p>
      <h2>What stood out?</h2>
      <p data-evidence>${initial.evidence}</p>
      <h3 class="h4">Ask in the next round</h3>
      <p data-probe>${initial.probe}</p>
      ${linkArrow('/tour/#evidence','View sample report','preview_evidence')}
    </div>
  </div>`;
}

function mapView() {
  return html`<div class="demo-detail">
    ${shot('talent-map-focus',{alt:'Sample India talent map with candidate counts by city and a ranked list of hiring locations.',sizes:PREVIEW_SIZES,caption:'<span>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></span>'})}
    <div><p class="eyebrow">Talent intelligence</p>
      <h2>Where else could we hire?</h2>
      <p>Use Talent Map to compare skills and experience across cities. Then search Talent Hub for candidates who fit your next branch, clinic or service center.</p>
      ${linkArrow('/platform/talent-intelligence/#talent-map','Explore Talent Map','preview_map')}
      ${linkArrow('/platform/candidate-management/#talent-hub','Search with Talent Hub','preview_hub')}
    </div>
  </div>`;
}

export function preview() {
  return html`<div class="demo-frame" id="preview" aria-label="Interactive product simulation" role="region">
    <div class="demo-status">
      <span><i></i> Simulated demo</span>
      <label class="industry-picker" hidden>
        <span class="sr-only">Choose an interview industry</span>
        ${icon('briefcase')}
        <select data-industry>${industryOptions()}</select>
        ${icon('chevron-down')}
      </label>
    </div>
    ${tabs({id:'hero', label:'Product views',tabs:[
      {key:'interview',label:'AI interview',icon:'video',panel:interview()},
      {key:'report',label:'Evaluation report',icon:'file-text',panel:report()},
      {key:'map',label:'Talent map',icon:'map',panel:mapView()}
    ]})}
  </div>`;
}
