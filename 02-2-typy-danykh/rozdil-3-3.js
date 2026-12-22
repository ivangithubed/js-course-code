// Урок 2.2. Типи даних і перетворення
// Розділ 3. Рядок і оператор +
// Цей приклад навмисно завершується помилкою — так і має бути.

const discountPercent = null;
const sessionKey = Symbol("session");
console.log(`Знижка: ${discountPercent}%`);
console.log(String(undefined));
console.log(String(sessionKey));
console.log("key: " + sessionKey);

// Очікуваний вивід у консолі:
// Знижка: null%
// undefined
// Symbol(session)
// TypeError: Cannot convert a Symbol value to a string
