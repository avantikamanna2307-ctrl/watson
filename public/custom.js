// ItchPlan custom blocks: daily problem picker, personalised routine, 7-day roadmap generator, email plan.

const SOURCES = [
  { name: "Y Combinator RFS", url: "https://www.ycombinator.com/rfs", short: "YC" },
  { name: "Razorpay · Fix My Itch", url: "https://razorpay.com/m/fix-my-itch/#top-10-problems", short: "Razorpay" },
  { name: "Loot Drop", url: "https://www.loot-drop.io/", short: "Loot Drop" },
];

// Seed snapshot of the three feeds (full live fetch needs a backend worker — see note in planner).
const PROBLEMS = [
  // Y Combinator RFS themes
  { title: "AI coworkers for back-office work — invoicing, follow-ups, data entry, inbox triage", source: "Y Combinator RFS", category: "AI agents", who: "Small teams & ops managers", pain: "Teams lose 10+ hrs/week copying data between email, sheets and CRMs.", whyNow: "Models can now reliably use browsers, email & spreadsheets end-to-end.", mvp: "One workflow bot: read Gmail, draft follow-ups, log replies in a Sheet.", earn: "Charge ₹999–₹4,999/mo per team seat." },
  { title: "Software that finds and fixes bugs before users report them", source: "Y Combinator RFS", category: "Dev tools / AI QA", who: "Startups shipping fast", pain: "Bugs reach users first; teams discover them from angry tweets.", whyNow: "Cheap AI test agents can click through your app like a real user.", mvp: "Record one user flow, auto-replay it nightly, alert on breaks.", earn: "SaaS ₹1,499/mo for small dev teams." },
  { title: "AI-native services: sell the outcome, not the software", source: "Y Combinator RFS", category: "AI services", who: "Agencies & SMBs", pain: "Customers want results (leads booked, tickets closed), not dashboards.", whyNow: "AI finally makes outcome-based pricing profitable.", mvp: "Pick one outcome for one niche — e.g. 'appointment booked' for salons.", earn: "Price per outcome: ₹50–₹300 per result." },
  { title: "Normal people still can't get custom software built affordably", source: "Y Combinator RFS", category: "No-code / AI builders", who: "Local businesses, creators", pain: "A simple booking/inventory tool costs ₹2–5 lakh from an agency.", whyNow: "AI app-builders collapse build time from weeks to hours.", mvp: "Build one niche tool (e.g. tuition-fee reminders) as a template service.", earn: "₹4,999 setup + ₹999/mo maintenance." },
  { title: "Robotics/AI for physical chores — sorting, packing, cleaning in small businesses", source: "Y Combinator RFS", category: "Automation", who: "Warehouses, clinics, facilities", pain: "Repetitive physical tasks are impossible to hire for consistently.", whyNow: "Cheap vision + arms make single-task robots viable.", mvp: "Prototype the workflow on paper-camera first: detect, count, alert.", earn: "Lease per month, not a sale." },
  { title: "Students & workers can't prove skills — hiring still runs on degrees & resumes", source: "Y Combinator RFS", category: "Hiring / proof of work", who: "Students, self-taught builders", pain: "Real skill is invisible until a trial project.", whyNow: "Verifiable portfolios + AI-graded tasks make proof portable.", mvp: "A one-page 'proof card' per project: problem, build, demo, result.", earn: "Free for learners, paid for institutes/talent pools." },
  // Razorpay Fix My Itch themes
  { title: "Small shops lose sales when UPI payments fail or stock isn't reconciled", source: "Razorpay · Fix My Itch", category: "Payments for SMBs", who: "Kirana & retail owners", pain: "Failed-payment chasing and day-end tally eat the shop's evening.", whyNow: "UPI volume is huge, but the bookkeeping around it is still manual.", mvp: "WhatsApp/SMS alert per failed payment + one-tap day-end tally sheet.", earn: "₹299–₹799/mo per shop; partner with a POS vendor." },
  { title: "Freelancers & creators chase payments for weeks — no invoice, no reminder, no leverage", source: "Razorpay · Fix My Itch", category: "Creator payments", who: "Freelancers, creators, studios", pain: "Awkward follow-ups cost time and sometimes the whole fee.", whyNow: "Payment links + automated polite reminders are now trivial to build.", mvp: "Invoice generator + scheduled WhatsApp/email reminders + payment link.", earn: "1% on collected payments or ₹499/mo pro tier." },
  { title: "Online sellers drown in returns, refunds & COD disputes", source: "Razorpay · Fix My Itch", category: "E-commerce ops", who: "D2C / Instagram sellers", pain: "Every return is a manual call, a label, and a margin leak.", whyNow: "Sellers scale on Instagram/WhatsApp before they get real ops tools.", mvp: "Return-request form → auto label logic → refund status page.", earn: "₹999/mo, or % of refunds recovered." },
  { title: "Subscription businesses lose customers to silent payment failures", source: "Razorpay · Fix My Itch", category: "Subscriptions", who: "SaaS & creator subscriptions", pain: "Cards expire; churn happens before anyone notices.", whyNow: "Retry + smart dunning is proven abroad, rare for Indian SMBs.", mvp: "Pre-dunning emails/WhatsApp 3 days before renewal + retry logic.", earn: "Save 1 churned customer = pays the fee." },
  { title: "Local services take bookings on calls & WhatsApp — double bookings, no reminders, no-shows", source: "Razorpay · Fix My Itch", category: "Local services", who: "Salons, clinics, tutors, coaches", pain: "No-shows burn slots; the owner is the booking system.", whyNow: "Customers already live on WhatsApp — meet them there.", mvp: "Booking page + WhatsApp confirmation + day-before reminder.", earn: "₹499/mo + setup fee per outlet." },
  { title: "Anyone selling a ₹99–₹999 digital product has no trustworthy checkout & delivery", source: "Razorpay · Fix My Itch", category: "Digital products", who: "Creators selling courses/ebooks", pain: "DMs, screenshots of payment, manual file delivery.", whyNow: "Payment + instant delivery can be one link.", mvp: "Product page → pay → instant download/WhatsApp delivery.", earn: "2–5% transaction fee." },
  // Loot Drop themes (student/creator opportunity & skill-gap problems)
  { title: "Learners can't tell which skills actually pay — they study blind for months", source: "Loot Drop", category: "Careers & learning", who: "Students choosing skills", pain: "Frontier hiring moves fast; course syllabi lag by a year.", whyNow: "Live job posts & creator demand signals can be filtered daily.", mvp: "Daily digest: 5 in-demand skills near you + one tiny task each.", earn: "Free digest, paid deep-dives/bootcamps." },
  { title: "Students build random projects that impress nobody — no problem, no user, no story", source: "Loot Drop", category: "Portfolio building", who: "Students & job seekers", pain: "Resumes list tutorials; interviewers ask 'what did you ship for whom?'", whyNow: "One real user beats ten certificates now.", mvp: "Ship the 7-day roadmap in this app: problem → user → demo.", earn: "Outcome-based: internships, referrals, freelance gigs." },
  { title: "First income is the hardest: no audience, no trust, no first customer", source: "Loot Drop", category: "First ₹1,000", who: "Students & creators", pain: "Advice is generic; nobody shows the first-customer mechanics.", whyNow: "Micro-services (design, sheets, automation) sell fast when packaged tiny.", mvp: "Offer one ₹499 fix to 10 local businesses this week.", earn: "First ₹1,000 → repeatable offer → retainer." },
  { title: "College fests & clubs run on chaos — volunteers, budgets, sponsors all in scattered chats", source: "Loot Drop", category: "Communities & events", who: "Student organisers", pain: "Lost bills, missed deadlines, sponsor follow-ups forgotten.", whyNow: "Every club needs the same boring ops pack.", mvp: "Event ops template: budget sheet, sponsor tracker, volunteer roster.", earn: "Sell the pack to clubs; sponsor dashboards for colleges." },
  { title: "Creators burn out posting randomly — no system linking audience pain to content", source: "Loot Drop", category: "Creator systems", who: "New creators", pain: "Views without direction; content that teaches nothing sellable.", whyNow: "Problem-first content converts; virality-first doesn't.", mvp: "7-day content system: 1 pain → 1 post → 1 conversation → 1 offer.", earn: "Services/coaching once audience trusts the system." },
  { title: "Beginners quit because day 1 has no clear, tiny, finishable win", source: "Loot Drop", category: "Learning motivation", who: "Self-learners", pain: "Big goals, no daily script — motivation dies by day 4.", whyNow: "Tiny daily shipped tasks compound visibly.", mvp: "One problem, one 60–120 min task, one demo link per day.", earn: "Streaks + public accountability = retention." },
];

