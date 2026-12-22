// Урок 4. Функції та область видимості
// Розділ 5. Значення за замовчуванням та залишкові параметри

function formatPrice(amount, currency = "грн") {
  return amount + " " + currency;
}

console.log(formatPrice(1200));
console.log(formatPrice(30, "USD"));
console.log(formatPrice(1200, undefined));
console.log(formatPrice(1200, null));

// Очікуваний вивід у консолі:
// 1200 грн
// 30 USD
// 1200 грн
// 1200 null
