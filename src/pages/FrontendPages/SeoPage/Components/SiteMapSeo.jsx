export default function SiteMapSeo() {
    return (
        <>
            <h4 className="lang__h4">
                sitemap.xml — карта сайта для поисковых роботов
            </h4>

            <pre className="lang__body">
                {`<!-- Пример sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
>
    <url>
        <loc>https://example.com/</loc>
        <lastmod>2024-06-10</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>

    <url>
        <loc>https://example.com/blog</loc>
        <lastmod>2024-06-08</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
</urlset>`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>sitemap.xml</strong> — это файл, который помогает
                    поисковым роботам быстрее находить и понимать структуру
                    сайта.
                </p>

                <p>Sitemap особенно важен для:</p>

                <ul className="lang__ul">
                    <li className="lang__li">больших сайтов</li>
                    <li className="lang__li">SPA и React-приложений</li>
                    <li className="lang__li">новых сайтов без ссылок</li>
                    <li className="lang__li">глубоко вложенных страниц</li>
                </ul>
            </div>

            <h4 className="lang__h4">Основные теги sitemap.xml</h4>

            <table>
                <thead>
                    <tr>
                        <th>Тег</th>
                        <th>Описание</th>
                        <th>Обязателен</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>&lt;urlset&gt;</th>
                        <td>Корневой элемент карты сайта</td>
                        <td>✅ Да</td>
                    </tr>
                    <tr>
                        <th>&lt;url&gt;</th>
                        <td>Описание одной страницы</td>
                        <td>✅ Да</td>
                    </tr>
                    <tr>
                        <th>&lt;loc&gt;</th>
                        <td>Абсолютный URL страницы</td>
                        <td>✅ Да</td>
                    </tr>
                    <tr>
                        <th>&lt;lastmod&gt;</th>
                        <td>Дата последнего изменения</td>
                        <td>❌ Нет</td>
                    </tr>
                    <tr>
                        <th>&lt;changefreq&gt;</th>
                        <td>Частота изменений</td>
                        <td>❌ Нет</td>
                    </tr>
                    <tr>
                        <th>&lt;priority&gt;</th>
                        <td>Относительный приоритет (0.0–1.0)</td>
                        <td>❌ Нет</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Как sitemap работает с robots.txt</h4>

            <pre className="lang__body">
                {`# robots.txt

User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml`}
            </pre>

            <div className="lang__body">
                <p>
                    Связка <strong>robots.txt + sitemap.xml</strong> —
                    стандартная и рекомендуемая практика.
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">
                        robots.txt — говорит <strong>где можно ходить</strong>
                    </li>
                    <li className="lang__li">
                        sitemap.xml — говорит{' '}
                        <strong>что важно обходить</strong>
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">Важные правила sitemap.xml</h4>

            <div className="lang__body">
                <ul className="lang__ul">
                    <li className="lang__li">
                        В sitemap добавляют{' '}
                        <strong>только indexable страницы</strong>
                    </li>
                    <li className="lang__li">
                        URL в sitemap <strong>не должны быть запрещены</strong>{' '}
                        в robots.txt
                    </li>
                    <li className="lang__li">
                        Sitemap <strong>не гарантирует индексацию</strong>
                    </li>
                    <li className="lang__li">
                        Максимум <strong>50 000 URL</strong> или 50MB на файл
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">Типы sitemap</h4>

            <table>
                <thead>
                    <tr>
                        <th>Тип</th>
                        <th>Назначение</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>URL sitemap</th>
                        <td>Обычные страницы</td>
                        <td>sitemap.xml</td>
                    </tr>
                    <tr>
                        <th>Image sitemap</th>
                        <td>Изображения</td>
                        <td>sitemap-images.xml</td>
                    </tr>
                    <tr>
                        <th>Video sitemap</th>
                        <td>Видео</td>
                        <td>sitemap-video.xml</td>
                    </tr>
                    <tr>
                        <th>Index sitemap</th>
                        <td>Объединяет несколько sitemap</td>
                        <td>sitemap-index.xml</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">sitemap.xml vs meta robots</h4>

            <table>
                <thead>
                    <tr>
                        <th>Инструмент</th>
                        <th>Что делает</th>
                        <th>Чего не делает</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>sitemap.xml</th>
                        <td>Помогает найти страницы</td>
                        <td>Не управляет индексацией</td>
                    </tr>
                    <tr>
                        <th>meta robots</th>
                        <td>Управляет индексацией</td>
                        <td>Не ускоряет обход</td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <strong>💡 Совет:</strong>
                sitemap.xml — это подсказка поисковику, а не приказ. Для
                индексации всегда важнее <strong>meta robots</strong> и качество
                страницы.
            </div>
        </>
    );
}