const INTEREST_KEYWORDS = {
  "Any problem": [],
  "AI & software": ["AI", "software", "app", "bug", "bot", "agent", "code"],
  "Local businesses": ["shop", "salon", "clinic", "local", "kirana", "store", "business"],
  "Students & jobs": ["student", "skill", "hire", "job", "portfolio", "internship", "learn"],
  "Money & payments": ["payment", "invoice", "UPI", "refund", "subscription", "sell", "₹"],
  "Health & daily life": ["health", "daily", "booking", "reminder", "no-show"],
};

function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function hoursNum(h) { const m = String(h || "").match(/[\d.]+/); return m ? parseFloat(m[0]) : 2; }

function interestSignals(api) {
  try { return api.records("signal") || []; } catch { return []; }
}

function adaptPool(api, profile) {
  const sigs = interestSignals(api);
  const kw = INTEREST_KEYWORDS[profile?.interest] || [];
  let scored = PROBLEMS.map(p => ({ p, score: 0 }));
  // Profile interest words
  scored.forEach(s => {
    if (kw.some(k => (s.p.title + " " + s.p.category + " " + s.p.who).toLowerCase().includes(k.toLowerCase()))) s.score += 2;
  });
  // Learned signals: what the user reacts to over time
  const rejectedTitles = new Set(sigs.filter(s => s.action === "Not for me").map(s => s.problemTitle));
  sigs.forEach(s => {
    scored.forEach(x => {
      if (s.action === "Interested" && x.p.category === s.category) x.score += 5;
      if (s.action === "Interested" && x.p.source === s.source) x.score += 2;
      if (s.action === "Not for me" && x.p.category === s.category) x.score -= 4;
      if (s.action === "Save for later" && x.p.category === s.category) x.score += 1;
      if (s.action === "Something else" && x.p.category === s.category) x.score -= 1;
    });
  });
  scored = scored.filter(s => !rejectedTitles.has(s.p.title));
  if (!scored.length) scored = PROBLEMS.map(p => ({ p, score: 0 }));
  const max = Math.max(...scored.map(s => s.score), 0);
  // Keep problems within 4 points of the best fit so the daily pick still rotates
  return scored.filter(s => s.score >= max - 4).map(s => s.p);
}

