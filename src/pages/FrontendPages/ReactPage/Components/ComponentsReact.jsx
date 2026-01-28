export default function ComponentsReact() {
    return (
        <>
            <h3 className="lang__subheader" id="components">
                Components
            </h3>

            <div className="lang__body">
                <strong>Компонент</strong> — это независимый, переиспользуемый
                кусок пользовательского интерфейса.
                <br />В React всё является компонентами.
            </div>

            <h4 className="lang__h4">Функциональные компоненты</h4>

            <div className="lang__body">
                В современном React используются{' '}
                <strong>функциональные компоненты</strong>.
                <br />
                Компонент — это обычная функция, которая возвращает JSX.
            </div>

            <pre className="lang__body">{`function Hello() {
    return <h1>Hello, React!</h1>;
}`}</pre>

            <h4 className="lang__h4">Правила компонентов</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Название компонента — с заглавной буквы
                </li>
                <li className="lang__li">Компонент должен возвращать JSX</li>
                <li className="lang__li">
                    Компонент — чистая функция (по возможности)
                </li>
            </ul>

            <h4 className="lang__h4">Использование компонентов</h4>

            <pre className="lang__body">{`function App() {
    return (
        <div>
            <Header />
            <Main />
            <Footer />
        </div>
    );
}`}</pre>

            <h4 className="lang__h4">Композиция компонентов</h4>

            <div className="lang__body">
                React поощряет <strong>композицию</strong>, а не наследование.
                <br />
                Компоненты вкладываются друг в друга.
            </div>

            <pre className="lang__body">{`function Layout() {
    return (
        <>
            <Header />
            <Content />
        </>
    );
}`}</pre>

            <h4 className="lang__h4">Условный рендер компонента</h4>

            <pre className="lang__body">{`{isAuth && <Profile />}`}</pre>

            <h4 className="lang__h4">Компоненты как функции</h4>

            <div className="lang__body">
                Компоненты — это <strong>обычные JavaScript-функции</strong>.
                <br />
                Можно передавать их как значения, возвращать и оборачивать.
            </div>

            <pre className="lang__body">{`const Component = isAuth ? Profile : Login;

return <Component />;`}</pre>

            <h4 className="lang__h4">Чего не должно быть в компоненте</h4>

            <ul className="lang__ul">
                <li className="lang__li">Прямого изменения DOM</li>
                <li className="lang__li">Сложной бизнес-логики</li>
                <li className="lang__li">Побочных эффектов без useEffect</li>
            </ul>

            <h4 className="lang__h4">Один компонент — одна задача</h4>

            <div className="lang__body">
                Хороший компонент:
                <ul className="lang__ul">
                    <li className="lang__li">делает одну вещь</li>
                    <li className="lang__li">легко тестируется</li>
                    <li className="lang__li">легко переиспользуется</li>
                </ul>
            </div>
        </>
    );
}
