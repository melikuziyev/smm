const rawQuestions = [
  {
    question: "Reach yuqori, lekin DM va lead deyarli yo‘q. Eng to‘g‘ri yechim qaysi?",
    options: [
      "Hashtaglar sonini oshirish",
      "CTA, offer va funnelni qayta qurish",
      "Faqat postlar sonini ikki baravar ko‘paytirish",
      "Profil ranglarini almashtirish"
    ],
    answer: 1
  },
  {
    question: "500k view olgan video 0 ta sotuv berdi, 12k view olgan video esa 18 ta lead berdi. Eng professional xulosa qaysi?",
    options: [
      "Har doim ko‘p view olgan video kuchliroq",
      "Reach muhim emas, faqat sotuvga qaraladi",
      "Conversion intent va audience quality view sonidan muhimroq bo‘lishi mumkin",
      "12k view video albatta trend bo‘lmagan"
    ],
    answer: 2
  },
  {
    question: "Yangi brend bilan ishlashda birinchi strategik xato qaysi?",
    options: [
      "Audience researchsiz targetni ishga tushirish",
      "Brend ranglarini uzoq tanlash",
      "Post dizaynini bir necha marta o‘zgartirish",
      "Story uchun alohida template qilmaslik"
    ],
    answer: 0
  },
  {
    question: "Positioning noto‘g‘ri qurilgan bo‘lsa, eng real oqibat qaysi?",
    options: [
      "CPM avtomatik tushadi",
      "Noto‘g‘ri audience jalb bo‘ladi va lead sifati yomonlashadi",
      "Story view tez oshadi",
      "ER doim ko‘tariladi"
    ],
    answer: 1
  },
  {
    question: "Kontent strategiyasining eng muhim negizi nima?",
    options: [
      "Har kuni trend qilish",
      "Faqat premium dizayn",
      "Auditoriya pain point va xulqini tushunish",
      "Faqat long caption yozish"
    ],
    answer: 2
  },
  {
    question: "Qaysi segment eng issiq auditoriya hisoblanadi?",
    options: [
      "Sahifani bir marta ko‘rganlar",
      "Reelsni 3 soniya ko‘rgan random userlar",
      "Savatga qo‘shgan yoki narx so‘rab yozganlar",
      "Geolokatsiya bo‘yicha tanlangan yangi userlar"
    ],
    answer: 2
  },
  {
    question: "Audience overlap kuchayib ketganda ko‘p uchraydigan muammo nima?",
    options: [
      "Reklama setlari bir-birini yeydi va xarajat samarasizlashadi",
      "Har doim CTR oshadi",
      "Landing page tezlashadi",
      "Brend vizuali kuchayadi"
    ],
    answer: 0
  },
  {
    question: "Psixografik segmentatsiya nimani anglatadi?",
    options: [
      "Faqat yosh va jins",
      "Faqat shaharga qarab ajratish",
      "Qiziqish, qadriyat, hayot tarzi va mindset bo‘yicha ajratish",
      "Faqat daromad darajasi"
    ],
    answer: 2
  },
  {
    question: "CTR past bo‘lsa, birinchi navbatda qaysi element ko‘proq gumon ostiga olinadi?",
    options: [
      "Creative hook va first-frame",
      "Faqat caption uzunligi",
      "Commentlar soni",
      "Username"
    ],
    answer: 0
  },
  {
    question: "CPM keskin oshib ketishining eng real sabablaridan biri qaysi?",
    options: [
      "Audio trend bo‘lmagan",
      "Audience juda tor yoki noto‘g‘ri tuzilgan",
      "Postda emoji kam ishlatilgan",
      "Bio matni qisqa bo‘lgan"
    ],
    answer: 1
  }
];

const state = {
  soundOn: true,
  quiz: [],
  currentIndex: 0,
  selectedIndex: null,
  locked: false,
  score: 0,
  timer: 15,
  timerId: null,
  answers: []
};

