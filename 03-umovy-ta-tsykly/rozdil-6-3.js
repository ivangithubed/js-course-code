// Урок 3. Умови та цикли
// Розділ 6. Цикли while та do...while

const stockLevels = [12, 5, 0, 8];
let index = 0;

while (index < stockLevels.length) {
  if (stockLevels[index] === 0) {
    break;
  }
  index++;
}

console.log(index);

// Очікуваний вивід у консолі:
// 2
