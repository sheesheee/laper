// ===============================
// LANGUAGE STATE
// ===============================

let currentLang = localStorage.getItem("lang") || "en";

function t(obj) {
  return obj[currentLang] || obj["en"];
}

// ===============================
// QUESTIONS (5 SOAL FIX)
// ===============================

const questions = [
  {
    question: {
      en: "Which fallacy attacks the person instead of the argument?",
      id: "Kesalahan logika mana yang menyerang orangnya, bukan argumennya?"
    },
    answers: [
      { en: "Strawman", id: "Argumen Orang-orangan" },
      { en: "Ad Hominem", id: "Serangan Personal" },
      { en: "Appeal to Emotion", id: "Serangan Emosional" },
      { en: "False Dilemma", id: "Dilema Palsu" }
    ],
    correct: 1
  },
  {
    question: {
      en: "Confirmation bias means...",
      id: "Kecenderungan konfirmasi berarti..."
    },
    answers: [
      { en: "Seeking opposing opinions", id: "Mencari opini berlawanan" },
      { en: "Trusting experts blindly", id: "Percaya ahli secara buta" },
      { en: "Favoring information that confirms existing beliefs", id: "Memilih informasi yang menguatkan keyakinan sendiri" },
      { en: "Believing first information only", id: "Hanya percaya informasi pertama" }
    ],
    correct: 2
  },
  {
    question: {
      en: "Media literacy helps you to...",
      id: "Literasi media membantu Anda untuk..."
    },
    answers: [
      { en: "Consume more content", id: "Mengonsumsi lebih banyak konten" },
      { en: "Evaluate sources critically", id: "Mengevaluasi sumber secara kritis" },
      { en: "Trust viral news", id: "Percaya berita viral" },
      { en: "Avoid reading articles", id: "Menghindari membaca artikel" }
    ],
    correct: 1
  },
  {
    question: {
      en: "Anchoring bias is when?",
      id: "Kapan Kebiasaan mengaitkan terjadi?"
    },
    answers: [
      { en: "You rely heavily on the first information received", id: "Terlalu bergantung pada informasi pertama" },
      { en: "You change opinion easily", id: "Mudah mengubah opini" },
      { en: "You distrust all data", id: "Tidak percaya semua data" },
      { en: "You follow majority opinion", id: "Mengikuti opini mayoritas" }
    ],
    correct: 0
  },
  {
    question: {
      en: "Critical thinking requires...",
      id: "Berpikir kritis membutuhkan..."
    },
    answers: [
      { en: "Emotion-based reaction", id: "Reaksi berbasis emosi" },
      { en: "Instant decision", id: "Keputusan instan" },
      { en: "Logical evaluation", id: "Evaluasi logis" },
      { en: "Social validation", id: "Validasi sosial" }
    ],
    correct: 2
  }
];

// ===============================
// QUIZ LOGIC
// ===============================

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");

if (!questionEl || !answersEl || !nextBtn) {
  console.error("Quiz elements not found in HTML.");
}

// Set total question count
if (totalEl) {
  totalEl.textContent = questions.length;
}

function loadQuestion() {
  const q = questions[currentQuestion];

  questionEl.textContent = t(q.question);
  if (currentEl) {
    currentEl.textContent = currentQuestion + 1;
  }

  answersEl.innerHTML = "";
  nextBtn.disabled = true;

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.classList.add("answer-btn");
    btn.textContent = t(answer);

    btn.addEventListener("click", () => {
      document.querySelectorAll(".answer-btn").forEach(b => {
        b.classList.remove("selected");
      });

      btn.classList.add("selected");
      nextBtn.disabled = false;

      btn.dataset.correct = index === q.correct;
    });

    answersEl.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector(".answer-btn.selected");

  if (selected && selected.dataset.correct === "true") {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent =
    currentLang === "en" ? "Quiz Completed!" : "Quiz Selesai!";

  answersEl.innerHTML = `
    <p>
      ${currentLang === "en" ? "Your score:" : "Skor Anda:"}
      ${score} / ${questions.length}
    </p>

    <a href="learn.html" class="btn-primary back-btn">
      ${currentLang === "en" ? "Back to Learn" : "Kembali ke Learn"}
    </a>
  `;

  nextBtn.style.display = "none";
}

// ===============================
// INIT
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  loadQuestion();
});
