export default {
  name: "ItchPlan",
  tagline: "One real-world problem a day — calmly, with your plan, routine & roadmap.",
  icon: "bolt",
  look: "quiet",
  /* ?look=quiet restyles this way; the template's ?look= override still works for others */
  currency: "INR",
  storageKey: "itchplan-1",

  types: {
    profile: {
      label: "Your profile",
      plural: "Profile",
      fields: {
        role: { type: "select", label: "I am a…", options: ["Student", "Founder / Entrepreneur", "Working professional", "Creator / Freelancer"], tones: ["blue", "green", "violet", "amber"], default: "Student" },
        skills: { type: "text", label: "Skills I have / want to use", placeholder: "e.g. Python, design, Excel, talking to people" },
        hours: { type: "select", label: "Time I can give daily", options: ["1 hour", "2 hours", "4 hours", "6+ hours"], tones: ["amber", "green", "blue", "red"], default: "2 hours" },
        goal: { type: "select", label: "My goal this week", options: ["Build an MVP", "Learn by building", "Earn my first ₹1,000", "Build a portfolio project", "Validate a startup idea"], tones: ["green", "blue", "amber", "violet", "red"], default: "Learn by building" },
        interest: { type: "select", label: "I lean towards", options: ["Any problem", "AI & software", "Local businesses", "Students & jobs", "Money & payments", "Health & daily life"], tones: ["gray", "blue", "amber", "green", "violet", "red"], default: "Any problem" },
        shuffle: { type: "number", label: "Shuffle count" },
      },
      sample: [
        { role: "Student", skills: "Python basics, Figma, curious about AI", hours: "2 hours", goal: "Build a portfolio project", interest: "AI & software", shuffle: 0 },
      ],
    },
    task: {
      label: "Roadmap task",
      plural: "Roadmap tasks",
      fields: {
        title: { type: "text", label: "Task", required: true, placeholder: "What needs doing?" },
        due: { type: "date", label: "Due", default: "today" },
        phase: { type: "select", label: "Phase", options: ["Understand", "Design", "Build", "Test", "Launch", "Reflect"], tones: ["blue", "violet", "green", "amber", "red", "gray"], default: "Understand" },
        minutes: { type: "number", label: "Time needed", unit: "min", min: 0 },
        done: { type: "checkbox", label: "Done" },
        notes: { type: "longtext", label: "Notes / why it matters" },
      },
      sample: [],
    },
    signal: {
      label: "Interest signal",
      plural: "Interest signals",
      fields: {
        action: { type: "select", label: "Action", options: ["Interested", "Not for me", "Save for later", "Something else"], tones: ["green", "red", "amber", "blue"] },
        problemTitle: { type: "text", label: "Problem" },
        category: { type: "text", label: "Category" },
        source: { type: "text", label: "Source" },
        date: { type: "date", label: "Date", default: "today" },
      },
      sample: [],
    },
    problem: {
      label: "Problem",
      plural: "Problem library",
      fields: {
        title: { type: "text", label: "Problem statement", required: true },
        source: { type: "select", label: "Source", options: ["Y Combinator RFS", "Razorpay · Fix My Itch", "Loot Drop"], tones: ["amber", "blue", "red"] },
        category: { type: "text", label: "Category" },
        who: { type: "text", label: "Who feels this pain?" },
        whyNow: { type: "longtext", label: "Why now?" },
      },
      sample: [
        { title: "Small shops lose orders because they can't accept UPI/cards smoothly at the counter", source: "Razorpay · Fix My Itch", category: "Payments for SMBs", who: "Kirana & retail shop owners", whyNow: "UPI is everywhere, but reconciliation and failed-payment chasing still eats shop time." },
        { title: "AI coworkers that can do real back-office work (invoicing, follow-ups, data entry)", source: "Y Combinator RFS", category: "AI agents", who: "Small teams drowning in ops work", whyNow: "Models can now use email, sheets and browsers reliably enough to hand off whole workflows." },
        { title: "Students can't tell which skills actually get them hired — so they study the wrong things", source: "Loot Drop", category: "Careers & learning", who: "Students & early-career learners", whyNow: "Job posts & creator content show real demand daily; learners need it filtered to one clear next step." },
      ],
    },
  },

  screens: [
    {
      name: "Today",
      title: "Where Calm Meets Building.",
      icon: "bolt",
      intro: "In the rush of study and work, imagine a quiet corner of the internet — one real-world problem a day, a gentle routine around it, and a 7-day roadmap to actually solve it. Reflect, build, or simply begin, with tools to reconnect with your own curiosity.",
      blocks: [
        { block: "scenebackground" },
        { block: "planner" },
        { block: "aicoach" },
        { block: "stats", type: "task", title: "Roadmap at a glance", items: [
          { label: "Tasks total", calc: "count" },
          { label: "Done", calc: "count", where: { done: true } },
          { label: "Due today", calc: "count", where: { done: false, due: "today" } },
          { label: "Minutes planned", calc: "sum", field: "minutes", where: { done: false } },
        ]},
      ],
    },
    {
      name: "Roadmap",
      icon: "calendar",
      intro: "Your 7-day plan, one day at a time. Tick tasks off as you ship them.",
      blocks: [
        { block: "scenebackground" },
        { block: "list", type: "task", title: "Your 7-day roadmap", check: "done", show: ["due", "phase", "minutes"], group: "phase", sort: "due", search: true, filters: ["phase", "done"], empty: "No roadmap yet — open Today and tap “Generate my 7-day roadmap”." },
      ],
    },
    {
      name: "Library",
      icon: "book",
      intro: "Problems harvested from Y Combinator RFS, Razorpay Fix My Itch & Loot Drop. Tap one, then use Shuffle on Today to work on it.",
      blocks: [
        { block: "scenebackground" },
        { block: "list", type: "problem", title: "Problem library", show: ["source", "category", "who"], group: "source", search: true, filters: ["source"], empty: "No problems saved yet." },
        { block: "list", type: "profile", title: "Your profile (the plan is built around this)", show: ["role", "hours", "goal", "interest"], add: false, empty: "Add your profile to personalise the plan." },
      ],
    },
  ],
};
