// Урок 2.2. Типи даних і перетворення
// Розділ 1. Типи значень і typeof

console.log(typeof "A-1042");
console.log(typeof 1999);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof 42n);
console.log(typeof Symbol("id"));
const nextPageCursor = null;
function formatPrice(amount, currency) {}
console.log(typeof nextPageCursor);
console.log(typeof formatPrice);
console.log(typeof apiBaseUrl);

// Очікуваний вивід у консолі:
// string
// number
// boolean
// undefined
// bigint
// symbol
// object
// function
// undefined
