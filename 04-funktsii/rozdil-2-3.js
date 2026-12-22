// Урок 4. Функції та область видимості
// Розділ 2. Параметри та аргументи

function reducePrice(price) {
  price = price - 100;
  console.log(price);
}

const unitPrice = 500;
reducePrice(unitPrice);
console.log(unitPrice);

// Очікуваний вивід у консолі:
// 400
// 500
