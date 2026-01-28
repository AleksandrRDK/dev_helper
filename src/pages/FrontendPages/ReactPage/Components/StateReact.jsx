export default function StateReact() {
    return (
        <>
            <h3 className="lang__subheader" id="state">
                State
            </h3>

            <div className="lang__body">
                <strong>State</strong> — это внутреннее состояние компонента,
                которое определяет,{' '}
                <strong>как он выглядит и ведёт себя</strong>.
                <br />
                При изменении state компонент <strong>перерендеривается</strong>
                .
            </div>

            <h4 className="lang__h4">useState</h4>

            <div className="lang__body">
                Для работы со state в функциональных компонентах используется
                хук
                <strong> useState</strong>.
            </div>

            <pre className="lang__body">{`import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}`}</pre>

            <h4 className="lang__h4">Что возвращает useState</h4>

            <ul className="lang__ul">
                <li className="lang__li">Текущее значение состояния</li>
                <li className="lang__li">Функцию для его обновления</li>
            </ul>

            <h4 className="lang__h4">State vs Props</h4>

            <table>
                <thead>
                    <tr>
                        <th>State</th>
                        <th>Props</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Внутреннее состояние</td>
                        <td>Входные данные</td>
                    </tr>
                    <tr>
                        <td>Можно изменять</td>
                        <td>Только для чтения</td>
                    </tr>
                    <tr>
                        <td>Принадлежит компоненту</td>
                        <td>Передаются от родителя</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Асинхронность обновления state</h4>

            <div className="lang__body">
                Обновление state может быть <strong>асинхронным</strong>.
                <br />
                Нельзя полагаться на старое значение сразу после setState.
            </div>

            <pre className="lang__body">{`// ❌ Плохо
setCount(count + 1);
setCount(count + 1);

// ✅ Правильно
setCount(prev => prev + 1);
setCount(prev => prev + 1);`}</pre>

            <h4 className="lang__h4">Функциональное обновление</h4>

            <div className="lang__body">
                Если новое состояние зависит от предыдущего — используй{' '}
                <strong>функциональную форму</strong>.
            </div>

            <pre className="lang__body">{`setCount(prevCount => prevCount + 1);`}</pre>

            <h4 className="lang__h4">Объекты и массивы в state</h4>

            <div className="lang__body">
                State нельзя мутировать напрямую.
                <br />
                Всегда создавай <strong>новую копию</strong>.
            </div>

            <pre className="lang__body">{`// ❌ Нельзя
user.age = 20;
setUser(user);

// ✅ Правильно
setUser({ ...user, age: 20 });

// Массивы
setItems([...items, newItem]);`}</pre>

            <h4 className="lang__h4">Когда использовать state</h4>

            <ul className="lang__ul">
                <li className="lang__li">Данные меняются со временем</li>
                <li className="lang__li">Данные влияют на UI</li>
                <li className="lang__li">Данные принадлежат компоненту</li>
            </ul>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Прямое изменение state</li>
                <li className="lang__li">Использование state вместо props</li>
                <li className="lang__li">Обновление state в render</li>
            </ul>
        </>
    );
}
