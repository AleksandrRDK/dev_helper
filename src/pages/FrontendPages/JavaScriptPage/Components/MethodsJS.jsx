export default function MethodsJS() {
    return (
        <>
            <h2 className="lang__header" id="methods">
                Методы
            </h2>

            <h3 className="lang__subheader">String — методы</h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Меняет строку</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toUpperCase()</td>
                        <td>Переводит в верхний регистр</td>
                        <td>Нет</td>
                        <td>{"'hi'.toUpperCase() → 'HI'"}</td>
                    </tr>
                    <tr>
                        <td>toLowerCase()</td>
                        <td>Переводит в нижний регистр</td>
                        <td>Нет</td>
                        <td>{"'Hi'.toLowerCase() → 'hi'"}</td>
                    </tr>
                    <tr>
                        <td>includes(str)</td>
                        <td>Проверяет вхождение</td>
                        <td>Нет</td>
                        <td>{"'hello'.includes('he') → true"}</td>
                    </tr>
                    <tr>
                        <td>slice(start, end)</td>
                        <td>Возвращает часть строки</td>
                        <td>Нет</td>
                        <td>{"'hello'.slice(0, 2) → 'he'"}</td>
                    </tr>
                    <tr>
                        <td>replace(a, b)</td>
                        <td>Заменяет подстроку</td>
                        <td>Нет</td>
                        <td>{"'hi'.replace('i','ey') → 'hey'"}</td>
                    </tr>
                    <tr>
                        <td>trim()</td>
                        <td>Удаляет пробелы</td>
                        <td>Нет</td>
                        <td>{"' hi '.trim() → 'hi'"}</td>
                    </tr>
                </tbody>
            </table>

            <h3 className="lang__subheader">Number — методы</h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Меняет число</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toFixed(n)</td>
                        <td>Округляет до n знаков</td>
                        <td>Нет</td>
                        <td>{"(1.234).toFixed(2) → '1.23'"}</td>
                    </tr>
                    <tr>
                        <td>Number.isNaN()</td>
                        <td>Проверка на NaN</td>
                        <td>Нет</td>
                        <td>{'Number.isNaN(NaN) → true'}</td>
                    </tr>
                    <tr>
                        <td>Number.isInteger()</td>
                        <td>Проверка на целое</td>
                        <td>Нет</td>
                        <td>{'Number.isInteger(5) → true'}</td>
                    </tr>
                </tbody>
            </table>

            <h3 className="lang__subheader">Array — методы</h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что реально делает</th>
                        <th>Меняет массив</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>map()</td>
                        <td>
                            Проходит по каждому элементу массива, применяет
                            функцию и возвращает{' '}
                            <b>новый массив той же длины</b>
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2].map(x => x * 2) → [2,4]'}</td>
                    </tr>
                    <tr>
                        <td>filter()</td>
                        <td>
                            Возвращает <b>новый массив</b> только с теми
                            элементами, для которых функция вернула true
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2,3].filter(x => x > 1) → [2,3]'}</td>
                    </tr>
                    <tr>
                        <td>reduce()</td>
                        <td>
                            Последовательно объединяет элементы массива в одно
                            значение (число, объект, строку и т.д.)
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2,3].reduce((a,b)=>a+b,0) → 6'}</td>
                    </tr>
                    <tr>
                        <td>forEach()</td>
                        <td>
                            Просто перебирает массив для побочных эффектов
                            (логирование, мутации, вызовы)
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2].forEach(x => console.log(x))'}</td>
                    </tr>
                    <tr>
                        <td>find()</td>
                        <td>
                            Возвращает <b>первый элемент</b>, подходящий под
                            условие, или undefined
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2,3].find(x => x > 1) → 2'}</td>
                    </tr>
                    <tr>
                        <td>some()</td>
                        <td>
                            Проверяет, существует ли <b>хотя бы один</b>{' '}
                            элемент, удовлетворяющий условию
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2].some(x => x > 1) → true'}</td>
                    </tr>
                    <tr>
                        <td>every()</td>
                        <td>
                            Проверяет, что <b>все элементы</b> массива
                            соответствуют условию
                        </td>
                        <td>Нет</td>
                        <td>{'[1,2].every(x => x > 0) → true'}</td>
                    </tr>
                    <tr>
                        <td>push()</td>
                        <td>
                            Добавляет элемент в конец массива и возвращает новую
                            длину
                        </td>
                        <td>Да</td>
                        <td>{'arr.push(4)'}</td>
                    </tr>
                    <tr>
                        <td>pop()</td>
                        <td>
                            Удаляет последний элемент массива и возвращает его
                        </td>
                        <td>Да</td>
                        <td>{'arr.pop() → 3'}</td>
                    </tr>
                    <tr>
                        <td>splice()</td>
                        <td>
                            Удаляет, заменяет или добавляет элементы по индексу
                            (универсальный, но опасный метод)
                        </td>
                        <td>Да</td>
                        <td>{'arr.splice(1, 1)'}</td>
                    </tr>
                    <tr>
                        <td>slice()</td>
                        <td>
                            Возвращает копию части массива, не затрагивая
                            исходный
                        </td>
                        <td>Нет</td>
                        <td>{'arr.slice(0, 2)'}</td>
                    </tr>
                </tbody>
            </table>

            <h3 className="lang__subheader">Object — методы</h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что реально делает</th>
                        <th>Меняет объект</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Object.keys()</td>
                        <td>
                            Возвращает массив всех собственных ключей объекта
                            (без значений)
                        </td>
                        <td>Нет</td>
                        <td>{"Object.keys({a:1,b:2}) → ['a','b']"}</td>
                    </tr>
                    <tr>
                        <td>Object.values()</td>
                        <td>
                            Возвращает массив всех собственных значений объекта
                        </td>
                        <td>Нет</td>
                        <td>{'Object.values({a:1,b:2}) → [1,2]'}</td>
                    </tr>
                    <tr>
                        <td>Object.entries()</td>
                        <td>
                            Возвращает массив пар [ключ, значение], удобно для
                            перебора
                        </td>
                        <td>Нет</td>
                        <td>{"Object.entries({a:1}) → [['a',1]]"}</td>
                    </tr>
                    <tr>
                        <td>Object.assign()</td>
                        <td>
                            Копирует свойства из одного или нескольких объектов
                            в целевой объект (поверхностно)
                        </td>
                        <td>Да</td>
                        <td>{'Object.assign({}, a, b)'}</td>
                    </tr>
                    <tr>
                        <td>spread ...</td>
                        <td>
                            Создаёт поверхностную копию объекта или объединяет
                            объекты
                        </td>
                        <td>Нет</td>
                        <td>{'{ ...user, age: 20 }'}</td>
                    </tr>
                    <tr>
                        <td>hasOwnProperty()</td>
                        <td>
                            Проверяет, является ли свойство собственным, а не
                            унаследованным
                        </td>
                        <td>Нет</td>
                        <td>{"obj.hasOwnProperty('a') → true"}</td>
                    </tr>
                </tbody>
            </table>

            <h3 className="lang__subheader">Date — методы</h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Меняет дату</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>getFullYear()</td>
                        <td>Год</td>
                        <td>Нет</td>
                        <td>{'new Date().getFullYear()'}</td>
                    </tr>
                    <tr>
                        <td>getMonth()</td>
                        <td>Месяц (0–11)</td>
                        <td>Нет</td>
                        <td>{'new Date().getMonth()'}</td>
                    </tr>
                    <tr>
                        <td>toISOString()</td>
                        <td>ISO-строка</td>
                        <td>Нет</td>
                        <td>{'new Date().toISOString()'}</td>
                    </tr>
                </tbody>
            </table>

            <h3 className="lang__subheader" id="math">
                Math
            </h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Что делает</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Math.round()</td>
                        <td>Округляет до ближайшего целого</td>
                        <td>{'Math.round(1.6) → 2'}</td>
                    </tr>
                    <tr>
                        <td>Math.floor()</td>
                        <td>Округляет вниз</td>
                        <td>{'Math.floor(1.9) → 1'}</td>
                    </tr>
                    <tr>
                        <td>Math.ceil()</td>
                        <td>Округляет вверх</td>
                        <td>{'Math.ceil(1.1) → 2'}</td>
                    </tr>
                    <tr>
                        <td>Math.random()</td>
                        <td>Случайное число от 0 до 1</td>
                        <td>{'Math.random()'}</td>
                    </tr>
                    <tr>
                        <td>Math.max()</td>
                        <td>Максимум из чисел</td>
                        <td>{'Math.max(1,5,3) → 5'}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
