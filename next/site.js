(() => {
  const nav = document.querySelector('.nav-links');
  document.querySelector('.mobile-menu')?.addEventListener('click', e => {
    const open = nav.classList.toggle('is-open');
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  const panels = {
    connect: ['Bring every agent into view.', 'Claude, Codex, Gemini, OpenCode, and the projects they serve become one visible operation.', [['Claude · Product app','Working'],['Astra · Marketing site','Reply ready'],['Codex · Mobile companion','Needs approval']]],
    direct: ['Give the right work to the right mind.', 'Compare answers live or carry one agent’s recommendation to another specialist without rebuilding the context.', [['Claude','Recommended a product site'],['Astra','Designing the experience'],['Reviewer','Queued automatically']]],
    review: ['Understand, approve, and recover.', 'Explain First, snapshots, second opinions, and sandbox review create a clear path from request to trusted change.', [['Plan','Explained in plain English'],['Snapshot','Saved before the turn'],['Review','Second agent checking']]],
    remember: ['Keep the decision, not just the chat.', 'Ask across history, surface unanswered questions, save replies as project to-dos, and help the next employee continue safely.', [['History','24 conversations searched'],['Open questions','2 decisions waiting'],['Project recap','Ready with sources']]]
  };
  const renderTour = key => {
    const panel = document.querySelector('#tour-panel'); if (!panel || !panels[key]) return;
    const [title, copy, rows] = panels[key];
    panel.innerHTML = `<span class="eyebrow">HOW IT WORKS</span><h3>${title}</h3><p>${copy}</p><div class="tour-visual">${rows.map(r=>`<div class="agent-row"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>`;
    document.querySelectorAll('.tour-step').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tour===key)));
  };
  document.querySelectorAll('.tour-step').forEach(b=>b.addEventListener('click',()=>renderTour(b.dataset.tour)));
  if(document.querySelector('#tour-panel')) renderTour('connect');
  const q=s=>document.querySelector(s), money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
  const update=()=>{const value=+q('#project-value')?.value||0,loss=+q('#loss-percent')?.value||0,monthly=+q('#assurance-cost')?.value||1;if(!q('#loss-output'))return;q('#loss-output').textContent=money(value*loss/100);q('#annual-output').textContent=money(monthly*12);q('#months-output').textContent=(value*loss/100/monthly).toFixed(1)};
  ['#project-value','#loss-percent','#assurance-cost'].forEach(s=>q(s)?.addEventListener('input',update)); update();
})();
