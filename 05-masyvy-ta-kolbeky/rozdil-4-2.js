// Урок 5. Масиви та функції зворотного виклику
// Розділ 4. Функція зворотного виклику

function eachItem(list, callback) {
  for (let index = 0; index < list.length; index++) {
    callback(list[index], index, list);
  }
}

const cartItems = ["Ноутбук", "Мишка"];
eachItem(cartItems, (cartItem, index, list) => {
  console.log(index + 1, cartItem, list.length);
});

// Очікуваний вивід у консолі:
// 1 Ноутбук 2
// 2 Мишка 2
