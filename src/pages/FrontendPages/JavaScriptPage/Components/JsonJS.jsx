export default function JsonJS() {
    return (
        <>
            <h3 className="lang__subheader" id="json">
                JSON
            </h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>JSON.stringify()</td>
                        <td>
                            Преобразует объект в JSON-строку (теряет функции и
                            undefined)
                        </td>
                        <td>{'JSON.stringify({a:1})'}</td>
                    </tr>
                    <tr>
                        <td>JSON.parse()</td>
                        <td>Преобразует JSON-строку в объект</td>
                        <td>{'JSON.parse(\'{"a":1}\')'}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
