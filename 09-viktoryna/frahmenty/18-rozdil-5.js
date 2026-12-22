// Розділ 5. Бали та помилки: reduce та filter. Фрагмент файлу script.js — окремо не запускається.

function findMistakes(questions, answers) {
  return questions.filter((question, index) => {
    return answers[index] !== question.correctIndex;
  });
}

const mistakes = findMistakes(questions, answers);
console.log(mistakes.map((mistake) => mistake.id));
