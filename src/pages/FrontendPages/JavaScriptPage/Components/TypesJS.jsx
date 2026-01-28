export default function TypesJS() {
    return (
        <>
            <h3 className="lang__subheader" id="types">
                Типы данных
            </h3>

            <h4 className="lang__h4">Примитивы</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Тип</th>
                        <th>Пример</th>
                        <th>Особенности</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>string</td>
                        <td>"hello"</td>
                        <td>Иммутабельный</td>
                    </tr>
                    <tr>
                        <td>number</td>
                        <td>42, NaN</td>
                        <td>NaN !== NaN</td>
                    </tr>
                    <tr>
                        <td>boolean</td>
                        <td>true / false</td>
                        <td>Логический тип</td>
                    </tr>
                    <tr>
                        <td>null</td>
                        <td>null</td>
                        <td>Явное отсутствие значения</td>
                    </tr>
                    <tr>
                        <td>undefined</td>
                        <td>undefined</td>
                        <td>Значение не задано</td>
                    </tr>
                    <tr>
                        <td>symbol</td>
                        <td>Symbol()</td>
                        <td>Уникальный идентификатор</td>
                    </tr>
                    <tr>
                        <td>bigint</td>
                        <td>123n</td>
                        <td>Большие числа</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Ссылочные типы (Object)</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Тип</th>
                        <th>Пример</th>
                        <th>typeof</th>
                        <th>Особенности</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>object</td>
                        <td>{`{}`}</td>
                        <td>"object"</td>
                        <td>Пары ключ-значение</td>
                    </tr>
                    <tr>
                        <td>array</td>
                        <td>[]</td>
                        <td>"object"</td>
                        <td>Упорядоченная коллекция</td>
                    </tr>
                    <tr>
                        <td>function</td>
                        <td>() =&gt; {}</td>
                        <td>"function"</td>
                        <td>Вызываемый объект</td>
                    </tr>
                    <tr>
                        <td>date</td>
                        <td>new Date()</td>
                        <td>"object"</td>
                        <td>Работа с датой</td>
                    </tr>
                </tbody>
            </table>

            <pre className="lang__body">{`typeof [] // "object"
Array.isArray([]) // true

typeof null // "object" (исторический баг JS)`}</pre>
        </>
    );
}
