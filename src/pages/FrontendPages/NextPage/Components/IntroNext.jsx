export default function IntroNext() {
    return (
        <>
            <h3 className="lang__subheader" id="intro">
                Введение в Next.js
            </h3>

            <p className="lang__body">
                Next.js — это фреймворк поверх React, который добавляет
                серверный рендеринг, статическую генерацию страниц,
                маршрутизацию, API-роуты и оптимизацию производительности "из
                коробки".
            </p>

            <p className="lang__body">
                Основное отличие Next.js от обычного React:
            </p>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>React:</strong> библиотека для построения UI. Нужно
                    самому настраивать роутинг, сборку, SSR или SSG.
                </li>
                <li className="lang__li">
                    <strong>Next.js:</strong> фреймворк, который готов сразу для
                    production: маршрутизация по файлам, серверная генерация,
                    оптимизация изображений, API-роуты.
                </li>
            </ul>

            <h4 className="lang__h4">Когда использовать Next.js</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Проекты, где важен SEO (страницы рендерятся на сервере).
                </li>
                <li className="lang__li">
                    Сайты с динамическим контентом и API (например, блоги,
                    маркетплейсы).
                </li>
                <li className="lang__li">
                    Проекты с высокой производительностью и быстрым
                    Time-to-Interactive.
                </li>
            </ul>

            <h4 className="lang__h4">Структура проекта Next.js</h4>
            <pre className="lang__body">{`my-app/
├─ pages/          # Страницы приложения, каждая .js/.jsx файл = маршрут
│  ├─ index.js     # Главная страница (/)
│  ├─ about.js     # Пример страницы (/about)
│  └─ api/         # API роуты (/api/...)
├─ public/         # Статические файлы (картинки, favicon)
├─ styles/         # CSS / Sass стили
├─ components/     # Компоненты React
├─ node_modules/
├─ package.json
└─ next.config.js  # Настройки Next.js`}</pre>

            <p className="lang__body">
                Основная идея: файлы в папке <strong>pages</strong>{' '}
                автоматически становятся маршрутами. Например,{' '}
                <strong>pages/about.js</strong> доступна по адресу{' '}
                <code>/about</code>.
            </p>
            <p className="lang__body">
                Мы выбираем Next.js, потому что он делает React-приложение
                полноценным веб-сайтом: есть автоматическая маршрутизация,
                рендеринг на сервере или генерация статических страниц для
                скорости и SEO, встроенные API роуты и готовые оптимизации. То
                есть вместо того, чтобы самому настраивать всё это в React,
                Next.js даёт “готовый каркас” и ускоряет разработку.
            </p>
        </>
    );
}
