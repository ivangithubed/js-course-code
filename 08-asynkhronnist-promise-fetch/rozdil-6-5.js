// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 6. async та await

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));
async function processOrders(orderIds) {
  orderIds.forEach(async (orderId) => {
    await delay(100);
    console.log("оброблено", orderId);
  });
  console.log("усі оброблено?");
}
processOrders([1041, 1042]);

// Очікуваний вивід у консолі:
// усі оброблено?
// оброблено 1041
// оброблено 1042
