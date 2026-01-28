export default function MemoryLeaksJS() {
    return (
        <>
            <h3 className="lang__subheader" id="memory-leaks">
                Memory Leaks — утечки памяти
            </h3>

            <p className="lang__text">
                Утечка памяти — это ситуация, когда объекты больше не
                используются, но остаются в памяти из-за сохранённых ссылок.
            </p>

            <h4 className="lang__h4">Сборка мусора</h4>
            <p className="lang__text">
                В JavaScript очисткой памяти занимается Garbage Collector,
                встроенный в движок (V8, SpiderMonkey).
            </p>

            <p className="lang__text">Основной алгоритм — Mark and Sweep:</p>

            <ul className="lang__list">
                <li>Помечаются все достижимые объекты</li>
                <li>Недостижимые объекты удаляются</li>
            </ul>

            <p className="lang__text">
                Если объект достижим из глобального контекста — он не будет
                удалён.
            </p>

            <h4 className="lang__h4">Основные причины утечек</h4>

            <pre className="lang__body">{`// 1. Глобальные переменные
data = new Array(1000000);`}</pre>

            <pre className="lang__body">{`// 2. Забытые таймеры
setInterval(() => {
    console.log("tick");
}, 1000);`}</pre>

            <pre className="lang__body">{`// 3. Замыкания
function createHandler() {
    const largeData = new Array(1000000);
    return () => console.log(largeData.length);
}`}</pre>

            <pre className="lang__body">{`// 4. DOM + JS ссылки
const element = document.getElementById("btn");
element.onclick = () => {
    console.log(element);
};`}</pre>

            <h4 className="lang__h4">Как избегать утечек</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Проблема</th>
                        <th>Решение</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Кэш объектов</td>
                        <td>WeakMap / WeakSet</td>
                    </tr>
                    <tr>
                        <td>Таймеры</td>
                        <td>clearTimeout / clearInterval</td>
                    </tr>
                    <tr>
                        <td>Слушатели событий</td>
                        <td>removeEventListener</td>
                    </tr>
                    <tr>
                        <td>Лишние ссылки</td>
                        <td>Присваивать null</td>
                    </tr>
                </tbody>
            </table>

            <p className="lang__text">
                Garbage Collector не знает, нужен ли объект логически — он
                ориентируется только на наличие ссылок.
            </p>
        </>
    );
}
