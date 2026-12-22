// Урок 5. Масиви та функції зворотного виклику
// Розділ 6. Метод filter

const orderTotals = [250, 1200, 40, 3400, 9];

const discountedTotals = orderTotals
  .filter((total) => total >= 1000)
  .map((total) => total * 0.95);

console.log(discountedTotals);
console.log(orderTotals.length);

// Очікуваний вивід у консолі:
// [1140, 3230]
// 5
