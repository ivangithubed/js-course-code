// Урок 2.2. Типи даних і перетворення
// Розділ 4. Рядок → число

const priceLabel = "19.99 грн";
const channelHex = "0x1F";
const orderCode = "010";
console.log(Number(priceLabel));
console.log(parseFloat(priceLabel));
console.log(parseInt(priceLabel, 10));
console.log(parseInt(channelHex));
console.log(parseInt(orderCode));
console.log(parseInt(0.0000005, 10));

// Очікуваний вивід у консолі:
// NaN
// 19.99
// 19
// 31
// 10
// 5
