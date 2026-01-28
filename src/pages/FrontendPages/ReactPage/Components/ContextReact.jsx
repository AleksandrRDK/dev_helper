export default function ContextReact() {
    return (
        <>
            <h3 className="lang__subheader" id="context">
                Context
            </h3>

            <div className="lang__body">
                <strong>Context</strong> позволяет передавать данные через
                дерево компонентов без необходимости пробрасывать props на
                каждом уровне (no props drilling).
            </div>

            <h4 className="lang__h4">Создание Context</h4>

            <pre className="lang__body">{`import { createContext } from 'react';

const ThemeContext = createContext('light'); // 'light' — значение по умолчанию
`}</pre>

            <h4 className="lang__h4">Provider</h4>

            <div className="lang__body">
                <strong>Provider</strong> оборачивает компоненты и предоставляет
                значение контекста.
            </div>

            <pre className="lang__body">{`function App() {
    const [theme, setTheme] = useState('light');

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <Toolbar />
        </ThemeContext.Provider>
    );
}`}</pre>

            <h4 className="lang__h4">useContext</h4>

            <div className="lang__body">
                <strong>useContext</strong> позволяет получить значение
                контекста внутри компонента.
            </div>

            <pre className="lang__body">{`function Toolbar() {
    const { theme, setTheme } = useContext(ThemeContext);

    return (
        <div>
            <p>Current theme: {theme}</p>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                Toggle Theme
            </button>
        </div>
    );
}`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Забыть обернуть компонент в Provider → значение по умолчанию
                    используется
                </li>
                <li className="lang__li">
                    Создавать новый контекст каждый рендер → теряется подписка
                </li>
                <li className="lang__li">
                    Передавать слишком часто меняющиеся объекты → лишние
                    перерендеры
                </li>
            </ul>

            <h4 className="lang__h4">Советы для собеса</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Используй Context для глобального состояния или темы
                </li>
                <li className="lang__li">
                    Не злоупотребляй Context для всего подряд
                </li>
                <li className="lang__li">
                    Для сложного состояния лучше комбинировать с useReducer
                </li>
            </ul>
        </>
    );
}
