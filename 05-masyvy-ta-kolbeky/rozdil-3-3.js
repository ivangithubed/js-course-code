// Урок 5. Масиви та функції зворотного виклику
// Розділ 3. Перебір масиву

const cartItems = ["Ноутбук", "Мишка", "Кабель"];

const result = cartItems.forEach((cartItem) => {
  console.log(cartItem);
});

console.log(result);

// Очікуваний вивід у консолі:
// Ноутбук
// Мишка
// Кабель
// undefined
