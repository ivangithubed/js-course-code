// Розділ 4. Адреси файлів у коді та fetch
// Вставте цей код у консоль (F12 → Console) на сторінці вікторини: локально або вже на GitHub Pages.
// Окремо в Node.js він не працює: адреси тут відносні до сторінки.

async function load(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " " + r.status);
  return r.json();
}
load("/questions.json")
  .catch((e) => console.log(e.message))
  .then(() => load("questions.json"))
  .then((q) => console.log("питань:", q.length));

// Очікуваний вивід у консолі:
// /questions.json 404
// питань: 5
