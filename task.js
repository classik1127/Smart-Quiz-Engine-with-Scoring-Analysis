class Quiz {
  constructor(questions) {
    this.questions = questions;
    this.index = 0;
    this.score = 0;
  }

  currentQuestion() {
    return this.questions[this.index];
  }

  checkAnswer(answer) {
    if (answer === this.currentQuestion().correct) {
      this.score++;
    }
  }

  next() {
    this.index++;
  }

  percentage() {
    return ((this.score / this.questions.length) * 100).toFixed(0);
  }
}

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Tool", "Hyper Text Markup Language", "Home Text"],
    correct: "Hyper Text Markup Language"
  },
  {
    question: "Which keyword creates a constant?",
    options: ["let", "var", "const"],
    correct: "const"
  },
  {
    question: "Which method changes text safely?",
    options: ["innerHTML", "textContent", "append"],
    correct: "textContent"
  }
];

const quiz = new Quiz(questions);

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function renderQuestion() {
  const q = quiz.currentQuestion();
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="radio" name="option" value="${option}">
      ${option}
    `;
    optionsEl.appendChild(label);
  });
}

nextBtn.onclick = function () {
  const selected = document.querySelector("input[name='option']:checked");

  if (!selected) return;

  quiz.checkAnswer(selected.value);
  quiz.next();

  if (quiz.index < questions.length) {
    renderQuestion();
  } else {
    const percent = quiz.percentage();
    const status = percent >= 60 ? "Passed" : "Failed";

    questionEl.textContent = "Quiz Completed";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    resultEl.textContent =
      `Score: ${quiz.score}/${questions.length} | ${percent}% | ${status}`;
  }
};

renderQuestion();
