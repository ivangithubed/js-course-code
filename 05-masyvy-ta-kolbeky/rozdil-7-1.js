// Урок 5. Масиви та функції зворотного виклику
// Розділ 7. Пошук та перевірка елементів

const orderTotals = [250, 1200, 40, 3400, 9];
const isBigOrder = (total) => total >= 1000;

console.log(orderTotals.find(isBigOrder));
console.log(orderTotals.findIndex(isBigOrder));

const isHugeOrder = (total) => total > 5000;
console.log(orderTotals.find(isHugeOrder));
console.log(orderTotals.findIndex(isHugeOrder));

// Очікуваний вивід у консолі:
// 1200
// 1
// undefined
// -1
