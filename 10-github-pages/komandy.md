# Урок 10. Команди та кроки

## Розділ 1. Репозиторій і Git — Теки та історія

    git init -b main
    git status -s

Вивід у відео (у вас відрізнятимуться ім’я, шлях і номери комітів):

    Initialized empty Git repository in C:/Users/olena/quiz/.git/
    ?? index.html
    ?? questions.json
    ?? script.js
    ?? style.css

## Розділ 1. Репозиторій і Git — Від теки до історії

    git add .
    git commit -m "Перша версія вікторини"
    git log --oneline --decorate

Вивід у відео (у вас відрізнятимуться ім’я, шлях і номери комітів):

    [main (root-commit) b51b4b7] Перша версія вікторини
     4 files changed, 61 insertions(+)
    b51b4b7 (HEAD -> main) Перша версія вікторини

## Розділ 2. Репозиторій на GitHub — Схема сторінки New repository

    Owner: olena
    Repository name: quiz
    Visibility: Public
    Add README: Off

## Розділ 2. Репозиторій на GitHub — Відправлення на GitHub

    git remote add origin https://github.com/olena/quiz.git
    git remote -v
    git push -u origin main

Вивід у відео (у вас відрізнятимуться ім’я, шлях і номери комітів):

    origin	https://github.com/olena/quiz.git (fetch)
    origin	https://github.com/olena/quiz.git (push)
    To https://github.com/olena/quiz.git
     * [new branch]      main -> main
    branch 'main' set up to track 'origin/main'.

## Розділ 2. Репозиторій на GitHub — Схема: завантаження файлів

    1. Add file
    2. Upload files
    3. Перетягнути чотири файли
    4. Підпис зміни
    5. Підтвердити

## Розділ 3. Увімкнення GitHub Pages — Схема: Settings → Pages

    Settings
    Pages
    Source: Deploy from a branch
    Branch: main
    Folder: / (root)
    Save

## Розділ 3. Увімкнення GitHub Pages — Адреса проєктного сайту

    https://olena.github.io/quiz/
    
    index.html
    style.css
    script.js
    questions.json

## Розділ 5. Перевірка опублікованої сторінки — Від push до браузера

    1. Зачекати до 10 хвилин
    2. Network → Disable cache
    3. Перезавантажити сторінку
    4. Відкрити файл за прямою адресою

## Розділ 6. Нова версія вікторини — Цикл оновлення

    git status -s
    git add questions.json
    git commit -m "Додано шосте питання"
    git push

Вивід у відео (у вас відрізнятимуться ім’я, шлях і номери комітів):

     M questions.json
    [main 1cd8332] Додано шосте питання
     1 file changed, 2 insertions(+), 1 deletion(-)
    To https://github.com/olena/quiz.git
       b51b4b7..1cd8332  main -> main
