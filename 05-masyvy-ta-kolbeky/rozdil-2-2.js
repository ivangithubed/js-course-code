// Урок 5. Масиви та функції зворотного виклику
// Розділ 2. Додавання та видалення елементів

const orderQueue = [101, 102, 103];

console.log(orderQueue.shift());
console.log(orderQueue);
console.log(orderQueue.unshift(100));
console.log(orderQueue);

// Очікуваний вивід у консолі:
// 101
// [102, 103]
// 3
// [100, 102, 103]
