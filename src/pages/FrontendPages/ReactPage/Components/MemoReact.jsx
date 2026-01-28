export default function MemoReact() {
    return (
        <>
            <h3 className="lang__subheader" id="memo">
                React.memo
            </h3>

            <div className="lang__body">
                <strong>React.memo</strong> — это HOC (Higher-Order Component),
                который мемоизирует функциональный компонент.
                <br />
                Он предотвращает повторный рендер компонента, если props не
                изменились.
            </div>

            <h4 className="lang__h4">Пример базового использования</h4>

            <pre className="lang__body">{`const Child = React.memo(function Child({ name }) {
    console.log('Child rendered');
    return <div>Child: {name}</div>;
});

function Parent() {
    const [count, setCount] = useState(0);

    return (
        <>
            <button onClick={() => setCount(count + 1)}>Parent count: {count}</button>
            <Child name="Alice" />
        </>
    );
}`}</pre>

            <h4 className="lang__h4">Что происходит</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Parent рендерится → Child тоже рендерится
                </li>
                <li className="lang__li">
                    Если props Child не изменились → повторный рендер не
                    происходит
                </li>
                <li className="lang__li">
                    React.memo сравнивает props поверхностно (shallow
                    comparison)
                </li>
            </ul>

            <h4 className="lang__h4">С пользовательской функцией сравнения</h4>

            <pre className="lang__body">{`const Child = React.memo(
    function Child({ user }) {
        console.log('Child rendered');
        return <div>{user.name}</div>;
    },
    (prevProps, nextProps) => prevProps.user.id === nextProps.user.id
);`}</pre>

            <h4 className="lang__h4">Когда использовать</h4>

            <ul className="lang__ul">
                <li className="lang__li">Компоненты с тяжёлым рендером</li>
                <li className="lang__li">
                    Компоненты, которые часто получают одни и те же props
                </li>
                <li className="lang__li">
                    Когда родитель рендерится часто, а дочерний нет
                    необходимости обновлять
                </li>
            </ul>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Использовать React.memo на лёгких компонентах →
                    преждевременная оптимизация
                </li>
                <li className="lang__li">
                    Не использовать callback memoization для props-функций →
                    Child всё равно рендерится
                </li>
                <li className="lang__li">
                    Ожидать глубокое сравнение объектов → React.memo делает
                    shallow comparison
                </li>
            </ul>
        </>
    );
}
