// Гачок (початок уроку). Фрагмент файлу script.js — окремо не запускається.

const question = {
  id: 1,
  text: "Що поверне typeof null?",
  options: ["null", "object", "undefined", "number"],
  correctIndex: 1,
};
console.log(question.options[question.correctIndex]);
