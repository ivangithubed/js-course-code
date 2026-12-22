// Урок 3. Умови та цикли
// Розділ 4. else if та switch

const isEmailVerified = true;
const orderTotal = 1200;

if (!isEmailVerified) {
  console.log("Спершу підтвердьте пошту");
} else if (orderTotal > 1000) {
  console.log("Доставка безкоштовна");
} else {
  console.log("Доставка за тарифом");
}

// Очікуваний вивід у консолі:
// Доставка безкоштовна
