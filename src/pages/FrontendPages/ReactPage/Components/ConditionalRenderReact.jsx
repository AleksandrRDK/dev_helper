export default function ConditionalRenderReact() {
    return (
        <>
            <h3 className="lang__subheader" id="conditional">
                Conditional Rendering
            </h3>

            <div className="lang__body">
                <strong>Условный рендеринг</strong> — это отображение
                компонентов или элементов в зависимости от условий.
                <br />В JSX нельзя использовать <strong>if</strong> напрямую,
                поэтому применяются выражения.
            </div>

            <h4 className="lang__h4">Логический оператор &&</h4>

            <div className="lang__body">
                Используется, когда нужно показать элемент только при истинном
                условии.
            </div>

            <pre className="lang__body">{`{isAuth && <Profile />}`}</pre>

            <h4 className="lang__h4">Тернарный оператор</h4>

            <div className="lang__body">
                Подходит, когда есть два варианта отображения.
            </div>

            <pre className="lang__body">{`{isLoading ? <Loader /> : <Content />}`}</pre>

            <h4 className="lang__h4">Ранний return</h4>

            <div className="lang__body">
                Условия можно выносить <strong>до JSX</strong>, что делает код
                чище и читаемее.
            </div>

            <pre className="lang__body">{`function Page({ isAuth }) {
    if (!isAuth) {
        return <Login />;
    }

    return <Dashboard />;
}`}</pre>

            <h4 className="lang__h4">Несколько условий</h4>

            <div className="lang__body">
                Для сложной логики лучше использовать переменные или функции.
            </div>

            <pre className="lang__body">{`let content;

if (isLoading) {
    content = <Loader />;
} else if (error) {
    content = <Error />;
} else {
    content = <Data />;
}

return <div>{content}</div>;`}</pre>

            <h4 className="lang__h4">Условный рендер и null</h4>

            <div className="lang__body">
                Если компонент возвращает <strong>null</strong>, он ничего не
                рендерит.
            </div>

            <pre className="lang__body">{`function Warning({ show }) {
    if (!show) {
        return null;
    }

    return <p>Warning!</p>;
}`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Использование if прямо в JSX</li>
                <li className="lang__li">Сложная логика внутри JSX</li>
                <li className="lang__li">Забытый return в компоненте</li>
            </ul>
        </>
    );
}
