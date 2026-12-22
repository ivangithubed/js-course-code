// Урок 2.1. Змінні та прив’язки
// Розділ 6. IIFE та присвоєння
// Цей приклад навмисно завершується помилкою — так і має бути.

(function () {
  let outerValue = 10;
  if (true) {
    const innerValue = 20;
    console.log(outerValue);
    console.log(innerValue);
  }
  console.log(outerValue);
  console.log(innerValue);
})();

// Очікуваний вивід у консолі:
// 10
// 20
// 10
// ReferenceError: innerValue is not defined
