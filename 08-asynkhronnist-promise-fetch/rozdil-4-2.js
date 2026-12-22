// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 4. then, catch та finally

function checkStock(quantity) {
  return quantity > 0
    ? Promise.resolve("в наявності")
    : Promise.reject(new Error("товару немає"));
}
checkStock(0)
  .then((status) => console.log("then:", status))
  .catch((error) => {
    console.log("catch:", error.message);
    return "запасний варіант";
  })
  .then((value) => console.log("далі:", value));

// Очікуваний вивід у консолі:
// catch: товару немає
// далі: запасний варіант
