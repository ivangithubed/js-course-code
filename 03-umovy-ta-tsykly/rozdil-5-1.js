// Урок 3. Умови та цикли
// Розділ 5. Тернарний оператор ?: — вираз, що повертає значення

const orderTotal = 1200;
let deliveryCost;

if (orderTotal >= 1000) {
  deliveryCost = 0;
} else {
  deliveryCost = 80;
}

console.log(deliveryCost);

// Очікуваний вивід у консолі:
// 0
