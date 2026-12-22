// Урок 5. Масиви та функції зворотного виклику
// Розділ 10. Змінює масив чи повертає новий

const cartItems = ["Ноутбук", "Мишка"];
const reversed = cartItems.reverse();
const copy = cartItems.toReversed();

console.log(reversed === cartItems, copy === cartItems);

// Очікуваний вивід у консолі:
// true false
