// Розділ 4. Відповідь за кліком. Фрагмент файлу script.js — окремо не запускається.

function choose(index) {
  const question = state.questions[state.index];
  state.stopTimer();
  state.answers[state.index] = index;
  markAnswer(question, index);
  byId("next").hidden = false;
}
