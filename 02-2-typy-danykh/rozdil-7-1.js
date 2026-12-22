// Урок 2.2. Типи даних і перетворення
// Розділ 7. Порівняння

console.log("3" === 3);
console.log(NaN === NaN);
console.log(0 === -0);
console.log(Object.is(NaN, NaN));
console.log(Object.is(0, -0));

// Очікуваний вивід у консолі:
// false
// false
// true
// true
// false
