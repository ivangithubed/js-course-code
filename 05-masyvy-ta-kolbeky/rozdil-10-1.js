// Урок 5. Масиви та функції зворотного виклику
// Розділ 10. Змінює масив чи повертає новий

const cartItems = ["Ноутбук", "Мишка"];
const sameCart = cartItems;
const cartCopy = [...cartItems];

cartItems.push("Кабель");

console.log(sameCart);
console.log(cartCopy);
console.log(sameCart === cartItems);
console.log(cartCopy === cartItems);

// Очікуваний вивід у консолі:
// ["Ноутбук", "Мишка", "Кабель"]
// ["Ноутбук", "Мишка"]
// true
// false
