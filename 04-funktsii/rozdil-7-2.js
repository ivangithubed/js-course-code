// Урок 4. Функції та область видимості
// Розділ 7. Область видимості: скрипт, функція, блок
// Цей приклад навмисно завершується помилкою — так і має бути.

function calculateOrderTotal(unitPrice, quantity) {
  const subtotal = unitPrice * quantity;
  return subtotal;
}

console.log(calculateOrderTotal(250, 4));
console.log(calculateOrderTotal(100, 3));
console.log(subtotal);

// Очікуваний вивід у консолі:
// 1000
// 300
// ReferenceError: subtotal is not defined
