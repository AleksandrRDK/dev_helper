export default function VariablesJS() {
    return (
        <>
            <h3 className="lang__subheader" id="variables">
                Переменные
            </h3>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Ключевое слово</th>
                        <th>Можно переопределять</th>
                        <th>Scope</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>var</td>
                        <td>Да</td>
                        <td>Function</td>
                    </tr>
                    <tr>
                        <td>let</td>
                        <td>Да</td>
                        <td>Block</td>
                    </tr>
                    <tr>
                        <td>const</td>
                        <td>Нет</td>
                        <td>Block</td>
                    </tr>
                </tbody>
            </table>

            <pre className="lang__body">{`const user = {};
user.name = "Alex"; // OK
user = {}; // Error`}</pre>
        </>
    );
}
