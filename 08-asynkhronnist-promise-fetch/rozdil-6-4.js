// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 6. async та await

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));
async function processOrders(orderIds) {
  for (const orderId of orderIds) {
    await delay(100);
    console.log("оброблено", orderId);
  }
  console.log("усі оброблено");
}
processOrders([1041, 1042, 1043]);
console.log("запущено");

// Очікуваний вивід у консолі:
// запущено
// оброблено 1041
// оброблено 1042
// оброблено 1043
// усі оброблено
