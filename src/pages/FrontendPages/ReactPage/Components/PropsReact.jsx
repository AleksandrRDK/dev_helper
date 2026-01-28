export default function PropsReact() {
    return (
        <>
            <h3 className="lang__subheader" id="props">
                Props
            </h3>

            <div className="lang__body">
                <strong>Props (properties)</strong> — это входные данные
                компонента.
                <br />
                Они передаются от родительского компонента к дочернему и
                используются для настройки поведения и отображения.
            </div>

            <h4 className="lang__h4">Основные свойства props</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Передаются сверху вниз (parent → child)
                </li>
                <li className="lang__li">
                    Являются <strong>read-only</strong>
                </li>
                <li className="lang__li">Нельзя изменять внутри компонента</li>
            </ul>

            <h4 className="lang__h4">Пример передачи props</h4>

            <pre className="lang__body">{`// Родитель
<User name="Alex" age={19} />

// Дочерний компонент
function User(props) {
    return (
        <p>
            {props.name}, {props.age}
        </p>
    );
}`}</pre>

            <h4 className="lang__h4">Деструктуризация props</h4>

            <div className="lang__body">
                Чаще всего props деструктурируют прямо в аргументах функции.
            </div>

            <pre className="lang__body">{`function User({ name, age }) {
    return <p>{name}, {age}</p>;
}`}</pre>

            <h4 className="lang__h4">Props.children</h4>

            <div className="lang__body">
                <strong>children</strong> — это специальный проп, который
                содержит вложенный JSX.
            </div>

            <pre className="lang__body">{`<Card>
    <h3>Title</h3>
    <p>Text</p>
</Card>

function Card({ children }) {
    return <div className="card">{children}</div>;
}`}</pre>

            <h4 className="lang__h4">Значения по умолчанию</h4>

            <div className="lang__body">
                Можно задавать значения по умолчанию через параметры функции.
            </div>

            <pre className="lang__body">{`function Button({ type = 'button' }) {
    return <button type={type}>Click</button>;
}`}</pre>

            <h4 className="lang__h4">Передача функций через props</h4>

            <div className="lang__body">
                Через props можно передавать <strong>callback-функции</strong>
                для общения с родительским компонентом.
            </div>

            <pre className="lang__body">{`function Parent() {
    const handleClick = () => {
        console.log('Clicked');
    };

    return <Button onClick={handleClick} />;
}

function Button({ onClick }) {
    return <button onClick={onClick}>Click</button>;
}`}</pre>

            <h4 className="lang__h4">Что нельзя делать с props</h4>

            <ul className="lang__ul">
                <li className="lang__li">Изменять props напрямую</li>
                <li className="lang__li">
                    Переопределять props внутри компонента
                </li>
                <li className="lang__li">Использовать props как state</li>
            </ul>
        </>
    );
}
