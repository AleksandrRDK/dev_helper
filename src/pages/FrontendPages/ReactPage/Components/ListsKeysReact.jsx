export default function ListsKeysReact() {
    return (
        <>
            <h3 className="lang__subheader" id="lists">
                Lists & Keys
            </h3>

            <div className="lang__body">
                В React списки рендерятся с помощью метода <strong>map</strong>.
                Каждый элемент списка должен иметь{' '}
                <strong>уникальный key</strong>, чтобы React мог эффективно
                обновлять DOM.
            </div>

            <h4 className="lang__h4">Рендер списка</h4>

            <pre className="lang__body">{`const items = ['Apple', 'Banana', 'Cherry'];

function FruitList() {
    return (
        <ul>
            {items.map((item, index) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}`}</pre>

            <h4 className="lang__h4">Почему нужен key</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяет React отслеживать элементы между рендерами
                </li>
                <li className="lang__li">Ускоряет повторный рендер</li>
                <li className="lang__li">
                    Избегает лишних перерисовок и потери состояния
                </li>
            </ul>

            <h4 className="lang__h4">Что нельзя делать с key</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Использовать индекс массива как ключ (если элементы могут
                    меняться)
                </li>
                <li className="lang__li">
                    Дублировать ключи внутри одного списка
                </li>
                <li className="lang__li">
                    Менять ключи динамически без необходимости
                </li>
            </ul>

            <h4 className="lang__h4">Правильное использование key</h4>

            <pre className="lang__body">{`const todos = [
    { id: 1, text: 'Buy milk' },
    { id: 2, text: 'Walk dog' },
];

function TodoList() {
    return (
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>{todo.text}</li>
            ))}
        </ul>
    );
}`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Забыли key → предупреждение в консоли
                </li>
                <li className="lang__li">
                    Используют index при динамических изменениях
                </li>
                <li className="lang__li">
                    Повторяющиеся ключи внутри одного списка
                </li>
            </ul>
        </>
    );
}
