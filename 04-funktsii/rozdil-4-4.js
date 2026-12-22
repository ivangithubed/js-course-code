// Урок 4. Функції та область видимості
// Розділ 4. Функціональний вираз та стрілкова функція
// Цей приклад навмисно завершується помилкою — так і має бути.

console.log(calculateTax(500));

const calculateTax = function (price) {
  return price * 0.2;
};

// Очікуваний вивід у консолі:
// ReferenceError: Cannot access 'calculateTax' before initialization
