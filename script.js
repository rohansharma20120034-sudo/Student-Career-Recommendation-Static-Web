let careerCatalog = [
  { "careerName": "Web Developer", "matchPercentage": 23 },
  { "careerName": "Frontend Developer", "matchPercentage": 60 },
  { "careerName": "Backend Developer", "matchPercentage": 97 },
  { "careerName": "Full Stack Developer", "matchPercentage": 33 },
  { "careerName": "Software Engineer", "matchPercentage": 70 },
  { "careerName": "Mobile App Developer", "matchPercentage": 6 },
  { "careerName": "Android Developer", "matchPercentage": 43 },
  { "careerName": "iOS Developer", "matchPercentage": 80 },
  { "careerName": "UI Designer", "matchPercentage": 16 },
  { "careerName": "UX Designer", "matchPercentage": 53 },
  { "careerName": "UI/UX Designer", "matchPercentage": 90 },
  { "careerName": "Graphic Designer", "matchPercentage": 26 },
  { "careerName": "Data Analyst", "matchPercentage": 63 },
  { "careerName": "Data Scientist", "matchPercentage": 100 },
  { "careerName": "Data Engineer", "matchPercentage": 36 },
  { "careerName": "Business Analyst", "matchPercentage": 73 },
  { "careerName": "Database Administrator", "matchPercentage": 9 },
  { "careerName": "Cloud Engineer", "matchPercentage": 46 },
  { "careerName": "DevOps Engineer", "matchPercentage": 83 },
  { "careerName": "Cybersecurity Analyst", "matchPercentage": 19 },
  { "careerName": "Network Engineer", "matchPercentage": 56 },
  { "careerName": "Systems Administrator", "matchPercentage": 93 },
  { "careerName": "IT Support Specialist", "matchPercentage": 29 },
  { "careerName": "QA Tester", "matchPercentage": 66 },
  { "careerName": "Automation Tester", "matchPercentage": 2 },
  { "careerName": "Machine Learning Engineer", "matchPercentage": 39 },
  { "careerName": "AI Engineer", "matchPercentage": 76 },
  { "careerName": "Computer Vision Engineer", "matchPercentage": 12 },
  { "careerName": "NLP Engineer", "matchPercentage": 49 },
  { "careerName": "Product Manager", "matchPercentage": 86 },
  { "careerName": "Project Coordinator", "matchPercentage": 22 },
  { "careerName": "Technical Writer", "matchPercentage": 59 },
  { "careerName": "SEO Specialist", "matchPercentage": 96 },
  { "careerName": "Digital Marketing Specialist", "matchPercentage": 32 },
  { "careerName": "Social Media Manager", "matchPercentage": 69 },
  { "careerName": "Content Writer", "matchPercentage": 5 },
  { "careerName": "Copywriter", "matchPercentage": 42 },
  { "careerName": "Video Editor", "matchPercentage": 79 },
  { "careerName": "Motion Graphics Designer", "matchPercentage": 15 },
  { "careerName": "Animator", "matchPercentage": 52 },
  { "careerName": "3D Artist", "matchPercentage": 89 },
  { "careerName": "Game Developer", "matchPercentage": 25 },
  { "careerName": "Game Designer", "matchPercentage": 62 },
  { "careerName": "AR/VR Developer", "matchPercentage": 99 },
  { "careerName": "Embedded Systems Engineer", "matchPercentage": 35 },
  { "careerName": "IoT Developer", "matchPercentage": 72 },
  { "careerName": "Robotics Engineer", "matchPercentage": 8 },
  { "careerName": "Electronics Engineer", "matchPercentage": 45 },
  { "careerName": "Electrical Engineer", "matchPercentage": 82 },
  { "careerName": "Mechanical Engineer", "matchPercentage": 18 },
  { "careerName": "Civil Engineer", "matchPercentage": 55 },
  { "careerName": "Architect", "matchPercentage": 92 },
  { "careerName": "Interior Designer", "matchPercentage": 28 },
  { "careerName": "Industrial Designer", "matchPercentage": 65 },
  { "careerName": "Renewable Energy Engineer", "matchPercentage": 1 },
  { "careerName": "Environmental Engineer", "matchPercentage": 38 },
  { "careerName": "Chemical Engineer", "matchPercentage": 75 },
  { "careerName": "Biomedical Engineer", "matchPercentage": 11 },
  { "careerName": "Research Assistant", "matchPercentage": 48 },
  { "careerName": "Laboratory Technician", "matchPercentage": 85 },
  { "careerName": "Biotechnologist", "matchPercentage": 21 },
  { "careerName": "Microbiologist", "matchPercentage": 58 },
  { "careerName": "Pharmacist", "matchPercentage": 95 },
  { "careerName": "Nurse", "matchPercentage": 31 },
  { "careerName": "Physiotherapist", "matchPercentage": 68 },
  { "careerName": "Nutritionist", "matchPercentage": 4 },
  { "careerName": "Medical Lab Technologist", "matchPercentage": 41 },
  { "careerName": "Healthcare Administrator", "matchPercentage": 78 },
  { "careerName": "Public Health Specialist", "matchPercentage": 14 },
  { "careerName": "Teacher", "matchPercentage": 51 },
  { "careerName": "Lecturer", "matchPercentage": 88 },
  { "careerName": "Academic Researcher", "matchPercentage": 24 },
  { "careerName": "School Counselor", "matchPercentage": 61 },
  { "careerName": "Instructional Designer", "matchPercentage": 98 },
  { "careerName": "Corporate Trainer", "matchPercentage": 34 },
  { "careerName": "HR Specialist", "matchPercentage": 71 },
  { "careerName": "Recruiter", "matchPercentage": 7 },
  { "careerName": "Talent Acquisition Specialist", "matchPercentage": 44 },
  { "careerName": "Payroll Specialist", "matchPercentage": 81 },
  { "careerName": "Accountant", "matchPercentage": 17 },
  { "careerName": "Auditor", "matchPercentage": 54 },
  { "careerName": "Financial Analyst", "matchPercentage": 91 },
  { "careerName": "Investment Analyst", "matchPercentage": 27 },
  { "careerName": "Banking Associate", "matchPercentage": 64 },
  { "careerName": "Insurance Advisor", "matchPercentage": 0 },
  { "careerName": "Actuary", "matchPercentage": 37 },
  { "careerName": "Tax Consultant", "matchPercentage": 74 },
  { "careerName": "Business Development Executive", "matchPercentage": 10 },
  { "careerName": "Sales Executive", "matchPercentage": 47 },
  { "careerName": "Account Manager", "matchPercentage": 84 },
  { "careerName": "Customer Success Specialist", "matchPercentage": 20 },
  { "careerName": "Customer Support Executive", "matchPercentage": 57 },
  { "careerName": "Operations Analyst", "matchPercentage": 94 },
  { "careerName": "Supply Chain Analyst", "matchPercentage": 30 },
  { "careerName": "Logistics Coordinator", "matchPercentage": 67 },
  { "careerName": "Procurement Specialist", "matchPercentage": 3 },
  { "careerName": "Retail Manager", "matchPercentage": 40 },
  { "careerName": "E-commerce Specialist", "matchPercentage": 77 },
  { "careerName": "Entrepreneur", "matchPercentage": 13 },
  { "careerName": "Management Consultant", "matchPercentage": 50 },
  { "careerName": "Market Research Analyst", "matchPercentage": 87 },
  { "careerName": "Economist", "matchPercentage": 23 },
  { "careerName": "Statistician", "matchPercentage": 60 },
  { "careerName": "Legal Assistant", "matchPercentage": 97 },
  { "careerName": "Lawyer", "matchPercentage": 33 },
  { "careerName": "Compliance Officer", "matchPercentage": 70 },
  { "careerName": "Policy Analyst", "matchPercentage": 6 },
  { "careerName": "Journalist", "matchPercentage": 43 },
  { "careerName": "Editor", "matchPercentage": 80 },
  { "careerName": "Public Relations Specialist", "matchPercentage": 16 },
  { "careerName": "Event Planner", "matchPercentage": 53 },
  { "careerName": "Photographer", "matchPercentage": 90 },
  { "careerName": "Fashion Designer", "matchPercentage": 26 },
  { "careerName": "Fashion Merchandiser", "matchPercentage": 63 },
  { "careerName": "Chef", "matchPercentage": 100 },
  { "careerName": "Hotel Manager", "matchPercentage": 36 },
  { "careerName": "Travel Consultant", "matchPercentage": 73 },
  { "careerName": "Tourism Coordinator", "matchPercentage": 9 },
  { "careerName": "Airline Customer Service Agent", "matchPercentage": 46 },
  { "careerName": "Pilot", "matchPercentage": 83 },
  { "careerName": "Air Traffic Controller", "matchPercentage": 19 },
  { "careerName": "Automotive Technician", "matchPercentage": 56 },
  { "careerName": "Automotive Design Engineer", "matchPercentage": 93 },
  { "careerName": "Quality Engineer", "matchPercentage": 29 },
  { "careerName": "Production Engineer", "matchPercentage": 66 },
  { "careerName": "Manufacturing Technician", "matchPercentage": 2 },
  { "careerName": "Agricultural Scientist", "matchPercentage": 39 },
  { "careerName": "Agronomist", "matchPercentage": 76 },
  { "careerName": "Food Technologist", "matchPercentage": 12 },
  { "careerName": "Veterinarian", "matchPercentage": 49 },
  { "careerName": "Wildlife Biologist", "matchPercentage": 86 },
  { "careerName": "Geologist", "matchPercentage": 22 },
  { "careerName": "Geospatial Analyst", "matchPercentage": 59 },
  { "careerName": "GIS Specialist", "matchPercentage": 96 },
  { "careerName": "Urban Planner", "matchPercentage": 32 },
  { "careerName": "Construction Manager", "matchPercentage": 69 },
  { "careerName": "Quantity Surveyor", "matchPercentage": 5 },
  { "careerName": "Surveyor", "matchPercentage": 42 },
  { "careerName": "Real Estate Analyst", "matchPercentage": 79 },
  { "careerName": "Property Manager", "matchPercentage": 15 },
  { "careerName": "Social Worker", "matchPercentage": 52 },
  { "careerName": "Psychologist", "matchPercentage": 89 },
  { "careerName": "Counselor", "matchPercentage": 25 },
  { "careerName": "Community Outreach Coordinator", "matchPercentage": 62 },
  { "careerName": "Nonprofit Program Manager", "matchPercentage": 99 },
  { "careerName": "Translator", "matchPercentage": 35 },
  { "careerName": "Interpreter", "matchPercentage": 72 },
  { "careerName": "Language Teacher", "matchPercentage": 8 },
  { "careerName": "Librarian", "matchPercentage": 45 },
  { "careerName": "Archivist", "matchPercentage": 82 },
  { "careerName": "Museum Curator", "matchPercentage": 18 },
  { "careerName": "Fitness Trainer", "matchPercentage": 55 },
  { "careerName": "Sports Coach", "matchPercentage": 92 },
  { "careerName": "Sports Analyst", "matchPercentage": 28 },
  { "careerName": "Personal Trainer", "matchPercentage": 65 },
  { "careerName": "Occupational Therapist", "matchPercentage": 1 },
  { "careerName": "Speech Therapist", "matchPercentage": 38 },
  { "careerName": "Dental Assistant", "matchPercentage": 75 },
  { "careerName": "Dentist", "matchPercentage": 11 },
  { "careerName": "Optometrist", "matchPercentage": 48 },
  { "careerName": "Radiologic Technologist", "matchPercentage": 85 },
  { "careerName": "Emergency Medical Technician", "matchPercentage": 21 },
  { "careerName": "Paramedic", "matchPercentage": 58 },
  { "careerName": "Medical Assistant", "matchPercentage": 95 },
  { "careerName": "Cybersecurity Engineer", "matchPercentage": 31 },
  { "careerName": "Penetration Tester", "matchPercentage": 68 },
  { "careerName": "Security Operations Analyst", "matchPercentage": 4 },
  { "careerName": "IT Auditor", "matchPercentage": 41 },
  { "careerName": "Blockchain Developer", "matchPercentage": 78 },
  { "careerName": "Technical Support Engineer", "matchPercentage": 14 },
  { "careerName": "Platform Engineer", "matchPercentage": 51 },
  { "careerName": "Site Reliability Engineer", "matchPercentage": 88 },
  { "careerName": "API Developer", "matchPercentage": 24 },
  { "careerName": "WordPress Developer", "matchPercentage": 61 },
  { "careerName": "Shopify Developer", "matchPercentage": 98 },
  { "careerName": "Python Developer", "matchPercentage": 34 },
  { "careerName": "Java Developer", "matchPercentage": 71 },
  { "careerName": "C++ Developer", "matchPercentage": 7 },
  { "careerName": "PHP Developer", "matchPercentage": 44 },
  { "careerName": "Ruby Developer", "matchPercentage": 81 },
  { "careerName": "React Developer", "matchPercentage": 17 },
  { "careerName": "Angular Developer", "matchPercentage": 54 },
  { "careerName": "Node.js Developer", "matchPercentage": 91 },
  { "careerName": "Data Visualization Specialist", "matchPercentage": 27 },
  { "careerName": "BI Developer", "matchPercentage": 64 },
  { "careerName": "ETL Developer", "matchPercentage": 0 },
  { "careerName": "ERP Consultant", "matchPercentage": 37 },
  { "careerName": "CRM Specialist", "matchPercentage": 74 },
  { "careerName": "Salesforce Administrator", "matchPercentage": 10 },
  { "careerName": "Product Designer", "matchPercentage": 47 },
  { "careerName": "Service Designer", "matchPercentage": 84 },
  { "careerName": "Research UXer", "matchPercentage": 20 },
  { "careerName": "Brand Strategist", "matchPercentage": 57 },
  { "careerName": "Email Marketing Specialist", "matchPercentage": 94 },
  { "careerName": "Performance Marketer", "matchPercentage": 30 },
  { "careerName": "PPC Specialist", "matchPercentage": 67 },
  { "careerName": "Podcast Producer", "matchPercentage": 3 },
  { "careerName": "Sound Engineer", "matchPercentage": 40 },
  { "careerName": "Music Producer", "matchPercentage": 77 },
  { "careerName": "Set Designer", "matchPercentage": 13 }
];

