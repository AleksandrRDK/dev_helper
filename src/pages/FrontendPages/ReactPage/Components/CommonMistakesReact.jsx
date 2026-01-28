export default function CommonMistakesReact() {
    return (
        <div className="lang__section" id="common-mistakes">
            <h2 className="lang__header">Common Mistakes in React</h2>

            <p className="lang__body">
                Даже опытные разработчики иногда делают ошибки в React. Ниже
                собраны самые типичные проблемы и советы, как их избежать.
            </p>

            <h3 className="lang__subheader">
                1. Неправильное обновление состояния
            </h3>
            <p className="lang__body">
                Частая ошибка — напрямую изменять состояние или использовать
                устаревшее значение в setState.
            </p>
            <pre className="lang__body">
                {`// ❌ Не делаем так
const [count, setCount] = React.useState(0);
setCount(count + 1); // если несколько вызовов подряд, может быть баг

// ✅ Правильно использовать функцию
setCount(prev => prev + 1);`}
            </pre>

            <h3 className="lang__subheader">2. Ключи в списках</h3>
            <p className="lang__body">
                Ошибка: использовать индексы массива как ключи. Это может
                вызвать неправильное обновление элементов.
            </p>
            <pre className="lang__body">
                {`// ❌ Не используем индекс
{items.map((item, index) => <li key={index}>{item}</li>)}

// ✅ Используем уникальный идентификатор
{items.map(item => <li key={item.id}>{item.name}</li>)} `}
            </pre>

            <h3 className="lang__subheader">
                3. Неоптимальные эффекты в useEffect
            </h3>
            <p className="lang__body">
                Ошибки: забыли зависимости, вызываем лишние рендеры или
                бесконечные циклы.
            </p>
            <pre className="lang__body">
                {`// ❌ Бесконечный цикл
React.useEffect(() => {
  setCount(c => c + 1);
}, []);

// ✅ Правильное использование зависимостей
React.useEffect(() => {
  console.log('Count changed:', count);
}, [count]);`}
            </pre>

            <h3 className="lang__subheader">4. Прямое изменение DOM</h3>
            <p className="lang__body">
                В React не стоит напрямую изменять DOM через
                document.querySelector или innerHTML. Это ломает виртуальный
                DOM.
            </p>
            <pre className="lang__body">
                {`// ❌ Не делаем так
document.getElementById('myDiv').innerText = 'Hello';

// ✅ Используем состояние
const [text, setText] = React.useState('');
<div>{text}</div>`}
            </pre>

            <h3 className="lang__subheader">5. Неоптимизированные рендеры</h3>
            <p className="lang__body">
                Ошибки: передавать новые объекты или функции без memo, что
                вызывает лишние рендеры.
            </p>
            <pre className="lang__body">
                {`// ❌ Каждый раз создаётся новая функция
<Child onClick={() => doSomething()} />

// ✅ Используем useCallback
const handleClick = React.useCallback(() => doSomething(), []);
<Child onClick={handleClick} />`}
            </pre>

            <h3 className="lang__subheader">
                6. Неправильное использование useRef
            </h3>
            <p className="lang__body">
                Ошибка: думать, что изменение ref вызывает ререндер. useRef
                хранит mutable значение, но не триггерит обновление UI.
            </p>
            <pre className="lang__body">
                {`const countRef = React.useRef(0);
countRef.current += 1; // UI не обновится
console.log(countRef.current);`}
            </pre>

            <p className="lang__body">
                Избегая этих ошибок, вы сможете писать более стабильный и
                предсказуемый код на React.
            </p>
        </div>
    );
}
