// Урок 5. Масиви та функції зворотного виклику
// Розділ 8. Метод reduce

const orderTotals = [1200, 450, 80];

const grandTotal = orderTotals.reduce(
  (sum, orderTotal) => sum + orderTotal,
  0
);

console.log(grandTotal);

// Очікуваний вивід у консолі:
// 1730
