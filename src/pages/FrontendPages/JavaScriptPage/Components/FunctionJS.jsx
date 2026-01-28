export default function FunctionJS() {
    return (
        <>
            <h3 className="lang__subheader" id="functions">
                Функции
            </h3>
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
                        <td>Declaration</td>
                        <td>function a() {}</td>
                        <td>Hoisting</td>
                    </tr>
                    <tr>
                        <td>Expression</td>
                        <td>const a = function(){}</td>
                        <td>Нет hoisting</td>
                    </tr>
                    <tr>
                        <td>Arrow</td>
                        <td>() =&gt; {}</td>
                        <td>Нет this</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
