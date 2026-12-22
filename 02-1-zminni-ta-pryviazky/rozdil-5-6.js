// Урок 2.1. Змінні та прив’язки
// Розділ 5. Параметри та інші прив’язки
// Цей приклад навмисно завершується помилкою — так і має бути.

function calculate(value = multiplier) {
  const multiplier = 2;
  return value;
}
calculate();

// Очікуваний вивід у консолі:
// ReferenceError: multiplier is not defined
