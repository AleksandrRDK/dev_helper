export default function UseStateReact() {
    return (
        <>
            <h3 className="lang__subheader" id="useState">
                useState
            </h3>

            <div className="lang__body">
                <strong>useState</strong> — это хук для добавления локального
                состояния в функциональный компонент.
                <br />
                Он возвращает массив из <strong>текущего значения</strong> и
                <strong>функции для обновления</strong>.
            </div>

            <h4 className="lang__h4">Пример базового использования</h4>

            <pre className="lang__body">{`import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`}</pre>

            <h4 className="lang__h4">Функциональное обновление state</h4>

            <div className="lang__body">
                Если новое значение зависит от предыдущего — используйте
                <strong>функцию</strong> в setState.
            </div>

            <pre className="lang__body">{`setCount(prevCount => prevCount + 1);`}</pre>

            <h4 className="lang__h4">State с объектами</h4>

            <div className="lang__body">
                State объекты не мутируются напрямую.
            </div>

            <pre className="lang__body">{`const [user, setUser] = useState({ name: 'Alex', age: 19 });

// ❌ Нельзя
user.age = 20;
setUser(user);

// ✅ Правильно
setUser({ ...user, age: 20 });`}</pre>

            <h4 className="lang__h4">State с массивами</h4>

            <pre className="lang__body">{`const [items, setItems] = useState(['Apple', 'Banana']);

// Добавление элемента
setItems([...items, 'Cherry']);

// Удаление элемента
setItems(items.filter(item => item !== 'Banana'));

// Изменение элемента
setItems(items.map(item => item === 'Apple' ? 'Mango' : item));`}</pre>

            <h4 className="lang__h4">Lazy initialization</h4>

            <div className="lang__body">
                Если вычисление начального state тяжёлое, можно передать
                функцию.
            </div>

            <pre className="lang__body">{`const [value, setValue] = useState(() => computeInitialValue());`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Прямое изменение state</li>
                <li className="lang__li">
                    Не использовать функциональную форму при зависимости от
                    предыдущего значения
                </li>
                <li className="lang__li">
                    Ставить useState внутри условий или циклов
                </li>
            </ul>
        </>
    );
}
