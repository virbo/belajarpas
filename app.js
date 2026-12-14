import { QUIZ_QUESTIONS, LEARNING_STYLES } from "./data.js";

/**
 * Simulasi Tracking (Bagian 2):
 * Membaca parameter UTM dari URL dan mencatat event Meta Pixel (tanpa mengirim PII).
 */
function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "direct",
    utm_medium: params.get("utm_medium") || "none",
    utm_campaign: params.get("utm_campaign") || "none",
  };
}

const utmContext = getUtmParams();

function trackEvent(eventName, payload = {}) {
  const eventData = { ...utmContext, ...payload };
  console.info(`[BelajarPas Tracking] Event: ${eventName}`, eventData);

  if (typeof window.fbq === "function") {
    const standardEvents = new Set(["PageView", "ViewContent", "Lead"]);
    if (standardEvents.has(eventName)) {
      window.fbq("track", eventName, eventData);
    } else {
      window.fbq("trackCustom", eventName, eventData);
    }
  }
}

// State aplikasi
const state = {
  currentIndex: 0,
  answers: new Array(QUIZ_QUESTIONS.length).fill(null),
  userName: "",
  userEmail: "",
};

// Referensi elemen DOM
const views = {
  landing: document.getElementById("landing-view"),
  quiz: document.getElementById("quiz-view"),
  lead: document.getElementById("lead-view"),
  result: document.getElementById("result-view"),
};

const quizCounter = document.getElementById("quiz-counter");
const quizProgressFill = document.getElementById("quiz-progress-fill");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizPrevBtn = document.getElementById("quiz-prev-btn");

const leadForm = document.getElementById("lead-form");
const leadNameInput = document.getElementById("lead-name");
const leadEmailInput = document.getElementById("lead-email");
const nameErrorEl = document.getElementById("name-error");
const emailErrorEl = document.getElementById("email-error");

const resultGreetingEl = document.getElementById("result-greeting");
const resultBadgeEl = document.getElementById("result-badge");
const resultTitleEl = document.getElementById("result-title");
const resultSummaryEl = document.getElementById("result-summary");
const resultBarsEl = document.getElementById("result-bars");
const resultTipsListEl = document.getElementById("result-tips-list");

/**
 * Mengganti tampilan aktif (landing | quiz | lead | result).
 */
