export default function GithubGit() {
    return (
        <>
            <h3 className="lang__subheader" id="github">
                GitHub специфично
            </h3>

            <p className="lang__body">
                GitHub — это облачный сервис для хранения Git-репозиториев и
                совместной работы над проектами. Он предоставляет удобные
                инструменты для командной работы, контроля версий и код-ревью.
            </p>

            <h4 className="lang__h4">Основные возможности GitHub</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Функция</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Fork</td>
                        <td>
                            Создать свою копию чужого репозитория для внесения
                            изменений
                        </td>
                    </tr>
                    <tr>
                        <td>Pull Request (PR)</td>
                        <td>
                            Предложить изменения из своей ветки или форка в
                            основной репозиторий
                        </td>
                    </tr>
                    <tr>
                        <td>Issues</td>
                        <td>Отслеживание багов, задач и идей для проекта</td>
                    </tr>
                    <tr>
                        <td>Review</td>
                        <td>
                            Просмотр и проверка изменений, предложенных в Pull
                            Request
                        </td>
                    </tr>
                    <tr>
                        <td>Projects / Boards</td>
                        <td>Управление задачами и прогрессом команды</td>
                    </tr>
                    <tr>
                        <td>Branch Protection</td>
                        <td>Защита веток от прямых изменений без review</td>
                    </tr>
                    <tr>
                        <td>Actions / CI</td>
                        <td>
                            Автоматизация процессов: сборка, тестирование,
                            деплой
                        </td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Примеры работы с Pull Request</h4>
            <pre className="lang__body">{`# 1. Создать новую ветку для изменения
git checkout -b feature-login

# 2. Внести изменения, добавить и закоммитить их
git add .
git commit -m "Добавил страницу логина"

# 3. Отправить ветку на GitHub
git push origin feature-login

# 4. Создать Pull Request через веб-интерфейс GitHub
#    или использовать gh CLI: gh pr create`}</pre>

            <p className="lang__body">
                <strong>Совет:</strong> для командной работы всегда создавайте
                отдельные ветки для фич и используйте Pull Request для
                объединения с основной веткой. Это позволяет вести чистую
                историю и делать ревью кода.
            </p>
        </>
    );
}
