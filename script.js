const TRAITS = ["R", "I", "A", "S", "E", "C"];
const TRAIT_NAMES = {
  R: "Realistic",
  I: "Investigative",
  A: "Artistic",
  S: "Social",
  E: "Enterprising",
  C: "Conventional"
};

const SCENARIOS = [
  {
    q: "A lab hardware module stops responding 30 minutes before a demo. What do you do first?",
    opts: [
      { text: "Inspect wiring, ports, and power connections directly.", p: "R", s: "I" },
      { text: "Check error logs and isolate which subsystem failed.", p: "I", s: "C" },
      { text: "Sketch a quick fallback visual workflow for the demo.", p: "A", s: "E" },
      { text: "Coordinate teammates so someone handles backup slides calmly.", p: "S", s: "E" }
    ]
  },
  {
    q: "Your team gets a fixed weekend budget for a student hackathon. How do you approach it?",
    opts: [
      { text: "Buy physical sensors, components, or build tools.", p: "R", s: "C" },
      { text: "Allocate funds toward compute credits, APIs, or datasets.", p: "I", s: "R" },
      { text: "Spend on custom visual assets, audio, or branding.", p: "A", s: "E" },
      { text: "Track every receipt and build an itemized cost sheet.", p: "C", s: "E" }
    ]
  },
  {
    q: "A classmate is overwhelmed before a major exam and falls behind on notes.",
    opts: [
      { text: "Sit with them, listen, and break topics down patiently.", p: "S", s: "A" },
      { text: "Create a structured daily checklist and revision schedule.", p: "C", s: "S" },
      { text: "Quiz them with tricky conceptual problems to test depth.", p: "I", s: "S" },
      { text: "Motivate them to set clear targets and stay confident.", p: "E", s: "S" }
    ]
  },
  {
    q: "You have an open Saturday afternoon with no assignments due.",
    opts: [
      { text: "Assemble, repair, or build something tangible at home.", p: "R", s: "A" },
      { text: "Read research articles or experiment with a new algorithm.", p: "I", s: "R" },
      { text: "Design graphics, write creative stories, or edit video.", p: "A", s: "I" },
      { text: "Organize a group study session or community meetup.", p: "E", s: "S" }
    ]
  },
  {
    q: "Two project members disagree sharply on the direction of a group presentation.",
    opts: [
      { text: "Facilitate a fair discussion so both feel heard.", p: "S", s: "E" },
      { text: "Compare both ideas against project criteria and rubrics.", p: "I", s: "C" },
      { text: "Propose a bold hybrid angle that ties both ideas together.", p: "E", s: "A" },
      { text: "Document the agreed scope, deadlines, and responsibilities.", p: "C", s: "S" }
    ]
  },
  {
    q: "You are asked to lead a short talk for first-year students.",
    opts: [
      { text: "Pitch an inspiring vision and rally interest in the topic.", p: "E", s: "S" },
      { text: "Use engaging visuals, metaphors, and storytelling.", p: "A", s: "E" },
      { text: "Present clear data, experiments, and logical evidence.", p: "I", s: "C" },
      { text: "Focus on practical tips students can apply right away.", p: "S", s: "R" }
    ]
  },
  {
    q: "Your group is stuck in a timed puzzle or escape-room challenge.",
    opts: [
      { text: "Test physical locks, mechanisms, and room clues hands-on.", p: "R", s: "I" },
      { text: "Decode patterns, ciphers, and logical rules systematically.", p: "I", s: "C" },
      { text: "Keep everyone focused, assigning roles under pressure.", p: "E", s: "S" },
      { text: "Keep track of found clues and eliminate dead ends.", p: "C", s: "I" }
    ]
  },
  {
    q: "When learning a brand-new software tool, what works best for you?",
    opts: [
      { text: "Tinkering with real examples until it clicks.", p: "R", s: "I" },
      { text: "Understanding how the underlying architecture works.", p: "I", s: "R" },
      { text: "Exploring layouts, themes, and creative possibilities.", p: "A", s: "R" },
      { text: "Following step-by-step guides and structured templates.", p: "C", s: "I" }
    ]
  },
  {
    q: "A campus club asks you to help launch a new student initiative.",
    opts: [
      { text: "Recruit members, build partnerships, and drive outreach.", p: "E", s: "S" },
      { text: "Design posters, social templates, and event identity.", p: "A", s: "E" },
      { text: "Manage registrations, budgets, and event records.", p: "C", s: "E" },
      { text: "Support volunteers and run welcoming onboarding sessions.", p: "S", s: "C" }
    ]
  },
  {
    q: "Which kind of problem gives you the most satisfaction to solve?",
    opts: [
      { text: "Building or fixing reliable physical or technical systems.", p: "R", s: "C" },
      { text: "Uncovering root causes in complex data or behavior.", p: "I", s: "S" },
      { text: "Turning an abstract idea into an expressive experience.", p: "A", s: "I" },
      { text: "Creating order, accuracy, and clear structure out of mess.", p: "C", s: "R" }
    ]
  }
];

