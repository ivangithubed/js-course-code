// Урок 10. Публікація вікторини на GitHub Pages
// Розділ 4. Адреси файлів у коді та fetch

const bad = "https://olena.github.io/quiz";
console.log(new URL("questions.json", bad).href);

// Очікуваний вивід у консолі:
// https://olena.github.io/questions.json
