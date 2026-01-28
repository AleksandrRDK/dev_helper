export default function IntroGit() {
    return (
        <>
            <h3 className="lang__subheader" id="intro">
                Основы Git
            </h3>

            <p className="lang__body">
                Git — это распределённая система контроля версий, которая
                позволяет отслеживать изменения в коде, работать в команде и
                вести историю проекта. GitHub — это облачный сервис для хранения
                Git-репозиториев и совместной работы над проектами.
            </p>

            <p className="lang__body">
                Основное отличие Git и GitHub: Git работает локально на вашем
                компьютере, а GitHub хранит удалённые репозитории и позволяет
                синхронизировать изменения между разработчиками.
            </p>

            <h4 className="lang__h4">Базовые команды Git</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Команда</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>git init</td>
                        <td>Создать новый локальный репозиторий</td>
                    </tr>
                    <tr>
                        <td>git status</td>
                        <td>Показать статус файлов и изменений</td>
                    </tr>
                    <tr>
                        <td>git log</td>
                        <td>Просмотр истории коммитов</td>
                    </tr>
                    <tr>
                        <td>git diff</td>
                        <td>Показать различия между изменениями</td>
                    </tr>
                    <tr>
                        <td>git clone &lt;url&gt;</td>
                        <td>
                            Скопировать удалённый репозиторий на локальный
                            компьютер
                        </td>
                    </tr>
                </tbody>
            </table>

            <pre className="lang__body">{`# Создать новый репозиторий
git init

# Проверить статус файлов
git status

# Просмотреть историю коммитов
git log

# Показать различия в коде
git diff

# Клонировать удалённый репозиторий
git clone <url>`}</pre>
        </>
    );
}
