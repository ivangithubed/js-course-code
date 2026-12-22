// Урок 5. Масиви та функції зворотного виклику
// Розділ 7. Пошук та перевірка елементів

const cartItems = ["Ноутбук", "Мишка", "Кабель"];
const discountRates = [0.1, NaN, 0.25];

console.log(cartItems.includes("Мишка"));
console.log(cartItems.indexOf("Кабель"));
console.log(cartItems.indexOf("Планшет"));
console.log(discountRates.indexOf(NaN));
console.log(discountRates.includes(NaN));

// Очікуваний вивід у консолі:
// true
// 2
// -1
// -1
// true
