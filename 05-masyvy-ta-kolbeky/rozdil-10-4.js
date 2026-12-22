// Урок 5. Масиви та функції зворотного виклику
// Розділ 10. Змінює масив чи повертає новий

const orderTotals = [250, 40, 1200, 9];
const byValue = (first, second) => first - second;

console.log(orderTotals.toSorted(byValue));
console.log(orderTotals.toReversed());
console.log(orderTotals.toSpliced(1, 2));
console.log(orderTotals.with(1, 45));
console.log(orderTotals);

// Очікуваний вивід у консолі:
// [9, 40, 250, 1200]
// [9, 1200, 40, 250]
// [250, 9]
// [250, 45, 1200, 9]
// [250, 40, 1200, 9]
