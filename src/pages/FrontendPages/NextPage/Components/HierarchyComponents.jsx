export default function HierarchyComponents() {
    return (
        <>
            <h3 className="lang__subheader" id="hierarchy">
                Иерархия компонентов в App Router
            </h3>
            <p className="lang__body">
                В Next.js (App Router) страница собирается из нескольких
                специальных файлов. Они образуют строгую иерархию — от общего к
                частному.
            </p>
            <h4 className="lang__h4">Общая иерархия</h4>
            <pre className="lang__body">{`
layout.js
 └─ template.js
     └─ error.js
         └─ loading.js
             └─ not-found.js
                 └─ page.js
`}</pre>
            <p className="lang__body">
                Не все файлы обязательны, но если они существуют — Next.js
                подключает их автоматически.
            </p>
            ---
            <h4 className="lang__h4">1. layout.js — постоянная оболочка</h4>
            <p className="lang__body">
                <code>layout.js</code> — это общий каркас страницы. Он{' '}
                <strong>не пересоздаётся</strong> при переходе между вложенными
                страницами.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">
                    Используется для шапки, футера, сайдбара
                </li>
                <li className="lang__li">Хранит состояние между переходами</li>
                <li className="lang__li">
                    Может быть вложенным (layout внутри layout)
                </li>
            </ul>
            <pre className="lang__body">{`// app/layout.js
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}`}</pre>
            ---
            <h4 className="lang__h4">
                2. template.js — пересоздаётся при навигации
            </h4>
            <p className="lang__body">
                <code>template.js</code> похож на <code>layout</code>, но
                ключевое отличие — он{' '}
                <strong>перемонтируется при каждом переходе</strong>.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Подходит для анимаций переходов</li>
                <li className="lang__li">Состояние внутри сбрасывается</li>
                <li className="lang__li">Используется реже, чем layout</li>
            </ul>
            <pre className="lang__body">{`// app/template.js
export default function Template({ children }) {
  return <div className="page-transition">{children}</div>;
}`}</pre>
            ---
            <h4 className="lang__h4">3. error.js — обработка ошибок</h4>
            <p className="lang__body">
                <code>error.js</code> показывает UI при ошибках рендеринга или
                загрузки данных.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">
                    Это <strong>клиентский компонент</strong>
                </li>
                <li className="lang__li">
                    Ловит ошибки внутри текущего сегмента
                </li>
                <li className="lang__li">
                    Можно перезагрузить страницу через reset()
                </li>
            </ul>
            <pre className="lang__body">{`'use client';

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Произошла ошибка</h2>
      <button onClick={reset}>Попробовать снова</button>
    </div>
  );
}`}</pre>
            ---
            <h4 className="lang__h4">4. loading.js — состояние загрузки</h4>
            <p className="lang__body">
                <code>loading.js</code> автоматически показывается, пока
                загружается страница или данные.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Работает через Suspense</li>
                <li className="lang__li">Показывается мгновенно</li>
                <li className="lang__li">Отлично подходит для скелетонов</li>
            </ul>
            <pre className="lang__body">{`// app/loading.js
export default function Loading() {
  return <p>Загрузка...</p>;
}`}</pre>
            ---
            <h4 className="lang__h4">5. not-found.js — страница 404</h4>
            <p className="lang__body">
                <code>not-found.js</code> отображается, когда страница не
                найдена или вызвана функция <code>notFound()</code>.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Может быть в корне или в сегменте</li>
                <li className="lang__li">Используется для кастомного 404</li>
            </ul>
            <pre className="lang__body">{`import { notFound } from 'next/navigation';

export default function Page({ params }) {
  if (!params.id) {
    notFound();
  }

  return <div>Контент</div>;
}`}</pre>
            ---
            <h4 className="lang__h4">6. page.js — основное содержимое</h4>
            <p className="lang__body">
                <code>page.js</code> — обязательный файл, который представляет
                саму страницу.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">По умолчанию серверный компонент</li>
                <li className="lang__li">
                    Имеет доступ к params и searchParams
                </li>
                <li className="lang__li">Может быть async</li>
            </ul>
            ---
            <h4 className="lang__h4">Краткая таблица</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Файл</th>
                        <th>Назначение</th>
                        <th>Особенность</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>layout.js</td>
                        <td>Общий каркас</td>
                        <td>Не пересоздаётся</td>
                    </tr>
                    <tr>
                        <td>template.js</td>
                        <td>Оболочка</td>
                        <td>Пересоздаётся</td>
                    </tr>
                    <tr>
                        <td>error.js</td>
                        <td>Ошибки</td>
                        <td>Client Component</td>
                    </tr>
                    <tr>
                        <td>loading.js</td>
                        <td>Загрузка</td>
                        <td>Suspense</td>
                    </tr>
                    <tr>
                        <td>not-found.js</td>
                        <td>404</td>
                        <td>notFound()</td>
                    </tr>
                    <tr>
                        <td>page.js</td>
                        <td>Контент</td>
                        <td>Страница</td>
                    </tr>
                </tbody>
            </table>
            <ul className="lang__ul">
                <li className="lang__li">
                    Каждый сегмент маршрута может иметь свою иерархию
                </li>
                <li className="lang__li">
                    layout — для структуры, template — для анимаций
                </li>
                <li className="lang__li">page — финальный рендер страницы</li>
            </ul>
        </>
    );
}
