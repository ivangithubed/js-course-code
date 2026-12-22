// Урок 5. Масиви та функції зворотного виклику
// Розділ 7. Пошук та перевірка елементів

const orderTotals = [250, 1200, 40, 3400, 9];

console.log(orderTotals.some((total) => total > 3000));
console.log(orderTotals.every((total) => total > 0));
console.log(orderTotals.every((total) => total >= 100));

console.log([].some((total) => total > 0));
console.log([].every((total) => total > 0));

// Очікуваний вивід у консолі:
// true
// true
// false
// false
// true
