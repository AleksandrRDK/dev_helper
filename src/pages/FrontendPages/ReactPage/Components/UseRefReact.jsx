export default function UseRefReact() {
    return (
        <>
            <h3 className="lang__subheader" id="useRef">
                useRef
            </h3>

            <div className="lang__body">
                <strong>useRef</strong> — это хук, который возвращает объект с
                единственным свойством <strong>current</strong>.
                <br />
                Используется для:
                <ul className="lang__ul">
                    <li className="lang__li">Ссылки на DOM-элементы</li>
                    <li className="lang__li">
                        Сохранения значения между рендерами без повторного
                        рендера
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">Ссылка на DOM элемент</h4>

            <pre className="lang__body">{`import { useRef } from 'react';

function InputFocus() {
    const inputRef = useRef(null);

    const handleClick = () => {
        inputRef.current.focus(); // фокус на input
    };

    return (
        <>
            <input ref={inputRef} type="text" />
            <button onClick={handleClick}>Focus</button>
        </>
    );
}`}</pre>

            <h4 className="lang__h4">Сохранение значения между рендерами</h4>

            <div className="lang__body">
                useRef можно использовать как "мутируемый контейнер", который не
                вызывает повторного рендера.
            </div>

            <pre className="lang__body">{`function Timer() {
    const countRef = useRef(0);

    const handleClick = () => {
        countRef.current += 1;
        console.log(countRef.current);
    };

    return <button onClick={handleClick}>Click</button>;
}`}</pre>

            <h4 className="lang__h4">Сравнение с state</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    State вызывает перерендер компонента
                </li>
                <li className="lang__li">useRef не вызывает ререндер</li>
                <li className="lang__li">
                    useRef идеально для хранения mutable значений
                </li>
            </ul>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Изменение DOM напрямую без useRef</li>
                <li className="lang__li">
                    Использование useRef как обычного state
                </li>
                <li className="lang__li">
                    Неинициализированный ref (current = null) и обращение к нему
                    сразу
                </li>
            </ul>
        </>
    );
}
