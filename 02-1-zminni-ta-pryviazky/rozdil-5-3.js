// Урок 2.1. Змінні та прив’язки
// Розділ 5. Параметри та інші прив’язки

function showMessage(message = "Привіт") {
  console.log(message);
}
showMessage();
showMessage(undefined);
showMessage(null);

// Очікуваний вивід у консолі:
// Привіт
// Привіт
// null
