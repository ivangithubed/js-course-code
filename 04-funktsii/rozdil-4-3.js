// Урок 4. Функції та область видимості
// Розділ 4. Функціональний вираз та стрілкова функція

console.log(calculateDeliveryCost(1200));

function calculateDeliveryCost(orderTotal) {
  return orderTotal >= 1000 ? 0 : 80;
}

// Очікуваний вивід у консолі:
// 0
