export default function TipsNext() {
    return (
        <>
            <h3 className="lang__subheader" id="tips">
                Советы и лучшие практики Next.js
            </h3>

            <p className="lang__body">
                Вот подборка полезных советов и подходов, которые помогут писать
                более производительный и удобный код на Next.js.
            </p>

            <h4 className="lang__h4">
                1. Используйте <code>next/image</code> для всех изображений
            </h4>
            <p className="lang__body">
                Компонент <code>&lt;Image&gt;</code> автоматически оптимизирует
                картинки, добавляет lazy-loading и поддерживает responsive
                размеры.
            </p>

            <h4 className="lang__h4">
                2. Используйте <code>next/link</code> для навигации
            </h4>
            <p className="lang__body">
                Внутренние переходы должны выполняться через{' '}
                <code>&lt;Link&gt;</code>, чтобы не перезагружать страницу.
            </p>

            <h4 className="lang__h4">3. Статическая генерация + ISR</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Используйте <code>getStaticProps</code> для страниц, которые
                    редко меняются.
                </li>
                <li className="lang__li">
                    Добавляйте <code>revalidate</code> для автоматического
                    обновления страницы (ISR).
                </li>
            </ul>

            <h4 className="lang__h4">4. Минимизируйте размер бандла</h4>
            <p className="lang__body">
                - Разбивайте код через dynamic imports (
                <code>next/dynamic</code>) для больших компонентов.
                <br />- Не импортируйте библиотеки глобально, если они нужны
                только на одной странице.
            </p>

            <h4 className="lang__h4">5. SEO и метатеги</h4>
            <p className="lang__body">
                Используйте <code>&lt;Head&gt;</code> из 'next/head' для
                установки метатегов, заголовков страниц и фавиконов.
            </p>
            <pre className="lang__body">{`import Head from 'next/head';

export default function About() {
  return (
    <>
      <Head>
        <title>О нас | MySite</title>
        <meta name="description" content="Описание страницы О нас" />
      </Head>
      <h1>О нас</h1>
    </>
  );
}`}</pre>

            <h4 className="lang__h4">6. Работа с API Routes</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Используйте их для небольших серверных функций и интеграции
                    с базой данных.
                </li>
                <li className="lang__li">
                    Следите за методами запросов и кодами статуса HTTP.
                </li>
                <li className="lang__li">
                    Динамические API Routes помогают создавать REST-подобные
                    эндпоинты.
                </li>
            </ul>

            <h4 className="lang__h4">
                7. Используйте SWR для интерактивного контента
            </h4>
            <p className="lang__body">
                SWR — удобный хук для клиентской загрузки данных с кэшированием
                и автообновлением.
            </p>

            <h4 className="lang__h4">8. Настройка next.config.js</h4>
            <p className="lang__body">
                Через <strong>next.config.js</strong> можно настроить:
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Оптимизацию изображений</li>
                <li className="lang__li">Кэширование страниц и данных</li>
                <li className="lang__li">Перенаправления и rewrites</li>
            </ul>

            <h4 className="lang__h4">9. Логи и мониторинг</h4>
            <p className="lang__body">
                Следите за логами на сервере и используйте Next.js Analytics или
                Lighthouse для анализа производительности.
            </p>

            <h4 className="lang__h4">10. Разделяйте компоненты</h4>
            <p className="lang__body">
                Делайте подкомпоненты для сложных страниц, чтобы код оставался
                читаемым и масштабируемым.
            </p>

            <h4 className="lang__h4">Примечания</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Следите за размером JS и CSS бандлов
                </li>
                <li className="lang__li">
                    Используйте ISR там, где нужно обновление данных, но не при
                    каждом запросе
                </li>
                <li className="lang__li">
                    Комбинируйте SSR и SSG в зависимости от страницы
                </li>
            </ul>
        </>
    );
}