const els = {
  introView: document.getElementById("introView"),
  quizView: document.getElementById("quizView"),
  resultView: document.getElementById("resultView"),
  startBtn: document.getElementById("startBtn"),
  soundBtn: document.getElementById("soundBtn"),
  questionText: document.getElementById("questionText"),
  questionIndex: document.getElementById("questionIndex"),
  options: document.getElementById("options"),
  nextBtn: document.getElementById("nextBtn"),
  skipBtn: document.getElementById("skipBtn"),
  feedback: document.getElementById("feedback"),
  timerValue: document.getElementById("timerValue"),
  progressBar: document.getElementById("progressBar"),
  questionPill: document.getElementById("questionPill"),
  scorePill: document.getElementById("scorePill"),
  accuracyPill: document.getElementById("accuracyPill"),
  ringProgress: document.getElementById("ringProgress"),
  ringValue: document.getElementById("ringValue"),
  liveStatus: document.getElementById("liveStatus"),
  introQuestions: document.getElementById("introQuestions"),
  bestScore: document.getElementById("bestScore"),
  finalPercent: document.getElementById("finalPercent"),
  finalBadge: document.getElementById("finalBadge"),
  resultText: document.getElementById("resultText"),
  correctCount: document.getElementById("correctCount"),
  wrongCount: document.getElementById("wrongCount"),
  bestScoreResult: document.getElementById("bestScoreResult"),
  reviewList: document.getElementById("reviewList"),
  restartBtn: document.getElementById("restartBtn"),
  homeBtn: document.getElementById("homeBtn")
};

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prepareQuiz() {
  state.quiz = shuffle(rawQuestions).map(item => {
    const mapped = item.options.map((text, index) => ({
      text,
      isCorrect: index === item.answer
    }));
    const shuffledOptions = shuffle(mapped);

    return {
      question: item.question,
      options: shuffledOptions,
      correctIndex: shuffledOptions.findIndex(o => o.isCorrect)
    };
  });

  els.introQuestions.textContent = state.quiz.length;
}

function showView(target) {
  [els.introView, els.quizView, els.resultView].forEach(view => {
    view.classList.remove("active", "show");
  });

  target.classList.add("active");
  requestAnimationFrame(() => target.classList.add("show"));
}

function updateBestScoreUI() {
  const best = JSON.parse(localStorage.getItem("smm_quiz_best") || '{"percent":0,"score":0,"total":0}');
  els.bestScore.textContent = `${best.percent || 0}%`;
  els.bestScoreResult.textContent = `${best.percent || 0}%`;
}

function saveBestScore(score, total) {
  const percent = Math.round((score / total) * 100);
  const best = JSON.parse(localStorage.getItem("smm_quiz_best") || '{"percent":0,"score":0,"total":0}');

  if (percent > (best.percent || 0)) {
    localStorage.setItem("smm_quiz_best", JSON.stringify({ score, total, percent }));
  }

  updateBestScoreUI();
}

function updateStats() {
  const total = state.quiz.length;
  const answered = state.answers.length;
  const progressPercent = total ? Math.round((state.currentIndex / total) * 100) : 0;
  const accuracy = answered ? Math.round((state.score / answered) * 100) : 0;

  els.questionPill.textContent = `Savol: ${Math.min(state.currentIndex + 1, total)}/${total}`;
  els.scorePill.textContent = `Ball: ${state.score}`;
  els.accuracyPill.textContent = `Aniqlik: ${accuracy}%`;

  els.progressBar.style.width = `${progressPercent}%`;
  els.ringValue.textContent = `${progressPercent}%`;

  const circumference = 477.52;
  const offset = circumference - (progressPercent / 100) * circumference;
  els.ringProgress.style.strokeDashoffset = offset;

  if (state.currentIndex === 0 && answered === 0) {
    els.liveStatus.textContent = "Tayyor";
  } else if (state.currentIndex < total) {
    els.liveStatus.textContent = `${answered}/${total} bajarildi`;
  } else {
    els.liveStatus.textContent = "Yakunlandi";
  }
}

