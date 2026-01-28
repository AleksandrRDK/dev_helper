export default function EventLoopJS() {
    return (
        <>
            <h3 className="lang__subheader" id="event-loop">
                Event Loop — подробно
            </h3>

            <p className="lang__text">
                Event Loop — механизм JavaScript, который управляет выполнением
                синхронного и асинхронного кода в однопоточном языке.
            </p>

            <h4 className="lang__h4">Call Stack</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Что входит</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Синхронный код</td>
                        <td>console.log, условия, циклы, вычисления</td>
                    </tr>
                    <tr>
                        <td>Вызовы функций</td>
                        <td>fn(), Math.max(), пользовательские функции</td>
                    </tr>
                    <tr>
                        <td>Создание Promise</td>
                        <td>new Promise (executor выполняется сразу)</td>
                    </tr>
                    <tr>
                        <td>async await</td>
                        <td>до await</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Microtask Queue</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Что входит</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Promise.then / catch / finally</td>
                        <td>Обработчики завершения промисов</td>
                    </tr>
                    <tr>
                        <td>queueMicrotask</td>
                        <td>Прямая постановка микротаски</td>
                    </tr>
                    <tr>
                        <td>async await</td>
                        <td>после await</td>
                    </tr>
                    <tr>
                        <td>MutationObserver</td>
                        <td>Реакция на изменения DOM</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Macrotask Queue</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Что входит</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>setTimeout / setInterval</td>
                        <td>Таймеры</td>
                    </tr>
                    <tr>
                        <td>DOM события</td>
                        <td>click, scroll, input</td>
                    </tr>
                    <tr>
                        <td>Network callbacks</td>
                        <td>fetch, XMLHttpRequest</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Порядок выполнения</h4>
            <p className="lang__text">
                1. Выполняется весь Call Stack
                <br />
                2. Выполняются все Microtasks
                <br />
                3. Выполняется одна Macrotask
                <br />
                4. Цикл повторяется
            </p>

            <pre className="lang__body">{`console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve()
    .then(() => {
        console.log("C");
        return Promise.resolve("D");
    })
    .then(console.log);

console.log("E");`}</pre>

            <pre className="lang__body">{`// Результат:
// A
// E
// C
// D
// B`}</pre>

            <p className="lang__text">
                Сначала выполняется синхронный код, затем все микротаски, и
                только после этого макротаски.
            </p>
        </>
    );
}