function pickProblem(api, profile) {
  const shuffles = Number(profile?.shuffle || 0);
  const d = api.day();
  const pool = adaptPool(api, profile);
  const idx = Math.abs(hashStr(d) + shuffles * 7) % pool.length;
  return pool[idx];
}

function learnedNote(api) {
  const sigs = interestSignals(api);
  if (!sigs.length) return "No reactions yet — tap Interested / Not for me / Save for later / Something else on a problem and tomorrow's pick will adapt to you.";
  const counts = {};
  sigs.forEach(s => { counts[s.action] = (counts[s.action] || 0) + 1; });
  const fav = {};
  sigs.filter(s => s.action === "Interested").forEach(s => { fav[s.category] = (fav[s.category] || 0) + 1; });
  const favCat = Object.entries(fav).sort((a, b) => b[1] - a[1])[0];
  return [
    `You've reacted ${sigs.length}× — ${Object.entries(counts).map(([k, v]) => `${k}: ${v}`).join(" · ")}.`,
    favCat ? `You keep liking “${favCat[0]}” — that category now gets picked more often.` : "Like a category and I'll surface more of it.",
    "“Something else” = you want a different direction today, so the next pick shuffles away from this category.",
  ].join(" ");
}

const AI_PROVIDERS = [
  { name: "ChatGPT", url: "https://chatgpt.com/", tag: "Brainstorming & building", free: "Free tier" },
  { name: "Claude", url: "https://claude.ai/", tag: "Long plans, writing & code review", free: "Free tier" },
  { name: "Gemini", url: "https://gemini.google.com/", tag: "Research & quick answers", free: "Free tier" },
  { name: "Freecode", url: "https://freecode.sh/", tag: "Build this app / project with AI help", free: "This workspace" },
  { name: "Antigravity", url: "https://antigravity.google/", tag: "Google's agentic coding surface", free: "Check site" },
];

function aiPrompt(api, profile, problem, mode) {
  const done = (api.records("task") || []).filter(t => t.done).length;
  const total = (api.records("task") || []).length;
  const base = `You are my personal startup coach. I'm a ${profile.role || "student"} with ${profile.hours || "2 hours"}/day. My skills: ${profile.skills || "learning fast"}. My goal: ${profile.goal || "learn by building"}.\n\nToday's problem (${problem.source}): ${problem.title}\nWho feels it: ${problem.who}. Why now: ${problem.whyNow}\nMy roadmap progress: ${done}/${total} tasks done.\n\n`;
  const extras = {
    "Plan my day": "Give me today's hour-by-hour plan to attack this problem, sized to my time. End with the ONE task I must ship today.",
    "Interview questions": "Give me 7 sharp interview questions to ask people who have this problem, + what answers would tell me it's worth building.",
    "Build the MVP": "Act as a senior builder. Give me the smallest MVP I can ship this week with my skills: stack, step-by-step build order, and the first file/screen to create.",
    "Find my first users": "Give me a 7-day plan to find my first 10 users/customers for this, with exact outreach scripts I can copy-paste.",
    "Make money from it": "How do I charge for this? Give me 3 pricing/packaging options, what to say to the first paying customer, and a ₹999-first-sale script.",
  };
  return base + (extras[mode] || extras["Plan my day"]);
}

