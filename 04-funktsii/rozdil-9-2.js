// Урок 4. Функції та область видимості
// Розділ 9. Замикання

function createPriceFormatter(currency) {
  return (amount) => amount + " " + currency;
}

const formatInUah = createPriceFormatter("грн");
const formatInUsd = createPriceFormatter("USD");

console.log(formatInUah(1200));
console.log(formatInUsd(30));

// Очікуваний вивід у консолі:
// 1200 грн
// 30 USD
