let coins = parseInt(localStorage.getItem("coins")) || 0;
document.querySelector(".amount").textContent = coins;

let currentQuestionIndex = 0;
let shuffled = [];

// 🔀 shuffle
function shuffle(array) {
  return array
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

// 🚀 start
function init() {
  shuffled = shuffle(questions);
  currentQuestionIndex = 0;
  loadQuestion();
}

// ❓ load
function loadQuestion() {
  if (currentQuestionIndex >= shuffled.length) {
    shuffled = shuffle(questions);
    currentQuestionIndex = 0;
  }

  const q = shuffled[currentQuestionIndex];
  currentQuestionIndex++;

  document.getElementById("question").textContent = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach(a => {
    const btn = document.createElement("button");
    btn.textContent = a;

    btn.onclick = () => checkAnswer(a, q, btn);

    answersDiv.appendChild(btn);
  });
}

// ⚙️ check
function checkAnswer(answer, q, btn) {
  const buttons = document.querySelectorAll("#answers button");
  buttons.forEach(b => b.disabled = true);

  if (answer === q.correct) {
    coins += q.reward;
    localStorage.setItem("coins", coins);

    btn.style.background = "green";
    showReward(`+${q.reward} 🪙`);
  } else {
    btn.style.background = "red";

    buttons.forEach(b => {
      if (b.textContent === q.correct) {
        b.style.background = "green";
      }
    });
  }

  document.querySelector(".amount").textContent = coins;

  setTimeout(loadQuestion, 1200);
}

// 💥 popup
function showReward(text) {
  const popup = document.createElement("div");
  popup.className = "reward-popup";
  popup.textContent = text;

  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 900);
}

// ▶️ START
init();