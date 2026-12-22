// Урок 4. Функції та область видимості
// Розділ 6. Функція як значення

function applyToPrice(price, rule) {
  return rule(price);
}

const halfPrice = (amount) => amount / 2;
console.log(applyToPrice(800, halfPrice));

// Очікуваний вивід у консолі:
// 400
