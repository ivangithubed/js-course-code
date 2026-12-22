// Розділ 4. Адреси файлів у коді та fetch
// Вставте цей код у консоль (F12 → Console) на сторінці вікторини: локально або вже на GitHub Pages.
// Окремо в Node.js він не працює: адреси тут відносні до сторінки.

const st = (u) => fetch(u).then((r) => [u, r.status]);
st("questions.json").then(console.log)
  .then(() => st("Questions.json"))
  .then(console.log);

// Очікуваний вивід у консолі:
// ["questions.json", 200]
// ["Questions.json", 404]
