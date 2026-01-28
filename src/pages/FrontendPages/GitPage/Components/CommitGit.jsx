export default function CommitGit() {
    return (
        <>
            <h3 className="lang__subheader" id="commit">
                Коммиты (Commits)
            </h3>

            <p className="lang__body">
                Коммит — это сохранение состояния проекта в истории Git. Каждый
                коммит имеет уникальный идентификатор и содержит информацию о
                том, какие изменения были внесены, кем и когда.
            </p>

            <h4 className="lang__h4">
                Добавление изменений и создание коммитов
            </h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Команда</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>git add &lt;file&gt;</td>
                        <td>
                            Добавить конкретный файл в индекс (staging area)
                        </td>
                    </tr>
                    <tr>
                        <td>git add .</td>
                        <td>Добавить все изменения в текущей директории</td>
                    </tr>
                    <tr>
                        <td>git commit -m "сообщение"</td>
                        <td>Создать коммит с описанием изменений</td>
                    </tr>
                    <tr>
                        <td>git commit --amend</td>
                        <td>
                            Редактировать последний коммит (например, исправить
                            сообщение или добавить изменения)
                        </td>
                    </tr>
                    <tr>
                        <td>git log</td>
                        <td>Посмотреть историю коммитов</td>
                    </tr>
                    <tr>
                        <td>git log --oneline --graph --all</td>
                        <td>Сокращённая графическая история всех веток</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Примеры команд</h4>
            <pre className="lang__body">{`# Добавить конкретный файл в индекс
git add index.html

# Добавить все изменения в текущей директории
git add .

# Создать коммит с сообщением
git commit -m "Добавил главную страницу"

# Изменить последний коммит
git commit --amend -m "Исправил сообщение коммита"

# Просмотреть историю коммитов
git log

# Сокращённая графическая история
git log --oneline --graph --all`}</pre>
        </>
    );
}
