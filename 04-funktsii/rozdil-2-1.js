// Урок 4. Функції та область видимості
// Розділ 2. Параметри та аргументи

function formatPrice(amount, currency) {
  console.log(amount + " " + currency);
}

formatPrice(1200, "грн");
formatPrice(30, "USD");

// Очікуваний вивід у консолі:
// 1200 грн
// 30 USD
