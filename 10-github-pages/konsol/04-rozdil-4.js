// Розділ 4. Адреси файлів у коді та fetch
// Вставте цей код у консоль (F12 → Console) на сторінці вікторини: локально або вже на GitHub Pages.
// Окремо в Node.js він не працює: адреси тут відносні до сторінки.

fetch("questions.json")
  .catch((e) => console.log(e.name, e.message));

// Очікуваний вивід у консолі:
// TypeError Failed to fetch
