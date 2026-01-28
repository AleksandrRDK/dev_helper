export default function IntroReact() {
    return (
        <>
            <h3 className="lang__subheader" id="intro">
                Основы React
            </h3>

            <div className="lang__body">
                <strong>React</strong> — это JavaScript-библиотека для создания
                пользовательских интерфейсов, основанная на{' '}
                <strong>компонентном подходе</strong>. Интерфейс описывается как
                функция от состояния.
            </div>

            <h4 className="lang__h4">Ключевые идеи</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Компоненты — независимые и переиспользуемые части UI
                </li>
                <li className="lang__li">
                    Декларативный подход (что показать, а не как)
                </li>
                <li className="lang__li">Однонаправленный поток данных</li>
                <li className="lang__li">UI = f(state)</li>
            </ul>

            <h4 className="lang__h4">SPA (Single Page Application)</h4>

            <div className="lang__body">
                React чаще всего используется для создания <strong>SPA</strong>{' '}
                — приложений, где загрузка страницы происходит один раз, а
                дальнейшая навигация выполняется без перезагрузки браузера.
            </div>

            <h4 className="lang__h4">Virtual DOM</h4>

            <div className="lang__body">
                <strong>Virtual DOM</strong> — это легковесная копия реального
                DOM, которая хранится в памяти.
                <br />
                <br />
                При изменении состояния React:
                <ul className="lang__ul">
                    <li className="lang__li">
                        создаёт новое Virtual DOM-дерево
                    </li>
                    <li className="lang__li">
                        сравнивает его с предыдущим (diffing)
                    </li>
                    <li className="lang__li">
                        обновляет только изменённые части реального DOM
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">Почему React быстрый</h4>

            <ul className="lang__ul">
                <li className="lang__li">Минимальные обновления DOM</li>
                <li className="lang__li">Эффективный алгоритм сравнения</li>
                <li className="lang__li">
                    Пакетирование обновлений (batching)
                </li>
            </ul>

            <h4 className="lang__h4">React ≠ Framework</h4>

            <div className="lang__body">
                React — это <strong>библиотека</strong>, а не фреймворк.
                <br />
                Он отвечает только за UI.
                <br />
                <br />
                Для полноценного приложения обычно используют:
                <ul className="lang__ul">
                    <li className="lang__li">React Router — маршрутизация</li>
                    <li className="lang__li">Redux / Zustand — состояние</li>
                    <li className="lang__li">Axios / Fetch — запросы</li>
                </ul>
            </div>
        </>
    );
}
