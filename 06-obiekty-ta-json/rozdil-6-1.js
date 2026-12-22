// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 6. Методи об'єкта та this

const order = {
  price: 80,
  quantity: 3,
  getTotal() {
    return this.price * this.quantity;
  },
};

console.log(order.getTotal());

// Очікуваний вивід у консолі:
// 240
