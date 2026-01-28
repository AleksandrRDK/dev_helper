export default function ConflictGit() {
    return (
        <>
            <h3 className="lang__subheader" id="conflict">
                Конфликты и откаты
            </h3>

            <p className="lang__body">
                При совместной работе над проектом могут возникать конфликты,
                если разные ветки изменяли одни и те же строки кода. Git
                помечает эти конфликты, и их нужно исправлять вручную. Также
                важно уметь откатывать изменения, если что-то пошло не так.
            </p>

            <h4 className="lang__h4">Работа с конфликтами</h4>
            <p className="lang__body">
                После слияния или rebase Git покажет конфликтные файлы. Их можно
                проверить и исправить с помощью:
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
                        <td>git status</td>
                        <td>Показать файлы с конфликтами</td>
                    </tr>
                    <tr>
                        <td>git diff</td>
                        <td>Посмотреть различия в файлах с конфликтами</td>
                    </tr>
                    <tr>
                        <td>git add &lt;file&gt;</td>
                        <td>
                            После исправления конфликта добавить файл в индекс
                        </td>
                    </tr>
                    <tr>
                        <td>git merge --abort</td>
                        <td>Отменить процесс слияния при ошибке</td>
                    </tr>
                    <tr>
                        <td>git rebase --continue</td>
                        <td>Продолжить rebase после разрешения конфликта</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Откат изменений</h4>
            <p className="lang__body">
                Git позволяет отменять изменения на разных этапах работы: в
                рабочей директории, в индексе или в истории коммитов.
            </p>

            <pre className="lang__body">{`# Отменить изменения в рабочей директории
git restore <file>

# Убрать файл из staged (индекса)
git reset HEAD <file>

# Создать новый коммит, отменяющий предыдущий
git revert <commit>

# Жёсткий откат к определённому коммиту (все изменения будут потеряны)
git reset --hard <commit>`}</pre>

            <p className="lang__body">
                <strong>Совет:</strong> Перед применением{' '}
                <code>git reset --hard</code> убедитесь, что вы не потеряете
                нужные изменения.
            </p>
        </>
    );
}
