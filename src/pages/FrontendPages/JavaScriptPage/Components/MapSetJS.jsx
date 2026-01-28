export default function MapSetJS() {
    return (
        <>
            <h3 className="lang__subheader" id="map-set">
                Map / Set
            </h3>

            <p className="lang__text">
                <b>Map</b> — это коллекция пар <i>ключ → значение</i>, похожая
                на объект, но с важным отличием:{' '}
                <b>ключом может быть любой тип данных</b>.
            </p>

            <pre className="lang__body">{`const map = new Map();
const obj = {};

map.set(obj, "value");
map.set(1, "number key");
map.set(true, "boolean key");`}</pre>

            <p className="lang__text">
                <b>Ключи:</b> любые типы (object, array, function, primitive)
                <br />
                <b>Значения:</b> любые типы
            </p>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Меняет Map</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>set(key, value)</td>
                        <td>Добавляет или обновляет значение</td>
                        <td>Да</td>
                        <td>{'map.set({}, 1)'}</td>
                    </tr>
                    <tr>
                        <td>get(key)</td>
                        <td>Получает значение по ключу</td>
                        <td>Нет</td>
                        <td>{'map.get(obj)'}</td>
                    </tr>
                    <tr>
                        <td>has(key)</td>
                        <td>Проверяет наличие ключа</td>
                        <td>Нет</td>
                        <td>{'map.has(obj)'}</td>
                    </tr>
                    <tr>
                        <td>delete(key)</td>
                        <td>Удаляет элемент</td>
                        <td>Да</td>
                        <td>{'map.delete(obj)'}</td>
                    </tr>
                </tbody>
            </table>

            <hr />

            <p className="lang__text">
                <b>Set</b> — коллекция <b>уникальных значений</b>. Дубликаты
                автоматически игнорируются.
            </p>

            <pre className="lang__body">{`const set = new Set([1, 1, 2, 3]);
console.log(set); // {1, 2, 3}`}</pre>

            <p className="lang__text">
                <b>Значения:</b> любые типы
                <br />
                <b>Ключей нет</b>
            </p>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Меняет Set</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>add(value)</td>
                        <td>Добавляет значение, если его нет</td>
                        <td>Да</td>
                        <td>{'set.add(5)'}</td>
                    </tr>
                    <tr>
                        <td>has(value)</td>
                        <td>Проверяет наличие</td>
                        <td>Нет</td>
                        <td>{'set.has(2)'}</td>
                    </tr>
                    <tr>
                        <td>delete(value)</td>
                        <td>Удаляет значение</td>
                        <td>Да</td>
                        <td>{'set.delete(1)'}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
