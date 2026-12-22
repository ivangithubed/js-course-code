// Розділ 6. Таймер: setInterval та замикання. Фрагмент файлу script.js — окремо не запускається.

function openQuestion() {
  showQuestion(state.questions[state.index]);
  showProgress(state.index, state.questions.length);
  startTimer();
}