const RIASEC_TRAITS = ['R', 'I', 'A', 'S', 'E', 'C'];

const QUIZ_QUESTIONS = [
  {
    q: 'A lab hardware module stops responding 30 minutes before a demo. What do you do first?',
    options: [
      { text: 'Inspect wiring, ports, and power connections directly.', weights: { R: 3, I: 1 } },
      { text: 'Check error logs and isolate which subsystem failed.', weights: { I: 3, R: 1 } },
      { text: 'Sketch a quick fallback visual workflow for the demo.', weights: { A: 3, E: 1 } },
      { text: 'Coordinate teammates so someone handles backup slides calmly.', weights: { S: 2, E: 2 } }
    ]
  },
  {
    q: 'Your team gets a fixed weekend budget for a student hackathon. How do you approach it?',
    options: [
      { text: 'Buy physical sensors, components, or build tools.', weights: { R: 3, I: 1 } },
      { text: 'Allocate funds toward compute credits, APIs, or datasets.', weights: { I: 3, C: 1 } },
      { text: 'Spend on custom visual assets, audio, or branding.', weights: { A: 3, E: 1 } },
      { text: 'Track every receipt and build an itemized cost sheet.', weights: { C: 3, E: 1 } }
    ]
  },
  {
    q: 'A classmate is overwhelmed before a major exam and falls behind on notes.',
    options: [
      { text: 'Sit with them, listen, and break topics down patiently.', weights: { S: 3, A: 1 } },
      { text: 'Create a structured daily checklist and revision schedule.', weights: { C: 3, E: 1 } },
      { text: 'Quiz them with tricky conceptual problems to test depth.', weights: { I: 3, S: 1 } },
      { text: 'Motivate them to set clear targets and stay confident.', weights: { E: 3, S: 1 } }
    ]
  },
  {
    q: 'You have an open Saturday afternoon with no assignments due.',
    options: [
      { text: 'Assemble, repair, or build something tangible at home.', weights: { R: 3, A: 1 } },
      { text: 'Read research articles or experiment with a new algorithm.', weights: { I: 3, C: 1 } },
      { text: 'Design graphics, write creative stories, or edit video.', weights: { A: 3, I: 1 } },
      { text: 'Organize a group study session or community meetup.', weights: { S: 2, E: 2 } }
    ]
  },
  {
    q: 'Two project members disagree sharply on the direction of a group presentation.',
    options: [
      { text: 'Facilitate a fair discussion so both feel heard.', weights: { S: 3, E: 1 } },
      { text: 'Compare both ideas against project criteria and rubrics.', weights: { I: 2, C: 2 } },
      { text: 'Propose a bold hybrid angle that ties both ideas together.', weights: { A: 2, E: 2 } },
      { text: 'Document the agreed scope, deadlines, and responsibilities.', weights: { C: 3, E: 1 } }
    ]
  },
  {
    q: 'Your group is stuck in a timed puzzle or escape-room challenge.',
    options: [
      { text: 'Test physical locks, mechanisms, and room clues hands-on.', weights: { R: 3, I: 1 } },
      { text: 'Decode patterns, ciphers, and logical rules systematically.', weights: { I: 3, C: 1 } },
      { text: 'Keep everyone focused, assigning roles under pressure.', weights: { E: 3, S: 1 } },
      { text: 'Keep track of found clues and eliminate dead ends.', weights: { C: 3, I: 1 } }
    ]
  },
  {
    q: 'When learning a brand-new software tool, what works best for you?',
    options: [
      { text: 'Tinkering with real examples until it clicks.', weights: { R: 2, I: 2 } },
      { text: 'Understanding how the underlying architecture works.', weights: { I: 3, C: 1 } },
      { text: 'Exploring layouts, themes, and creative possibilities.', weights: { A: 3, E: 1 } },
      { text: 'Following step-by-step guides and structured templates.', weights: { C: 3, R: 1 } }
    ]
  },
  {
    q: 'A campus club asks you to help launch a new student initiative.',
    options: [
      { text: 'Recruit members, build partnerships, and drive outreach.', weights: { E: 3, S: 1 } },
      { text: 'Design posters, social templates, and event identity.', weights: { A: 3, E: 1 } },
      { text: 'Manage registrations, budgets, and event records.', weights: { C: 3, E: 1 } },
      { text: 'Support volunteers and run welcoming onboarding sessions.', weights: { S: 3, C: 1 } }
    ]
  },
  {
    q: 'Which kind of problem gives you the most satisfaction to solve?',
    options: [
      { text: 'Building or fixing reliable physical or technical systems.', weights: { R: 3, C: 1 } },
      { text: 'Uncovering root causes in complex data or behavior.', weights: { I: 3, A: 1 } },
      { text: 'Turning an abstract idea into an expressive experience.', weights: { A: 3, S: 1 } },
      { text: 'Creating order, accuracy, and clear structure out of mess.', weights: { C: 3, I: 1 } }
    ]
  },
  {
    q: 'In a team project, which role do you naturally step into?',
    options: [
      { text: 'Hands-on builder or technical implementer.', weights: { R: 2, I: 2 } },
      { text: 'Lead presenter, organizer, and decision driver.', weights: { E: 3, S: 1 } },
      { text: 'Creative director, writer, or visual problem-solver.', weights: { A: 3, I: 1 } },
      { text: 'Quality checker, planner, and documentation lead.', weights: { C: 3, S: 1 } }
    ]
  }
];

