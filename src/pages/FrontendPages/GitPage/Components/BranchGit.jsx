export default function BranchGit() {
    return (
        <>
            <h3 className="lang__subheader" id="branch">
                Ветки (Branch)
            </h3>

            <p className="lang__body">
                Ветки позволяют работать над разными фичами или исправлениями
                одновременно, не мешая основной версии проекта. Обычно основная
                ветка называется <strong>main</strong> или{' '}
                <strong>master</strong>, а для новых функций создаются отдельные
                ветки.
            </p>

            <p className="lang__body">
                В Git есть две основные команды для переключения веток:
                <strong>git checkout</strong> (старый способ) и{' '}
                <strong>git switch</strong> (современный вариант).
                <br />
                <strong>git checkout</strong> использовалась долгое время и
                выполняет сразу несколько действий: переключение ветки и
                восстановление файлов. Иногда это может быть запутанно для
                новичков.
                <br />
                <strong>git switch</strong> введена в новых версиях Git и
                предназначена только для переключения веток — это безопаснее и
                понятнее.
            </p>

            <p className="lang__body">
                Аналогично, для создания новой ветки и сразу перехода на неё:
                <strong>git checkout -b &lt;name&gt;</strong> — старый способ,
                <strong>git switch -c &lt;name&gt;</strong> — современный и
                рекомендуемый вариант.
                <br />
                Рекомендуется использовать <strong>git switch</strong> и{' '}
                <strong>git switch -c</strong> для новых проектов, так как
                синтаксис проще, меньше риск случайно изменить файлы и история
                команд становится более читаемой.
            </p>

            <h4 className="lang__h4">Создание и переключение веток</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Команда</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>git branch &lt;name&gt;</td>
                        <td>Создать новую ветку</td>
                    </tr>
                    <tr>
                        <td>git checkout &lt;name&gt;</td>
                        <td>
                            Переключиться на существующую ветку (старый способ)
                        </td>
                    </tr>
                    <tr>
                        <td>git switch &lt;name&gt;</td>
                        <td>
                            Переключиться на ветку (современный вариант,
                            рекомендуется)
                        </td>
                    </tr>
                    <tr>
                        <td>git checkout -b &lt;name&gt;</td>
                        <td>
                            Создать новую ветку и сразу на неё переключиться
                            (старый способ)
                        </td>
                    </tr>
                    <tr>
                        <td>git switch -c &lt;name&gt;</td>
                        <td>
                            Создать и переключиться на новую ветку (современный
                            вариант, рекомендуется)
                        </td>
                    </tr>
                    <tr>
                        <td>git branch</td>
                        <td>Показать список локальных веток</td>
                    </tr>
                    <tr>
                        <td>git branch -a</td>
                        <td>Показать все ветки, включая удалённые</td>
                    </tr>
                    <tr>
                        <td>git branch -d &lt;name&gt;</td>
                        <td>Удалить локальную ветку</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Примеры команд</h4>
            <pre className="lang__body">{`# Создать новую ветку
git branch feature-login

# Переключиться на ветку
git checkout feature-login   # старый способ
git switch feature-login     # современный вариант (рекомендуется)

# Создать и сразу перейти на ветку
git checkout -b feature-header   # старый способ
git switch -c feature-header     # современный вариант (рекомендуется)

# Просмотреть все локальные ветки
git branch

# Просмотреть все ветки, включая удалённые
git branch -a

# Удалить ветку
git branch -d feature-login`}</pre>
        </>
    );
}
