// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 8. Запити до сервера через fetch

const order = { customerName: "Ірина", total: 250 };
fetch("http://localhost:3000/api/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(order),
})
  .then((response) => response.json())
  .then((created) => {
    console.log(created.orderId, created.status);
  });

// Очікуваний вивід у консолі:
// 1045 new
