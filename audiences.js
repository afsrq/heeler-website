const audiences = {
  home: {
    kicker: "FOR HOME & INDIVIDUAL BUILDERS",
    title: "Your ideas move faster when nothing gets lost.",
    summary: "Bring every AI, project, answer, and unfinished question into one calm workspace. Experiment boldly—with a snapshot before every turn and a clear way back.",
    scenario: ["A Saturday project without the tab storm", "Ask three agents for an approach, pass the best idea to the strongest builder, preview the result, then undo the whole turn if it heads the wrong way."],
    cta: ["A personal AI workshop", "For apps, sites, research, home automation, creative work, and whatever you decide to try next."],
    href: "index.html#new-controls",
    features: [
      ["All your projects at once", "See 1–32+ projects and agents without hopping between provider windows."],
      ["Undo the entire turn", "blueherd snapshots the project before an agent works. One button makes the last attempt disappear."],
      ["The right model for the moment", "Compare answers, use companion presets, and pass context to the agent best suited for the next step."],
      ["Never lose the thread", "Ask your history, revisit open questions, jump back to the original prompt, and turn a reply into a to-do."],
      ["Build with your voice", "Dictate prompts, hear replies aloud, check status hands-free, and approve in your own words."],
      ["Run it your way", "Use your computer, a home server, remote browser access, or supported free and local model options."]
    ]
  },
  business: {
    kicker: "FOR SMALL BUSINESS & GROWING TEAMS",
    title: "Operate like a bigger team—without becoming one.",
    summary: "Coordinate client work, recurring operations, multiple projects, and the people responsible for them. Keep budgets visible and make knowledge survive the handoff.",
    scenario: ["Monday morning, already organized", "Scheduled agents prepare reports before the team arrives. The owner sees what is working, what needs approval, what it cost, and every open question from one dashboard."],
    cta: ["Leverage without the loose ends", "More work can move in parallel while owners keep the decisions, costs, credentials, and client history in view."],
    href: "index.html#business-approvals",
    features: [
      ["One view across the business", "Run separate projects, clients, and agents together while keeping each conversation and responsibility clear."],
      ["Practical team supervision", "Use Supervised, Standard, or Trusted access, with manager escalation when someone is unsure."],
      ["Spending caps that stop", "Set hard limits per project or agent so work pauses instead of surprising you with a bill."],
      ["Automatic quality checks", "Have a second AI review finished work and flag issues before a person spends time on it."],
      ["Continuity through turnover", "Ask years of history, create instant recaps, preserve credentials behind protection, and onboard the next person faster."],
      ["Automate the repeatable work", "Schedule synthetic conversations with defined permissions—even when the original provider lacks scheduling."]
    ]
  },
  enterprise: {
    kicker: "FOR ENTERPRISE & GOVERNED AI",
    title: "Give people AI power without giving up control.",
    summary: "Apply oversight to approvals, models, spending, infrastructure, and risky changes. Preserve institutional knowledge while teams and responsibilities change around it.",
    scenario: ["A risky change, handled like one", "A trusted employee escalates the decision. Authorized teammates vote, a backup is created, a manager-selected monitor watches the release, and the history remains auditable."],
    cta: ["AI adoption with a control plane", "Let teams move at different trust levels while leadership keeps policy, purchasing power, infrastructure, and continuity."],
    href: "index.html#team-release-controls",
    features: [
      ["Policy-backed approvals", "Route everything to a manager, follow company allow/refuse/sign-off lists, or let trusted people approve with escalation."],
      ["Govern models and money", "Control paid-model access, employee purchasing power, project caps, and the point where an agent must stop."],
      ["Sandbox in both directions", "Send a scrubbed copy in, let agents work freely, inspect every change, and bring back only what you accept."],
      ["Private infrastructure choices", "Use enterprise servers, private cloud or rented clusters, or hardware located inside your own facilities."],
      ["Safe release controls", "Combine team votes, automatic pre-change backups, reviewable diffs, and manager-chosen monitoring software."],
      ["Institutional memory", "Search conversations across projects with sources, create role handoffs, and keep critical work understandable after turnover."]
    ]
  }
};

const tabs = [...document.querySelectorAll("[data-audience]")];
const featureList = document.querySelector("#feature-list");

function setAudience(name, updateHash = true) {
  const data = audiences[name] || audiences.home;
  tabs.forEach((tab) => {
    const selected = tab.dataset.audience === name;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  document.querySelector("#audience-panel").setAttribute("aria-labelledby", `tab-${name}`);
  document.querySelector("#panel-kicker").textContent = data.kicker;
  document.querySelector("#panel-title").textContent = data.title;
  document.querySelector("#panel-summary").textContent = data.summary;
  const scenario = document.querySelector("#panel-scenario");
  scenario.replaceChildren();
  const scenarioTitle = document.createElement("b");
  scenarioTitle.textContent = data.scenario[0];
  const scenarioCopy = document.createElement("p");
  scenarioCopy.textContent = data.scenario[1];
  scenario.append(scenarioTitle, scenarioCopy);
  featureList.replaceChildren(...data.features.map(([title, copy]) => {
    const article = document.createElement("article");
    article.className = "feature";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = copy;
    article.append(heading, paragraph);
    return article;
  }));
  document.querySelector("#cta-title").textContent = data.cta[0];
  document.querySelector("#cta-copy").textContent = data.cta[1];
  document.querySelector("#panel-link").href = data.href;
  if (updateHash) history.replaceState(null, "", `#${name}`);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setAudience(tab.dataset.audience));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    setAudience(tabs[next].dataset.audience);
  });
});

const initial = location.hash.slice(1);
setAudience(audiences[initial] ? initial : "home", false);
window.addEventListener("hashchange", () => {
  const name = location.hash.slice(1);
  if (audiences[name]) setAudience(name, false);
});
