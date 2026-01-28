export default function JSXReact() {
    return (
        <>
            <h3 className="lang__subheader" id="jsx">
                JSX
            </h3>

            <div className="lang__body">
                <strong>JSX (JavaScript XML)</strong> — это синтаксическое
                расширение JavaScript, которое позволяет писать разметку,
                похожую на HTML, прямо в коде.
                <br />
                <br />
                JSX — это не HTML. Под капотом он компилируется в вызовы
                <strong> React.createElement</strong>.
            </div>

            <h4 className="lang__h4">Как JSX выглядит после компиляции</h4>

            <pre className="lang__body">{`// JSX
const element = <h1>Hello</h1>;

// После компиляции
const element = React.createElement('h1', null, 'Hello');`}</pre>

            <h4 className="lang__h4">JSX — это выражение</h4>

            <div className="lang__body">
                В JSX можно использовать любые{' '}
                <strong>JavaScript-выражения</strong>, оборачивая их в фигурные
                скобки <strong>{'{ }'}</strong>.
            </div>

            <pre className="lang__body">{`const name = 'Alex';

return <h1>Hello, {name}</h1>;`}</pre>

            <h4 className="lang__h4">Отличия JSX от HTML</h4>

            <table>
                <thead>
                    <tr>
                        <th>HTML</th>
                        <th>JSX</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>class</td>
                        <td>className</td>
                    </tr>
                    <tr>
                        <td>for</td>
                        <td>htmlFor</td>
                    </tr>
                    <tr>
                        <td>onclick</td>
                        <td>onClick</td>
                    </tr>
                    <tr>
                        <td>style="color: red"</td>
                        <td>{`style={{ color: 'red' }}`}</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Один корневой элемент</h4>

            <div className="lang__body">
                JSX должен возвращать <strong>один корневой элемент</strong>.
                <br />
                Для этого используют:
            </div>

            <ul className="lang__ul">
                <li className="lang__li">&lt;div&gt;</li>
                <li className="lang__li">&lt;React.Fragment&gt;</li>
                <li className="lang__li">&lt;&gt;...&lt;/&gt;</li>
            </ul>

            <pre className="lang__body">{`return (
    <>
        <Header />
        <Content />
    </>
);`}</pre>

            <h4 className="lang__h4">Условия в JSX</h4>

            <div className="lang__body">
                В JSX нельзя использовать <strong>if</strong> напрямую.
                Используются логические выражения и тернарный оператор.
            </div>

            <pre className="lang__body">{`{isAuth && <Profile />}

{isLoading ? <Loader /> : <Content />}`}</pre>

            <h4 className="lang__h4">Что нельзя делать в JSX</h4>

            <ul className="lang__ul">
                <li className="lang__li">Использовать if / for напрямую</li>
                <li className="lang__li">
                    Возвращать несколько корневых элементов
                </li>
                <li className="lang__li">
                    Передавать объекты напрямую в разметку
                </li>
            </ul>

            <h4 className="lang__h4">JSX — это не шаблоны</h4>

            <div className="lang__body">
                JSX — это <strong>обычный JavaScript</strong>.
                <br />
                Можно использовать переменные, функции, map, фильтрацию и т.д.
            </div>
        </>
    );
}