function renderQuestion() {
  state.selectedIndex = null;
  state.locked = false;
  els.feedback.textContent = "Variantni tanlang.";
  els.feedback.className = "feedback";

  const current = state.quiz[state.currentIndex];
  els.questionIndex.textContent = `Savol ${state.currentIndex + 1}`;
  els.questionText.textContent = current.question;
  els.options.innerHTML = "";

  current.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.innerHTML = `
      <span class="option-letter">${String.fromCharCode(65 + i)}</span>
      <span>${option.text}</span>
    `;

    btn.addEventListener("mouseenter", playHover);
    btn.addEventListener("click", () => selectOption(i));

    els.options.appendChild(btn);
  });

  updateStats();
  startTimer();
}

function selectOption(index) {
  if (state.locked) return;

  state.selectedIndex = index;

  [...els.options.children].forEach((el, i) => {
    el.classList.toggle("selected", i === index);
  });

  els.feedback.textContent = "Javobni tasdiqlash uchun Keyingi ni bosing.";
  els.feedback.className = "feedback";

  playSelect();
}

function revealAnswer(chosenIndex, timeout = false) {
  if (state.locked) return;
  state.locked = true;
  stopTimer();

  const current = state.quiz[state.currentIndex];
  const correctIndex = current.correctIndex;
  const isCorrect = chosenIndex === correctIndex;

  [...els.options.children].forEach((el, i) => {
    if (i === correctIndex) el.classList.add("correct");
    if (chosenIndex !== -1 && i === chosenIndex && i !== correctIndex) {
      el.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.score++;
    els.feedback.textContent = "To‘g‘ri javob.";
    els.feedback.className = "feedback good";
    playCorrect();
  } else if (timeout) {
    els.feedback.textContent = "Vaqt tugadi.";
    els.feedback.className = "feedback bad";
    playWrong();
  } else {
    els.feedback.textContent = "Noto‘g‘ri javob.";
    els.feedback.className = "feedback bad";
    playWrong();
  }

  state.answers.push({
    question: current.question,
    chosenIndex,
    correctIndex,
    chosenText: chosenIndex >= 0 ? current.options[chosenIndex].text : "Javob berilmagan",
    correctText: current.options[correctIndex].text,
    isCorrect
  });

  updateStats();
}

function nextStep() {
  if (!state.locked) {
    if (state.selectedIndex === null) {
      els.feedback.textContent = "Avval variant tanla.";
      els.feedback.className = "feedback bad";
      playDeny();
      return;
    }

    revealAnswer(state.selectedIndex, false);
    return;
  }

  state.currentIndex++;

  if (state.currentIndex < state.quiz.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function skipQuestion() {
  if (state.locked) return;
  revealAnswer(-1, true);
}

function startQuiz() {
  state.currentIndex = 0;
  state.selectedIndex = null;
  state.locked = false;
  state.score = 0;
  state.answers = [];
  prepareQuiz();
  updateStats();
  renderQuestion();
  showView(els.quizView);
  playSelect();
}

function finishQuiz() {
  stopTimer();
  updateStats();

  const total = state.quiz.length;
  const percent = Math.round((state.score / total) * 100);
  saveBestScore(state.score, total);

  let badge = "";
  let text = "";

  if (percent >= 85) {
    badge = "🔥 SENIOR";
    text = "Senda strategik va analitik fikrlash kuchli. Senior darajaga yaqin natija.";
  } else if (percent >= 60) {
    badge = "⚡ MIDDLE+";
    text = "Bazang yaxshi. Endi funnel, conversion va deeper analyticsni kuchaytirish kerak.";
  } else {
    badge = "📉 JUNIOR / MIDDLE-";
    text = "Asoslar bor, lekin senior daraja uchun ko‘proq strategik fikrlash kerak.";
  }

  els.finalPercent.textContent = `${percent}%`;
  els.finalBadge.textContent = badge;
  els.resultText.textContent = text;
  els.correctCount.textContent = state.score;
  els.wrongCount.textContent = total - state.score;

  els.reviewList.innerHTML = "";
  state.answers.forEach(item => {
    const div = document.createElement("div");
    div.className = `review-item ${item.isCorrect ? "good" : "bad"}`;
    div.innerHTML = `
      <div class="review-dot"></div>
      <div>
        <div class="review-q">${item.question}</div>
        <div class="review-a">Sening javobing: ${item.chosenText}</div>
        ${item.isCorrect ? "" : `<div class="review-a">To‘g‘ri javob: ${item.correctText}</div>`}
      </div>
    `;
    els.reviewList.appendChild(div);
  });

  playFinish();
  showView(els.resultView);
}

function goHome() {
  stopTimer();
  state.currentIndex = 0;
  state.answers = [];
  state.score = 0;
  updateStats();
  showView(els.introView);
}

function startTimer() {
  clearInterval(state.timerId);
  state.timer = 15;
  els.timerValue.textContent = state.timer;

  state.timerId = setInterval(() => {
    state.timer--;
    els.timerValue.textContent = state.timer;

    if (state.timer <= 5 && state.timer > 0) {
      playTick();
    }

    if (state.timer <= 0) {
      clearInterval(state.timerId);
      if (!state.locked) revealAnswer(-1, true);
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
}

/* Sound */
let audioCtx = null;

function ensureAudio() {
  if (!state.soundOn) return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq = 440, duration = 0.08, type = "sine", volume = 0.03, when = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;

  const now = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playHover() { tone(620, 0.03, "triangle", 0.012); }
function playSelect() {
  tone(420, 0.04, "triangle", 0.03);
  tone(620, 0.05, "triangle", 0.018, 0.03);
}
function playCorrect() {
  tone(520, 0.06, "sine", 0.04);
  tone(680, 0.07, "sine", 0.03, 0.05);
  tone(880, 0.08, "sine", 0.03, 0.1);
}
function playWrong() {
  tone(300, 0.08, "sawtooth", 0.03);
  tone(220, 0.10, "sawtooth", 0.025, 0.05);
}
function playDeny() {
  tone(250, 0.05, "square", 0.02);
  tone(210, 0.07, "square", 0.018, 0.04);
}
function playTick() { tone(900, 0.02, "square", 0.01); }
function playFinish() {
  tone(440, 0.07, "sine", 0.03);
  tone(554, 0.08, "sine", 0.03, 0.08);
  tone(660, 0.09, "sine", 0.03, 0.16);
  tone(880, 0.12, "sine", 0.025, 0.24);
}

/* Particles */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  initParticles();
}

function initParticles() {
  const count = Math.min(90, Math.floor(window.innerWidth / 14));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2 + 0.8
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;

    if (mouse.x !== null) {
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) {
        p.x -= dx * 0.006;
        p.y -= dy * 0.006;
      }
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(183, 208, 255, 0.65)";
    ctx.fill();
  }

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);

      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(130,170,255,${0.14 - dist / 900})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}

/* Events */
els.startBtn.addEventListener("click", startQuiz);
els.soundBtn.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  els.soundBtn.textContent = `Sound: ${state.soundOn ? "ON" : "OFF"}`;
  if (state.soundOn) playSelect();
});
els.nextBtn.addEventListener("click", nextStep);
els.skipBtn.addEventListener("click", skipQuestion);
els.restartBtn.addEventListener("click", startQuiz);
els.homeBtn.addEventListener("click", goHome);

document.addEventListener("keydown", (e) => {
  if (els.quizView.classList.contains("active")) {
    if (e.key >= "1" && e.key <= "4") {
      selectOption(Number(e.key) - 1);
    }
    if (e.key === "Enter") {
      nextStep();
    }
  }

  if (e.key.toLowerCase() === "r") {
    startQuiz();
  }
});

window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

/* Init */
prepareQuiz();
updateBestScoreUI();
updateStats();
showView(els.introView);
resizeCanvas();
animateParticles();