const CAREERS = [
  {
    title: "AI & Machine Learning Engineer",
    w: [0.15, 0.35, 0.05, 0.05, 0.15, 0.25],
    major: "B.Tech in CSE (AI & ML) / Data Science",
    skills: "Python, Linear Algebra, ML Models, Data Pipelines, Debugging",
    step: "Build and document two end-to-end ML models on GitHub with real datasets."
  },
  {
    title: "Data Scientist & Analyst",
    w: [0.05, 0.35, 0.05, 0.10, 0.15, 0.30],
    major: "B.Tech / B.Sc. in Data Science, Statistics, or CS",
    skills: "SQL, Python/R, Statistical Analysis, Data Visualization, Storytelling",
    step: "Analyze a public dataset and publish an insight report with clear charts."
  },
  {
    title: "UX / UI & Product Designer",
    w: [0.05, 0.15, 0.35, 0.20, 0.15, 0.10],
    major: "B.Des / B.Tech with HCI or Product Design focus",
    skills: "Wireframing, Usability Testing, Visual Hierarchy, Prototyping, Empathy",
    step: "Redesign an everyday app flow in Figma and test it with five peers."
  },
  {
    title: "Biomedical Engineer",
    w: [0.30, 0.30, 0.05, 0.15, 0.05, 0.15],
    major: "B.Tech in Biomedical Engineering / Electronics",
    skills: "Instrumentation, Signal Processing, Prototyping, Safety Standards",
    step: "Explore medical device standards and build a basic sensor prototype."
  },
  {
    title: "Clinical / Counseling Psychologist",
    w: [0.05, 0.25, 0.10, 0.40, 0.05, 0.15],
    major: "B.A. / B.Sc. in Psychology",
    skills: "Active Listening, Behavioral Assessment, Ethics, Case Documentation",
    step: "Read foundational developmental/cognitive psychology texts and volunteer in peer support."
  },
  {
    title: "Tech Policy & Regulatory Counsel",
    w: [0.05, 0.25, 0.05, 0.15, 0.30, 0.20],
    major: "B.A. LL.B. / Public Policy with Tech Governance",
    skills: "Legal Analysis, Policy Drafting, Risk Assessment, Persuasive Writing",
    step: "Write a short policy brief on AI governance, privacy, or digital rights."
  },
  {
    title: "Robotics & Embedded Systems Engineer",
    w: [0.35, 0.25, 0.05, 0.05, 0.10, 0.20],
    major: "B.Tech in Electronics, Mechatronics, or Robotics",
    skills: "C/C++, Microcontrollers, Sensors, Control Basics, Hardware Testing",
    step: "Complete a microcontroller hardware-software project with circuit diagrams."
  },
  {
    title: "Product Manager",
    w: [0.05, 0.20, 0.10, 0.20, 0.30, 0.15],
    major: "B.Tech / BBA / Economics",
    skills: "Prioritization, Roadmapping, User Research, Stakeholder Alignment",
    step: "Write a product requirements document (PRD) for a campus problem."
  },
  {
    title: "Brand & Creative Strategist",
    w: [0.05, 0.10, 0.35, 0.15, 0.25, 0.10],
    major: "Mass Comm / Design / Marketing",
    skills: "Brand Positioning, Copy & Visual Direction, Audience Research, Campaigns",
    step: "Create a mock brand identity and launch plan for a student club."
  },
  {
    title: "Cybersecurity Analyst",
    w: [0.20, 0.30, 0.05, 0.05, 0.10, 0.30],
    major: "B.Tech in Cyber Security / Computer Science",
    skills: "Networking, Threat Analysis, Linux/Scripting, Incident Response",
    step: "Practice safe lab challenges and document vulnerability findings clearly."
  },
  {
    title: "Operations & Supply Chain Analyst",
    w: [0.15, 0.20, 0.05, 0.10, 0.20, 0.30],
    major: "B.Tech in Industrial Engg / BBA / Operations",
    skills: "Process Optimization, Spreadsheets, Forecasting, Resource Planning",
    step: "Map and optimize the workflow of a college event or logistics process."
  },
  {
    title: "Full-Stack Software Engineer",
    w: [0.20, 0.25, 0.10, 0.10, 0.15, 0.20],
    major: "B.Tech in Computer Science & Engineering",
    skills: "Web/App Development, APIs, Databases, Version Control, Testing",
    step: "Deploy a clean, responsive web application and maintain it on Git."
  }
];

