(() => {
  const project = document.querySelector('#risk-project-value');
  const lossPercent = document.querySelector('#risk-loss-percent');
  const assurance = document.querySelector('#risk-assurance-cost');
  if (!project || !lossPercent || !assurance) return;

  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const lossOutput = document.querySelector('#risk-loss-output');
  const annualOutput = document.querySelector('#risk-annual-output');
  const monthsOutput = document.querySelector('#risk-months-output');

  const update = () => {
    const projectValue = Math.max(0, Number(project.value) || 0);
    const percent = Math.min(100, Math.max(0, Number(lossPercent.value) || 0));
    const monthly = Math.max(1, Number(assurance.value) || 1);
    const exposure = projectValue * percent / 100;
    lossOutput.textContent = money.format(exposure);
    annualOutput.textContent = money.format(monthly * 12);
    monthsOutput.textContent = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(exposure / monthly);
  };

  [project, lossPercent, assurance].forEach((input) => input.addEventListener('input', update));
  document.querySelectorAll('[data-project-value]').forEach((button) => button.addEventListener('click', () => {
    project.value = button.dataset.projectValue;
    update();
  }));
  update();
})();
