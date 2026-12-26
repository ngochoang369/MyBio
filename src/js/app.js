const $ = (sel) => document.querySelector(sel);

/* ============ Data ============ */

const heroChips = [
  { label: "Campaign readout", color: "#d97757", icon: "chart" },
  { label: "Call prep", color: "#629987", icon: "phone" },
  { label: "QBR deck", color: "#827dbd", icon: "deck" },
  { label: "Month-end close", color: "#6a9bcc", icon: "calc" },
  { label: "Contract redline", color: "#c6613f", icon: "doc" },
  { label: "Metrics dashboard", color: "#5e8a5e", icon: "gauge" },
  { label: "Survey readout", color: "#827dbd", icon: "poll" },
  { label: "Budget reforecast", color: "#d97757", icon: "calc" },
];

const icons = {
  chart: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10m6 10V4m6 16v-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  deck: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="2"/><path d="M12 16v4m-4 0h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  calc: '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v13H7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 18a8 8 0 1 1 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 18 16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  poll: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="12" width="4" height="8" rx="1" stroke="currentColor" stroke-width="2"/><rect x="10" y="6" width="4" height="14" rx="1" stroke="currentColor" stroke-width="2"/><rect x="16" y="9" width="4" height="11" rx="1" stroke="currentColor" stroke-width="2"/></svg>',
};

const states = [
  { text: "Running", bg: "#ebc9b7", fg: "#8a4b2f" },
  { text: "Ready for review", bg: "#bcd1ca", fg: "#2c5248" },
  { text: "Scheduled", bg: "#cbcadb", fg: "#3d3f66" },
];

