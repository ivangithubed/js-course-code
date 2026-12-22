// Урок 3. Умови та цикли
// Розділ 8. for...of та for...in

const base = { taxRate: 0.2 };
const cart = Object.create(base);
cart.total = 100;

for (const key in cart) {
  console.log(key);
}

// Очікуваний вивід у консолі:
// total
// taxRate
