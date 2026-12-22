const byId = (id) => document.getElementById(id);

const state = {
  questions: [],
  index: 0,
  answers: [],
  stopTimer: () => {},
};

function showQuestion(question) {
  byId("question").textContent = question.text;
  byId("options").innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.dataset.index = index;
    byId("options").append(button);
  });
}

function showProgress(index, total) {
  byId("progress").textContent = `${index + 1} з ${total}`;
}

function openQuestion() {
  showQuestion(state.questions[state.index]);
  showProgress(state.index, state.questions.length);
  startTimer();
}

async function loadQuestions(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}

function showError(message) {
  byId("question").textContent = "Помилка: " + message;
  byId("options").innerHTML = "";
}

async function init() {
  const url = "questions.json";
  try {
    state.questions = await loadQuestions(url);
  } catch (error) {
    showError(error.message);
    return;
  }
  openQuestion();
}

byId("options").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) {
    choose(Number(button.dataset.index));
  }
});

function choose(index) {
  const question = state.questions[state.index];
  state.stopTimer();
  state.answers[state.index] = index;
  markAnswer(question, index);
  byId("next").hidden = false;
}

function markAnswer(question, chosen) {
  const buttons = Array.from(byId("options").children);
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correctIndex) {
      button.classList.add("correct");
    } else if (index === chosen) {
      button.classList.add("wrong");
    }
  });
}

byId("next").addEventListener("click", () => {
  state.index += 1;
  byId("next").hidden = true;
  if (state.index < state.questions.length) {
    openQuestion();
  } else {
    showResult();
  }
});

function countScore(questions, answers) {
  return answers.reduce((score, answer, index) => {
    const { correctIndex } = questions[index];
    return answer === correctIndex ? score + 1 : score;
  }, 0);
}

function countPercent(score, total) {
  return Math.round((score / total) * 100);
}

function findMistakes(questions, answers) {
  return questions.filter((question, index) => {
    return answers[index] !== question.correctIndex;
  });
}

function showMistakes(mistakes) {
  byId("mistakes").innerHTML = "";
  mistakes.forEach((question) => {
    const item = document.createElement("li");
    item.textContent = question.text;
    byId("mistakes").append(item);
  });
}

function makeTimer(seconds, onTick, onTimeout) {
  let left = seconds;
  const id = setInterval(() => {
    left -= 1;
    onTick(left);
    if (left === 0) {
      clearInterval(id);
      onTimeout();
    }
  }, 1000);
  return () => clearInterval(id);
}

function showTime(left) {
  byId("timer").textContent = left + " с";
}

const SECONDS = 15;

function startTimer() {
  const skip = () => choose(null);
  showTime(SECONDS);
  state.stopTimer = makeTimer(SECONDS, showTime, skip);
}

function loadBest() {
  const text = localStorage.getItem("quizBest");
  return text ? JSON.parse(text) : null;
}

function saveBest(score, percent) {
  const best = loadBest();
  if (!best || score > best.score) {
    const record = { score, percent };
    const text = JSON.stringify(record);
    localStorage.setItem("quizBest", text);
    return record;
  }
  return best;
}

function showScore(score, total, percent) {
  const text = `${score} з ${total} (${percent}%)`;
  byId("score").textContent = text;
}

function showResult() {
  const { questions, answers } = state;
  const total = questions.length;
  const score = countScore(questions, answers);
  const percent = countPercent(score, total);
  const best = saveBest(score, percent);
  showScore(score, total, percent);
  byId("best").textContent = `Найкращий: ${best.percent}%`;
  showMistakes(findMistakes(questions, answers));
  byId("app").hidden = true;
  byId("result").hidden = false;
}

byId("again").addEventListener("click", () => {
  location.reload();
});

init();
