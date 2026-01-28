export default function RobotsSeo() {
    return (
        <>
            {/* ROBOTS */}
            <h4 className="lang__h4">meta robots — управление индексацией</h4>

            <pre className="lang__body">
                {`<!-- Общие правила для всех поисковых роботов -->
<meta name="robots" content="index, follow" />

<!-- Отдельно для Google -->
<meta name="googlebot" content="index, follow" />

<!-- Отдельно для Яндекса -->
<meta name="yandex" content="index, follow" />`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>meta robots</strong> управляет тем, как поисковые
                    роботы:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">индексируют страницу</li>
                    <li className="lang__li">переходят по ссылкам</li>
                    <li className="lang__li">показывают сниппет</li>
                    <li className="lang__li">отображают изображения и видео</li>
                </ul>

                <p>
                    Эти директивы читаются поисковыми ботами при загрузке HTML и
                    имеют
                    <strong>приоритет над JS и CSS</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Основные директивы meta robots</h4>

            <table>
                <thead>
                    <tr>
                        <th>Директива</th>
                        <th>Описание</th>
                        <th>Когда использовать</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>all</th>
                        <td>Разрешает всё (index, follow)</td>
                        <td>По умолчанию, можно не указывать</td>
                    </tr>
                    <tr>
                        <th>index</th>
                        <td>Разрешает индексацию страницы</td>
                        <td>Обычные публичные страницы</td>
                    </tr>
                    <tr>
                        <th>noindex</th>
                        <td>Запрещает индексацию страницы</td>
                        <td>Личный кабинет, админка, черновики</td>
                    </tr>
                    <tr>
                        <th>follow</th>
                        <td>Разрешает переход по ссылкам</td>
                        <td>Почти всегда</td>
                    </tr>
                    <tr>
                        <th>nofollow</th>
                        <td>Запрещает переход по ссылкам</td>
                        <td>UGC, сомнительные ссылки</td>
                    </tr>
                    <tr>
                        <th>none</th>
                        <td>Эквивалент noindex, nofollow</td>
                        <td>Полный запрет</td>
                    </tr>
                    <tr>
                        <th>noimageindex</th>
                        <td>Запрещает индексировать изображения</td>
                        <td>Частный или платный контент</td>
                    </tr>
                    <tr>
                        <th>nosnippet</th>
                        <td>Запрещает текстовый сниппет</td>
                        <td>Юридические или спец-страницы</td>
                    </tr>
                    <tr>
                        <th>max-snippet</th>
                        <td>Максимальная длина сниппета</td>
                        <td>Контроль отображения</td>
                    </tr>
                    <tr>
                        <th>max-image-preview</th>
                        <td>Размер превью изображения</td>
                        <td>Для CTR и визуала</td>
                    </tr>
                    <tr>
                        <th>max-video-preview</th>
                        <td>Длина видео-превью</td>
                        <td>Видео-контент</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Управление сниппетом (Google)</h4>

            <pre className="lang__body">
                {`<meta
name="googlebot"
content="index, follow, max-snippet:-1, max-image-preview:large"
/>`}
            </pre>

            <div className="lang__body">
                <p>
                    Эти директивы позволяют управлять тем,
                    <strong>как страница выглядит в выдаче Google</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Отдельные правила для Google и Яндекса</h4>

            <pre className="lang__body">
                {`<!-- Только Google -->
<meta name="googlebot" content="noindex, follow" />

<!-- Только Яндекс -->
<meta name="yandex" content="index, nofollow" />`}
            </pre>

            <div className="lang__body">
                <p>
                    Если указаны <code>robots</code> и{' '}
                    <code>googlebot / yandex</code>, поисковик использует{' '}
                    <strong>свой специализированный тег</strong>.
                </p>
            </div>

            <div className="lang__body">
                <strong>💡 Важно помнить:</strong>
                <ul className="lang__ul">
                    <li className="lang__li">
                        <code>all</code> — значение по умолчанию
                    </li>
                    <li className="lang__li">
                        <code>noindex</code> лучше, чем скрытие через JS или CSS
                    </li>
                    <li className="lang__li">
                        meta robots работает <strong>быстрее</strong>, чем
                        robots.txt
                    </li>
                    <li className="lang__li">
                        для удаления из индекса нужна именно директива{' '}
                        <code>noindex</code>
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">robots.txt — управление обходом сайта</h4>

            <pre className="lang__body">
                {`# robots.txt располагается в корне сайта
# https://example.com/robots.txt

User-agent: *
Allow: /`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>robots.txt</strong> — это файл с инструкциями для
                    поисковых роботов, который определяет:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">какие страницы можно обходить</li>
                    <li className="lang__li">какие разделы запрещены</li>
                    <li className="lang__li">где находится sitemap</li>
                </ul>

                <p>
                    Файл читается <strong>до загрузки HTML</strong> и влияет на
                    краулинг, но{' '}
                    <strong>не управляет индексацией напрямую</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Основные директивы robots.txt</h4>

            <table>
                <thead>
                    <tr>
                        <th>Директива</th>
                        <th>Описание</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>User-agent</th>
                        <td>Для какого бота действует правило</td>
                        <td>* / Googlebot / Yandex</td>
                    </tr>
                    <tr>
                        <th>Allow</th>
                        <td>Разрешает обход пути</td>
                        <td>/blog/</td>
                    </tr>
                    <tr>
                        <th>Disallow</th>
                        <td>Запрещает обход пути</td>
                        <td>/admin/</td>
                    </tr>
                    <tr>
                        <th>Sitemap</th>
                        <td>Путь к карте сайта</td>
                        <td>sitemap.xml</td>
                    </tr>
                    <tr>
                        <th>Crawl-delay</th>
                        <td>Задержка между запросами</td>
                        <td>5</td>
                    </tr>
                    <tr>
                        <th>Host</th>
                        <td>Основное зеркало (Яндекс)</td>
                        <td>example.com</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Пример: закрыть админку</h4>

            <pre className="lang__body">
                {`User-agent: *
Disallow: /admin/
Disallow: /profile/`}
            </pre>

            <h4 className="lang__h4">Пример: закрыть всё, кроме одной папки</h4>

            <pre className="lang__body">
                {`User-agent: *
Disallow: /
Allow: /public/`}
            </pre>

            <h4 className="lang__h4">Отдельные правила для Google и Яндекса</h4>

            <pre className="lang__body">
                {`# Google
User-agent: Googlebot
Disallow: /private/

# Яндекс
User-agent: Yandex
Disallow: /tmp/
Host: example.com
Crawl-delay: 10`}
            </pre>

            <h4 className="lang__h4">Sitemap в robots.txt</h4>

            <pre className="lang__body">
                {`User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml`}
            </pre>

            <div className="lang__body">
                <p>
                    Указывать <strong>Sitemap</strong> в robots.txt — хорошая
                    практика, даже если карта отправлена в Google Search
                    Console.
                </p>
            </div>

            <h4 className="lang__h4">robots.txt vs meta robots</h4>

            <table>
                <thead>
                    <tr>
                        <th>Файл</th>
                        <th>За что отвечает</th>
                        <th>Что не может</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>robots.txt</th>
                        <td>Управляет обходом страниц</td>
                        <td>Запретить индексацию</td>
                    </tr>
                    <tr>
                        <th>meta robots</th>
                        <td>Управляет индексацией</td>
                        <td>Запретить обход</td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <strong>⚠ Важно помнить:</strong>
                <ul className="lang__ul">
                    <li className="lang__li">
                        Disallow <strong>не скрывает</strong> страницу из
                        индекса
                    </li>
                    <li className="lang__li">
                        robots.txt — <strong>публичный файл</strong>
                    </li>
                    <li className="lang__li">
                        для удаления страницы нужен <code>noindex</code>
                    </li>
                    <li className="lang__li">
                        ошибка в robots.txt может закрыть{' '}
                        <strong>весь сайт</strong>
                    </li>
                </ul>
            </div>
        </>
    );
}
