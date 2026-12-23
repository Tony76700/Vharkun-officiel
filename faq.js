(() => {
  'use strict';
  const controls = document.querySelector('#faq-controls');
  const input = document.querySelector('#faq-search');
  const results = document.querySelector('#faq-results');
  const empty = document.querySelector('#faq-empty');
  const groups = [...document.querySelectorAll('.faq-group')];
  if (!controls || !input || !results || !empty || !groups.length) return;
  const buttons = [...controls.querySelectorAll('[data-filter]')];
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr').replace(/[’']/g, ' ');
  const entries = groups.map(group => ({group, category: group.dataset.category, items: [...group.querySelectorAll('.faq-item')].map(item => ({item, text: normalize(`${item.textContent} ${item.dataset.keywords} ${group.querySelector('h2').textContent}`)}))}));
  let selected = 'all';
  const render = () => {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    let total = 0;
    entries.forEach(({group, category, items}) => {
      let count = 0;
      items.forEach(({item, text}) => {
        const match = (selected === 'all' || selected === category) && terms.every(term => text.includes(term));
        item.hidden = !match;
        if (match) count++;
      });
      group.hidden = count === 0;
      total += count;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
    results.textContent = `${total} question${total === 1 ? '' : 's'} affichée${total === 1 ? '' : 's'}`;
    empty.hidden = total !== 0;
  };
  const reset = () => { input.value = ''; selected = 'all'; render(); input.focus(); };
  input.addEventListener('input', render);
  buttons.forEach(button => button.addEventListener('click', () => { selected = button.dataset.filter; render(); }));
  document.querySelector('#faq-reset').addEventListener('click', reset);
  document.querySelector('#faq-empty-reset').addEventListener('click', reset);
  const openAnchor = () => {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target?.classList.contains('faq-item')) { selected='all'; input.value=''; render(); target.open=true; target.scrollIntoView({block:'start'}); }
  };
  controls.hidden = false;
  render(); openAnchor(); window.addEventListener('hashchange', openAnchor);
})();