const state = {
  index: 0,
  answers: Array(SCENARIOS.length).fill(null)
};

const introView = document.getElementById("intro-view");
const quizView = document.getElementById("quiz-view");
const resultsView = document.getElementById("results-view");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function showView(view) {
  [introView, quizView, resultsView].forEach((el) => el.classList.add("hidden"));
  view.classList.remove("hidden");
}

function renderQuestion() {
  const item = SCENARIOS[state.index];
  progressLabel.textContent = `Question ${state.index + 1} of ${SCENARIOS.length}`;
  progressFill.style.width = `${((state.index + 1) / SCENARIOS.length) * 100}%`;
  questionText.textContent = item.q;
  optionsList.innerHTML = "";

  item.opts.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn" + (state.answers[state.index] === idx ? " selected" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(state.answers[state.index] === idx));
    btn.textContent = opt.text;
    btn.addEventListener("click", () => {
      state.answers[state.index] = idx;
      renderQuestion();
    });
    optionsList.appendChild(btn);
  });

  prevBtn.disabled = state.index === 0;
  nextBtn.disabled = state.answers[state.index] === null;
  nextBtn.textContent = state.index === SCENARIOS.length - 1 ? "See Results" : "Next";
}

function computeScores() {
  const raw = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  state.answers.forEach((optIdx, qIdx) => {
    if (optIdx === null) return;
    const opt = SCENARIOS[qIdx].opts[optIdx];
    raw[opt.p] += 3;
    raw[opt.s] += 1;
  });

  const vec = TRAITS.map((t) => raw[t]);
  const norm = Math.hypot(...vec) || 1;
  const userNorm = vec.map((v) => v / norm);

  const ranked = CAREERS.map((career) => {
    const cNormVal = Math.hypot(...career.w) || 1;
    const cNorm = career.w.map((v) => v / cNormVal);
    const dot = userNorm.reduce((acc, val, i) => acc + val * cNorm[i], 0);
    const clamped = Math.max(0, Math.min(1, dot));
    const matchPct = Math.round(68 + clamped * 30);
    return { ...career, matchPct };
  }).sort((a, b) => b.matchPct - a.matchPct);

  return { raw, ranked };
}

function renderResults() {
  const { raw, ranked } = computeScores();
  const maxRaw = Math.max(1, ...Object.values(raw));

  const traitBars = document.getElementById("trait-bars");
  traitBars.innerHTML = "";
  TRAITS.forEach((t) => {
    const pct = Math.round((raw[t] / maxRaw) * 100);
    const row = document.createElement("div");
    row.className = "trait-row";
    row.innerHTML = `
      <span>${TRAIT_NAMES[t]} (${t})</span>
      <div class="trait-track"><div class="trait-fill" style="width:${pct}%"></div></div>
      <span>${raw[t]} pts</span>
    `;
    traitBars.appendChild(row);
  });

  const careerContainer = document.getElementById("career-results");
  careerContainer.innerHTML = "";
  ranked.slice(0, 5).forEach((c) => {
    const card = document.createElement("article");
    card.className = "career-card";
    card.innerHTML = `
      <div class="career-top">
        <h4>${c.title}</h4>
        <span class="match-score">${c.matchPct}% Match</span>
      </div>
      <p><strong>Recommended Major:</strong> ${c.major}</p>
      <p><strong>Key Skills:</strong> ${c.skills}</p>
      <p><strong>Next Action Step:</strong> ${c.step}</p>
    `;
    careerContainer.appendChild(card);
  });

  showView(resultsView);
}

document.getElementById("start-btn").addEventListener("click", () => {
  showView(quizView);
  renderQuestion();
});

prevBtn.addEventListener("click", () => {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.answers[state.index] === null) return;
  if (state.index < SCENARIOS.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    renderResults();
  }
});

document.getElementById("print-btn").addEventListener("click", () => window.print());

document.getElementById("restart-btn").addEventListener("click", () => {
  state.index = 0;
  state.answers = Array(SCENARIOS.length).fill(null);
  showView(introView);
});
