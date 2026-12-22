// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 6. Методи об'єкта та this

const order = {
  lines: [80, 40],
  taxRate: 0.2,
  getTaxes() {
    return this.lines.map((line) => line * this.taxRate);
  },
};

console.log(order.getTaxes());

// Очікуваний вивід у консолі:
// [16, 8]
