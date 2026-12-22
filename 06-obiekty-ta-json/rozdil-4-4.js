// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 4. Деструктуризація

const orderTotals = [250, 40, 1200, 9];

const [firstTotal, , thirdTotal] = orderTotals;
const [head, ...others] = orderTotals;

console.log(firstTotal, thirdTotal);
console.log(head, others);

// Очікуваний вивід у консолі:
// 250 1200
// 250 [40, 1200, 9]
