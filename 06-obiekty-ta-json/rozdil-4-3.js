// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 4. Деструктуризація

const order = { id: 7, total: 250, note: "gift" };

const { note, ...orderCore } = order;
console.log(orderCore);

function showOrder({ id, total = 0 }) {
  return "Замовлення " + id + ": " + total;
}
console.log(showOrder(order));

// Очікуваний вивід у консолі:
// { id: 7, total: 250 }
// Замовлення 7: 250
