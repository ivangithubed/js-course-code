// Урок 5. Масиви та функції зворотного виклику
// Розділ 2. Додавання та видалення елементів

const cartItems = ["Ноутбук", "Мишка"];

console.log(cartItems.push("Кабель"));
console.log(cartItems);
console.log(cartItems.pop());
console.log(cartItems);

// Очікуваний вивід у консолі:
// 3
// ["Ноутбук", "Мишка", "Кабель"]
// Кабель
// ["Ноутбук", "Мишка"]
