// Урок 3. Умови та цикли
// Розділ 3. Логічні оператори: &&, ||, ! та ??

const isEmailVerified = true;
const orderTotal = 1200;

if (isEmailVerified && orderTotal >= 1000) {
  console.log("Безкоштовна доставка");
}

if (!isEmailVerified || orderTotal < 100) {
  console.log("Замовлення не оформлено");
}

// Очікуваний вивід у консолі:
// Безкоштовна доставка
