export default function WebVitalsSeo() {
    return (
        <>
            <h4 className="lang__h4">
                Core Web Vitals — показатели производительности
            </h4>

            <pre className="lang__body">
                {`// Core Web Vitals — реальные метрики пользовательского опыта
// учитываются Google при ранжировании`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>Core Web Vitals</strong> — это набор метрик от
                    Google, которые оценивают{' '}
                    <strong>реальный пользовательский опыт</strong>: скорость
                    загрузки, интерактивность и визуальную стабильность.
                </p>

                <p>
                    Они <strong>являются SEO-фактором</strong> и влияют на
                    позиции сайта в Google.
                </p>
            </div>

            <h4 className="lang__h4">Основные метрики Core Web Vitals</h4>

            <table>
                <thead>
                    <tr>
                        <th>Метрика</th>
                        <th>Что измеряет</th>
                        <th>Хорошо</th>
                        <th>Плохо</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>LCP</th>
                        <td>Время загрузки основного контента</td>
                        <td>≤ 2.5 сек</td>
                        <td>&gt; 4 сек</td>
                    </tr>
                    <tr>
                        <th>INP</th>
                        <td>Задержка реакции на действия</td>
                        <td>≤ 200 мс</td>
                        <td>&gt; 500 мс</td>
                    </tr>
                    <tr>
                        <th>CLS</th>
                        <td>Визуальные сдвиги контента</td>
                        <td>≤ 0.1</td>
                        <td>&gt; 0.25</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">LCP — Largest Contentful Paint</h4>

            <div className="lang__body">
                <p>
                    <strong>LCP</strong> показывает, когда загрузился
                    <strong>основной видимый элемент</strong> страницы:
                    изображение, заголовок или блок.
                </p>

                <p>Чаще всего LCP — это:</p>

                <ul className="lang__ul">
                    <li className="lang__li">hero-изображение</li>
                    <li className="lang__li">h1</li>
                    <li className="lang__li">крупный баннер</li>
                </ul>
            </div>

            <pre className="lang__body">
                {`<!-- Улучшение LCP -->
<link rel="preload" as="image" href="/hero.webp" />
<img src="/hero.webp" width="1200" height="600" />`}
            </pre>

            <h4 className="lang__h4">INP — Interaction to Next Paint</h4>

            <div className="lang__body">
                <p>
                    <strong>INP</strong> показывает, насколько быстро страница
                    реагирует на действия пользователя: клик, ввод, свайп.
                </p>

                <p>
                    INP заменил <strong>FID</strong> как основную метрику
                    интерактивности.
                </p>
            </div>

            <pre className="lang__body">
                {`// Плохо: тяжёлый обработчик
button.onclick = () => {
    heavyCalculation();
};

// Хорошо: разбивка задач
button.onclick = () => {
    requestIdleCallback(() => heavyCalculation());
};`}
            </pre>

            <h4 className="lang__h4">CLS — Cumulative Layout Shift</h4>

            <div className="lang__body">
                <p>
                    <strong>CLS</strong> измеряет, насколько сильно контент
                    "прыгает" во время загрузки страницы.
                </p>
            </div>

            <pre className="lang__body">
                {`<!-- Плохо -->
<img src="/image.jpg" />

<!-- Хорошо -->
<img src="/image.jpg" width="600" height="400" />`}
            </pre>

            <h4 className="lang__h4">Core Web Vitals и SEO</h4>

            <table>
                <thead>
                    <tr>
                        <th>Фактор</th>
                        <th>Влияет на SEO</th>
                        <th>Комментарий</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>Core Web Vitals</th>
                        <td>✅ Да</td>
                        <td>Сигнал ранжирования Google</td>
                    </tr>
                    <tr>
                        <th>Page Speed</th>
                        <td>⚠ Частично</td>
                        <td>Влияет через CWV</td>
                    </tr>
                    <tr>
                        <th>UX</th>
                        <td>⚠ Косвенно</td>
                        <td>Через поведенческие факторы</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Как измерять Core Web Vitals</h4>

            <div className="lang__body">
                <ul className="lang__ul">
                    <li className="lang__li">Google Search Console</li>
                    <li className="lang__li">
                        PageSpeed Insights --- его лучше всего наверное
                    </li>
                    <li className="lang__li">Chrome DevTools</li>
                    <li className="lang__li">Lighthouse</li>
                </ul>
            </div>

            <div className="lang__body">
                <strong>💡 Совет:</strong>
                Web Vitals измеряются по <strong>реальным пользователям</strong>
                , а не только по лабораторным тестам.
            </div>
        </>
    );
}
