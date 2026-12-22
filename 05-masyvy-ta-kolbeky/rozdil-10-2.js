// Урок 5. Масиви та функції зворотного виклику
// Розділ 10. Змінює масив чи повертає новий

const orderTotals = [250, 40, 1200, 3400, 9];

console.log(orderTotals.slice(1, 3));
console.log(orderTotals.slice(-2));
console.log(orderTotals.slice());
console.log(orderTotals);

// Очікуваний вивід у консолі:
// [40, 1200]
// [3400, 9]
// [250, 40, 1200, 3400, 9]
// [250, 40, 1200, 3400, 9]
