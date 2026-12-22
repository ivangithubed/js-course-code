// Урок 4. Функції та область видимості
// Розділ 2. Параметри та аргументи

function showTotal(orderTotal, deliveryCost) {
  console.log(orderTotal + deliveryCost);
}

showTotal(1200);
showTotal(1200, 80, 5);

// Очікуваний вивід у консолі:
// NaN
// 1280
