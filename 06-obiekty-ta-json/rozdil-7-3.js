// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 7. Посилання та копія

const order = { total: 250, address: { city: "Львів" } };
const deepCopy = structuredClone(order);
deepCopy.address.city = "Київ";

console.log(order.address.city);
console.log(order.address === deepCopy.address);

// Очікуваний вивід у консолі:
// Львів
// false
