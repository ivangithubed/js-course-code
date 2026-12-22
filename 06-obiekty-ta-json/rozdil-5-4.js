// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 5. Перебір властивостей

const priceList = { laptop: 1200, mouse: 40, cable: 8 };

const entries = Object.entries(priceList);
const saleEntries = entries.map(([name, price]) => {
  return [name, price * 0.9];
});

console.log(Object.fromEntries(saleEntries));

// Очікуваний вивід у консолі:
// { laptop: 1080, mouse: 36, cable: 7.2 }
