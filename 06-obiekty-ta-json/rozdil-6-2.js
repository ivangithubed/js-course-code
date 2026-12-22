// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 6. Методи об'єкта та this

const order = {
  total: 250,
  getTotal() {
    return this.total;
  },
};

const readTotal = order.getTotal;
console.log(order.getTotal());
console.log(readTotal());

// Очікуваний вивід у консолі:
// 250
// undefined
