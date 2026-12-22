// Урок 10. Публікація вікторини на GitHub Pages
// Розділ 4. Адреси файлів у коді та fetch

const page = "https://olena.github.io/quiz/";
console.log(new URL("questions.json", page).href);
console.log(new URL("/questions.json", page).href);

// Очікуваний вивід у консолі:
// https://olena.github.io/quiz/questions.json
// https://olena.github.io/questions.json