function routine(profile) {
  const hrs = hoursNum(profile?.hours);
  const mins = Math.round(hrs * 60);
  const learn = Math.max(15, Math.round(mins * 0.25 / 5) * 5);
  const build = Math.max(20, Math.round(mins * 0.5 / 5) * 5);
  const users = Math.max(10, Math.round(mins * 0.15 / 5) * 5);
  const ship = Math.max(10, mins - learn - build - users);
  return [
    { icon: "book", name: "Learn the pain", mins: learn, text: "Read 2–3 real accounts of this problem (Reddit, X, a customer chat). Write the pain in the customer's words." },
    { icon: "bolt", name: "Build the tiny version", mins: build, text: `Use your skills (${profile?.skills || "start with a no-code / script MVP"}). Goal: one working flow, ugly is fine.` },
    { icon: "user", name: "Talk to one human", mins: users, text: "Show it to ONE person who has this problem. Ask: 'What would stop you using this daily?'" },
    { icon: "check", name: "Ship & log", mins: ship, text: "Save a demo link/screenshot, tick today's roadmap task, write 3 lines: built / learned / next." },
  ];
}

const ROADMAP = [
  { phase: "Understand", title: "Write the problem in one sentence + who feels it", mins: 45, notes: "Name one real person. If you can't name them, find them today." },
  { phase: "Understand", title: "Interview: ask 3 people about their current workaround", mins: 60, notes: "Ask what they do today, what it costs them (time/money), what they've tried." },
  { phase: "Design", title: "Sketch the tiniest useful version (MVP) on paper/Figma", mins: 45, notes: "One screen, one action, one outcome. Cut everything else." },
  { phase: "Design", title: "Pick your stack & make a day-by-day build checklist", mins: 30, notes: "Choose boring, known tools. Speed beats elegance today." },
  { phase: "Build", title: "BUILD DAY 1: core flow working end-to-end (happy path only)", mins: 90, notes: "Hardcode what you must. Working > complete." },
  { phase: "Build", title: "BUILD DAY 2: the one feature that removes the pain", mins: 90, notes: "This is the feature they'd pay for / share. Focus here." },
  { phase: "Test", title: "Put it in front of 2 real users; watch silently, take notes", mins: 60, notes: "Don't explain. Watch where they hesitate — that's your next fix." },
  { phase: "Test", title: "Fix the top-2 issues users hit; re-test with one of them", mins: 75, notes: "Smallest fixes first. Everything else is backlog." },
  { phase: "Launch", title: "Package it: name, one-line pitch, demo link/video, price guess", mins: 60, notes: "Pitch format: 'X for Y who struggle with Z'." },
  { phase: "Launch", title: "Ask 10 people: would you pay ₹___/mo for this? Offer founding spots", mins: 60, notes: "A 'yes' + a name beats 100 likes." },
  { phase: "Reflect", title: "Retro: keep / kill / double-down + publish your build story publicly", mins: 45, notes: "Post the journey — this is your portfolio proof and credibility." },
];

function makeLake(api) {
  const pine = (x, y, s, tone) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -34 L10 -16 L5 -16 L13 -2 L6 -2 L15 10 L-15 10 L-6 -2 L-13 -2 L-5 -16 L-10 -16 Z" fill="${tone}" stroke="var(--ink)" stroke-width="1" stroke-linejoin="round"/>
      <rect x="-2.5" y="10" width="5" height="9" fill="#8a5a44" stroke="var(--ink)" stroke-width="1"/></g>`;
  const svg = api.svg(`
      <rect x="0" y="86" width="300" height="24" fill="#9fc6c0" opacity=".85"/>
      <path d="M0 86 H300" stroke="var(--ink)" stroke-width="1.4"/>
      <path d="M-10 38 Q8 18 24 36 Q34 12 52 34 Q66 16 80 38 Q66 50 40 48 Q14 50 -10 38 Z" fill="#f4f7ef" opacity=".95"/>
      <path d="M214 42 Q228 20 246 38 Q258 16 274 38 Q260 52 236 50 Q220 52 214 42 Z" fill="#f4f7ef" opacity=".95"/>
      ${pine(22, 76, 1.15, "#a9cbb4")}${pine(46, 80, 0.9, "#bcd8c2")}${pine(66, 82, 0.7, "#a9cbb4")}
      ${pine(234, 82, 0.7, "#a9cbb4")}${pine(254, 80, 0.9, "#bcd8c2")}${pine(278, 76, 1.15, "#a9cbb4")}
      <path d="M2 86 H76 M224 86 H298" stroke="#7d5a43" stroke-width="3"/>
      <path d="M128 90 q6-3 12 0 M118 97 q7-3 14 0 M160 95 q6-3 12 0 M142 103 q7-3 14 0" stroke="#3f6b68" stroke-width="1.2" fill="none" opacity=".7"/>
      <path d="M186 92 q4-2 8 0 M150 106 q5-2 10 0 M196 101 q4-2 8 0" stroke="#3f6b68" stroke-width="1" fill="none" opacity=".5"/>
      <path d="M132 86 l34-16" stroke="#5b3a2a" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M166 70 v16 M166 86 v-3" stroke="#5b3a2a" stroke-width="1" fill="none"/>
      <ellipse cx="124" cy="82" rx="6" ry="5" fill="#fff" stroke="var(--ink)" stroke-width="1"/>
      <path d="M121 77 q1 5 0 6 M127 77 q1 5 0 6" stroke="var(--ink)" stroke-width="1" fill="none"/>
      <path d="M118 86 q6-5 12 0 l-2 3 h-8 Z" fill="#f0543f" stroke="var(--ink)" stroke-width="1"/>
    `, "0 0 300 110");
  svg.classList.add("ip-lake", "ip-scene-bg");
  svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:fixed;left:0;right:0;bottom:0;width:100%;height:min(48vh,440px);z-index:0;pointer-events:none;";
  return svg;
}

function planText(api, profile, problem) {
  const r = routine(profile);
  const day = api.friendly(api.day());
  const mins = r.reduce((a, b) => a + b.mins, 0);
  return [
    `🌅 Your ItchPlan — ${day}`,
    ``,
    `📌 TODAY'S PROBLEM (${problem.source})`,
    problem.title,
    `Who feels it: ${problem.who}`,
    `Why now: ${problem.whyNow}`,
    ``,
    `👤 YOUR PROFILE: ${profile.role || "Student"} · ${profile.hours || "2 hours"}/day · Goal: ${profile.goal || "Learn by building"}`,
    `Skills in play: ${profile.skills || "—"}`,
    ``,
    `🗓️ YOUR DAILY ROUTINE (~${mins} min)`,
    ...r.map((x, i) => `${i + 1}. ${x.name} (${x.mins} min) — ${x.text}`),
    ``,
    `🛣️ FIRST MVP: ${problem.mvp}`,
    `💰 FIRST MONEY IDEA: ${problem.earn}`,
    ``,
    `✅ TODAY'S SHIPPED TASK: Interview 3 people / build the happy path (see Roadmap tab).`,
    `Sources: Y Combinator RFS · Razorpay Fix My Itch · Loot Drop`,
  ].join("\n");
}