function showView(viewKey) {
  Object.entries(views).forEach(([key, el]) => {
    const isActive = key === viewKey;
    el.classList.toggle("active", isActive);
    el.setAttribute("aria-hidden", String(!isActive));
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Memulai atau mengulang kuis dari pertanyaan pertama.
 */
function startQuiz() {
  state.currentIndex = 0;
  state.answers.fill(null);
  trackEvent("ViewContent", { content_name: "BelajarPas Quiz" });
  renderQuestion();
  showView("quiz");
}

/**
 * Merender pertanyaan dan pilihan jawaban sesuai state.currentIndex.
 */
function renderQuestion() {
  const total = QUIZ_QUESTIONS.length;
  const item = QUIZ_QUESTIONS[state.currentIndex];
  const letters = ["A", "B", "C"];

  quizCounter.textContent = `Pertanyaan ${state.currentIndex + 1} dari ${total}`;
  quizProgressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;
  quizQuestionEl.textContent = item.question;
  quizPrevBtn.disabled = state.currentIndex === 0;

  quizOptionsEl.innerHTML = "";
  item.options.forEach((opt, idx) => {
    const isSelected = state.answers[state.currentIndex] === opt.style;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `option-btn${isSelected ? " selected" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(isSelected));

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = letters[idx];

    const labelSpan = document.createElement("span");
    labelSpan.textContent = opt.label;

    btn.append(letterSpan, labelSpan);
    btn.addEventListener("click", () => handleSelectOption(opt.style));
    quizOptionsEl.appendChild(btn);
  });
}

function handleSelectOption(styleKey) {
  state.answers[state.currentIndex] = styleKey;

  if (state.currentIndex < QUIZ_QUESTIONS.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    showView("lead");
    leadNameInput.focus();
  }
}

/**
 * Menghitung skor dan menentukan gaya belajar dominan.
 */
function calculateResult() {
  const counts = { visual: 0, auditori: 0, kinestetik: 0 };
  state.answers.forEach((style) => {
    if (style && counts[style] !== undefined) {
      counts[style] += 1;
    }
  });

  const total = QUIZ_QUESTIONS.length;
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const dominantKey = sorted[0][0];

  const percentages = {
    visual: Math.round((counts.visual / total) * 100),
    auditori: Math.round((counts.auditori / total) * 100),
    kinestetik: Math.round((counts.kinestetik / total) * 100),
  };

  return { dominantKey, percentages };
}

/**
 * Merender halaman hasil setelah form nama & email valid.
 */
function renderResult() {
  const { dominantKey, percentages } = calculateResult();
  const profile = LEARNING_STYLES[dominantKey];

  resultGreetingEl.textContent = `Halo, ${state.userName}! Ini hasil kuis gaya belajarmu:`;
  resultBadgeEl.textContent = profile.badge;
  resultBadgeEl.className = `result-badge ${profile.colorClass}`;
  resultTitleEl.textContent = profile.title;
  resultSummaryEl.textContent = profile.summary;

  const barLabels = [
    { key: "visual", label: "Visual" },
    { key: "auditori", label: "Auditori" },
    { key: "kinestetik", label: "Kinestetik" },
  ];

  resultBarsEl.innerHTML = "";
  barLabels.forEach(({ key, label }) => {
    const pct = percentages[key];
    const row = document.createElement("div");
    row.className = "preview-bar-row";

    const nameEl = document.createElement("span");
    nameEl.textContent = label;

    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = `bar-fill ${key}`;
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    const pctEl = document.createElement("span");
    pctEl.textContent = `${pct}%`;

    row.append(nameEl, track, pctEl);
    resultBarsEl.appendChild(row);
  });

  resultTipsListEl.innerHTML = "";
  profile.tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    resultTipsListEl.appendChild(li);
  });

  trackEvent("QuizComplete", { learning_style: dominantKey });
  showView("result");
}

function validateLeadForm() {
  let isValid = true;
  const nameVal = leadNameInput.value.trim();
  const emailVal = leadEmailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  nameErrorEl.textContent = "";
  emailErrorEl.textContent = "";
  leadNameInput.classList.remove("invalid");
  leadEmailInput.classList.remove("invalid");

  if (nameVal.length < 2) {
    nameErrorEl.textContent = "Masukkan nama minimal 2 karakter.";
    leadNameInput.classList.add("invalid");
    isValid = false;
  }

  if (!emailPattern.test(emailVal)) {
    emailErrorEl.textContent = "Masukkan format alamat email yang valid.";
    leadEmailInput.classList.add("invalid");
    isValid = false;
  }

  if (isValid) {
    state.userName = nameVal;
    state.userEmail = emailVal;
  }

  return isValid;
}

// Event Listeners
document.querySelectorAll('[data-action="start-quiz"]').forEach((btn) => {
  btn.addEventListener("click", startQuiz);
});

document.getElementById("nav-logo").addEventListener("click", (e) => {
  e.preventDefault();
  showView("landing");
});

document.getElementById("quiz-back-home").addEventListener("click", () => {
  showView("landing");
});

quizPrevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
});

document.getElementById("lead-back-btn").addEventListener("click", () => {
  showView("quiz");
});

leadForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateLeadForm()) return;

  // Catat event Lead tanpa mengirim data pribadi (PII)
  trackEvent("Lead", { form_name: "BelajarPas Quiz Lead" });
  renderResult();
});

document.getElementById("retake-quiz-btn").addEventListener("click", startQuiz);
document.getElementById("result-home-btn").addEventListener("click", () => {
  showView("landing");
});

// Event awal saat halaman dibuka
trackEvent("PageView", { page: "BelajarPas Landing Page" });
