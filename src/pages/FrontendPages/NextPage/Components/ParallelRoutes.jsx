export default function ParallelRoutes() {
    return (
        <>
            <h3 className="lang__subheader" id="parallel-routes">
                Parallel Routes (Параллельные маршруты)
            </h3>
            <p className="lang__body">
                <strong>Parallel Routes</strong> позволяют рендерить несколько
                независимых участков интерфейса <strong>одновременно</strong> в
                одном layout.
            </p>
            <p className="lang__body">
                Они используются, когда страница состоит из нескольких логически
                независимых зон: например, основной контент + сайдбар +
                модальное окно.
            </p>
            ---
            <h4 className="lang__h4">Основная идея</h4>
            <p className="lang__body">
                Parallel Routes реализуются с помощью <strong>слотов</strong> —
                папок, начинающихся с символа <code>@</code>.
            </p>
            <pre className="lang__body">{`
app/dashboard/layout.js
app/dashboard/@content/page.js
app/dashboard/@sidebar/page.js
`}</pre>
            <p className="lang__body">
                Каждый <code>@slot</code> — это отдельный маршрут, который
                рендерится параллельно внутри одного layout.
            </p>
            ---
            <h4 className="lang__h4">Пример структуры</h4>
            <pre className="lang__body">{`
app/dashboard/
├─ layout.js
├─ @content/
│  └─ page.js
├─ @sidebar/
│  └─ page.js
`}</pre>
            ---
            <h4 className="lang__h4">layout.js с параллельными слотами</h4>
            <pre className="lang__body">{`// app/dashboard/layout.js
export default function DashboardLayout({
  content,
  sidebar
}) {
  return (
    <div style={{ display: 'flex' }}>
      <main style={{ flex: 3 }}>{content}</main>
      <aside style={{ flex: 1 }}>{sidebar}</aside>
    </div>
  );
}`}</pre>
            <p className="lang__body">
                Имена пропсов в <code>layout</code> должны совпадать с
                названиями слотов (<code>@content</code> → <code>content</code>
                ).
            </p>
            ---
            <h4 className="lang__h4">Контент слота</h4>
            <pre className="lang__body">{`// app/dashboard/@content/page.js
export default function ContentPage() {
  return <h2>Основной контент</h2>;
}`}</pre>
            <pre className="lang__body">{`// app/dashboard/@sidebar/page.js
export default function SidebarPage() {
  return <p>Сайдбар</p>;
}`}</pre>
            ---
            <h4 className="lang__h4">Загрузка и ошибки для каждого слота</h4>
            <p className="lang__body">
                Каждый слот может иметь свои <code>loading.js</code> и{' '}
                <code>error.js</code>.
            </p>
            <pre className="lang__body">{`
app/dashboard/@content/loading.js
app/dashboard/@sidebar/error.js
`}</pre>
            <ul className="lang__ul">
                <li className="lang__li">
                    Загрузка одного слота не блокирует остальные
                </li>
                <li className="lang__li">
                    Ошибка в сайдбаре не ломает основной контент
                </li>
            </ul>
            ---
            <h4 className="lang__h4">Fallback через default.js</h4>
            <p className="lang__body">
                Если слот не активен для текущего маршрута, можно указать
                <code>default.js</code>.
            </p>
            <pre className="lang__body">{`
app/dashboard/@sidebar/default.js
`}</pre>
            <pre className="lang__body">{`export default function DefaultSidebar() {
  return <p>Сайдбар по умолчанию</p>;
}`}</pre>
            ---
            <h4 className="lang__h4">Зачем нужны Parallel Routes</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Сложные layout'ы (панели, админки, дашборды)
                </li>
                <li className="lang__li">Модальные окна как маршруты</li>
                <li className="lang__li">
                    Независимая загрузка частей страницы
                </li>
                <li className="lang__li">Лучший UX без блокировок</li>
            </ul>
            ---
            <h4 className="lang__h4">Parallel Routes vs Nested Routes</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Nested Routes</th>
                        <th>Parallel Routes</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Один основной поток</td>
                        <td>Несколько независимых зон</td>
                    </tr>
                    <tr>
                        <td>Рендер по очереди</td>
                        <td>Рендер одновременно</td>
                    </tr>
                    <tr>
                        <td>Простые страницы</td>
                        <td>Сложные интерфейсы</td>
                    </tr>
                </tbody>
            </table>
            ---
            <h4 className="lang__h4">Как сказать на собеседовании</h4>
            <p className="lang__body">
                Parallel Routes позволяют рендерить несколько маршрутов
                одновременно внутри одного layout с помощью слотов{' '}
                <code>@</code>. Это удобно для дашбордов, сайдбаров и модальных
                окон.
            </p>
        </>
    );
}
