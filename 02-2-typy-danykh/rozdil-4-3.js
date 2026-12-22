// Урок 2.2. Типи даних і перетворення
// Розділ 4. Рядок → число

// searchParams.get("page") без параметра
const pageParam = null;
console.log(Number(pageParam));
console.log(Number(undefined));
let page = 1;
if (pageParam !== null) page = Number(pageParam);
console.log(page);

// Очікуваний вивід у консолі:
// 0
// NaN
// 1
