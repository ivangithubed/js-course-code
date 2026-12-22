// Розділ 2. Один об'єкт state та екран питання. Фрагмент файлу script.js — окремо не запускається.

function showProgress(index, total) {
  byId("progress").textContent = `${index + 1} з ${total}`;
}

function openQuestion() {
  showQuestion(state.questions[state.index]);
  showProgress(state.index, state.questions.length);
}
