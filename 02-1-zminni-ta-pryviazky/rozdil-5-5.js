// Урок 2.1. Змінні та прив’язки
// Розділ 5. Параметри та інші прив’язки
// Цей приклад навмисно завершується помилкою — так і має бути.

const second = 100;
function example(first = second, second = 2) {
  return first;
}
example();

// Очікуваний вивід у консолі:
// ReferenceError: Cannot access 'second' before initialization
