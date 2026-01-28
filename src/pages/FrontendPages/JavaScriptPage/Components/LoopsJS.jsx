export default function LoopsJS() {
    return (
        <>
            <h3 className="lang__subheader" id="loops">
                Циклы в JavaScript
            </h3>

            <div className="lang__body">
                <strong>Циклы</strong> позволяют выполнять один и тот же код
                несколько раз. Используются для перебора массивов, объектов,
                строк, числовых диапазонов и т.д.
            </div>

            {/* for */}
            <h4 className="lang__h4">for</h4>
            <pre className="lang__body">{`for (let i = 0; i < 5; i++) {
    console.log(i);
}`}</pre>
            <div className="lang__body">
                Классический цикл.
                <ul className="lang__ul">
                    <li className="lang__li">
                        Когда нужен контроль над индексом
                    </li>
                    <li className="lang__li">Когда нужен break / continue</li>
                    <li className="lang__li">
                        Когда важно количество итераций
                    </li>
                </ul>
            </div>

            {/* while */}
            <h4 className="lang__h4">while</h4>
            <pre className="lang__body">{`let i = 0;

while (i < 3) {
    console.log(i);
    i++;
}`}</pre>
            <div className="lang__body">
                Выполняется, пока условие истинно. Используется, когда
                количество итераций заранее неизвестно.
            </div>

            {/* do...while */}
            <h4 className="lang__h4">do...while</h4>
            <pre className="lang__body">{`let i = 0;

do {
    console.log(i);
    i++;
} while (i < 3);`}</pre>
            <div className="lang__body">
                Отличие от <strong>while</strong>: тело цикла выполнится{' '}
                <strong>минимум один раз</strong>.
            </div>

            {/* for...of */}
            <h4 className="lang__h4">for...of</h4>
            <pre className="lang__body">{`const arr = [1, 2, 3];

for (const value of arr) {
    console.log(value);
}`}</pre>
            <div className="lang__body">
                Перебирает <strong>значения</strong>. Работает с массивами,
                строками, Map, Set.
                <br />
                🔹 Лучший выбор для массивов, если индекс не нужен.
            </div>

            {/* for...in */}
            <h4 className="lang__h4">for...in</h4>
            <pre className="lang__body">{`const obj = { a: 1, b: 2 };

for (const key in obj) {
    console.log(key, obj[key]);
}`}</pre>
            <div className="lang__body">
                Перебирает <strong>ключи объекта</strong>.
                <br />
                ⚠️ Не рекомендуется для массивов.
            </div>

            {/* Array methods */}
            <h4 className="lang__h4">Методы массивов (альтернатива циклам)</h4>

            <pre className="lang__body">{`const numbers = [1, 2, 3, 4];

numbers.forEach(n => console.log(n));

const doubled = numbers.map(n => n * 2);

const even = numbers.filter(n => n % 2 === 0);

const sum = numbers.reduce((acc, n) => acc + n, 0);`}</pre>

            <div className="lang__body">
                В современном JS чаще используют{' '}
                <strong>методы массивов</strong> вместо обычных циклов:
                <ul className="lang__ul">
                    <li className="lang__li">forEach — перебор</li>
                    <li className="lang__li">map — преобразование</li>
                    <li className="lang__li">filter — фильтрация</li>
                    <li className="lang__li">reduce — агрегация</li>
                </ul>
            </div>

            {/* break / continue */}
            <h4 className="lang__h4">break и continue</h4>
            <pre className="lang__body">{`for (let i = 0; i < 5; i++) {
    if (i === 2) continue;
    if (i === 4) break;
    console.log(i);
}`}</pre>
            <div className="lang__body">
                <strong>continue</strong> — пропустить итерацию
                <br />
                <strong>break</strong> — выйти из цикла
            </div>

            {/* Summary table */}
            <h4 className="lang__h4">Когда что использовать</h4>
            <table>
                <thead>
                    <tr>
                        <th>Ситуация</th>
                        <th>Лучший вариант</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Массив, нужен индекс</td>
                        <td>for</td>
                    </tr>
                    <tr>
                        <td>Массив, только значения</td>
                        <td>for...of / map</td>
                    </tr>
                    <tr>
                        <td>Объект</td>
                        <td>for...in / Object.keys</td>
                    </tr>
                    <tr>
                        <td>Неизвестное число итераций</td>
                        <td>while</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
