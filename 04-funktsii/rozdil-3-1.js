// Урок 4. Функції та область видимості
// Розділ 3. Результат: return

function calculateDeliveryCost(orderTotal) {
  return orderTotal >= 1000 ? 0 : 80;
}

const deliveryCost = calculateDeliveryCost(1200);
console.log(deliveryCost);
console.log(calculateDeliveryCost(500));

// Очікуваний вивід у консолі:
// 0
// 80
