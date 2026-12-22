// Розділ 8. Збираємо разом і перевіряємо. Фрагмент файлу script.js — окремо не запускається.

byId("again").addEventListener("click", () => {
  location.reload();
});

init();
