// Урок 2.1. Змінні та прив’язки
// Розділ 2. let і const
// Цей приклад навмисно завершується помилкою — так і має бути.

const user = {
  name: "Олена",
};

user.name = "Ірина";
user = null;

// Очікуваний вивід у консолі:
// TypeError: Assignment to constant variable.
