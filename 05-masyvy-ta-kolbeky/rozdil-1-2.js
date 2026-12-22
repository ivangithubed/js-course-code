// Урок 5. Масиви та функції зворотного виклику
// Розділ 1. Масив та індекси

const cartPrices = [1200, 450, 80];

cartPrices[1] = 400;
console.log(cartPrices);
console.log(cartPrices[cartPrices.length - 1]);
console.log(cartPrices.at(-1));
console.log(cartPrices.at(-2));

// Очікуваний вивід у консолі:
// [1200, 400, 80]
// 80
// 80
// 400