const departments = [
  {
    id: "everyone",
    label: "Everyone",
    time: "8:00 AM",
    title: "Keep up with meetings all day",
    desc: "Noho reads each transcript, pulls action items and owners into one list, posts it for the team in Slack, and follows up on opens before the next meeting.",
    messages: [
      { who: "user", text: "After each of my meetings this week, read the transcript and pull out action items and owners. Post a running list to my team channel and remind owners two days before the next meeting if their item’s still open." },
      { who: "bot", text: "On it — I’ll watch your calendar, read each transcript as it lands, and keep one running list. Owners get a nudge two days out if their item is still open." },
    ],
    result: ["14 transcripts read · action items extracted", "Running list posted to #team-updates", "3 reminders queued for Thursday"],
    tools: [
      { name: "Google Calendar", dot: "#6a9bcc" },
      { name: "Slack", dot: "#827dbd" },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    time: "12:00 PM",
    title: "Organize customer feedback into a digest",
    desc: "Noho pulls feedback from Slack, Gmail, and support tools, clusters it by theme, ties it to the roadmap, and delivers a weekly digest everyone can review.",
    messages: [
      { who: "user", text: "Pull customer feedback from Slack, email, and support from the last week. Group it into themes with counts, tie each to a roadmap item, and post the digest to my team channel." },
      { who: "bot", text: "Done. I found 4 recurring themes across 213 mentions — onboarding friction is up 12% week over week and ties to two roadmap items. The digest draft is ready for your review." },
    ],
    result: ["213 mentions clustered into 4 themes", "Each theme tied to a roadmap item", "Digest drafted in Word for review"],
    tools: [
      { name: "Slack", dot: "#827dbd" },
      { name: "Gmail", dot: "#d97757" },
      { name: "Microsoft Word", dot: "#6a9bcc" },
    ],
  },
  {
    id: "sales",
    label: "Sales",
    time: "1:45 PM",
    title: "Walk into every call prepared",
    desc: "Noho reads the account history in your CRM, checks what changed since the last call, and hands you a one-pager before you dial in.",
    messages: [
      { who: "user", text: "I’ve got a call with Meridian at 2 and I know nothing about it." },
      { who: "bot", text: "There are three Meridians in the CRM — the health one has a meeting on your calendar today. Want the whole account history, or just what’s changed since the last call?" },
      { who: "user", text: "That one. Enough that I don’t look unprepared." },
      { who: "bot", text: "One-pager ready: last call outcome, three open tickets, and the renewal risk. It’s in your drafts." },
    ],
    result: ["Account history summarized since last call", "Renewal risk flagged with supporting notes", "One-pager saved to drafts"],
    tools: [
      { name: "Salesforce", dot: "#6a9bcc" },
      { name: "Gong", dot: "#827dbd" },
      { name: "Google Calendar", dot: "#d97757" },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    time: "4:00 PM",
    title: "Update your H2 budget for the leadership check-in",
    desc: "Keep your budget up to date. Work with Noho to roll H2 numbers forward with a new headcount plan, and it flags every changed cell with notes.",
    messages: [
      { who: "user", text: "Roll the H2 budget with the new headcount plan." },
      { who: "bot", text: "There are two headcount plans in the folder — v3 is newer, but v2 still carries the contractor lines. Which is the plan of record?" },
      { who: "user", text: "v3. Contractors moved to the ops budget." },
      { who: "bot", text: "Rolled. 42 cells changed — every one is highlighted with a note explaining what moved and why." },
    ],
    result: ["H2 budget rolled with v3 headcount plan", "42 changed cells highlighted with notes", "Summary sheet added for leadership"],
    tools: [
      { name: "Google Drive", dot: "#5e8a5e" },
      { name: "Microsoft Excel", dot: "#5e8a5e" },
    ],
  },
  {
    id: "hr",
    label: "Human resources",
    time: "10:00 AM",
    title: "Turn the survey into an exec readout",
    desc: "Noho turns the engagement survey export into an exec readout in the same shape as last wave, with the shifts that matter called out.",
    messages: [
      { who: "user", text: "Turn the engagement survey export into the exec readout, same shape as last wave." },
      { who: "bot", text: "Done — same structure as Q2. Participation is up 6 points; the biggest shift is career growth, which moved from neutral to positive in three teams." },
    ],
    result: ["Readout formatted to match last wave", "Participation and shifts highlighted", "Team-level breakdowns attached"],
    tools: [
      { name: "Google Drive", dot: "#5e8a5e" },
      { name: "Microsoft PowerPoint", dot: "#c6613f" },
    ],
  },
  {
    id: "legal",
    label: "Legal",
    time: "3:00 PM",
    title: "Check the MSA against your playbook",
    desc: "Noho reads the counterparty’s redline against your playbook, marks up the document, and explains every change before you send it back.",
    messages: [
      { who: "user", text: "The Northfield MSA came back. Check it against our playbook and mark it up." },
      { who: "bot", text: "Reviewed. Three clauses deviate from the playbook — liability cap, indemnity scope, and payment terms. Each is marked with the playbook position and a suggested edit." },
    ],
    result: ["3 off-playbook clauses flagged", "Suggested edits tracked in the document", "Rationale cited for each change"],
    tools: [
      { name: "Google Drive", dot: "#5e8a5e" },
      { name: "Microsoft Word", dot: "#6a9bcc" },
    ],
  },
  {
    id: "product",
    label: "Product",
    time: "5:00 PM",
    title: "Build the metrics dashboard",
    desc: "Noho connects to your analytics data and builds a product metrics dashboard: DAU/WAU, weekly retention, funnel conversion, and feature adoption.",
    messages: [
      { who: "user", text: "Connect to my analytics data and build a product metrics dashboard: DAU/WAU, weekly retention, funnel conversion, and feature adoption. Explain any trends I should pay attention to this week." },
      { who: "bot", text: "Dashboard is live. One trend to watch: weekly retention among new signups dipped 4% after the last release — the drop is concentrated in one onboarding step." },
    ],
    result: ["Dashboard built from live analytics", "Week-over-week trends annotated", "Retention dip traced to onboarding step"],
    tools: [
      { name: "Google BigQuery", dot: "#6a9bcc" },
      { name: "Google Sheets", dot: "#5e8a5e" },
    ],
  },
];

const features = [
  { num: "01", title: "You don’t need the right words", desc: "Say what you need, like you’d tell a colleague. Noho works out the steps, flags when it needs your attention, and hands back the file." },
  { num: "02", title: "You have control and the final say", desc: "In Word and Excel, changes show as tracked edits or highlighted cells so you review. Noho cites sources and asks before it acts, if you prefer." },
  { num: "03", title: "You don’t need to start over", desc: "Noho keeps context, projects, and preferences, repeats a saved skill your way, and runs a scheduled task without being asked." },
  { num: "04", title: "Get it done", desc: "From a first draft to a finished deliverable, Noho does the work end to end and hands back something you can use." },
  { num: "05", title: "Access tools", desc: "Connect the apps you already use. Noho works across Gmail, Slack, Salesforce, and more to get context and act." },
  { num: "06", title: "Make it yours", desc: "Set instructions once. Noho remembers your preferences, projects, and the way you like things done." },
];

const roles = [
  {
    name: "Marketing",
    task: "Campaign readout",
    img: "https://images.pexels.com/photos/8837261/pexels-photo-8837261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Marketing team reviewing campaign performance together",
    cards: [
      { tag: "Campaign readout", color: "#ebc9b7", fg: "#8a4b2f" },
      { tag: "Audience intelligence", color: "#cbcadb", fg: "#3d3f66" },
    ],
  },
  {
    name: "Sales",
    task: "Call prep",
    img: "https://images.pexels.com/photos/7691691/pexels-photo-7691691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Sales professionals preparing for a client call",
    cards: [
      { tag: "Call prep", color: "#bcd1ca", fg: "#2c5248" },
      { tag: "CRM hygiene", color: "#ebc9b7", fg: "#8a4b2f" },
    ],
  },
  {
    name: "Finance",
    task: "Month-end close",
    img: "https://images.pexels.com/photos/7793675/pexels-photo-7793675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Finance professional analyzing charts and spreadsheets",
    cards: [
      { tag: "Month-end close", color: "#cbcadb", fg: "#3d3f66" },
      { tag: "Budget reforecast", color: "#bcd1ca", fg: "#2c5248" },
    ],
  },
  {
    name: "Human resources",
    task: "Survey readout",
    img: "https://images.pexels.com/photos/936082/pexels-photo-936082.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "HR professional working on engagement survey readout",
    cards: [
      { tag: "Survey readout", color: "#ebc9b7", fg: "#8a4b2f" },
      { tag: "Merit analysis", color: "#cbcadb", fg: "#3d3f66" },
    ],
  },
  {
    name: "Legal",
    task: "Contract redline",
    img: "https://images.pexels.com/photos/16282318/pexels-photo-16282318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Legal professional reviewing a contract",
    cards: [
      { tag: "Contract redline", color: "#bcd1ca", fg: "#2c5248" },
      { tag: "Deposition prep", color: "#ebc9b7", fg: "#8a4b2f" },
    ],
  },
  {
    name: "Product",
    task: "Metrics dashboard",
    img: "https://images.pexels.com/photos/7793173/pexels-photo-7793173.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Product manager reviewing product metrics",
    cards: [
      { tag: "Metrics dashboard", color: "#cbcadb", fg: "#3d3f66" },
      { tag: "Feedback digest", color: "#bcd1ca", fg: "#2c5248" },
    ],
  },
];

const stories = [
  { quote: "“I gave Noho a call transcript, a couple of knowledge-based articles, and the first output was amazing. It genuinely felt like it was my voice. I felt that I was working with a strategic partner.”", name: "Sarah Caruthers", role: "Senior Customer Success Manager, HubSpot" },
  { quote: "“Noho helps teams do work at a scale that was hard to justify before. The human role becomes validation, refinement, and decision-making. Not repetitive rework.”", name: "Joel Hron", role: "CTO, Thomson Reuters" },
  { quote: "“Getting data as a product manager is a pain point. You don’t need to know how to write SQL. I can test my product ideas before I even get anyone else in the loop — it’s extremely empowering.”", name: "Lisa Crofoot", role: "Product Manager, NgocHoang" },
  { quote: "“Noho gives us the ability to schedule and run tasks even when people are offline, taking busywork off their plates so they can focus on actually being marketers.”", name: "Chloe Tambe", role: "Director, AI Transformation, HubSpot" },
];

const faqs = [
  { q: "What is Noho?", a: "Noho is more than an AI assistant: it’s a helpful, intuitive, and powerful collaborator you can put to work on real tasks, not just questions. Point it to files and tools you want it to access, give it a goal or an outcome you want in plain language, and it gets to work. It can produce real files like documents, spreadsheets, and slides that you review, edit, and sign off on." },
  { q: "What kind of work can I hand off?", a: "Noho can take on a wide range of work: routine work like updating metrics, consolidating feedback or data to surface what really needs your opinion, or large projects like audits. Other common use cases include first drafts and editing, creating briefs from meeting notes or account records, reconciling data from different sources into a spreadsheet or dashboard, and pulling information into slides and presentations." },
  { q: "What apps does Noho work with?", a: "Noho connects with many tools, databases, and applications to do more relevant work through connectors — including Gmail, Google Calendar and Drive, Microsoft 365, Slack, and Salesforce. It also works directly in other apps like Slack and on the web through Noho in Chrome." },
  { q: "Do I need the desktop app?", a: "No. Noho runs on web and mobile (iOS and Android). The desktop app is available for macOS and Windows and adds what web and mobile can’t reach: the folders and applications on your own computer. If that’s where your work lives, start there." },
  { q: "Can I assign tasks from my phone?", a: "Yes. Start a task from your phone, and Noho keeps working in the cloud even when your laptop is closed. Check in, redirect, or review the result from anywhere. Available in Pro, Max, Ultra, and Team plans automatically; Enterprise plans can opt in." },
  { q: "How much does Noho cost?", a: "Noho plans are available for personal, team, and enterprise use, and all offer varying usage and cost. Visit the pricing page to choose the plan that’s right for you." },
];

const footerCols = [
  {
    title: "Products",
    links: [
      "Noho",
      "Noho Code",
      "Downloads",
      "Noho Security",
      "Code Preview",
      "Pricing",
      "Login",
    ],
  },
  {
    title: "Capabilities",
    links: [
      "Skills",
      "Plugin",
      "Artifacts",
      "Model Context Protocol",
    ],
  },
  {
    title: "Extensions",
    links: [
      "Noho in Chrome",
      "Noho for Excel",
      "Noho for Workspace",
    ],
  },
  {
    title: "Models",
    links: [
      "Atlas",
      "Forge",
      "Pulse",
      "Spark"],
  },
  {
    title: "Enterprise",
    links: ["Overview"],
  },
  {
    title: "Resources",
    links: ["Docs", "API platform", "Pricing", "Release notes"],
  },
  {
    title: "Company",
    links: ["Careers", "News", "Trust center"],
  },
  {
    title: "Terms · Privacy",
    links: [],
  },
];

/* ============ Header ============ */

const header = $("#siteHeader");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ============ News toast ============ */

const toast = $("#newsToast");
$("#newsClose").addEventListener("click", () => toast.classList.add("hidden"));
setTimeout(() => toast.classList.add("hidden"), 12000);

/* ============ Hero orbit ============ */

const ring = $("#heroRing");
const stage = $("#heroStage");
const chipEls = heroChips.map((chip, i) => {
  const el = document.createElement("div");
  el.className = "orbit-chip";
  const state = states[i % states.length];
  el.innerHTML = `
    <span class="chip-ico" style="background:${chip.color}">${icons[chip.icon]}</span>
    <span>${chip.label}</span>
    <span class="chip-state" style="background:${state.bg};color:${state.fg}">${state.text}</span>
  `;
  ring.appendChild(el);
  return el;
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let ringW = 0;
let ringH = 0;

function sizeRing() {
  const rect = stage.getBoundingClientRect();
  ringW = rect.width;
  ringH = rect.height;
}

sizeRing();
window.addEventListener("resize", sizeRing);

function layoutOrbit(t) {
  chipEls.forEach((el, i) => {
    const share = i / chipEls.length;
    const angle = share * Math.PI * 2 + t * 0.00008;
    const wobble = Math.sin(t * 0.0004 + i) * 8;
    const rx = ringW / 2 - 90;
    const ry = ringH / 2 - 60;
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry + wobble;
    const depth = Math.sin(angle + Math.PI / 2); // -1..1
    const scale = 0.86 + depth * 0.14;
    const opacity = 0.55 + depth * 0.35;
    el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
    el.style.opacity = String(opacity);
    el.style.zIndex = depth > 0 ? "2" : "1";
  });
  requestAnimationFrame(layoutOrbit);
}

if (reduceMotion) {
  layoutOrbitStatic();
} else {
  requestAnimationFrame(layoutOrbit);
}

function layoutOrbitStatic() {
  chipEls.forEach((el, i) => {
    const share = i / chipEls.length;
    const angle = share * Math.PI * 2;
    const rx = stage.clientWidth / 2 - 90;
    const ry = stage.clientHeight / 2 - 60;
    const depth = Math.sin(angle + Math.PI / 2);
    el.style.transform = `translate(-50%, -50%) translate(${Math.cos(angle) * rx}px, ${Math.sin(angle) * ry}px) scale(${0.86 + depth * 0.14})`;
    el.style.opacity = String(0.55 + depth * 0.35);
    el.style.zIndex = depth > 0 ? "2" : "1";
  });
}

/* ============ Reveal on scroll ============ */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, i) => {
        entry.target.style.transitionDelay = `${i * 120}ms`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
  },
  { rootMargin: "0px 0px -10% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ============ Put to work: department tabs ============ */

const deptTabs = $("#deptTabs");
const ptwMessages = $("#ptwMessages");
const ptwResult = $("#ptwResult");
const ptwTime = $("#ptwTime");
const ptwTitle = $("#ptwTitle");
const ptwDesc = $("#ptwDesc");
const ptwTools = $("#ptwTools");
let activeDept = 0;
let msgTimers = [];

departments.forEach((dept, i) => {
  const b = document.createElement("button");
  b.className = "dept-tab" + (i === 0 ? " active" : "");
  b.setAttribute("role", "tab");
  b.setAttribute("aria-selected", String(i === 0));
  b.textContent = dept.label;
  b.addEventListener("click", () => selectDept(i));
  deptTabs.appendChild(b);
});

function clearMsgTimers() {
  msgTimers.forEach(clearTimeout);
  msgTimers = [];
}

function renderDept(i) {
  const dept = departments[i];
  ptwTime.textContent = dept.time;
  ptwTitle.textContent = dept.title;
  ptwDesc.textContent = dept.desc;

  ptwMessages.innerHTML = dept.messages
    .map((m) => `<p class="msg ${m.who}">${m.text}</p>`)
    .join("");

  ptwResult.innerHTML = dept.result
    .map((r) => `<div class="result-row"><span class="result-check"><svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${r}</div>`)
    .join("");

  ptwTools.innerHTML = dept.tools
    .map((t) => `<span class="tool-pill"><span class="tool-dot" style="background:${t.dot}"></span>${t.name}</span>`)
    .join("");

  const msgs = ptwMessages.querySelectorAll(".msg");
  const rows = ptwResult.querySelectorAll(".result-row");
  const stagger = 550;

  msgs.forEach((m, mi) => msgTimers.push(setTimeout(() => m.classList.add("show"), 200 + mi * stagger)));
  rows.forEach((r, ri) => msgTimers.push(setTimeout(() => r.classList.add("show"), 200 + (msgs.length + ri) * stagger)));
}

function selectDept(i) {
  if (i === activeDept) return;
  activeDept = i;
  [...deptTabs.children].forEach((tab, ti) => {
    tab.classList.toggle("active", ti === i);
    tab.setAttribute("aria-selected", String(ti === i));
  });
  clearMsgTimers();
  ptwMessages.querySelectorAll(".msg").forEach((m) => m.classList.remove("show"));
  ptwResult.querySelectorAll(".result-row").forEach((r) => r.classList.remove("show"));
  setTimeout(() => renderDept(i), 220);
}

renderDept(0);

/* ============ Connector marquee ============ */

const connectorNames = ["Gmail", "Google Calendar", "Google Drive", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Word", "Slack", "Salesforce", "Amplitude", "Google BigQuery", "Google Sheets", "Gong", "Everlaw", "CourtListener", "Chrome", "Noho"];
const connectorColors = ["#d97757", "#6a9bcc", "#5e8a5e", "#5e8a5e", "#c6613f", "#6a9bcc", "#827dbd", "#6a9bcc", "#629987", "#6a9bcc", "#5e8a5e", "#827dbd", "#d97757", "#629987", "#c6613f", "#d97757"];
const connectorTrack = $("#connectorTrack");
const chipHtml = connectorNames
  .map((name, i) => `<span class="connector-chip"><span class="tool-dot" style="background:${connectorColors[i]}"></span>${name}</span>`)
  .join("");
connectorTrack.innerHTML = chipHtml + chipHtml;

/* ============ Feature grid ============ */

const featureGrid = $("#featureGrid");
features.forEach((f) => {
  const el = document.createElement("article");
  el.className = "change-item reveal";
  el.innerHTML = `<span class="pillar-num">${f.num}</span><h3>${f.title}</h3><p>${f.desc}</p>`;
  featureGrid.appendChild(el);
  revealObserver.observe(el);
});

/* ============ Role playground ============ */

const roleRotor = $("#roleRotor");
const roleTask = $("#roleTask");
const roleTabs = $("#roleTabs");
const roleCards = $("#roleCards");
let activeRole = 0;

roles.forEach((r, i) => {
  const b = document.createElement("button");
  b.className = "role-tab" + (i === 0 ? " active" : "");
  b.setAttribute("role", "tab");
  b.setAttribute("aria-selected", String(i === 0));
  b.textContent = r.name;
  b.addEventListener("click", () => selectRole(i));
  roleTabs.appendChild(b);
});

function renderRoleCards(r) {
  roleCards.innerHTML = r.cards
    .map((c, ci) => {
      const last = ci === r.cards.length - 1;
      return last
        ? `<div class="role-card"><img src="${r.img}" alt="${r.alt}" loading="lazy" /><div class="role-card-body"><h4>${c.tag}</h4><span class="role-card-tag" style="background:${c.color};color:${c.fg}">View use case</span></div></div>`
        : `<div class="role-card"><div class="role-card-body" style="padding:26px 22px"><h4 style="font-size:1.25rem">${c.tag}</h4><span class="role-card-tag" style="background:${c.color};color:${c.fg}">Use case</span></div></div>`;
    })
    .join("");
}

function selectRole(i) {
  activeRole = i;
  const r = roles[i];
  [...roleTabs.children].forEach((tab, ti) => {
    tab.classList.toggle("active", ti === i);
    tab.setAttribute("aria-selected", String(ti === i));
  });

  roleRotor.classList.add("swapping");
  setTimeout(() => {
    roleRotor.textContent = r.name;
    roleTask.textContent = r.task;
    roleRotor.classList.remove("swapping");
  }, 250);

  renderRoleCards(r);
}

renderRoleCards(roles[0]);

roleRotor.addEventListener("click", () => selectRole((activeRole + 1) % roles.length));

/* ============ Stories carousel ============ */

const storyQuote = $("#storyQuote");
const storyAuthor = $("#storyAuthor");
const storyDots = $("#storyDots");
const storySide = $("#storySide");
let storyIndex = 0;
let storyTimer = null;

stories.forEach((s, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Story ${i + 1}`);
  dot.addEventListener("click", () => showStory(i, true));
  storyDots.appendChild(dot);

  const side = document.createElement("div");
  side.className = "side-card";
  side.innerHTML = `<p>“${s.quote.replace(/^“|”$/g, "").slice(0, 90)}…”</p><p class="side-name">${s.name}</p>`;
  side.addEventListener("click", () => showStory(i, true));
  storySide.appendChild(side);
});

function showStory(i, manual = false) {
  storyIndex = (i + stories.length) % stories.length;
  storyQuote.style.opacity = "0";
  setTimeout(() => {
    const s = stories[storyIndex];
    storyQuote.textContent = s.quote;
    storyAuthor.innerHTML = `${s.name}<span>${s.role}</span>`;
    storyQuote.style.opacity = "1";
  }, 220);

  [...storyDots.children].forEach((d, di) => d.classList.toggle("active", di === storyIndex));
  [...storySide.children].forEach((c, ci) => c.classList.toggle("active", ci === storyIndex));

  if (manual) {
    clearInterval(storyTimer);
    startStoryTimer();
  }
}

function startStoryTimer() {
  storyTimer = setInterval(() => showStory(storyIndex + 1), 7000);
}

showStory(0);
startStoryTimer();

$("#storyPrev").addEventListener("click", () => showStory(storyIndex - 1, true));
$("#storyNext").addEventListener("click", () => showStory(storyIndex + 1, true));

/* ============ FAQ ============ */

const faqList = $("#faqList");
faqs.forEach((f) => {
  const item = document.createElement("div");
  item.className = "faq-item";
  item.innerHTML = `
    <button class="faq-q" aria-expanded="false">
      ${f.q}
      <span class="faq-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
    </button>
    <div class="faq-a"><p>${f.a}</p></div>
  `;
  faqList.appendChild(item);
});

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-q");
  if (!btn) return;
  const item = btn.parentElement;
  const answer = item.querySelector(".faq-a");
  const isOpen = item.classList.contains("open");

  faqList.querySelectorAll(".faq-item.open").forEach((openItem) => {
    openItem.classList.remove("open");
    openItem.querySelector(".faq-a").style.maxHeight = "0px";
    openItem.querySelector(".faq-q").setAttribute("aria-expanded", "false");
  });

  if (!isOpen) {
    item.classList.add("open");
    answer.style.maxHeight = answer.scrollHeight + "px";
    btn.setAttribute("aria-expanded", "true");
  }
});

/* ============ Footer ============ */
const linkMap = {
  // "About us": "/about.html",
  // "Docs": "/docs.html",
  // "Pricing": "/pricing.html",
};

const toHref = (name) =>
  linkMap[name] || `/${name.toLowerCase().replace(/\s+/g, "-")}.html`;

const footerNav = $("#footerNav");
footerCols.forEach((col) => {
  const div = document.createElement("div");
  div.className = "footer-col";
  div.innerHTML = `<h4>${col.title}</h4><ul>${col.links
    .map((l) => `<li><a href="${toHref(l)}">${l}</a></li>`)
    .join("")}</ul>`;
  footerNav.appendChild(div);
});