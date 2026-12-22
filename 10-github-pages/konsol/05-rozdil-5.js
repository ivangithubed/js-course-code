// Розділ 5. Перевірка опублікованої сторінки
// Вставте цей код у консоль (F12 → Console) на сторінці вікторини: локально або вже на GitHub Pages.
// Окремо в Node.js він не працює: адреси тут відносні до сторінки.

const check = (url) => fetch(url)
  .then((r) => console.log(url, r.status, r.ok));
check("questions.json")
  .then(() => check("question.json"));

// Очікуваний вивід у консолі:
// questions.json 200 true
// question.json 404 false
