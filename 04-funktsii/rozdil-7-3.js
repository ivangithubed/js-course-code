// Урок 4. Функції та область видимості
// Розділ 7. Область видимості: скрипт, функція, блок
// Цей приклад навмисно завершується помилкою — так і має бути.

const orderTotal = 1200;

if (orderTotal >= 1000) {
  const discount = 100;
  var bonusPoints = 50;
  console.log(orderTotal - discount);
}

console.log(bonusPoints);
console.log(discount);

// Очікуваний вивід у консолі:
// 1100
// 50
// ReferenceError: discount is not defined
