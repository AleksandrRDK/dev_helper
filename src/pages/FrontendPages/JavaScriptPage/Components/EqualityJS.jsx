export default function EqualityJS() {
    return (
        <>
            <h3 className="lang__subheader" id="equality">
                == vs ===
            </h3>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Оператор</th>
                        <th>Что сравнивает</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>==</td>
                        <td>Значение с приведением типов</td>
                    </tr>
                    <tr>
                        <td>===</td>
                        <td>Значение и тип</td>
                    </tr>
                </tbody>
            </table>

            <pre className="lang__body">{`0 == false  // true
0 === false // false`}</pre>
        </>
    );
}
