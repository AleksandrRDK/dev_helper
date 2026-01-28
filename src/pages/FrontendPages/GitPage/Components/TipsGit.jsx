export default function TipsGit() {
    return (
        <>
            <h3 className="lang__subheader" id="tips">
                Советы фронтендеру
            </h3>

            <p className="lang__body">
                Вот несколько практических советов по работе с Git и GitHub,
                которые помогут поддерживать чистую историю и удобную командную
                работу:
            </p>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>Делайте маленькие коммиты:</strong> так легче
                    отслеживать изменения и при необходимости откатывать их.
                </li>
                <li className="lang__li">
                    <strong>Пишите понятные сообщения коммитов:</strong>{' '}
                    описывайте суть изменений, чтобы коллеги понимали, что было
                    сделано.
                </li>
                <li className="lang__li">
                    <strong>Работайте через feature-ветки:</strong> каждая новая
                    фича или исправление ошибок должны быть в отдельной ветке.
                </li>
                <li className="lang__li">
                    <strong>Используйте .gitignore:</strong> исключайте из
                    репозитория лишние файлы, такие как node_modules, сборки,
                    временные файлы.
                </li>
                <li className="lang__li">
                    <strong>Обновляйте локальный main:</strong> регулярно
                    подтягивайте изменения с основной ветки через{' '}
                    <code>git pull --rebase origin main</code>.
                </li>
                <li className="lang__li">
                    <strong>Разрешайте конфликты аккуратно:</strong> всегда
                    проверяйте, что вы не потеряли нужный код при слиянии или
                    rebase.
                </li>
                <li className="lang__li">
                    <strong>
                        Используйте Pull Request для объединения веток:
                    </strong>{' '}
                    это позволяет делать ревью кода и вести чистую историю
                    проекта.
                </li>
                <li className="lang__li">
                    <strong>Смотрите граф истории:</strong>{' '}
                    <code>git log --oneline --graph --all</code> помогает
                    видеть, как ветки сливаются и развиваются.
                </li>
            </ul>

            <p className="lang__body">
                <strong>Совет:</strong> регулярно практикуйтесь с Git,
                создавайте тестовые ветки, сливайте их и откатывайте изменения —
                это поможет чувствовать себя уверенно при работе в реальных
                проектах.
            </p>
        </>
    );
}
