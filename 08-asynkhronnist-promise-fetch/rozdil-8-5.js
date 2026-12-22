// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 8. Запити до сервера через fetch

const orderIds = [1042, 1043, 1044];
const requests = orderIds.map((orderId) =>
  fetch("http://localhost:3000/api/orders/" + orderId)
    .then((response) => response.json())
);
Promise.all(requests).then((orders) => {
  const sum = orders.reduce(
    (total, order) => total + order.total, 0);
  console.log(orders.length, sum);
});

// Очікуваний вивід у консолі:
// 3 400
