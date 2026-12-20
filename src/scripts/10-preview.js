/* Scripted preview only. The static fallback prints the entire conversation. */
function setupInterviewPreview(examples) {
  const preview = document.getElementById('preview');
  if (!preview || !document.documentElement.classList.contains('js')) return;
  preview.classList.add('interactive');
  const steps = [...preview.querySelectorAll('[data-step]')];
  const back = preview.querySelector('[data-back]');
  const next = preview.querySelector('[data-next]');
  const label = next.querySelector('span');
  const progress = preview.querySelector('[data-progress]');
  let index = 0;
  function showStep(step) {
    index = step;
    steps.forEach((item, i) => {
      item.hidden = i !== index;
      item.classList.toggle('current', i === index);
    });
    back.disabled = index === 0;
    progress.textContent = (index + 1) + ' / ' + steps.length;
    label.textContent = index === steps.length - 1 ? 'View sample report' : 'Next question';
  }
  const select = preview.querySelector('[data-industry]');
  const report = preview.querySelector('.demo-report');
  const reportLink = report.querySelector('a.link-arrow');
  const original = reportLink.getAttribute('href');
  const interviewTab = preview.querySelector('#hero-tab-interview');

  function chooseIndustry(example, explicit) {
    if (explicit) window.dispatchEvent(new CustomEvent('sh:industry', {detail:example.id}));
    select.value = example.id;
    preview.querySelectorAll('[data-role]').forEach(node => { node.textContent = example.role; });
    steps.forEach((node, i) => {
      const [question, answer] = node.querySelectorAll('p');
      question.textContent = example.turns[i][0];
      answer.textContent = example.turns[i][1];
    });
    // Only the banking interview has a matching captured product report.
    const banking = example.id === 'banking';
    report.querySelector('.shot').hidden = !banking;
    report.querySelector('.answer-note').hidden = banking;
    report.querySelector('[data-evidence]').textContent = example.evidence;
    report.querySelector('[data-probe]').textContent = example.probe;
    report.querySelector('[data-skill]').textContent = example.skill;
    report.querySelector('[data-question]').textContent = example.turns[1][0];
    report.querySelector('blockquote').textContent = '“' + example.turns[1][1] + '”';
    reportLink.href = banking ? original : '/industries/#' + example.id;
    reportLink.firstChild.textContent = banking ? 'View sample report' : 'Explore ' + example.name.toLowerCase() + ' roles';
    reportLink.dataset.trackLabel = banking ? 'preview_evidence' : 'industry_' + example.id;
    showStep(0);
  }

  const requested = new URLSearchParams(location.search).get('industry');
  const selected = examples.find(item => item.id === requested);
  chooseIndustry(selected || examples[0], Boolean(selected));
  select.closest('label').hidden = false;
  select.addEventListener('change', () => {
    const example = examples.find(item => item.id === select.value);
    if (!example) return;
    chooseIndustry(example, true);
    const url = new URL(location.href);
    url.searchParams.set('industry', example.id);
    history.replaceState(history.state, '', url);
    interviewTab.click();
    if (window.shTrack) window.shTrack('preview_industry', example.id);
  });
  back.addEventListener('click', () => {
    showStep(index - 1);
    if (back.disabled) next.focus();
  });
  next.addEventListener('click', () => {
    if (index + 1 < steps.length) showStep(index + 1);
    else {
      const report = document.getElementById('hero-tab-report');
      report.click();
      report.focus();
      preview.scrollIntoView({ block:'start' });
    }
  });
}
