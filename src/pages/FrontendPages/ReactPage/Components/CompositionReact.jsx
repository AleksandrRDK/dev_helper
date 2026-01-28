export default function CompositionReact() {
    return (
        <>
            <h3 className="lang__subheader" id="composition">
                Component Composition
            </h3>

            <div className="lang__body">
                <strong>Композиция компонентов</strong> — это способ строить
                сложные интерфейсы из маленьких, переиспользуемых компонентов.
                <br />В React предпочтительнее композиция вместо наследования.
            </div>

            <h4 className="lang__h4">
                Пример: вложенные компоненты через props.children
            </h4>

            <pre className="lang__body">{`function Card({ children }) {
    return <div className="card">{children}</div>;
}

function App() {
    return (
        <Card>
            <h2>Title</h2>
            <p>Content inside the card.</p>
        </Card>
    );
}`}</pre>

            <h4 className="lang__h4">Контроль контента через props</h4>

            <pre className="lang__body">{`function Dialog({ title, message, footer }) {
    return (
        <div className="dialog">
            <h2>{title}</h2>
            <p>{message}</p>
            <div>{footer}</div>
        </div>
    );
}

function App() {
    return (
        <Dialog
            title="Hello"
            message="This is a dialog"
            footer={<button>Close</button>}
        />
    );
}`}</pre>

            <h4 className="lang__h4">Композиция вместо наследования</h4>

            <div className="lang__body">
                В React не используют классовое наследование для UI. Вместо
                этого:
            </div>

            <ul className="lang__ul">
                <li className="lang__li">Создают маленькие компоненты</li>
                <li className="lang__li">
                    Комбинируют их через props и children
                </li>
                <li className="lang__li">
                    Можно передавать функции, JSX или другие компоненты как
                    пропсы
                </li>
            </ul>

            <h4 className="lang__h4">Пример: компонент с функцией как child</h4>

            <pre className="lang__body">{`function List({ items, renderItem }) {
    return <ul>{items.map((item, i) => <li key={i}>{renderItem(item)}</li>)}</ul>;
}

function App() {
    const users = ['Alice', 'Bob'];
    return <List items={users} renderItem={(user) => <strong>{user}</strong>} />;
}`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Слишком большая вложенность JSX</li>
                <li className="lang__li">
                    Использовать наследование вместо композиции
                </li>
                <li className="lang__li">
                    Не использовать children, когда нужен flexible content
                </li>
            </ul>
        </>
    );
}
