export default function ParamsAndSearchParams() {
    return (
        <>
            <h3 className="lang__subheader" id="params-searchparams">
                Params и SearchParams в Next.js
            </h3>

            <p className="lang__body">
                В App Router Next.js данные из URL приходят в компонент страницы
                автоматически через пропсы
                <code> params </code> и <code> searchParams </code>.
            </p>

            <h4 className="lang__h4">1. params — параметры маршрута</h4>
            <p className="lang__body">
                <code>params</code> — это динамические сегменты пути, которые мы
                описываем в структуре папок, например <code>[id]</code> или{' '}
                <code>[slug]</code>.
            </p>

            <p className="lang__body">Пример структуры:</p>
            <pre className="lang__body">{`app/blog/[id]/page.js`}</pre>

            <pre className="lang__body">{`export default function BlogPage({ params }) {
  return <h1>Пост с id: {params.id}</h1>;
}`}</pre>

            <p className="lang__body">
                Если пользователь откроет <code>/blog/42</code>, то{' '}
                <code>params</code> будет:
            </p>

            <pre className="lang__body">{`{ id: '42' }`}</pre>

            <h4 className="lang__h4">2. searchParams — query-параметры</h4>
            <p className="lang__body">
                <code>searchParams</code> — это параметры строки запроса (query
                string), то есть всё, что идёт после <code>?</code>.
            </p>

            <p className="lang__body">Пример URL:</p>
            <pre className="lang__body">{`/products?category=books&page=2`}</pre>

            <pre className="lang__body">{`export default function ProductsPage({ searchParams }) {
  return (
    <div>
      <p>Категория: {searchParams.category}</p>
      <p>Страница: {searchParams.page}</p>
    </div>
  );
}`}</pre>

            <p className="lang__body">
                В этом случае <code>searchParams</code> будет:
            </p>

            <pre className="lang__body">{`{
  category: 'books',
  page: '2'
}`}</pre>

            <h4 className="lang__h4">3. Доступность в page и layout</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    В <strong>page.js</strong> доступны <code>params</code>{' '}
                    <strong>и</strong> <code>searchParams</code>
                </li>
                <li className="lang__li">
                    В <strong>layout.js</strong> доступен{' '}
                    <strong>только</strong> <code>params</code>
                </li>
            </ul>

            <pre className="lang__body">{`// page.js
export default function Page({ params, searchParams }) {
  console.log(params);        // ✅ доступно
  console.log(searchParams);  // ✅ доступно
}`}</pre>

            <pre className="lang__body">{`// layout.js
export default function Layout({ params, children }) {
  console.log(params);        // ✅ доступно
  // searchParams ❌ недоступны
  return children;
}`}</pre>

            <h4 className="lang__h4">Зачем это нужно</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    <code>params</code> — для загрузки данных по конкретному
                    ресурсу (товар, пост, пользователь)
                </li>
                <li className="lang__li">
                    <code>searchParams</code> — для фильтров, сортировки,
                    пагинации, поиска
                </li>
                <li className="lang__li">
                    Удобно использовать без <code>useRouter</code> и{' '}
                    <code>useSearchParams</code> в серверных компонентах
                </li>
            </ul>
        </>
    );
}