let currentIndex = 0;
let selectedAnswers = [];

function getCareerCatalog() {
  return Array.isArray(careerCatalog) ? careerCatalog : [];
}

function calculateRIASECProfile() {
  const totals = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  selectedAnswers.forEach((optIndex, qIndex) => {
    if (optIndex === null || optIndex === undefined) return;
    const option = QUIZ_QUESTIONS[qIndex]?.options[optIndex];
    if (!option || !option.weights) return;

    RIASEC_TRAITS.forEach((trait) => {
      totals[trait] += option.weights[trait] || 0;
    });
  });

  const maxTraitScore = Math.max(...Object.values(totals), 1);
  const overallMatchPercent = Math.round((maxTraitScore / 18) * 100);

  return {
    totals,
    clampedPercent: Math.max(0, Math.min(100, overallMatchPercent))
  };
}

function rankCareersForScore(careers, targetPercent, limit = 5) {
  return [...careers]
    .sort((a, b) => {
      const diffA = Math.abs(a.matchPercentage - targetPercent);
      const diffB = Math.abs(b.matchPercentage - targetPercent);
      if (diffA !== diffB) return diffA - diffB;
      return b.matchPercentage - a.matchPercentage;
    })
    .slice(0, limit);
}

function renderTraitBars(totals) {
  const barsContainer = document.getElementById('trait-bars');
  const summaryContainer = document.getElementById('riasec-summary');

  if (summaryContainer) {
    summaryContainer.innerHTML = RIASEC_TRAITS.map(
      (trait) => `<span><strong>${trait}:</strong> ${totals[trait]} pts</span>`
    ).join(' · ');
  }

  if (!barsContainer) return;

  barsContainer.innerHTML = RIASEC_TRAITS.map((trait) => {
    const pts = totals[trait] || 0;
    const widthPercent = Math.min(100, Math.round((pts / 18) * 100));
    return `
      <div class="trait-row">
        <span class="trait-label">${trait} (${pts} pts)</span>
        <div class="trait-track">
          <div class="trait-fill" style="width: ${widthPercent}%;"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderCareerMatches(targetPercent, containerId = 'career-results', limit = 5) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const careers = getCareerCatalog();
  const topMatches = rankCareersForScore(careers, targetPercent, limit);

  if (topMatches.length === 0) {
    container.innerHTML = '<p>No careers found in catalog.</p>';
    return;
  }

  container.innerHTML = topMatches
    .map(
      (item, index) => `
        <div class="career-card">
          <div class="career-title">${index + 1}. ${escapeHTML(item.careerName)}</div>
          <div class="career-match">${item.matchPercentage}% Match</div>
        </div>
      `
    )
    .join('');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showView(viewId) {
  ['intro-view', 'quiz-view', 'results-view'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', id !== viewId);
  });
}

function startAssessment() {
  currentIndex = 0;
  selectedAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);
  showView('quiz-view');
  renderQuestion();
}

function renderQuestion() {
  const qData = QUIZ_QUESTIONS[currentIndex];
  if (!qData) return;

  const progressLabel = document.getElementById('progress-label');
  const progressFill = document.getElementById('progress-fill');
  const questionText = document.getElementById('question-text');
  const optionsList = document.getElementById('options-list');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (progressLabel) {
    progressLabel.textContent = `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`;
  }
  if (progressFill) {
    progressFill.style.width = `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`;
  }
  if (questionText) {
    questionText.textContent = qData.q;
  }
  if (prevBtn) {
    prevBtn.disabled = currentIndex === 0;
  }
  if (nextBtn) {
    nextBtn.disabled = selectedAnswers[currentIndex] === null;
    nextBtn.textContent =
      currentIndex === QUIZ_QUESTIONS.length - 1 ? 'See Results' : 'Next';
  }

  if (optionsList) {
    optionsList.innerHTML = qData.options
      .map((opt, idx) => {
        const isSelected = selectedAnswers[currentIndex] === idx;
        return `
          <button
            type="button"
            class="option-btn ${isSelected ? 'selected' : ''}"
            role="radio"
            aria-checked="${isSelected}"
            onclick="selectOption(${idx})"
          >
            ${escapeHTML(opt.text)}
          </button>
        `;
      })
      .join('');
  }
}

function selectOption(optionIndex) {
  selectedAnswers[currentIndex] = optionIndex;
  renderQuestion();
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (selectedAnswers[currentIndex] === null) return;

  if (currentIndex < QUIZ_QUESTIONS.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    finishAssessment();
  }
}

function finishAssessment() {
  const { totals, clampedPercent } = calculateRIASECProfile();
  showView('results-view');
  renderTraitBars(totals);
  renderCareerMatches(clampedPercent, 'career-results', 5);
}

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('start-btn')?.addEventListener('click', startAssessment);
  document.getElementById('prev-btn')?.addEventListener('click', prevQuestion);
  document.getElementById('next-btn')?.addEventListener('click', nextQuestion);
  document.getElementById('restart-btn')?.addEventListener('click', startAssessment);
  document.getElementById('print-btn')?.addEventListener('click', () => window.print());
});
