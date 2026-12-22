// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 8. Запити до сервера через fetch

const apiBaseUrl = "http://localhost:3000/api";
console.log("запит");
fetch(apiBaseUrl + "/orders/1042")
  .then((response) => response.json())
  .then((order) => {
    console.log(order.customerName, order.total);
  });
console.log("запит відправлено");

// Очікуваний вивід у консолі:
// запит
// запит відправлено
// Ірина 250
