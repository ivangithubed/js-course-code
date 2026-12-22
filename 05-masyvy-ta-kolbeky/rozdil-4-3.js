// Урок 5. Масиви та функції зворотного виклику
// Розділ 4. Функція зворотного виклику
// Цей приклад навмисно завершується помилкою — так і має бути.

const cartItems = ["Ноутбук", "Мишка"];

function showCartItem(cartItem) {
  console.log("У кошику:", cartItem);
}

cartItems.forEach(showCartItem);
cartItems.forEach(showCartItem());

// Очікуваний вивід у консолі:
// У кошику: Ноутбук
// У кошику: Мишка
// У кошику: undefined
// TypeError: undefined is not a function
