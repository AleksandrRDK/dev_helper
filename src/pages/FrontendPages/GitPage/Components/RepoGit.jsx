export default function RepoGit() {
    return (
        <>
            <h3 className="lang__subheader" id="repo">
                Работа с репозиториями
            </h3>

            <p className="lang__body">
                Репозиторий — это место, где хранится весь код проекта с
                историей изменений. Git позволяет работать с локальными
                репозиториями, а GitHub — с удалёнными.
            </p>

            <h4 className="lang__h4">Клонирование удалённого репозитория</h4>
            <p className="lang__body">
                Чтобы получить копию существующего репозитория на локальный
                компьютер, используется команда <strong>git clone</strong>.
            </p>

            <pre className="lang__body">{`# Клонировать репозиторий с GitHub
git clone https://github.com/username/repo.git`}</pre>

            <h4 className="lang__h4">
                Создание нового локального репозитория и привязка к GitHub
            </h4>
            <p className="lang__body">
                Для создания нового репозитория сначала инициализируем локальный
                репозиторий и связываем его с удалённым.
            </p>

            <pre className="lang__body">{`# Создать новый локальный репозиторий
git init

# Добавить удалённый репозиторий
git remote add origin https://github.com/username/new-repo.git

# Проверить подключение к удалённому репозиторию
git remote -v`}</pre>

            <h4 className="lang__h4">Проверка удалённых репозиториев</h4>
            <p className="lang__body">
                Чтобы узнать, какие удалённые репозитории подключены к вашему
                локальному репозиторию, используется команда{' '}
                <strong>git remote -v</strong>.
            </p>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Команда</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>git clone &lt;url&gt;</td>
                        <td>
                            Скопировать удалённый репозиторий на локальный
                            компьютер
                        </td>
                    </tr>
                    <tr>
                        <td>git init</td>
                        <td>Создать новый локальный репозиторий</td>
                    </tr>
                    <tr>
                        <td>git remote add origin &lt;url&gt;</td>
                        <td>Привязать локальный репозиторий к удалённому</td>
                    </tr>
                    <tr>
                        <td>git remote -v</td>
                        <td>
                            Проверить список подключённых удалённых репозиториев
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
