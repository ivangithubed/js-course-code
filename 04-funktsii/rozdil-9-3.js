// Урок 4. Функції та область видимості
// Розділ 9. Замикання

let discountPercent = 5;
const getDiscount = () => discountPercent;

discountPercent = 10;
console.log(getDiscount());

// Очікуваний вивід у консолі:
// 10
