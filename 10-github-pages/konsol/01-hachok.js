// Гачок (початок уроку)
// Вставте цей код у консоль (F12 → Console) на сторінці вікторини: локально або вже на GitHub Pages.
// Окремо в Node.js він не працює: адреси тут відносні до сторінки.

async function check(url) {
  const r = await fetch(url);
  console.log(url, r.status);
}
check("questions.json")
  .then(() => check("/questions.json"));

// Очікуваний вивід у консолі:
// questions.json 200
// /questions.json 404
