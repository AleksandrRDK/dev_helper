export default function EventsReact() {
    return (
        <>
            <h3 className="lang__subheader" id="events">
                Events
            </h3>

            <div className="lang__body">
                <strong>События в React</strong> обрабатываются похоже на
                обычный DOM, но имеют некоторые отличия.
                <br />
                React использует <strong>SyntheticEvent</strong> —
                кроссбраузерную обёртку над нативными событиями.
            </div>

            <h4 className="lang__h4">Обработка событий</h4>

            <pre className="lang__body">{`function Button() {
    const handleClick = () => {
        console.log('Clicked');
    };

    return <button onClick={handleClick}>Click</button>;
}`}</pre>

            <h4 className="lang__h4">Передача аргументов</h4>

            <div className="lang__body">
                Если нужно передать аргументы, используют стрелочную функцию.
            </div>

            <pre className="lang__body">{`<button onClick={() => handleClick(id)}>
    Click
</button>`}</pre>

            <h4 className="lang__h4">SyntheticEvent</h4>

            <div className="lang__body">
                <strong>SyntheticEvent</strong> — это объект события, который
                работает одинаково во всех браузерах.
                <br />
                Его API почти полностью повторяет нативные события.
            </div>

            <pre className="lang__body">{`function Input() {
    const handleChange = (e) => {
        console.log(e.target.value);
    };

    return <input onChange={handleChange} />;
}`}</pre>

            <h4 className="lang__h4">preventDefault</h4>

            <div className="lang__body">
                Для предотвращения стандартного поведения используется
                <strong> e.preventDefault()</strong>.
            </div>

            <pre className="lang__body">{`function Form() {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted');
    };

    return (
        <form onSubmit={handleSubmit}>
            <button type="submit">Send</button>
        </form>
    );
}`}</pre>

            <h4 className="lang__h4">Разница с нативным DOM</h4>

            <table>
                <thead>
                    <tr>
                        <th>DOM</th>
                        <th>React</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>onclick</td>
                        <td>onClick</td>
                    </tr>
                    <tr>
                        <td>addEventListener</td>
                        <td>JSX-обработчик</td>
                    </tr>
                    <tr>
                        <td>event</td>
                        <td>SyntheticEvent</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Вызов функции вместо передачи ссылки
                </li>
                <li className="lang__li">Забытый preventDefault в формах</li>
                <li className="lang__li">
                    Лишние анонимные функции без необходимости
                </li>
            </ul>
        </>
    );
}
