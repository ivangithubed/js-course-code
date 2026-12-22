// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 8. Запити до сервера через fetch

const api = "http://localhost:3000/api";
function tryLoad(url) {
  return fetch(url)
    .then((response) => response.json())
    .then(() => console.log("дані отримано"))
    .catch((error) => console.log(error.name));
}
tryLoad(api + "/orders/1042")
  .then(() => tryLoad(api + "/orders/broken"))
  .then(() => tryLoad("https://offline.shop.example"));

// Очікуваний вивід у консолі:
// дані отримано
// SyntaxError
// TypeError
