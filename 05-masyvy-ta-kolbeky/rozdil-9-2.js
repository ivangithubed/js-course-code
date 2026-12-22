// Урок 5. Масиви та функції зворотного виклику
// Розділ 9. Метод sort

const orderTotals = [250, 40, 1200, 9];

orderTotals.sort((first, second) => first - second);
console.log(orderTotals);

orderTotals.sort((first, second) => second - first);
console.log(orderTotals);

// Очікуваний вивід у консолі:
// [9, 40, 250, 1200]
// [1200, 250, 40, 9]