export const blocks = {
  goal(options, api) {
    const { el, card, calc, calcText } = api;
    const value = calc(options);
    const share = Math.min(1, value / Math.max(1, options.target));
    const left = options.target - value;
    return card(
      options.title ?? "Goal",
      el("p.goal-number", {}, calcText(options, value), el("small", {}, ` of ${calcText(options, options.target)}`)),
      el("div.goal-track", {}, el("div.goal-fill", { style: `width: ${share * 100}%` })),
      el("p.goal-note", {}, left > 0 ? `${calcText(options, left)} to go` : "Goal reached"),
    );
  },

  planner(options, api) {
    const { el, card, icon, toast } = api;
    const profiles = api.records("profile");
    let profile = profiles[0] || { role: "Student", skills: "", hours: "2 hours", goal: "Learn by building", interest: "Any problem", shuffle: 0 };
    const problem = pickProblem(api, profile);
    const r = routine(profile);
    const route = planText(api, profile, problem);

    const srcMeta = SOURCES.find(s => s.name === problem.source);

    const lakeScene = makeLake(api);
    lakeScene.classList.add("ip-lake");
    lakeScene.setAttribute("aria-hidden", "true");

    const header = el("div.ip-head",
      el("div.ip-badge", {}, icon("bolt"), el("span", {}, "PROBLEM OF THE DAY")),
      el("h2.ip-problem", {}, problem.title),
      el("div.ip-meta",
        el("a.ip-chip", { href: srcMeta?.url, target: "_blank", rel: "noopener" }, `Source: ${problem.source} ↗`),
        el("span.ip-chip", {}, problem.category),
        el("span.ip-chip", {}, `For: ${problem.who}`),
      ),
      el("p.ip-why", {}, el("strong", {}, "Why now: "), problem.whyNow),
    );
    // lakeScene is already classed/positioned by makeLake()
    const sceneCard = card("🌲 Today's quiet corner",
      el("p.ip-note", {}, "One problem a day, taken calmly. Fish for the right one — the rest of today's plan is below."),
      el("p.ip-note", {}, "Tip: the full lake scene sits behind this whole page — scroll the hero and you'll see the water at the bottom edge, like the reference."));

    const recordSignal = (action) => {
      api.add("signal", { action, problemTitle: problem.title, category: problem.category, source: problem.source, date: api.day() });
      if (action === "Something else") {
        const next = (Number(profile.shuffle || 0) + 1);
        if (profile.id) api.update("profile", profile.id, { shuffle: next });
        else api.add("profile", { ...profile, shuffle: next });
      }
      toast(action === "Interested" ? "Noted — more like this from tomorrow." :
            action === "Not for me" ? "Got it — less of this category." :
            action === "Save for later" ? "Saved to your interests." :
            "Okay, picking something else…");
    };
    const interestRow = el("div.ip-interest",
      el("span.ip-interest-label", {}, "Are you interested in this problem?"),
      el("button.ip-chip-btn.good", { onclick: () => recordSignal("Interested") }, "👍 Interested"),
      el("button.ip-chip-btn.bad", { onclick: () => recordSignal("Not for me") }, "👎 Not for me"),
      el("button.ip-chip-btn", { onclick: () => recordSignal("Save for later") }, "🔖 Save for later"),
      el("button.ip-chip-btn.alt", { onclick: () => recordSignal("Something else") }, "🔀 Something else"),
    );

    const actions = el("div.ip-actions",
      el("button.ip-btn.primary", {
        onclick: () => {
          // shuffle: bump counter on profile (create if needed)
          const next = (Number(profile.shuffle || 0) + 1);
          if (profile.id) api.update("profile", profile.id, { shuffle: next });
          else api.add("profile", { ...profile, shuffle: next });
          toast("New problem picked for today.");
        },
      }, icon("bolt"), " Shuffle problem"),
      el("button.ip-btn", {
        onclick: () => {
          if (profile.id) api.openForm("profile", profile);
          else api.openForm("profile");
        },
      }, icon("user"), " Edit my profile"),
      el("button.ip-btn", {
        onclick: () => {
          const tasks = api.records("task");
          tasks.forEach(t => api.remove("task", t.id));
          const dayOffsets = [0, 0, 1, 1, 2, 3, 4, 4, 5, 5, 6];
          ROADMAP.forEach((t, i) => {
            api.add("task", {
              title: t.title, due: api.day(dayOffsets[i] ?? Math.min(6, i)),
              phase: t.phase, minutes: Math.round(t.mins * hoursNum(profile.hours) / 2), notes: t.notes,
            });
          });
          toast("7-day roadmap generated — see the Roadmap tab.");
        },
      }, icon("calendar"), " Generate my 7-day roadmap"),
    );

    const profileLine = el("p.ip-profile", {},
      `Built for: ${profile.role || "—"} · ${profile.hours || "2 hours"}/day · Goal: ${profile.goal || "—"} · Leaning: ${profile.interest || "Any problem"}`,
      profile.skills ? el("span", {}, ` · Skills: ${profile.skills}`) : "",
    );

    const routineCard = card("⏱️ Your daily routine — personalised to your hours",
      el("div.ip-routine", {}, ...r.map((x, i) =>
        el("div.ip-step",
          el("div.ip-step-num", {}, icon(x.icon)),
          el("div.ip-step-body",
            el("strong", {}, `${i + 1}. ${x.name}`),
            el("span.ip-mins", {}, `${x.mins} min`),
            el("p", {}, x.text),
          ),
        ))),
    );

    const mvpCard = card("🚀 Your first move",
      el("p", {}, el("strong", {}, "MVP to build: "), problem.mvp),
      el("p", {}, el("strong", {}, "First money idea: "), problem.earn),
    );

    const mailBox = el("div",
      el("label.ip-label", {}, "📬 Email it to me (demo — tap 'Copy plan' to send it to yourself today)"),
      el("textarea.ip-mail", { readonly: true, rows: 12 }, route),
      el("div.ip-actions",
        el("button.ip-btn.primary", {
          onclick: () => {
            const subj = encodeURIComponent(`My ItchPlan — ${api.friendly(api.day())}`);
            window.location.href = `mailto:?subject=${subj}&body=${encodeURIComponent(route)}`;
            toast("Opening your mail app with today's plan…");
          },
        }, "✉️ Email me this plan"),
        el("button.ip-btn", {
          onclick: async () => {
            try { await navigator.clipboard.writeText(route); toast("Plan copied — paste it anywhere."); }
            catch { toast("Select the text above and copy it."); }
          },
        }, "Copy plan"),
      ),
      el("p.ip-note", {}, "Preview note: this build emails via your mail app (mailto). To auto-send daily at 7 AM to real users, connect an email service (Resend/SendGrid) + a scheduler in the Worker backend — the plan text above is exactly what gets sent."),
    );

    const sourcesCard = card("🔎 Where problems come from",
      el("div.ip-sources", {}, ...SOURCES.map(s =>
        el("a.ip-source", { href: s.url, target: "_blank", rel: "noopener" },
          el("strong", {}, s.name), el("span", {}, s.url.replace("https://", ""), " ↗")))),
      el("p.ip-note", {}, "In this preview the three feeds are seeded snapshots (live scraping isn't available in-browser). A published Worker + cron job can fetch these pages daily, de-dupe, and email each user their pick — the picker above already works that way by date + your interests."),
    );

    const learnedCard = card("🧠 What the extension has learned about you",
      el("p.ip-note", {}, learnedNote(api)));

    const features = el("div.ip-features",
      el("div.ip-feat", {}, el("div.ip-feat-ico", {}, "🧘"), el("strong", {}, "Calm Daily Problem"), el("p", {}, "One real-world problem a day — from YC, Razorpay & Loot Drop — never a noisy feed.")),
      el("div.ip-feat", {}, el("div.ip-feat-ico", {}, "📖"), el("strong", {}, "Your Personal Roadmap"), el("p", {}, "A gentle 7-day plan shaped around your skills, time, and goal.")),
      el("div.ip-feat", {}, el("div.ip-feat-ico", {}, "🍃"), el("strong", {}, "Kind AI Help"), el("p", {}, "ChatGPT, Claude, Gemini, Freecode or Antigravity — with a prompt made just for you.")),
    );

    return el("div.ip-wrap", lakeScene, features, header, interestRow, learnedCard, profileLine, actions, sceneCard, routineCard, mvpCard, card("📬 Your daily email plan", mailBox), sourcesCard);
  },

  scenebackground(options, api) {
    return makeLake(api);
  },

  aicoach(options, api) {
    const { el, card, icon, toast } = api;
    const profiles = api.records("profile");
    const profile = profiles[0] || { role: "Student", skills: "", hours: "2 hours", goal: "Learn by building", interest: "Any problem" };
    const problem = pickProblem(api, profile);
    const modes = ["Plan my day", "Interview questions", "Build the MVP", "Find my first users", "Make money from it"];
    let mode = modes[0];
    const promptBox = el("textarea.ip-mail", { readonly: true, rows: 9 });
    const render = () => { promptBox.value = aiPrompt(api, profile, problem, mode); };
    render();

    const modeRow = el("div.ip-actions", {}, ...modes.map(m =>
      el("button.ip-chip-btn", {
        onclick: async () => {
          mode = m; render();
          [...modeRow.children].forEach(c => c.classList.toggle("active", c.textContent.trim() === m));
          await navigator.clipboard?.writeText(promptBox.value).catch(() => {});
          toast(`“${m}” prompt ready — copied. Paste it into any AI below.`);
        },
      }, m)));

    const providers = el("div.ip-ai-grid", {}, ...AI_PROVIDERS.map(p =>
      el("a.ip-ai-card", { href: p.url, target: "_blank", rel: "noopener" },
        el("strong", {}, p.name),
        el("span.ip-ai-tag", {}, p.tag),
        el("span.ip-ai-free", {}, p.free + " · Open ↗"),
      )));

    return card("🤖 AI Coach — bring your own AI, your prompt is built for you",
      el("p.ip-note", {}, "Pick what you need help with, get a personalised prompt (built from today's problem, your profile & roadmap progress), then open ChatGPT, Claude, Gemini, Freecode or Antigravity and paste it. No API keys needed — it works with the free tiers."),
      modeRow,
      promptBox,
      el("div.ip-actions",
        el("button.ip-btn.primary", {
          onclick: async () => {
            try { await navigator.clipboard.writeText(promptBox.value); toast("Prompt copied — paste it into your AI."); }
            catch { toast("Select the prompt text and copy it."); }
          },
        }, "📋 Copy my AI prompt"),
      ),
      providers,
      el("p.ip-note", {}, "Honest note: this preview cannot call those AIs' paid APIs directly (no keys in-browser). The copy-paste bridge works today with free tiers. A published backend can optionally add one-tap in-app AI answers via whichever API you choose to connect."),
    );
  },
};

