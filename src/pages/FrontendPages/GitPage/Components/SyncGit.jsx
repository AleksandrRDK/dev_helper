export default function SyncGit() {
    return (
        <>
            <h3 className="lang__subheader" id="sync">
                Синхронизация с GitHub (Pull / Push / Fetch)
            </h3>

            <p className="lang__body">
                Чтобы работать с удалённым репозиторием на GitHub, необходимо
                синхронизировать изменения. Git предоставляет команды для
                отправки и получения изменений между локальной и удалённой
                версиями.
            </p>

            <h4 className="lang__h4">Основные команды синхронизации</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Команда</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>git push origin &lt;branch&gt;</td>
                        <td>
                            Отправить локальные изменения на удалённый
                            репозиторий
                        </td>
                    </tr>
                    <tr>
                        <td>git pull</td>
                        <td>
                            Получить изменения с удалённого репозитория и
                            автоматически слить с локальными
                        </td>
                    </tr>
                    <tr>
                        <td>git fetch</td>
                        <td>
                            Получить изменения с удалённого репозитория без
                            слияния
                        </td>
                    </tr>
                    <tr>
                        <td>git pull --rebase</td>
                        <td>
                            Получить изменения и переместить локальные коммиты
                            поверх удалённых
                        </td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Примеры команд</h4>
            <pre className="lang__body">{`# Отправить текущую ветку на GitHub
git push origin main

# Получить изменения с удалённого репозитория и слить с локальными
git pull

# Получить изменения без слияния (только обновление информации о ветках)
git fetch

# Получить изменения и применить rebase для локальных коммитов
git pull --rebase`}</pre>

            <p className="lang__body">
                <strong>Совет:</strong> при совместной работе рекомендуется
                использовать <code>git pull --rebase</code>, чтобы история
                коммитов оставалась линейной и проще было отслеживать изменения.
            </p>
        </>
    );
}
