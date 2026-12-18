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
  const allFeatures = nav?.querySelector('a[href="features.html"]');
  if (allFeatures && !nav.querySelector('a[href="whats-new.html"]')) allFeatures.insertAdjacentHTML('beforebegin','<a href="whats-new.html">What’s new</a>');
  if (allFeatures && !nav.querySelector('a[href="costs.html"]')) allFeatures.insertAdjacentHTML('beforebegin','<a href="costs.html">Costs</a>');

  const latestMarkup = `<section class="latest-product" id="latest"><div class="wrap"><div class="latest-head"><div><span class="eyebrow">BLUEHERD 0.15.10 · DECEMBER 2026</span><h2>The workspace now remembers, delegates, and carries work forward.</h2></div><p>Blueherd has moved beyond keeping agents together. It now gives a project shared memory, proposes which agent should do each part, lets you keep the best result from Compare, and prevents a provider limit from becoming a dead end.</p></div><div class="latest-grid"><article><span>01 · REMEMBER</span><h3>Project memory every agent can follow.</h3><p>Store decisions, working rules, protected areas, rejected approaches, known problems, facts, and unresolved questions once. Every supported agent receives the same project knowledge.</p></article><article><span>02 · DIRECT</span><h3>Describe the outcome. Review the proposed team.</h3><p>“Suggest who does it” considers agent strengths, available allowance, dependencies, and project memory—then presents an editable plan before anything starts.</p></article><article><span>03 · CHOOSE</span><h3>Compare work, then keep the best one.</h3><p>Inspect each agent’s changed files line by line. Bring the chosen version into the real project only after a snapshot, without committing it automatically.</p></article><article><span>04 · CONTINUE</span><h3>When one agent hits a limit, the work keeps moving.</h3><p>Hand the unfinished turn to the available agent with the most room, including the original request, recent context, changed files, and any unsent message.</p></article></div><div class="latest-actions"><a class="button" href="whats-new.html">Explore the newest capabilities</a><a class="text-link" href="../changelog.html">Read the complete changelog</a></div></div></section>`;
  if (location.pathname.endsWith('/next/') || location.pathname.endsWith('/next/index.html')) {
    const tour = document.querySelector('#tour');
    tour?.insertAdjacentHTML('beforebegin', latestMarkup);
  }
  if (location.pathname.endsWith('/next/features.html')) {
    document.querySelector('main .page-section')?.insertAdjacentHTML('beforebegin', latestMarkup);
  }

  const existingCalculator = document.querySelector('.calculator');
  if (!existingCalculator) {
    document.querySelector('.site-footer')?.insertAdjacentHTML('beforebegin', `<section class="global-cost"><div class="wrap"><div class="global-cost-head"><div><span class="eyebrow">THE COST OF A WAY BACK</span><h2>What would rebuilding this work cost?</h2><p>When a damaged system is no longer trustworthy, a clean rebuild can approach the original investment once rediscovery, migration, validation, and downtime are included.</p></div><a class="text-link" href="costs.html">Open the full cost explanation</a></div><div class="rebuild-calculator"><label>Current development investment <span>$ <input data-rebuild-value type="number" value="50000" min="0"></span></label><label>Likely portion rebuilt <span><input data-rebuild-share type="number" value="90" min="0" max="150"> %</span></label><label>Monthly AI assurance budget <span>$ <input data-rebuild-monthly type="number" value="250" min="1"></span></label><div class="rebuild-result"><small>ILLUSTRATIVE REBUILD COST</small><b data-rebuild-output>$45,000</b><span><strong data-rebuild-months>180</strong> months of the entered assurance budget</span></div></div><div class="local-protection-note"><b>Backups and snapshots do not burn AI usage.</b><span>Creating a local snapshot, recording an approval, and restoring files are local product operations. Tokens are used only when you ask a model to explain, review, summarize, monitor, or perform other AI work.</span></div></div></section>`);
  }

  const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
  const wireRebuild = root => {
    const value=root.querySelector('[data-rebuild-value]'),share=root.querySelector('[data-rebuild-share]'),monthly=root.querySelector('[data-rebuild-monthly]'),output=root.querySelector('[data-rebuild-output]'),months=root.querySelector('[data-rebuild-months]');
    const update=()=>{const rebuild=(+value.value||0)*(+share.value||0)/100,month=Math.max(1,+monthly.value||1);output.textContent=money(rebuild);months.textContent=new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(rebuild/month)};
    [value,share,monthly].forEach(input=>input.addEventListener('input',update));update();
  };
  document.querySelectorAll('.rebuild-calculator').forEach(wireRebuild);

  if (existingCalculator) {
    const value=document.querySelector('#project-value'),share=document.querySelector('#loss-percent'),monthly=document.querySelector('#assurance-cost');
    if(value&&share&&monthly){share.value='90';share.closest('label').firstChild.textContent='Likely portion rebuilt ';document.querySelector('#calculator h3').textContent='Compare a likely rebuild with added assurance.';document.querySelector('#calculator .calculator>div>p').textContent='When the result is no longer trustworthy, rebuilding can be more practical than repairing. Estimate how much of the original investment would need to be recreated.';document.querySelector('#loss-output').previousElementSibling.textContent='ILLUSTRATIVE REBUILD COST';const update=()=>{const rebuild=(+value.value||0)*(+share.value||0)/100,month=Math.max(1,+monthly.value||1);document.querySelector('#loss-output').textContent=money(rebuild);document.querySelector('#annual-output').textContent=money(month*12);document.querySelector('#months-output').textContent=(rebuild/month).toFixed(1)};[value,share,monthly].forEach(input=>input.addEventListener('input',update));update()}
    document.querySelector('#calculator .wrap')?.insertAdjacentHTML('beforeend','<div class="local-protection-note"><b>Backups and snapshots do not burn AI usage.</b><span>Snapshots, backup records, approval logs, and local restores are product operations. Model usage begins only when you request AI explanation, review, recap, monitoring, or other model work.</span></div>');
  }
  const costHome = document.querySelector('.global-cost .wrap') || document.querySelector('#calculator .wrap');
  costHome?.insertAdjacentHTML('beforeend','<div class="usage-modes"><div><span class="eyebrow">ONE-CLICK USAGE MODES</span><h3>Choose the result and cost posture that fits the work. Local backups and snapshots stay on in every mode without using model tokens.</h3></div><article><b>Best</b><span>Top approved model, full effort, automatic second opinion.</span></article><article><b>Balanced</b><span>Capable model, normal effort, additional AI checks when requested.</span></article><article><b>Saver</b><span>Lower-cost model, lower effort, concise replies, optional AI extras off.</span></article></div>');
})();
