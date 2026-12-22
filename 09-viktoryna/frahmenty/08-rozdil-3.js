// Розділ 3. Завантаження через fetch. Фрагмент файлу script.js — окремо не запускається.

async function loadQuestions(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}
