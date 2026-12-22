// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 2. setTimeout та цикл подій

const order = {
  orderTotal: 250,
  printTotal() {
    console.log(this.orderTotal);
  },
};
setTimeout(order.printTotal, 100);
setTimeout(() => order.printTotal(), 200);
setTimeout(order.printTotal.bind(order), 300);

// Очікуваний вивід у консолі:
// undefined
// 250
// 250
