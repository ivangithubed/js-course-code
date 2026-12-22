// Урок 4. Функції та область видимості
// Розділ 8. Пошук імені та затінення

const storeCurrency = "грн";

function showCurrency() {
  console.log(storeCurrency);
}

function showPrice() {
  const storeCurrency = "USD";
  showCurrency();
}
showPrice();

// Очікуваний вивід у консолі:
// грн
