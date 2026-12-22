// Урок 5. Масиви та функції зворотного виклику
// Розділ 6. Метод filter

const orderTotals = [250, 1200, 40, 3400, 9];

const bigOrders = orderTotals.filter(
  (orderTotal) => orderTotal >= 1000
);

console.log(bigOrders);
console.log(orderTotals.filter((total) => total > 5000));

// Очікуваний вивід у консолі:
// [1200, 3400]
// []
