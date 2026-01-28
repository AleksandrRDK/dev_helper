export default function MergeGit() {
    return (
        <>
            <h3 className="lang__subheader" id="merge">
                Merge / Rebase
            </h3>

            <p className="lang__body">
                Когда работа над функцией закончена, изменения из отдельной
                ветки необходимо объединить с основной веткой. Git предоставляет
                два способа объединения: <strong>merge</strong> и{' '}
                <strong>rebase</strong>.
            </p>

            <h4 className="lang__h4">Merge (слияние)</h4>
            <p className="lang__body">
                Merge объединяет изменения из одной ветки в другую, создавая
                новый коммит слияния.
            </p>

            <pre className="lang__body">{`# Переключаемся на основную ветку
git checkout main

# Сливаем изменения из ветки feature
git merge feature-login`}</pre>

            <h4 className="lang__h4">Rebase</h4>
            <p className="lang__body">
                Rebase переносит ваши локальные коммиты поверх изменений из
                другой ветки, делая историю проекта более линейной.
            </p>

            <pre className="lang__body">{`# Переключаемся на ветку с изменениями
git checkout feature-login

# Применяем rebase на основе main
git rebase main`}</pre>

            <h4 className="lang__h4">Разрешение конфликтов</h4>
            <p className="lang__body">
                При слиянии или rebase могут возникнуть конфликты, если
                изменения в одной и той же строке файла отличаются. Git помечает
                конфликтные участки, и их нужно исправить вручную.
            </p>

            <pre className="lang__body">{`# Проверка статуса после конфликта
git status

# Просмотр различий
git diff

# После исправления конфликта добавляем файл в индекс
git add <file>

# Для merge: создаём коммит слияния
git commit

# Для rebase: продолжаем процесс
git rebase --continue

# Отмена merge в случае ошибки
git merge --abort`}</pre>

            <p className="lang__body">
                <strong>Совет:</strong> использовать <code>rebase</code> удобно
                для линейной истории, а <code>merge</code> — для сохранения
                информации о ветках и объединений.
            </p>
        </>
    );
}
