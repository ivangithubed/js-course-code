// Урок 2.1. Змінні та прив’язки
// Розділ 5. Параметри та інші прив’язки

function calculate(first = 10, second = first) {
  return first + second;
}
console.log(calculate());

// Очікуваний вивід у консолі:
// 20
