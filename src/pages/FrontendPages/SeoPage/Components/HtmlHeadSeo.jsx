export default function HtmlHeadSeo() {
    return (
        <>
            <h3 className="lang__subheader" id="html-head">
                HTML документ: &lt;html&gt; и &lt;head&gt;
            </h3>

            <div className="lang__body">
                <p>
                    SEO начинается <strong>не с React</strong>, а с корректной
                    структуры HTML-документа. Поисковые системы анализируют теги{' '}
                    <strong>&lt;html&gt;</strong> и
                    <strong> &lt;head&gt;</strong> в первую очередь, ещё до
                    выполнения JavaScript.
                </p>
            </div>

            {/* HTML */}
            <h4 className="lang__h4">&lt;html&gt; — корневой тег документа</h4>

            <div className="lang__body">
                <p>
                    Тег <strong>&lt;html&gt;</strong> оборачивает весь документ
                    и сообщает браузеру и поисковым роботам:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">на каком языке контент</li>
                    <li className="lang__li">
                        как правильно индексировать страницу
                    </li>
                    <li className="lang__li">
                        как озвучивать текст для screen reader’ов
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">Атрибут lang (ОБЯЗАТЕЛЕН)</h4>

            <pre className="lang__body">
                {`<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8" />
    <title>Пример страницы</title>
</head>
<body></body>
</html>`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>lang</strong> — критически важен для SEO и
                    accessibility:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">
                        помогает Google правильно определять язык страницы
                    </li>
                    <li className="lang__li">
                        улучшает ранжирование в региональной выдаче
                    </li>
                    <li className="lang__li">
                        необходим для экранных читалок (a11y)
                    </li>
                </ul>
            </div>

            {/* HEAD */}
            <h4 className="lang__h4">&lt;head&gt; — SEO-сердце страницы</h4>

            <div className="lang__body">
                <p>
                    Тег <strong>&lt;head&gt;</strong> содержит метаданные —
                    информацию <strong>о странице</strong>, а не её контент.
                    Почти всё, что влияет на SEO напрямую, находится здесь.
                </p>
            </div>

            {/* META CHARSET */}
            <h4 className="lang__h4">meta charset</h4>

            <pre className="lang__body">{`<meta charset="UTF-8" />`}</pre>

            <div className="lang__body">
                <p>
                    Указывает кодировку. <strong>UTF-8</strong> — стандарт.
                    Ошибочная кодировка может привести к:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">нечитаемому тексту</li>
                    <li className="lang__li">проблемам с индексацией</li>
                </ul>
            </div>

            {/* VIEWPORT */}
            <h4 className="lang__h4">
                meta viewport — адаптивность и Mobile SEO
            </h4>

            <pre className="lang__body">
                {`<meta name="viewport" content="width=device-width, initial-scale=1" />`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>viewport</strong> сообщает браузеру, как
                    масштабировать страницу на мобильных устройствах. Google
                    использует
                    <strong> mobile-first indexing</strong>, поэтому отсутствие
                    viewport — серьёзная SEO-ошибка.
                </p>
            </div>

            <h4 className="lang__h4">Что означает каждая часть</h4>

            <table>
                <thead>
                    <tr>
                        <th>Параметр</th>
                        <th>Значение</th>
                        <th>Зачем нужен</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>width</th>
                        <td>device-width</td>
                        <td>Ширина страницы равна ширине экрана устройства</td>
                    </tr>
                    <tr>
                        <th>initial-scale</th>
                        <td>1</td>
                        <td>Масштаб 1:1 при загрузке страницы</td>
                    </tr>
                    <tr>
                        <th>maximum-scale</th>
                        <td>1</td>
                        <td>Ограничивает зум (❌ не рекомендуется)</td>
                    </tr>
                    <tr>
                        <th>user-scalable</th>
                        <td>no</td>
                        <td>Запрещает масштабирование (❌ плохо для a11y)</td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <p>
                    ❗ <strong>Не рекомендуется</strong> запрещать
                    масштабирование — это ухудшает доступность и может негативно
                    повлиять на оценку качества страницы.
                </p>
            </div>

            {/* TITLE */}
            <h4 className="lang__h4">&lt;title&gt; — самый важный SEO-тег</h4>

            <pre className="lang__body">
                {`<title>PlantExplorer — поиск и определение растений</title>`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>&lt;title&gt;</strong>:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">
                        отображается в поисковой выдаче
                    </li>
                    <li className="lang__li">влияет на CTR (кликабельность)</li>
                    <li className="lang__li">является сильным SEO-фактором</li>
                </ul>

                <p>Рекомендации:</p>

                <ul className="lang__ul">
                    <li className="lang__li">50–60 символов</li>
                    <li className="lang__li">ключевые слова ближе к началу</li>
                    <li className="lang__li">уникальный для каждой страницы</li>
                </ul>
            </div>

            {/* DESCRIPTION */}
            <h4 className="lang__h4">meta description</h4>

            <pre className="lang__body">
                {`<meta
    name="description"
    content="PlantExplorer — приложение для поиска и определения растений по фото."
/>`}
            </pre>

            <div className="lang__body">
                <p>
                    Не влияет напрямую на ранжирование, но сильно влияет на
                    <strong>
                        {' '}
                        CTR (Click-Through Rate) это процент пользователей,
                        которые кликнули по ссылке после того, как её увидели.
                    </strong>
                    .
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">120–160 символов</li>
                    <li className="lang__li">
                        кратко описывает пользу страницы
                    </li>
                </ul>
            </div>

            {/* CANONICAL */}
            <h4 className="lang__h4">canonical — основная версия страницы</h4>

            <pre className="lang__body">
                {`<link rel="canonical" href="https://example.com/plants/rose" />`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>canonical</strong> указывает поисковику, какая
                    версия страницы является основной, если существует несколько
                    URL с одинаковым контентом.
                </p>
            </div>

            <h4 className="lang__h4">Когда canonical обязателен</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    фильтры и параметры (?sort=, ?page=)
                </li>
                <li className="lang__li">http / https</li>
                <li className="lang__li">www / без www</li>
                <li className="lang__li">SPA с разными роутами</li>
            </ul>

            <table>
                <thead>
                    <tr>
                        <th>Ситуация</th>
                        <th>Решение</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>/page?sort=asc</th>
                        <td>canonical → /page</td>
                    </tr>
                    <tr>
                        <th>/page?page=2</th>
                        <td>canonical → /page</td>
                    </tr>
                    <tr>
                        <th>http://site</th>
                        <td>canonical → https://site</td>
                    </tr>
                </tbody>
            </table>

            {/* OG */}
            <h4 className="lang__h4">Open Graph — превью в соцсетях</h4>

            <pre className="lang__body">
                {`<!-- Обязательный минимум Open Graph -->
<meta property="og:title" content="PlantExplorer" />
<meta
    property="og:description"
    content="Определение растений по фото"
/>
<meta property="og:type" content="website" />
<meta property="og:url" content="https://example.com" />

<!-- Превью-картинка -->
<meta
    property="og:image"
    content="https://example.com/og-preview.png"
/>
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta
    property="og:image:alt"
    content="Растение на фоне леса"
/>

<!-- Язык -->
<meta property="og:locale" content="ru_RU" />`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>Open Graph</strong> управляет тем, как ссылка
                    выглядит при расшаривании в соцсетях и мессенджерах:
                    <strong> VK, Telegram, Facebook, Discord, LinkedIn</strong>.
                </p>

                <p>
                    OG-теги <strong>не влияют напрямую на ранжирование</strong>,
                    но сильно влияют на <strong>CTR</strong> и кликабельность
                    ссылки.
                </p>
            </div>

            <h4 className="lang__h4">Основные Open Graph теги</h4>

            <table>
                <thead>
                    <tr>
                        <th>Тег</th>
                        <th>Описание</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>og:title</th>
                        <td>Заголовок карточки</td>
                        <td>PlantExplorer</td>
                    </tr>
                    <tr>
                        <th>og:description</th>
                        <td>Описание страницы</td>
                        <td>Определение растений по фото</td>
                    </tr>
                    <tr>
                        <th>og:image</th>
                        <td>Картинка превью (рек. 1200×630)</td>
                        <td>og-preview.png</td>
                    </tr>
                    <tr>
                        <th>og:url</th>
                        <td>Канонический URL</td>
                        <td>https://example.com</td>
                    </tr>
                    <tr>
                        <th>og:type</th>
                        <td>Тип контента</td>
                        <td>website / article</td>
                    </tr>
                    <tr>
                        <th>og:locale</th>
                        <td>Язык страницы</td>
                        <td>ru_RU</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">OG-теги для статей</h4>

            <pre className="lang__body">
                {`<meta property="og:type" content="article" />
<meta property="article:author" content="https://example.com/about" />
<meta property="article:section" content="Ботаника" />
<meta property="article:tag" content="растения" />
<meta
    property="article:published_time"
    content="2024-06-01T12:00:00Z"
/>
<meta
    property="article:modified_time"
    content="2024-06-10T18:00:00Z"
/>`}
            </pre>

            <div className="lang__body">
                <strong>💡 Важно:</strong>
                <ul className="lang__ul">
                    <li className="lang__li">
                        og:image должен быть <strong>абсолютным URL</strong>
                    </li>
                    <li className="lang__li">
                        Размер картинки — не меньше <strong>600px</strong> по
                        ширине
                    </li>
                    <li className="lang__li">
                        og:url должен совпадать с <strong>canonical</strong>
                    </li>
                    <li className="lang__li">
                        Соцсети кешируют OG — изменения видны не сразу
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4" id="social-cards">
                Social Cards — превью ссылок в соцсетях
            </h4>

            <div className="lang__body">
                <p>
                    <strong>Social Cards</strong> — это мета-теги (Open Graph,
                    Twitter Cards), которые управляют внешним видом ссылки при
                    расшаривании.
                </p>

                <p>
                    Они <strong>не участвуют напрямую в SEO</strong>, но
                    напрямую влияют на
                    <strong> CTR</strong> — кликабельность ссылки.
                </p>
            </div>

            {/* TWITTER */}
            <h4 className="lang__h4">Twitter Cards (X)</h4>

            <div className="lang__body">
                <p>
                    <strong>Twitter Cards</strong> — собственный стандарт
                    Twitter (X). Если их нет, Twitter может взять данные из Open
                    Graph, но результат часто хуже.
                </p>
            </div>

            <pre className="lang__body">
                {`<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="PlantExplorer" />
<meta
    name="twitter:description"
    content="Определение растений по фото"
/>
<meta
    name="twitter:image"
    content="https://example.com/og-preview.png"
/>`}
            </pre>

            <h4 className="lang__h4">Типы Twitter Cards</h4>

            <table>
                <thead>
                    <tr>
                        <th>Тип</th>
                        <th>Описание</th>
                        <th>Использование</th>
                        <th>Пример в коде</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>summary</th>
                        <td>Маленькая карточка с иконкой</td>
                        <td>Статьи, документация</td>
                        <td>
                            <pre className="lang__body">
                                {`<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="Документация React" />
<meta name="twitter:description" content="Гайд по React" />
<meta name="twitter:image" content="https://example.com/icon.png" />`}
                            </pre>
                        </td>
                    </tr>

                    <tr>
                        <th>summary_large_image</th>
                        <td>Большая картинка</td>
                        <td>Лендинги, продукты</td>
                        <td>
                            <pre className="lang__body">
                                {`<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="PlantExplorer" />
<meta name="twitter:description" content="Определение растений по фото" />
<meta name="twitter:image" content="https://example.com/og.png" />`}
                            </pre>
                        </td>
                    </tr>

                    <tr>
                        <th>player</th>
                        <td>Видео или аудио</td>
                        <td>Медиа-сервисы</td>
                        <td>
                            <pre className="lang__body">
                                {`<meta name="twitter:card" content="player" />
<meta name="twitter:title" content="Видеообзор сервиса" />
<meta name="twitter:player" content="https://example.com/player.html" />
<meta name="twitter:player:width" content="1280" />
<meta name="twitter:player:height" content="720" />`}
                            </pre>
                        </td>
                    </tr>

                    <tr>
                        <th>app</th>
                        <td>Карточка приложения</td>
                        <td>Мобильные приложения</td>
                        <td>
                            <pre className="lang__body">
                                {`<meta name="twitter:card" content="app" />
<meta name="twitter:app:name:iphone" content="MyApp" />
<meta name="twitter:app:id:iphone" content="123456789" />
<meta name="twitter:app:url:iphone" content="myapp://home" />`}
                            </pre>
                        </td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <strong>💡 Совет:</strong> В 90% случаев используй
                <strong> summary_large_image</strong>.
            </div>

            {/* TELEGRAM */}
            <h4 className="lang__h4">Telegram — есть ли Telegram Cards?</h4>

            <div className="lang__body">
                <p>
                    ❌ У Telegram{' '}
                    <strong>нет собственного стандарта карточек</strong>.
                </p>

                <p>
                    ✅ Telegram полностью использует
                    <strong> Open Graph</strong>.
                </p>
            </div>

            <pre className="lang__body">
                {`<meta property="og:title" content="PlantExplorer" />
<meta
    property="og:description"
    content="Определение растений по фото"
/>
<meta
    property="og:image"
    content="https://example.com/og-preview.png"
/>
<meta property="og:url" content="https://example.com" />`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>Twitter meta-теги Telegram игнорирует</strong>. Если
                    есть Open Graph — превью будет.
                </p>
            </div>

            {/* VK */}
            <h4 className="lang__h4">ВКонтакте — VK Cards</h4>

            <div className="lang__body">
                <p>
                    У ВКонтакте тоже <strong>нет отдельного стандарта</strong>.
                    Используется <strong>Open Graph</strong>.
                </p>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Параметр</th>
                        <th>Рекомендация</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>og:image</th>
                        <td>1200×630 (лучший вариант)</td>
                    </tr>
                    <tr>
                        <th>Минимальный размер</th>
                        <td>537×240</td>
                    </tr>
                    <tr>
                        <th>Формат</th>
                        <td>JPG / PNG</td>
                    </tr>
                    <tr>
                        <th>URL картинки</th>
                        <td>Абсолютный</td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <p>
                    ⚠️ VK кэширует превью — изменения могут появляться
                    <strong> не сразу</strong>.
                </p>
            </div>

            {/* SUMMARY */}
            <h4 className="lang__h4">Кто какие теги использует</h4>

            <table>
                <thead>
                    <tr>
                        <th>Платформа</th>
                        <th>Open Graph</th>
                        <th>Twitter Cards</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>Telegram</th>
                        <td>✅</td>
                        <td>❌</td>
                    </tr>
                    <tr>
                        <th>VK</th>
                        <td>✅</td>
                        <td>❌</td>
                    </tr>
                    <tr>
                        <th>Facebook</th>
                        <td>✅</td>
                        <td>❌</td>
                    </tr>
                    <tr>
                        <th>Discord</th>
                        <td>✅</td>
                        <td>❌</td>
                    </tr>
                    <tr>
                        <th>Twitter (X)</th>
                        <td>✅ (fallback)</td>
                        <td>✅</td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <strong>💡 Итог:</strong> Всегда добавляй Open Graph, а Twitter
                Cards — как улучшение.
            </div>

            {/* REACT */}
            <h4 className="lang__h4">Важно для React</h4>

            <div className="lang__body">
                <p>
                    В SPA без SSR поисковик может не дождаться выполнения JS.
                    Поэтому:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">
                        критичные теги должны быть в index.html
                    </li>
                    <li className="lang__li">
                        для динамики используют react-helmet
                    </li>
                </ul>
            </div>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Всегда проверяй страницу через Google
                Lighthouse и Rich Results Test.
            </div>
        </>
    );
}
