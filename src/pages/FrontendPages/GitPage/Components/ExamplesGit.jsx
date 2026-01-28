export default function ExamplesGit() {
    return (
        <>
            <h3 className="lang__subheader" id="examples">
                Примеры работы с Git
            </h3>

            <p className="lang__body">
                Ниже показан полный workflow с ветками и GitHub, как это
                делается в реальных проектах. Мы создаём ветку, делаем
                изменения, пушим на GitHub и объединяем с основной веткой.
            </p>

            <h4 className="lang__h4">1. Создание новой ветки и работа в ней</h4>
            <pre className="lang__body">{`# Перейти на основную ветку
git switch main

# Создать новую ветку для фичи и сразу перейти на неё
git switch -c feature-login

# Проверить текущую ветку
git branch
# => main
# => feature-login (выбрана)`}</pre>

            <p className="lang__body">
                Теперь мы находимся в ветке <code>feature-login</code> и можем
                делать изменения в коде.
            </p>

            <h4 className="lang__h4">2. Добавление изменений и коммит</h4>
            <pre className="lang__body">{`# Посмотреть статус изменений
git status

# Добавить изменённые файлы в staging
git add .

# Создать коммит с описанием
git commit -m "Добавил страницу логина"`}</pre>

            <h4 className="lang__h4">3. Отправка ветки на GitHub</h4>
            <pre className="lang__body">{`# Отправить ветку на GitHub
git push origin feature-login

# Проверить удалённые ветки
git branch -r
# => origin/main
# => origin/feature-login`}</pre>

            <h4 className="lang__h4">4. Слияние ветки с main</h4>
            <pre className="lang__body">{`# Перейти на основную ветку
git switch main

# Обновить локальную main
git pull origin main

# Слить изменения из feature-login
git merge feature-login

# Если всё ок, пушим изменения в GitHub
git push origin main`}</pre>

            <h4 className="lang__h4">
                5. Удаление локальной и удалённой ветки
            </h4>
            <pre className="lang__body">{`# Удалить локальную ветку
git branch -d feature-login

# Удалить ветку на GitHub
git push origin --delete feature-login`}</pre>

            <p className="lang__body">
                <strong>Совет:</strong> такой workflow — это базовая практика
                командной работы. Создаём отдельные ветки для фич, делаем
                коммиты, пушим на GitHub, а потом объединяем с основной веткой
                через merge или Pull Request.
            </p>
            <p className="lang__body">
                <strong>Комментарий при merge:</strong> <br />- Если вы делаете{' '}
                <code>git merge &lt;ветка&gt;</code> и **конфликтов нет**, Git
                автоматически создаёт коммит слияния с сообщением вроде: <br />
                <code>Merge branch 'feature-login' into main</code>. Писать своё
                сообщение вручную **не нужно**. <br />- Если есть **конфликты**,
                после их разрешения используйте:{' '}
                <code>git add &lt;файл&gt;</code> и <code>git commit</code>, где
                можно написать **своё сообщение коммита слияния**, чтобы
                пояснить изменения.
            </p>
        </>
    );
}
