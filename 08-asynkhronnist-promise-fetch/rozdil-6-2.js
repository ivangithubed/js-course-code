// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 6. async та await

async function loadOrder() {
  console.log("2. запит розпочато");
  const total = await Promise.resolve(250);
  console.log("4. отримано", total);
}
console.log("1. до виклику");
loadOrder();
console.log("3. після виклику");

// Очікуваний вивід у консолі:
// 1. до виклику
// 2. запит розпочато
// 3. після виклику
// 4. отримано 250
