export default function SetupGit() {
    return (
        <>
            <h3 className="lang__subheader" id="setup">
                Настройка Git и GitHub
            </h3>

            <p className="lang__body">
                Перед началом работы с Git важно настроить своё имя и
                электронную почту, чтобы коммиты отображались корректно. Это
                делается с помощью команды <strong>git config</strong>.
            </p>

            <h4 className="lang__h4">Настройка имени и почты</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Команда</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>git config --global user.name "Ваше имя"</td>
                        <td>Установить глобальное имя пользователя</td>
                    </tr>
                    <tr>
                        <td>
                            git config --global user.email "email@example.com"
                        </td>
                        <td>Установить глобальный email пользователя</td>
                    </tr>
                    <tr>
                        <td>git config --list</td>
                        <td>Проверить текущие настройки Git</td>
                    </tr>
                </tbody>
            </table>

            <pre className="lang__body">{`# Установить имя пользователя
git config --global user.name "Aleksandr"

# Установить email
git config --global user.email "alex@example.com"

# Проверить настройки
git config --list`}</pre>

            <h4 className="lang__h4">Настройка подключения к GitHub</h4>
            <p className="lang__body">
                Для работы с удалёнными репозиториями GitHub можно использовать
                HTTPS или SSH. Рекомендуется настроить SSH-ключ для удобного и
                безопасного доступа без ввода пароля.
            </p>

            <pre className="lang__body">{`# Проверка подключения к GitHub по SSH
ssh -T git@github.com

# Если всё настроено правильно, увидите сообщение приветствия от GitHub`}</pre>

            <p className="lang__body">
                Для проверки списка подключённых удалённых репозиториев
                используется команда <strong>git remote -v</strong>.
            </p>

            <pre className="lang__body">{`# Показать подключённые удалённые репозитории
git remote -v`}</pre>
        </>
    );
}
