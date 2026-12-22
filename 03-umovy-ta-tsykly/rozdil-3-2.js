// Урок 3. Умови та цикли
// Розділ 3. Логічні оператори: &&, ||, ! та ??

const couponCode = "";
const cartItems = [];

console.log(couponCode || "без промокоду");
console.log(cartItems.length && "є товари");
console.log(cartItems && "є товари");

// Очікуваний вивід у консолі:
// без промокоду
// 0
// є товари
