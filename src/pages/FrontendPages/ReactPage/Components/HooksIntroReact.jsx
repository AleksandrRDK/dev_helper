export default function HooksIntroReact() {
    return (
        <>
            <h3 className="lang__subheader" id="hooks">
                Hooks — Введение
            </h3>

            <div className="lang__body">
                <strong>Hooks</strong> — это функции, которые позволяют
                использовать state и другие возможности React в функциональных
                компонентах.
                <br />
                До появления хуков для этого приходилось использовать классовые
                компоненты.
            </div>

            <h4 className="lang__h4">Основные правила хуков</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Вызывать только в верхнем уровне компонента или
                    пользовательского хука
                </li>
                <li className="lang__li">
                    Нельзя вызывать внутри условий, циклов или вложенных функций
                </li>
                <li className="lang__li">
                    Начинаются с «use», например:{' '}
                    <strong>useState, useEffect</strong>
                </li>
            </ul>

            <h4 className="lang__h4">Почему хуки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяют использовать state и lifecycle в функциональных
                    компонентах
                </li>
                <li className="lang__li">
                    Упрощают повторное использование логики (custom hooks)
                </li>
                <li className="lang__li">
                    Делают код более чистым и декларативным
                </li>
            </ul>

            <h4 className="lang__h4">Пример useState</h4>

            <pre className="lang__body">{`import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}`}</pre>

            <h4 className="lang__h4">Пример useEffect</h4>

            <div className="lang__body">
                <strong>useEffect</strong> позволяет выполнять побочные эффекты:
                запросы, таймеры, подписки и т.д.
            </div>

            <pre className="lang__body">{`import { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval); // очистка эффекта
    }, []);

    return <div>{seconds} seconds</div>;
}`}</pre>

            <h4 className="lang__h4">Custom Hooks</h4>

            <div className="lang__body">
                Можно создавать свои хуки для повторного использования логики.
                <br />
                Они тоже должны начинаться с <strong>use</strong>.
            </div>

            <pre className="lang__body">{`function useCounter(initial = 0) {
    const [count, setCount] = useState(initial);
    const increment = () => setCount(prev => prev + 1);
    return { count, increment };
}

function Counter() {
    const { count, increment } = useCounter();
    return <button onClick={increment}>{count}</button>;
}`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Вызывать хуки внутри условий или циклов
                </li>
                <li className="lang__li">Неправильно очищать эффекты</li>
                <li className="lang__li">
                    Использовать классовый lifecycle вместо useEffect
                </li>
            </ul>
        </>
    );
}
