// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 4. then, catch та finally

function loadCart(fail) {
  return fail
    ? Promise.reject(new Error("збій мережі"))
    : Promise.resolve(["ноутбук", "мишка"]);
}
for (const fail of [false, true]) {
  loadCart(fail)
    .then((list) => console.log("товарів:", list.length))
    .catch((err) => console.log("помилка:", err.message))
    .finally(() => console.log("кінець завантаження"));
}

// Очікуваний вивід у консолі:
// товарів: 2
// помилка: збій мережі
// кінець завантаження
// кінець завантаження
