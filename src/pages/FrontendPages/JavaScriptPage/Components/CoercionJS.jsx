export default function CoercionJS() {
    return (
        <>
            <h3 className="lang__subheader" id="coercion">
                Приведение типов
            </h3>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Выражение</th>
                        <th>Результат</th>
                        <th>Причина</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>"5" + 1</td>
                        <td>"51"</td>
                        <td>Конкатенация</td>
                    </tr>
                    <tr>
                        <td>"5" - 1</td>
                        <td>4</td>
                        <td>Приведение к number</td>
                    </tr>
                    <tr>
                        <td>true + 1</td>
                        <td>2</td>
                        <td>true → 1</td>
                    </tr>
                    <tr>
                        <td>null + 1</td>
                        <td>1</td>
                        <td>null → 0</td>
                    </tr>
                    <tr>
                        <td>undefined + 1</td>
                        <td>NaN</td>
                        <td>undefined</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
