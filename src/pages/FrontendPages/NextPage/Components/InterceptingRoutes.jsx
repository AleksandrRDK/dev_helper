export default function InterceptingRoutes() {
    return (
        <>
            <h3 className="lang__subheader" id="intercepting-routes">
                Intercepting Routes (Перехватывающие маршруты)
            </h3>
            <p className="lang__body">
                <strong>Intercepting Routes</strong> позволяют открыть один
                маршрут
                <strong>поверх другого</strong>, не покидая текущую страницу.
            </p>
            <p className="lang__body">
                Чаще всего используются для <strong>модальных окон</strong>,
                которые имеют собственный URL и могут открываться как отдельная
                страница.
            </p>
            ---
            <h4 className="lang__h4">Зачем нужны Intercepting Routes</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Открывать модалки с URL (например, товар, пост, фото)
                </li>
                <li className="lang__li">Сохранять текущую страницу на фоне</li>
                <li className="lang__li">
                    Поддерживать переходы назад/вперёд в браузере
                </li>
                <li className="lang__li">
                    Позволять открывать страницу напрямую без модалки
                </li>
            </ul>
            ---
            <h4 className="lang__h4">Основная идея</h4>
            <p className="lang__body">
                Intercepting Routes используют специальные папки:
            </p>
            <ul className="lang__ul">
                <li className="lang__li">
                    <code>(.)</code> — перехват маршрута на том же уровне
                </li>
                <li className="lang__li">
                    <code>(..)</code> — перехват маршрута уровнем выше
                </li>
                <li className="lang__li">
                    <code>(...)</code> — перехват маршрута из корня
                </li>
            </ul>
            ---
            <h4 className="lang__h4">Пример: модалка товара</h4>
            <p className="lang__body">
                Есть список товаров <code>/products</code> и страница товара
                <code>/products/[id]</code>.
            </p>
            <p className="lang__body">
                При клике из списка товар открывается в модалке, при прямом
                переходе — как обычная страница.
            </p>
            ---
            <h4 className="lang__h4">Структура проекта</h4>
            <pre className="lang__body">{`
app/
├─ products/
│  ├─ page.js                // /products
│  ├─ [id]/
│  │  └─ page.js             // обычная страница товара
│  └─ (.)[id]/
│     └─ page.js             // модалка товара
`}</pre>
            ---
            <h4 className="lang__h4">Модальный маршрут</h4>
            <pre className="lang__body">{`// app/products/(.)[id]/page.js
export default function ProductModal({ params }) {
  return (
    <div className="modal">
      <h2>Товар #{params.id}</h2>
      <p>Модальное окно</p>
    </div>
  );
}`}</pre>
            <p className="lang__body">
                <strong>(.)</strong> означает: «перехвати маршрут{' '}
                <code>[id]</code>, но отрисуй его поверх текущей страницы».
            </p>
            ---
            <h4 className="lang__h4">Обычная страница товара</h4>
            <pre className="lang__body">{`// app/products/[id]/page.js
export default function ProductPage({ params }) {
  return (
    <div>
      <h1>Страница товара {params.id}</h1>
      <p>Полноценная страница</p>
    </div>
  );
}`}</pre>
            ---
            <h4 className="lang__h4">Как это работает</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Переход с <code>/products</code> → <code>/products/1</code>{' '}
                    → модалка
                </li>
                <li className="lang__li">
                    Прямой заход на <code>/products/1</code> → обычная страница
                </li>
                <li className="lang__li">URL одинаковый, поведение разное</li>
            </ul>
            ---
            <h4 className="lang__h4">Связь с Parallel Routes</h4>
            <p className="lang__body">
                Intercepting Routes почти всегда используются вместе с
                <strong>Parallel Routes</strong> — модалка рендерится в
                отдельном слоте.
            </p>
            <pre className="lang__body">{`
app/products/layout.js
app/products/@modal/(.)[id]/page.js
`}</pre>
            ---
            <h4 className="lang__h4">Как сказать на собеседовании</h4>
            <p className="lang__body">
                Intercepting Routes позволяют перехватывать маршруты и
                отображать их поверх текущей страницы, чаще всего для модальных
                окон с URL. При прямом переходе маршрут открывается как обычная
                страница.
            </p>
        </>
    );
}
