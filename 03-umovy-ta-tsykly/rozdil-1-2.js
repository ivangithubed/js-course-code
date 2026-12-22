// Урок 3. Умови та цикли
// Розділ 1. Умова: if, else та хибні значення

const couponCode = "";
const cartItems = [];
const shippingOptions = {};

// не виконається
if (couponCode) console.log("Знижку застосовано");
// виконається
if (cartItems) console.log("Є товари у кошику");
// виконається
if (shippingOptions) console.log("Є варіанти доставки");

// Очікуваний вивід у консолі:
// Є товари у кошику
// Є варіанти доставки
