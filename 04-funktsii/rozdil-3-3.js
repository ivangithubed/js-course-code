// Урок 4. Функції та область видимості
// Розділ 3. Результат: return

function logOrder(orderId) {
  console.log("Замовлення", orderId);
}

const logResult = logOrder(15);
console.log(logResult);

// Очікуваний вивід у консолі:
// Замовлення 15
// undefined
