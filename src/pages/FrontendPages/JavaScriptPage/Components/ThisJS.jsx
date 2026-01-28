export default function ThisJS() {
    return (
        <>
            <h3 className="lang__subheader" id="this">
                Ключевое слово this
            </h3>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Контекст</th>
                        <th>Значение this</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Метод объекта</td>
                        <td>Сам объект</td>
                    </tr>
                    <tr>
                        <td>Arrow function</td>
                        <td>Внешний scope</td>
                    </tr>
                    <tr>
                        <td>Class</td>
                        <td>Экземпляр</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
