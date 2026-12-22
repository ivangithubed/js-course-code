// Розділ 2. Один об'єкт state та екран питання. Фрагмент файлу script.js — окремо не запускається.

const byId = (id) => document.getElementById(id);

const state = {
  questions: [],
  index: 0,
  answers: [],
  stopTimer: () => {},
};
