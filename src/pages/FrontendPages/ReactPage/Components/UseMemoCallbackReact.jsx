export default function UseMemoCallbackReact() {
    return (
        <>
            <h3 className="lang__subheader" id="useMemoCallback">
                useMemo & useCallback
            </h3>

            <div className="lang__body">
                Эти хуки помогают{' '}
                <strong>оптимизировать производительность</strong>
                React-компонентов.
                <br />
                <strong>useMemo</strong> — мемоизация вычисленного значения,
                <strong>useCallback</strong> — мемоизация функции.
            </div>

            <h4 className="lang__h4">useMemo</h4>

            <div className="lang__body">
                Используется для кеширования результата вычислений между
                рендерами.
            </div>

            <pre className="lang__body">{`import { useMemo, useState } from 'react';

function ExpensiveComponent({ num }) {
    const squared = useMemo(() => {
        console.log('Calculating...');
        return num * num;
    }, [num]); // пересчёт только если num изменился

    return <div>Square: {squared}</div>;
}`}</pre>

            <h4 className="lang__h4">useCallback</h4>

            <div className="lang__body">
                Используется для мемоизации функций, чтобы не создавать новую
                функцию при каждом рендере (важно при передаче callback в
                дочерние компоненты).
            </div>

            <pre className="lang__body">{`import { useCallback, useState } from 'react';

function Parent() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log('Clicked');
    }, []); // функция не пересоздаётся между рендерами

    return <Child onClick={handleClick} />;
}

function Child({ onClick }) {
    console.log('Child rendered');
    return <button onClick={onClick}>Click</button>;
}`}</pre>

            <h4 className="lang__h4">Разница между useMemo и useCallback</h4>

            <table>
                <thead>
                    <tr>
                        <th>useMemo</th>
                        <th>useCallback</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Мемоизирует значение</td>
                        <td>Мемоизирует функцию</td>
                    </tr>
                    <tr>
                        <td>Возвращает результат вычисления</td>
                        <td>Возвращает саму функцию</td>
                    </tr>
                    <tr>
                        <td>
                            Пересчитывается только при изменении зависимостей
                        </td>
                        <td>Пересоздаётся только при изменении зависимостей</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Использовать хуки без необходимости (преждевременная
                    оптимизация)
                </li>
                <li className="lang__li">
                    Неправильные зависимости → stale closures
                </li>
                <li className="lang__li">
                    Мемоизация функций, которые не передаются дочерним
                    компонентам
                </li>
            </ul>
        </>
    );
}
