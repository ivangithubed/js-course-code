// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 8. Запити до сервера через fetch

const ordersUrl = "http://localhost:3000/api/orders/";
async function showOrder(orderId) {
  const response = await fetch(ordersUrl + orderId);
  console.log(response.status, response.ok);
  if (response.ok) {
    const order = await response.json();
    console.log(order.status);
  }
}
showOrder(1042).then(() => showOrder(9999));

// Очікуваний вивід у консолі:
// 200 true
// paid
// 404 false
