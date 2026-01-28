export default function Caching() {
    return (
        <>
            <h3 className="lang__subheader" id="caching">
                Кэширование и динамичность в Next.js
            </h3>
            <p className="lang__body">
                В Next.js 13+ кэширование работает <strong>по умолчанию</strong>{' '}
                и тесно связано с серверными компонентами и методом{' '}
                <code>fetch</code>.
            </p>
            <p className="lang__body">
                По умолчанию Next.js пытается сделать страницу{' '}
                <strong>статической</strong>, если это возможно.
            </p>
            ---
            <h4 className="lang__h4">1. export const dynamic</h4>
            <p className="lang__body">
                Переменная <code>dynamic</code> управляет тем, будет ли маршрут
                статическим или динамическим.
            </p>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Значение</th>
                        <th>Поведение</th>
                        <th>Когда использовать</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <code>"auto"</code>
                        </td>
                        <td>Next.js решает сам (по умолчанию)</td>
                        <td>В большинстве случаев</td>
                    </tr>
                    <tr>
                        <td>
                            <code>"force-static"</code>
                        </td>
                        <td>Принудительно статическая страница</td>
                        <td>Контент редко меняется</td>
                    </tr>
                    <tr>
                        <td>
                            <code>"force-dynamic"</code>
                        </td>
                        <td>Всегда рендерить на сервере</td>
                        <td>Данные зависят от запроса</td>
                    </tr>
                    <tr>
                        <td>
                            <code>"error"</code>
                        </td>
                        <td>Ошибка, если маршрут стал динамичным</td>
                        <td>Контроль чистого SSG</td>
                    </tr>
                </tbody>
            </table>
            <pre className="lang__body">{`// app/blog/page.js
export const dynamic = "force-static";

export default async function BlogPage() {
  const posts = await fetch("https://api.example.com/posts");
  return <div>Блог</div>;
}`}</pre>
            ---
            <h4 className="lang__h4">2. Кэширование fetch</h4>
            <p className="lang__body">
                В Next.js <code>fetch</code> по умолчанию{' '}
                <strong>кэшируется</strong>, если используется в серверном
                компоненте.
            </p>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Опция</th>
                        <th>Поведение</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <code>cache: "force-cache"</code>
                        </td>
                        <td>Кэшировать (по умолчанию)</td>
                    </tr>
                    <tr>
                        <td>
                            <code>cache: "no-store"</code>
                        </td>
                        <td>Не кэшировать (всегда свежие данные)</td>
                    </tr>
                </tbody>
            </table>
            <pre className="lang__body">{`// Всегда из кэша
await fetch(url, { cache: "force-cache" });

// Всегда новый запрос
await fetch(url, { cache: "no-store" });
`}</pre>
            ---
            <h4 className="lang__h4">
                3. revalidate — Incremental Static Regeneration
            </h4>
            <p className="lang__body">
                <code>revalidate</code> позволяет пересобирать страницу
                <strong>после заданного времени</strong>.
            </p>
            <pre className="lang__body">{`// app/news/page.js
export const revalidate = 60; // сек

export default async function NewsPage() {
  const news = await fetch("https://api.example.com/news");
  return <div>Новости</div>;
}`}</pre>
            <p className="lang__body">
                Страница будет обновляться не чаще, чем раз в 60 секунд.
            </p>
            ---
            <h4 className="lang__h4">4. Важно: только GET-запросы</h4>
            <p className="lang__body">
                Кэширование в Next.js работает{' '}
                <strong>только для GET-запросов</strong>.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">
                    POST / PUT / PATCH / DELETE — не кэшируются
                </li>
                <li className="lang__li">Используются для мутаций данных</li>
                <li className="lang__li">
                    Обычно применяются в <code>route.js</code>
                </li>
            </ul>
            <pre className="lang__body">{`// app/api/posts/route.js
export async function POST(request) {
  // ❌ не кэшируется
}`}</pre>
            ---
            <h4 className="lang__h4">5. Сравнение подходов</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Подход</th>
                        <th>Когда использовать</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>SSG (force-static)</td>
                        <td>Маркетинговые страницы, лендинги</td>
                    </tr>
                    <tr>
                        <td>ISR (revalidate)</td>
                        <td>Новости, блоги</td>
                    </tr>
                    <tr>
                        <td>SSR (force-dynamic)</td>
                        <td>Профили, авторизация</td>
                    </tr>
                    <tr>
                        <td>no-store</td>
                        <td>Всегда актуальные данные</td>
                    </tr>
                </tbody>
            </table>
            ---
            <h4 className="lang__h4">Как сказать на собеседовании</h4>
            <p className="lang__body">
                В Next.js кэширование включено по умолчанию. Через{' '}
                <code>dynamic</code>, <code>revalidate</code> и настройки{' '}
                <code>fetch</code>
                можно управлять статикой, SSR и обновлением данных. Кэш работает
                только для GET-запросов.
            </p>
        </>
    );
}
