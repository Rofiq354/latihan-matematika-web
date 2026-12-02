"use strict";

const TOTAL_QUESTIONS = 10;
const FEEDBACK_DELAY_MS = 450;

const MODE_LABELS = {
  addition: "Penjumlahan",
  subtraction: "Pengurangan",
  multiplication: "Perkalian (3 × 2 Digit)",
  division: "Pembagian (3 ÷ 1 Digit)",
  mixed: "Mode Campuran"
};

const setupScreen = document.getElementById("setup-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const quitBtn = document.getElementById("quit-btn");
const retryBtn = document.getElementById("retry-btn");
const changeModeBtn = document.getElementById("change-mode-btn");

const quizModeBadge = document.getElementById("quiz-mode-badge");
const questionProgress = document.getElementById("question-progress");
const liveScore = document.getElementById("live-score");
const timerDisplay = document.getElementById("timer-display");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const answerForm = document.getElementById("answer-form");
const answerInput = document.getElementById("answer-input");
const submitBtn = document.getElementById("submit-btn");
const feedbackBanner = document.getElementById("feedback-banner");

const resultModeBadge = document.getElementById("result-mode-badge");
const resultGrade = document.getElementById("result-grade");
const finalScore = document.getElementById("final-score");
const finalAccuracy = document.getElementById("final-accuracy");
const finalTime = document.getElementById("final-time");
const finalAvgTime = document.getElementById("final-avg-time");
const reviewList = document.getElementById("review-list");

const state = {
  mode: "addition",
  questions: [],
  currentIndex: 0,
  correctCount: 0,
  results: [],
  sessionStartTime: 0,
  questionStartTime: 0,
  timerInterval: null,
  transitionTimeout: null,
  isTransitioning: false
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateAddition() {
  const a = randomInt(25, 499);
  const b = randomInt(25, 499);
  return {
    text: `${a} + ${b}`,
    answer: a + b
  };
}

function generateSubtraction() {
  const first = randomInt(25, 999);
  const second = randomInt(15, 999);
  const a = Math.max(first, second);
  const b = Math.min(first, second);
  return {
    text: `${a} − ${b}`,
    answer: a - b
  };
}

function generateMultiplication() {
  const a = randomInt(100, 999);
  const b = randomInt(10, 99);
  return {
    text: `${a} × ${b}`,
    answer: a * b
  };
}

function generateDivision() {
  const divisor = randomInt(2, 9);
  const minQuotient = Math.ceil(100 / divisor);
  const maxQuotient = Math.floor(999 / divisor);
  const quotient = randomInt(minQuotient, maxQuotient);
  const dividend = divisor * quotient;
  return {
    text: `${dividend} ÷ ${divisor}`,
    answer: quotient
  };
}

function generateQuestion(mode) {
  if (mode === "addition") {
    return generateAddition();
  }
  if (mode === "subtraction") {
    return generateSubtraction();
  }
  if (mode === "multiplication") {
    return generateMultiplication();
  }
  if (mode === "division") {
    return generateDivision();
  }

  const operations = [
    generateAddition,
    generateSubtraction,
    generateMultiplication,
    generateDivision
  ];
  const pick = operations[randomInt(0, operations.length - 1)];
  return pick();
}

function formatDuration(ms) {
  const totalTenths = Math.max(0, Math.floor(ms / 100));
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return `${mm}:${ss}.${tenths}`;
}

function formatSeconds(ms) {
  return `${(ms / 1000).toFixed(1)} dtk`;
}

function getSelectedMode() {
  const checked = document.querySelector('input[name="mode"]:checked');
  return checked ? checked.value : "addition";
}

function showScreen(screen) {
  setupScreen.hidden = screen !== setupScreen;
  quizScreen.hidden = screen !== quizScreen;
  resultScreen.hidden = screen !== resultScreen;
}

function clearTimers() {
  if (state.timerInterval !== null) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  if (state.transitionTimeout !== null) {
    clearTimeout(state.transitionTimeout);
    state.transitionTimeout = null;
  }
}

function updateTimer() {
  const elapsed = performance.now() - state.sessionStartTime;
  timerDisplay.textContent = formatDuration(elapsed);
}

function renderQuestion() {
  const question = state.questions[state.currentIndex];
  const number = state.currentIndex + 1;

  questionProgress.textContent = `Soal ${number} / ${TOTAL_QUESTIONS}`;
  liveScore.textContent = `Benar: ${state.correctCount}`;
  progressFill.style.width = `${(number / TOTAL_QUESTIONS) * 100}%`;
  questionText.textContent = `${question.text} = ?`;

  feedbackBanner.textContent = "";
  feedbackBanner.className = "feedback-banner";

  answerInput.value = "";
  answerInput.disabled = false;
  submitBtn.disabled = false;
  state.isTransitioning = false;
  state.questionStartTime = performance.now();

  answerInput.focus();
}

function startSession(modeOverride) {
  clearTimers();

  const chosenMode = typeof modeOverride === "string" ? modeOverride : getSelectedMode();
  state.mode = chosenMode;
  state.questions = Array.from({ length: TOTAL_QUESTIONS }, () => generateQuestion(chosenMode));
  state.currentIndex = 0;
  state.correctCount = 0;
  state.results = [];
  state.isTransitioning = false;

  quizModeBadge.textContent = MODE_LABELS[chosenMode];
  timerDisplay.textContent = "00:00.0";
  showScreen(quizScreen);

  state.sessionStartTime = performance.now();
  state.timerInterval = setInterval(updateTimer, 100);
  renderQuestion();
}

function getGradeLabel(correctCount) {
  if (correctCount === 10) {
    return "Sempurna!";
  }
  if (correctCount >= 8) {
    return "Sangat Bagus";
  }
  if (correctCount >= 6) {
    return "Cukup Baik";
  }
  return "Perlu Latihan Lagi";
}

function renderResults(totalElapsedMs) {
  const accuracy = Math.round((state.correctCount / TOTAL_QUESTIONS) * 100);
  const avgMs = totalElapsedMs / TOTAL_QUESTIONS;

  resultModeBadge.textContent = MODE_LABELS[state.mode];
  resultGrade.textContent = getGradeLabel(state.correctCount);
  finalScore.textContent = `${state.correctCount} / ${TOTAL_QUESTIONS}`;
  finalAccuracy.textContent = `${accuracy}%`;
  finalTime.textContent = formatDuration(totalElapsedMs);
  finalAvgTime.textContent = formatSeconds(avgMs);

  reviewList.innerHTML = "";

  state.results.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "review-item";

    const left = document.createElement("div");
    left.className = "review-left";

    const idxSpan = document.createElement("span");
    idxSpan.className = "review-index";
    idxSpan.textContent = `#${index + 1}`;

    const qSpan = document.createElement("span");
    qSpan.className = "review-question";
    qSpan.textContent = `${item.question} = ${item.correctAnswer}`;

    left.append(idxSpan, qSpan);

    const right = document.createElement("div");
    right.className = "review-right";

    const ansSpan = document.createElement("span");
    ansSpan.className = "review-answer";
    ansSpan.textContent = `Jawaban: ${item.userAnswer} (${formatSeconds(item.durationMs)})`;

    const badge = document.createElement("span");
    badge.className = `review-badge ${item.isCorrect ? "correct" : "wrong"}`;
    badge.textContent = item.isCorrect ? "Benar" : "Salah";

    right.append(ansSpan, badge);
    li.append(left, right);
    reviewList.appendChild(li);
  });

  showScreen(resultScreen);
}

