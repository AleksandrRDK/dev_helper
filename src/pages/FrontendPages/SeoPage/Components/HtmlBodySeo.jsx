export default function HtmlBodySeo() {
    return (
        <>
            <h3 className="lang__subheader" id="html-body">
                HTML &lt;body&gt; — SEO и контент страницы
            </h3>

            <div className="lang__body">
                <p>
                    Если <strong>&lt;head&gt;</strong> — это метаданные, то
                    <strong> &lt;body&gt;</strong> — это то, что поисковик
                    <strong> реально индексирует</strong>.
                </p>

                <p>
                    Google анализирует структуру, заголовки, текст, ссылки,
                    изображения и семантику HTML.
                </p>
            </div>

            {/* HEADINGS */}
            <h4 className="lang__h4">Заголовки: h1–h6 (КРИТИЧНО)</h4>

            <div className="lang__body">
                <p>
                    Заголовки формируют <strong>иерархию контента</strong> и
                    помогают поисковику понять, о чём страница.
                </p>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Тег</th>
                        <th>Назначение</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>h1</th>
                        <td>Главная тема страницы (1 раз)</td>
                        <td>
                            <pre className="lang__body">
                                {`<h1>Определение растений по фото</h1>`}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <th>h2</th>
                        <td>Основные разделы</td>
                        <td>
                            <pre className="lang__body">
                                {`<h2>Как работает PlantExplorer</h2>`}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <th>h3–h6</th>
                        <td>Подразделы</td>
                        <td>
                            <pre className="lang__body">
                                {`<h3>Загрузка изображения</h3>`}
                            </pre>
                        </td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                <strong>💡 Правила:</strong>
                <ul className="lang__ul">
                    <li className="lang__li">Один h1 на страницу</li>
                    <li className="lang__li">Без пропусков уровней</li>
                    <li className="lang__li">Ключевые слова — естественно</li>
                </ul>
            </div>

            {/* TEXT */}
            <h4 className="lang__h4">Текстовые теги: p, strong, em</h4>

            <div className="lang__body">
                <p>
                    Текст — главный источник SEO-сигналов. Поисковик анализирует
                    смысл, структуру и выделения.
                </p>
            </div>

            <pre className="lang__body">
                {`<p>
    PlantExplorer позволяет
    <strong>определять растения по фото</strong>
    с высокой точностью.
</p>`}
            </pre>

            <table>
                <thead>
                    <tr>
                        <th>Тег</th>
                        <th>SEO-роль</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>p</th>
                        <td>Основной текст контента</td>
                    </tr>
                    <tr>
                        <th>strong</th>
                        <td>Семантический акцент (важно для SEO)</td>
                    </tr>
                    <tr>
                        <th>em</th>
                        <td>Смысловое выделение</td>
                    </tr>
                </tbody>
            </table>

            {/* LINKS */}
            <h4 className="lang__h4">Ссылки: a (внутренние и внешние)</h4>

            <pre className="lang__body">
                {`<a href="/plants/rose">Описание розы</a>`}
            </pre>

            <table>
                <thead>
                    <tr>
                        <th>Атрибут</th>
                        <th>Значение</th>
                        <th>SEO-влияние</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>href</th>
                        <td>URL</td>
                        <td>Связывает страницы</td>
                    </tr>
                    <tr>
                        <th>anchor text</th>
                        <td>Текст ссылки</td>
                        <td>Передаёт смысл</td>
                    </tr>
                    <tr>
                        <th>rel="nofollow"</th>
                        <td>Не передаёт вес</td>
                        <td>Контроль ссылок</td>
                    </tr>
                </tbody>
            </table>

            <div className="lang__body">
                ❗ <strong>Плохо:</strong> «кликни здесь»
                <br />✅ <strong>Хорошо:</strong> «определение растений по фото»
            </div>

            {/* IMAGES */}
            <h4 className="lang__h4">Изображения: img и alt</h4>

            <pre className="lang__body">
                {`<img
    src="/rose.jpg"
    alt="Красная роза в саду"
/>`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>alt</strong>:
                </p>
                <ul className="lang__ul">
                    <li className="lang__li">используется в Google Images</li>
                    <li className="lang__li">важен для accessibility</li>
                    <li className="lang__li">описание, а не ключевой спам</li>
                </ul>
            </div>

            {/* LISTS */}
            <h4 className="lang__h4">Списки: ul / ol / li</h4>

            <pre className="lang__body">
                {`<ul>
    <li>Загрузка фото</li>
    <li>Анализ изображения</li>
    <li>Результат</li>
</ul>`}
            </pre>

            <div className="lang__body">
                Списки:
                <ul className="lang__ul">
                    <li className="lang__li">улучшают читаемость</li>
                    <li className="lang__li">попадают в featured snippets</li>
                </ul>
            </div>

            {/* SEMANTIC */}
            <h4 className="lang__h4">Семантические теги (ОЧЕНЬ ВАЖНО)</h4>

            <table>
                <thead>
                    <tr>
                        <th>Тег</th>
                        <th>Зачем</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>header</th>
                        <td>Верх страницы</td>
                        <td>
                            <pre className="lang__body">
                                {`<header>Навигация</header>`}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <th>main</th>
                        <td>Основной контент</td>
                        <td>
                            <pre className="lang__body">
                                {`<main>Контент страницы</main>`}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <th>section</th>
                        <td>Логические блоки</td>
                        <td>
                            <pre className="lang__body">
                                {`<section>Описание</section>`}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <th>article</th>
                        <td>Самостоятельный контент</td>
                        <td>
                            <pre className="lang__body">
                                {`<article>Статья</article>`}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <th>footer</th>
                        <td>Подвал</td>
                        <td>
                            <pre className="lang__body">
                                {`<footer>Контакты</footer>`}
                            </pre>
                        </td>
                    </tr>
                </tbody>
            </table>

            <h2 className="lang__subheader">&lt;section&gt; и заголовки</h2>

            <p>
                По правилам HTML5 и best practices для SEO и accessibility,
                каждый <code>&lt;section&gt;</code> должен иметь доступное имя —
                чаще всего это заголовок <code>h1–h6</code>.
            </p>

            <p>
                Если у секции нет заголовка — это повод использовать
                <code>&lt;div&gt;</code>, а не <code>&lt;section&gt;</code>.
            </p>

            <h3>❌ Неправильно</h3>

            <pre className="lang__body">
                {`<section>
    <p>Описание проекта PlantExplorer</p>
</section>`}
            </pre>

            <h3>✅ Правильно</h3>

            <pre className="lang__body">
                {`<section>
    <h2>О проекте PlantExplorer</h2>
    <p>Описание проекта PlantExplorer</p>
</section>`}
            </pre>

            <h3>Если заголовок не нужен визуально</h3>

            <pre className="lang__body">
                {`<section>
    <h2 class="visually-hidden">Основной контент</h2>
    <p>Контент секции</p>
</section>`}
            </pre>

            <h3>Таблица: требования к семантическим тегам</h3>

            <table>
                <thead>
                    <tr>
                        <th>Тег</th>
                        <th>Нужен заголовок</th>
                        <th>Комментарий</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>section</td>
                        <td>✅ Да</td>
                        <td>Обязателен h1–h6 или aria-label</td>
                    </tr>
                    <tr>
                        <td>article</td>
                        <td>✅ Да</td>
                        <td>Самостоятельный контент (статья, карточка)</td>
                    </tr>
                    <tr>
                        <td>main</td>
                        <td>❌ Нет</td>
                        <td>Может содержать h1, но не обязан</td>
                    </tr>
                    <tr>
                        <td>header</td>
                        <td>❌ Нет</td>
                        <td>Часто содержит заголовки, но не требует их</td>
                    </tr>
                    <tr>
                        <td>footer</td>
                        <td>❌ Нет</td>
                        <td>Обычно мета-информация</td>
                    </tr>
                    <tr>
                        <td>div</td>
                        <td>❌ Нет</td>
                        <td>Используется для layout и стилей</td>
                    </tr>
                </tbody>
            </table>

            <p className="cheatsheet__note">
                💡 Если у блока нет заголовка — это не <code>section</code>.
            </p>

            <div className="lang__body">
                <strong>💡 Итог:</strong> SEO в &lt;body&gt; — это структура,
                смысл и доступность, а не хаотичный div-спам.
            </div>
        </>
    );
}
