import React from 'react';

export default function StrictModeReact() {
    return (
        <div className="lang__section" id="strict-mode">
            <h2 className="lang__header">React Strict Mode</h2>

            <p className="lang__body">
                <strong>StrictMode</strong> — это инструмент для разработки в
                React. Он помогает находить потенциальные проблемы,
                предупреждает о небезопасных методах жизненного цикла,
                устаревших API и выявляет неожиданные побочные эффекты.
            </p>

            <h3 className="lang__subheader">Когда использовать</h3>
            <ul className="lang__ul">
                <li className="lang__li">
                    Разработка нового кода для выявления проблем на ранних
                    стадиях.
                </li>
                <li className="lang__li">
                    Проверка использования небезопасных методов жизненного
                    цикла.
                </li>
                <li className="lang__li">
                    Отладка компонентов с побочными эффектами (например, в
                    useEffect).
                </li>
            </ul>

            <h3 className="lang__subheader">Важно знать</h3>
            <ul className="lang__ul">
                <li className="lang__li">
                    Работает только в <strong>development mode</strong>, не
                    влияет на production.
                </li>
                <li className="lang__li">
                    Некоторые функции могут выполняться дважды в Strict Mode для
                    обнаружения побочных эффектов.
                </li>
                <li className="lang__li">
                    Не рендерит UI по-другому — это только проверка и
                    предупреждения.
                </li>
            </ul>

            <h3 className="lang__subheader">Пример использования</h3>
            <pre className="lang__body">
                {`import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`}
            </pre>

            <h3 className="lang__subheader">Что проверяет StrictMode</h3>
            <ul className="lang__ul">
                <li className="lang__li">
                    Использование устаревших методов жизненного цикла (например,
                    componentWillMount).
                </li>
                <li className="lang__li">
                    Наличие побочных эффектов в рендере компонентов.
                </li>
                <li className="lang__li">
                    Некорректные ключи при рендере списков.
                </li>
                <li className="lang__li">
                    Дублирование вызовов методов для проверки чистоты функций.
                </li>
            </ul>

            <h3 className="lang__subheader">Пример с компонентом</h3>
            <pre className="lang__body">
                {`function Example() {
  React.useEffect(() => {
    console.log('Mounted');
    return () => {
      console.log('Unmounted');
    };
  }, []);

  return <div>Hello StrictMode!</div>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Example />
  </React.StrictMode>
);`}
            </pre>

            <p className="lang__body">
                В этом примере в режиме StrictMode React дважды вызовет эффекты
                для проверки корректного очищения.
            </p>
        </div>
    );
}