function finishSession() {
  const totalElapsedMs = performance.now() - state.sessionStartTime;
  clearTimers();
  renderResults(totalElapsedMs);
}

function handleAnswerSubmit(event) {
  event.preventDefault();
  if (state.isTransitioning) {
    return;
  }

  const rawValue = answerInput.value.trim();
  if (rawValue === "") {
    answerInput.focus();
    return;
  }

  const userAnswer = Number(rawValue);
  if (!Number.isFinite(userAnswer)) {
    answerInput.focus();
    return;
  }

  state.isTransitioning = true;
  answerInput.disabled = true;
  submitBtn.disabled = true;

  const currentQuestion = state.questions[state.currentIndex];
  const durationMs = performance.now() - state.questionStartTime;
  const isCorrect = userAnswer === currentQuestion.answer;

  if (isCorrect) {
    state.correctCount += 1;
    feedbackBanner.textContent = "Benar!";
    feedbackBanner.className = "feedback-banner is-correct";
  } else {
    feedbackBanner.textContent = `Salah. Jawaban benar: ${currentQuestion.answer}`;
    feedbackBanner.className = "feedback-banner is-wrong";
  }

  liveScore.textContent = `Benar: ${state.correctCount}`;
  state.results.push({
    question: currentQuestion.text,
    correctAnswer: currentQuestion.answer,
    userAnswer,
    isCorrect,
    durationMs
  });

  state.transitionTimeout = setTimeout(() => {
    state.currentIndex += 1;
    if (state.currentIndex >= TOTAL_QUESTIONS) {
      finishSession();
    } else {
      renderQuestion();
    }
  }, FEEDBACK_DELAY_MS);
}

function quitSession() {
  clearTimers();
  state.isTransitioning = false;
  showScreen(setupScreen);
}

startBtn.addEventListener("click", () => startSession());
answerForm.addEventListener("submit", handleAnswerSubmit);
quitBtn.addEventListener("click", quitSession);
retryBtn.addEventListener("click", () => startSession(state.mode));
changeModeBtn.addEventListener("click", () => showScreen(setupScreen));
