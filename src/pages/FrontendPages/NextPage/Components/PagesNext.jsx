export default function PagesNext() {
    return (
        <>
            <h3 className="lang__subheader" id="pages">
                Страницы и маршруты в Next.js (App Router)
            </h3>

            <p className="lang__body">
                В Next.js 13+ с App Router все страницы находятся в папке{' '}
                <strong>app</strong>. Каждый сегмент маршрута представляет собой
                папку, а внутри обязательно <code>page.js</code> для страницы.
                Дополнительно можно создавать <code>layout.js</code>,{' '}
                <code>loading.js</code>, <code>error.js</code>,{' '}
                <code>not-found.js</code> и <code>route.js</code> для API.
            </p>

            <h4 className="lang__h4">Структура страниц (с пояснениями)</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Файл</th>
                        <th>Назначение</th>
                        <th>Пример URL</th>
                        <th>Объяснение</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>app/page.js</td>
                        <td>Главная страница</td>
                        <td>/</td>
                        <td>Просто главная страница приложения</td>
                    </tr>
                    <tr>
                        <td>app/about/page.js</td>
                        <td>Страница "О нас"</td>
                        <td>/about</td>
                        <td>
                            Статическая страница, легко добавить новые страницы
                        </td>
                    </tr>
                    <tr>
                        <td>app/products/[productid]/page.js</td>
                        <td>Динамическая страница продукта</td>
                        <td>/products/1</td>
                        <td>
                            Маршрут с переменной: [productid] подставляется в
                            URL
                        </td>
                    </tr>
                    <tr>
                        <td>app/docs/[...slug]/page.js</td>
                        <td>Catch-all маршрут</td>
                        <td>/docs/section1/subsection2</td>
                        <td>
                            Позволяет обрабатывать несколько уровней вложенности
                            в одном файле. slug = ['section1', 'subsection2'] →
                            легко строить документацию или каталоги
                        </td>
                    </tr>
                    <tr>
                        <td>app/docs/[[...slug]]/page.js</td>
                        <td>Optional catch-all</td>
                        <td>/docs или /docs/section1/subsection2</td>
                        <td>
                            Такой маршрут работает как catch-all, но ещё
                            допускает отсутствие параметров. Например, можно
                            открыть /docs без slug
                        </td>
                    </tr>
                    <tr>
                        <td>app/(auth)/login/page.js</td>
                        <td>Группировка маршрутов с layout</td>
                        <td>/login</td>
                        <td>
                            Папка с круглым названием (например, auth)
                            используется для общих layout’ов для всех страниц
                            внутри
                        </td>
                    </tr>
                    <tr>
                        <td>layout.js</td>
                        <td>Лейаут сегмента маршрута</td>
                        <td>—</td>
                        <td>
                            Можно добавить общие шапку, футер, навигацию для
                            всех страниц сегмента
                        </td>
                    </tr>
                    <tr>
                        <td>loading.js</td>
                        <td>Компонент загрузки</td>
                        <td>—</td>
                        <td>
                            Показывается, пока серверный компонент загружается
                        </td>
                    </tr>
                    <tr>
                        <td>error.js</td>
                        <td>Обработка ошибок</td>
                        <td>—</td>
                        <td>
                            Если что-то упадёт внутри сегмента, отобразится этот
                            компонент
                        </td>
                    </tr>
                    <tr>
                        <td>not-found.js</td>
                        <td>Компонент 404</td>
                        <td>—</td>
                        <td>
                            Если страница не найдена, показываем кастомную 404
                        </td>
                    </tr>
                    <tr>
                        <td>template.js</td>
                        <td>Повторное использование layout</td>
                        <td>—</td>
                        <td>
                            Можно использовать один layout для разных страниц,
                            не дублируя код
                        </td>
                    </tr>
                    <tr>
                        <td>route.js</td>
                        <td>API маршруты в App Router</td>
                        <td>/api/...</td>
                        <td>
                            Позволяет создавать серверные функции прямо внутри
                            app, без pages/api
                        </td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">not-found.js — обработка 404 страниц</h4>
            <p className="lang__body">
                <strong>not-found.js</strong> используется в Next.js 13+ с App
                Router для отображения страниц, которые не найдены. Он может
                быть глобальным (в корне <code>app/not-found.js</code>) или
                локальным в сегменте маршрута (например,{' '}
                <code>app/blog/not-found.js</code>).
            </p>

            <p className="lang__body">
                В серверных компонентах можно вызвать функцию{' '}
                <code>notFound()</code> из <code>next/navigation</code>, чтобы
                автоматически показать соответствующий <code>not-found.js</code>
                .
            </p>

            <pre className="lang__body">{`// app/not-found.js
export default function NotFound() {
  return (
    <div>
      <h1>404 — Страница не найдена</h1>
      <p>Извините, такой страницы не существует.</p>
    </div>
  );
}

// app/products/[productid]/page.js
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }) {
  const res = await fetch(\`https://api.example.com/products/\${params.productid}\`);
  const product = await res.json();

  if (!product) {
    notFound(); // покажет not-found.js
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}`}</pre>

            <ul className="lang__ul">
                <li className="lang__li">
                    Можно делать глобальный 404 для всего приложения
                </li>
                <li className="lang__li">
                    Можно делать локальный 404 для отдельных сегментов
                </li>
                <li className="lang__li">Работает с async fetch, SSR и SSG</li>
                <li className="lang__li">
                    Удобно для страниц, которых нет или данные отсутствуют
                </li>
            </ul>

            <h4 className="lang__h4">loading.js — индикатор загрузки</h4>
            <p className="lang__body">
                <strong>loading.js</strong> используется в Next.js 13+ App
                Router для отображения состояния загрузки серверных компонентов.
                Он автоматически рендерится, пока серверный компонент
                загружается.
            </p>

            <pre className="lang__body">{`// app/products/loading.js
export default function Loading() {
  return (
    <div>
      <p>Загрузка данных продукта...</p>
    </div>
  );
}`}</pre>

            <ul className="lang__ul">
                <li className="lang__li">
                    Отображается автоматически при SSR или SSG
                </li>
                <li className="lang__li">
                    Можно делать глобальный loading.js или локальный для
                    сегмента
                </li>
                <li className="lang__li">
                    Удобно для больших страниц или slow fetch запросов
                </li>
            </ul>

            <hr />

            <h4 className="lang__h4">error.js — обработка ошибок</h4>
            <p className="lang__body">
                <strong>error.js</strong> используется для перехвата ошибок в
                сегменте маршрута. Если что-то падает в серверном компоненте,
                Next.js покажет этот компонент.
            </p>

            <pre className="lang__body">{`// app/products/error.js
'use client'; // error.js всегда клиентский компонент

export default function Error({ error, reset }) {
  return (
    <div>
      <h1>Ошибка загрузки</h1>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Попробовать снова</button>
    </div>
  );
}`}</pre>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяет локально обрабатывать ошибки сегмента
                </li>
                <li className="lang__li">
                    Можно использовать глобальный error.js в корне app/
                </li>
                <li className="lang__li">
                    Кнопка reset() перезапускает серверный компонент
                </li>
            </ul>

            <hr />

            <h4 className="lang__h4">
                template.js — повторное использование layout
            </h4>
            <p className="lang__body">
                <strong>template.js</strong> позволяет создавать шаблон
                layout’а, который можно использовать на нескольких страницах,
                чтобы не дублировать код.
            </p>

            <pre className="lang__body">{`// app/dashboard/template.js
import Sidebar from './Sidebar';

export default function DashboardTemplate({ children }) {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}

// app/dashboard/settings/page.js
import DashboardTemplate from '../template';

export default function SettingsPage() {
  return (
    <DashboardTemplate>
      <h1>Настройки</h1>
    </DashboardTemplate>
  );
}`}</pre>

            <ul className="lang__ul">
                <li className="lang__li">
                    Шаблон используется для повторного layout’а
                </li>
                <li className="lang__li">
                    Можно применять на нескольких страницах одного сегмента
                </li>
                <li className="lang__li">
                    Отличие от layout.js: layout.js применяется автоматически ко
                    всем страницам сегмента
                </li>
            </ul>

            <h4 className="lang__h4">Серверные и клиентские компоненты</h4>

            <p className="lang__body">
                В Next.js 13+ по умолчанию все компоненты — это{' '}
                <strong>серверные компоненты</strong> (Server Components). Они
                выполняются на сервере и не отправляют лишний JS на клиент.
            </p>

            <strong>Серверные компоненты:</strong>
            <ul className="lang__ul">
                <li className="lang__li">Стоят по умолчанию в App Router</li>
                <li className="lang__li">
                    Могут выполнять задачи на стороне сервера: читать файлы,
                    обращаться напрямую к базе данных или API
                </li>
                <li className="lang__li">
                    Можно использовать async/await и fetch прямо внутри
                    компонента
                </li>
                <li className="lang__li">
                    Не могут использовать React хуки (useState, useEffect) и
                    обрабатывать пользовательское взаимодействие
                </li>
                <li className="lang__li">
                    Оптимизируют передачу JS на клиент и ускоряют загрузку
                    страниц
                </li>
            </ul>

            <p className="lang__body">
                Чтобы сделать компонент <strong>клиентским</strong> (Client
                Component), необходимо добавить в начале файла директиву{' '}
                <code>'use client'</code>. Клиентские компоненты — это привычные
                React-компоненты с состоянием и эффектами.
            </p>

            <strong>Клиентские компоненты:</strong>
            <ul className="lang__ul">
                <li className="lang__li">
                    Должны начинаться с <code>'use client'</code>
                </li>
                <li className="lang__li">
                    можно считать традиционными компонентами React
                </li>
            </ul>

            <pre className="lang__body">{`// app/components/Counter.js
'use client'; // делаем компонент клиентским

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Счётчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
}

// Пример серверного компонента, который использует клиентский внутри
// app/products/[productid]/page.js
import Counter from '@/components/Counter';

export default async function ProductPage({ params }) {
  const res = await fetch(\`https://api.example.com/products/\${params.productid}\`);
  const product = await res.json();

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <Counter /> {/* клиентский компонент */}
    </div>
  );
}`}</pre>
        </>
    );
}
