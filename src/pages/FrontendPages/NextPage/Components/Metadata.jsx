export default function Metadata() {
    return (
        <>
            <h3 className="lang__subheader" id="metadata">
                Метаданные (Metadata) в Next.js
            </h3>

            <p className="lang__body">
                В Next.js 13+ можно задавать метаданные для страниц и лейаутов.
                Метаданные управляют <strong>title</strong>,
                <strong>description</strong>, <strong>keywords</strong>, Open
                Graph, Twitter Card и другими тегами в &lt;head&gt;.
            </p>

            <h4 className="lang__h4">Основные правила</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Метаданные, заданные в <code>page.js</code>, имеют приоритет
                    над метаданными в <code>layout.js</code>.
                </li>
                <li className="lang__li">
                    Метаданные <strong>не работают</strong> в клиентских
                    компонентах (<code>'use client'</code>). Если нужно
                    использовать их вместе с клиентскими компонентами, нужно
                    разделять на серверный и клиентский компонент: серверный
                    принимает клиентский и использует метаданные.
                </li>
                <li className="lang__li">
                    Можно задавать статические метаданные прямо в файле страницы
                    через экспорт <code>metadata</code>.
                </li>
            </ul>

            <h4 className="lang__h4">Пример базовых метаданных</h4>
            <pre className="lang__body">{`// app/page.js
export const metadata = {
  title: 'Мой сайт',
  description: 'Описание моего сайта',
  keywords: ['nextjs', 'react', 'app-router']
};

export default function HomePage() {
  return <h1>Главная страница</h1>;
}`}</pre>

            <h4 className="lang__h4">Пример с шаблоном и абсолютным title</h4>
            <pre className="lang__body">{`export const metadata = {
  title: {
    default: 'Главная страница',
    template: '%s | Мой сайт', // шаблон: заменяет %s на title страницы
    absolute: 'Мой сайт — полный заголовок' // можно задать абсолютный title
  },
  description: 'Подробное описание сайта'
};`}</pre>

            <h4 className="lang__h4">Объяснение</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>title.default</strong> — стандартный заголовок для
                    страницы, если не используется шаблон
                </li>
                <li className="lang__li">
                    <strong>title.template</strong> — позволяет автоматически
                    подставлять название страницы в шаблон, например '%s | Мой
                    сайт'
                </li>
                <li className="lang__li">
                    <strong>title.absolute</strong> — абсолютный заголовок,
                    который полностью заменяет шаблон
                </li>
                <li className="lang__li">
                    description и keywords — обычные метаданные для SEO
                </li>
            </ul>

            <h4 className="lang__h4">
                Совет для использования с клиентскими компонентами
            </h4>
            <p className="lang__body">
                Если нужно, чтобы клиентский компонент менял какие-то данные,
                влияющие на метаданные, делаем так:
            </p>
            <pre className="lang__body">{`// app/page.js (серверный)
import ClientComponent from './ClientComponent';

export const metadata = {
  title: 'Главная',
  description: 'Описание страницы'
};

export default function Page() {
  return <ClientComponent />;
}

// ClientComponent.js
'use client';

export default function ClientComponent() {
  // интерактивность, useState, useEffect и т.д.
  return <div>Клиентский компонент внутри страницы с метаданными</div>;
}`}</pre>
        </>
    );
}
