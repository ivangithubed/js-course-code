// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 6. Методи об'єкта та this

const order = { total: 250 };
const invoice = { total: 1200 };

function showTotal(currency) {
  return this.total + " " + currency;
}

console.log(showTotal.call(order, "грн"));
console.log(showTotal.apply(invoice, ["грн"]));

// Очікуваний вивід у консолі:
// 250 грн
// 1200 грн