export const css = `
  .goal-number { font-family: var(--display); font-weight: var(--title-weight); font-size: 2.1rem; line-height: 1.1; }
  .goal-number small { font: 1rem var(--font); color: var(--muted); }
  .goal-track { height: 0.55rem; margin: 0.8rem 0 0.5rem; background: color-mix(in srgb, var(--ink) 9%, transparent); border-radius: 999px; overflow: hidden; }
  .goal-fill { height: 100%; background: var(--accent); border-radius: 999px; }
  .goal-note { color: var(--muted); font-size: 0.9rem; }
  /* Quiet Place hero: centred headline, like the reference */
  [data-look="quiet"] .hero { text-align: center; max-width: 46rem; margin-left: auto; margin-right: auto; }
  [data-look="quiet"] .tagline { margin-left: auto; margin-right: auto; font-size: 1rem; line-height: 1.65; }
  [data-look="quiet"] .card { background: color-mix(in srgb, var(--card) 72%, transparent); }
  .ip-features { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 1rem; text-align: center; padding: .4rem 0 .2rem; }
  .ip-feat { display: grid; justify-items: center; gap: .25rem; }
  .ip-feat-ico { font-size: 1.4rem; }
  .ip-feat strong { font-family: var(--display); font-size: 1.02rem; }
  .ip-feat p { color: var(--muted); font-size: .88rem; line-height: 1.5; max-width: 30ch; }
  .ip-wrap { display: grid; gap: 1.2rem; }
  .ip-head { position: relative; overflow: hidden; background: linear-gradient(180deg, color-mix(in srgb, var(--bg) 55%, var(--card)), var(--card) 55%); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.6rem 1.6rem 1.2rem; box-shadow: var(--shadow); }
  .ip-lake { display: block; width: 100%; height: auto; margin-top: .4rem; image-rendering: pixelated; }
  .ip-scene-bg { display: block; width: 100%; height: 100%; }
  [data-look="quiet"] .card, [data-look="quiet"] .ip-head, [data-look="quiet"] .ip-interest { backdrop-filter: blur(2px); }
  [data-look="quiet"] .screen { padding-bottom: 16rem; }
  .ip-badge { display: inline-flex; align-items: center; gap: .4rem; color: var(--accent); font-weight: 700; font-size: .82rem; letter-spacing: .04em; }
  .ip-problem { font-family: var(--display); font-weight: 600; font-size: clamp(1.6rem, 3.6vw, 2.4rem); line-height: 1.22; margin: .8rem 0 .8rem; text-transform: none; letter-spacing: -0.01em; max-width: 34ch; }
  .ip-meta { display: flex; flex-wrap: wrap; gap: .45rem; margin-bottom: .7rem; }
  .ip-chip { border: 1px solid var(--line); border-radius: 999px; padding: .24rem .7rem; font-size: .82rem; font-weight: 600; text-decoration: none; color: var(--muted); background: color-mix(in srgb, var(--card) 80%, transparent); }
  a.ip-chip:hover { color: var(--accent); border-color: var(--accent); }
  .ip-why { color: var(--muted); line-height: 1.6; max-width: 62ch; }
  .ip-profile { color: var(--muted); font-size: .92rem; line-height: 1.55; }
  .ip-actions { display: flex; flex-wrap: wrap; gap: .55rem; margin: .3rem 0; }
  .ip-btn { display: inline-flex; align-items: center; gap: .4rem; border: 1px solid var(--line); background: color-mix(in srgb, var(--card) 85%, transparent); color: var(--ink); border-radius: 999px; padding: .55rem 1.05rem; font: inherit; font-size: .92rem; font-weight: 600; cursor: pointer; }
  .ip-btn:hover { border-color: var(--accent); color: var(--accent); }
  .ip-btn.primary { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
  .ip-btn.primary:hover { color: var(--on-accent); filter: brightness(1.06); }
  .ip-btn:focus-visible, .ip-chip-btn:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .ip-routine { display: grid; }
  .ip-step { display: flex; gap: .9rem; align-items: flex-start; padding: .9rem .2rem; border-bottom: 1px solid var(--line); }
  .ip-step:last-child { border-bottom: none; }
  .ip-step-num { flex: 0 0 auto; width: 2.1rem; height: 2.1rem; display: grid; place-items: center; border-radius: 50%; color: var(--accent); background: color-mix(in srgb, var(--accent) 11%, transparent); }
  .ip-step-body p { color: var(--muted); margin-top: .15rem; line-height: 1.55; }
  .ip-mins { margin-left: .5rem; font-size: .78rem; font-weight: 700; color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, transparent); border-radius: 999px; padding: .12rem .55rem; }
  .ip-label { font-weight: 600; display: block; margin-bottom: .5rem; }
  .ip-mail { width: 100%; font: .88rem/1.55 ui-monospace, monospace; padding: .8rem; border: 1px solid var(--line); border-radius: var(--radius); background: color-mix(in srgb, var(--ink) 3%, transparent); color: var(--ink); }
  .ip-note { color: var(--muted); font-size: .88rem; line-height: 1.6; margin-top: .6rem; }
  .ip-sources { display: grid; }
  .ip-source { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: .7rem .1rem; border-bottom: 1px solid var(--line); text-decoration: none; color: inherit; }
  .ip-source:last-of-type { border-bottom: none; }
  .ip-source:hover strong { color: var(--accent); }
  .ip-source span { color: var(--muted); font-size: .85rem; }
  .ip-interest { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 1rem 1.2rem; box-shadow: var(--shadow); }
  .ip-interest-label { font-weight: 600; width: 100%; font-family: var(--display); font-size: 1.1rem; }
  .ip-chip-btn { border: 1px solid var(--line); background: transparent; color: var(--ink); border-radius: 999px; padding: .45rem .9rem; font: inherit; font-size: .9rem; font-weight: 600; cursor: pointer; }
  .ip-chip-btn:hover { border-color: var(--accent); color: var(--accent); }
  .ip-chip-btn.active { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
  .ip-ai-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: .6rem; margin-top: .6rem; }
  .ip-ai-card { display: grid; gap: .15rem; border: 1px solid var(--line); border-radius: var(--radius); padding: .85rem; text-decoration: none; color: inherit; background: var(--card); }
  .ip-ai-card:hover { border-color: var(--accent); }
  .ip-ai-card:hover strong { color: var(--accent); }
  .ip-ai-tag { color: var(--muted); font-size: .85rem; line-height: 1.45; }
  .ip-ai-free { font-size: .8rem; font-weight: 700; color: var(--accent); }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`;
