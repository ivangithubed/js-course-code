// Розділ 3. Завантаження через fetch. Фрагмент файлу script.js — окремо не запускається.

function showError(message) {
  byId("question").textContent = "Помилка: " + message;
  byId("options").innerHTML = "";
}
