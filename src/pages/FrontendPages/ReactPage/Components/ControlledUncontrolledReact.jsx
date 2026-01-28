export default function ControlledUncontrolledReact() {
    return (
        <>
            <h3 className="lang__subheader" id="controlled-uncontrolled">
                Controlled vs Uncontrolled Components
            </h3>

            <div className="lang__body">
                В React формы бывают <strong>controlled</strong> и{' '}
                <strong>uncontrolled</strong>.
                <br />
                Разница в том, кто управляет состоянием input.
            </div>

            <h4 className="lang__h4">Controlled Component</h4>

            <div className="lang__body">
                Значение input хранится в <strong>state</strong> и обновляется
                через onChange.
            </div>

            <pre className="lang__body">{`import { useState } from 'react';

function ControlledInput() {
    const [value, setValue] = useState('');

    return (
        <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
        />
    );
}`}</pre>

            <h4 className="lang__h4">Uncontrolled Component</h4>

            <div className="lang__body">
                Значение input хранится в DOM, React его не контролирует. Для
                доступа используют <strong>ref</strong>.
            </div>

            <pre className="lang__body">{`import { useRef } from 'react';

function UncontrolledInput() {
    const inputRef = useRef(null);

    const handleSubmit = () => {
        console.log('Value:', inputRef.current.value);
    };

    return (
        <>
            <input type="text" ref={inputRef} />
            <button onClick={handleSubmit}>Submit</button>
        </>
    );
}`}</pre>

            <h4 className="lang__h4">Сравнение</h4>

            <table>
                <thead>
                    <tr>
                        <th>Controlled</th>
                        <th>Uncontrolled</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>React управляет значением</td>
                        <td>DOM управляет значением</td>
                    </tr>
                    <tr>
                        <td>Используется state и onChange</td>
                        <td>Используется ref</td>
                    </tr>
                    <tr>
                        <td>Проще валидировать и обрабатывать данные</td>
                        <td>
                            Нужно получать значение через ref при необходимости
                        </td>
                    </tr>
                    <tr>
                        <td>Более предсказуемо</td>
                        <td>Менее предсказуемо</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Когда использовать</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Controlled — почти всегда для форм с валидацией
                </li>
                <li className="lang__li">
                    Uncontrolled — когда нужно быстро получить значение, без
                    управления state
                </li>
            </ul>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Смешивать controlled и uncontrolled для одного input
                </li>
                <li className="lang__li">
                    Забыть про value или ref → input не работает корректно
                </li>
                <li className="lang__li">
                    Использовать ref для всего подряд вместо state
                </li>
            </ul>
        </>
    );
}
