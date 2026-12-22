// Урок 2.2. Типи даних і перетворення
// Розділ 2. Number і BigInt
// Цей приклад навмисно завершується помилкою — так і має бути.

const orderId = 9007199254740993n;
console.log(typeof orderId);
console.log(orderId + 1n);
console.log(orderId + 1);

// Очікуваний вивід у консолі:
// bigint
// 9007199254740994n
// TypeError: Cannot mix BigInt and other types, use explicit conversions
