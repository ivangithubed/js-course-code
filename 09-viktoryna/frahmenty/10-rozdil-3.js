// Розділ 3. Завантаження через fetch. Фрагмент файлу script.js — окремо не запускається.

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
