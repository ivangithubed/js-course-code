// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 6. Методи об'єкта та this

const order = { lines: [80, 40], taxRate: 0.2 };

function applyTax(line) {
  return line * this.taxRate;
}

console.log(order.lines.map(applyTax));
console.log(order.lines.map(applyTax, order));
console.log(order.lines.map(applyTax.bind(order)));

// Очікуваний вивід у консолі:
// [NaN, NaN]
// [16, 8]
// [16, 8]
