const flowContent = {
  1: ['STEP 01','Tell Blueherd what outcome you want.','Your work starts as a project—not a disposable chat. Every conversation, file, decision, task, and agent stays connected to it.','You','Build the customer dashboard. Keep the existing billing system, make it work on mobile, and do not publish anything without me.','Suggest who does it'],
  2: ['STEP 02','Build the team around the work.','Blueherd can divide the job by agent strengths, remaining allowance, dependencies, and project memory. You edit the plan; nothing begins until you say so.','Blueherd','Claude: implementation · Astra: interface · Grok: market research · OpenAI: independent review','Start the plan'],
  3: ['STEP 03','Approve an explanation, not a mystery command.','Explain First turns the agent’s intended actions into a plain-English plan. Ask for changes before work begins, then choose exactly how much authority it receives.','Agent','I will snapshot the project, change only the dashboard, run the tests, and leave publishing untouched.','Go ahead'],
  4: ['STEP 04','See what changed. Keep what works.','Agents can work in separate copies. Compare their results and changed files, comment on exact lines, ask for another opinion, and bring back only the winner.','Review','Astra improved mobile navigation. OpenAI found one accessibility issue. No billing files changed.','Keep this result'],
  5: ['STEP 05','The project gets smarter after every turn.','Blueherd preserves decisions, rejected approaches, reminders, open questions, source links, and handover notes so the next person or agent can continue safely.','Project memory','Decision: preserve the existing billing system. Protected—ask before changing.','Ask your history']
};

document.querySelectorAll('.flow-card').forEach(card => card.addEventListener('click', () => {
  document.querySelectorAll('.flow-card').forEach(x => x.classList.remove('active'));
  card.classList.add('active');
  const c = flowContent[card.dataset.step];
  document.querySelector('.flow-stage').innerHTML = `<div class="flow-copy"><small>${c[0]}</small><h3>${c[1]}</h3><p>${c[2]}</p></div><div class="flow-demo"><span>${c[3]}</span><p>${c[4]}</p><button>${c[5]}</button></div>`;
}));

const permissions = {
  supervised:['Everything goes to a manager.','Best for onboarding, sensitive systems, and people still learning how to judge AI work.'],
  standard:['Company policy decides.','Approved actions proceed, refused actions stop, and higher-risk work goes to the designated reviewer.'],
  trusted:['People can approve their own work.','A Send to manager button remains available whenever something feels risky or unusual.'],
  full:['One conversation can run without pausing.','The exception is visible, applies only to that conversation, and never overrides team rules or publishing holds.']
};
document.querySelectorAll('.permission-picker button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.permission-picker button').forEach(x => x.classList.remove('selected'));
  button.classList.add('selected');
  const p = permissions[button.dataset.mode];
  document.querySelector('.permission-answer').innerHTML = `<b>${p[0]}</b><span>${p[1]}</span>`;
}));

const cases = {
  builders:['FOR BUILDERS','One person can operate like a complete studio.','Use the best model for architecture, implementation, design, research, writing, testing, and review—without becoming the human clipboard between them.',['Several agents on one project','Side-by-side answers and live work','Task and project handoffs','Full editor, terminal, preview, and assets']],
  owners:['FOR OWNERS','Know what is moving without interrupting the work.','See active projects, waiting questions, costs, schedules, risks, credentials, and decisions in one place—then answer only what actually needs you.',['Every project in one operating view','Phone access with no separate app','Hard caps and purchasing controls','Reminders, open questions, and status']],
  teams:['FOR TEAMS','Let employees use AI without surrendering judgment.','Administrators choose models, budgets, approval posture, escalation, and permissions. Employees get clear boundaries and a safe path to ask for help.',['Supervised, Standard, and Trusted tiers','Manager escalation','Plain-English Explain First plans','Continuity through employee turnover']],
  enterprise:['FOR ENTERPRISE','Make AI adoption accountable and durable.','Bring policy, access, infrastructure, knowledge retention, usage control, and release monitoring into the same system that coordinates the work.',['Organization rules and model access','Private and self-hosted infrastructure','Institutional memory with sources','Automated review and release monitoring']]
};
document.querySelectorAll('.use-case').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.use-case').forEach(x => x.classList.remove('selected'));
  button.classList.add('selected');
  const c = cases[button.dataset.case];
  document.querySelector('.case-panel').innerHTML = `<div><p class="kicker">${c[0]}</p><h3>${c[1]}</h3><p>${c[2]}</p></div><ul>${c[3].map(x => `<li>${x}</li>`).join('')}</ul>`;
}));

const menu = document.querySelector('.menu');
const nav = document.querySelector('.topbar nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', open); });
nav.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); });
