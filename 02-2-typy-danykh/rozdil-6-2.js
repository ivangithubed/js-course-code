// Урок 2.2. Типи даних і перетворення
// Розділ 6. ToBoolean та обгортки
// Цей приклад навмисно завершується помилкою — так і має бути.

const nextPageCursor = null;
console.log("Олена".length);
console.log(typeof new Number(5));
console.log(Boolean(new Boolean(false)));
console.log(nextPageCursor.length);

// Очікуваний вивід у консолі:
// 5
// object
// true
// TypeError: Cannot read properties of null (reading 'length')
