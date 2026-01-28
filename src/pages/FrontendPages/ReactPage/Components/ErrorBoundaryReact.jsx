import React from 'react';

export default function ErrorBoundaryReact() {
    return (
        <div className="lang__section" id="error-boundary">
            <h2 className="lang__header">Error Boundaries</h2>
            <p className="lang__body">
                В React **Error Boundary** — это компонент, который ловит ошибки
                JavaScript в дочерних компонентах, логирует их и отображает
                запасной UI вместо сломавшегося компонента.
            </p>

            <h3 className="lang__subheader">Когда использовать</h3>
            <ul className="lang__ul">
                <li className="lang__li">
                    Ловить ошибки в рендере, методах жизненного цикла и
                    конструкторах дочерних компонентов.
                </li>
                <li className="lang__li">
                    Предотвращать падение всего приложения при ошибке одного
                    компонента.
                </li>
            </ul>

            <h3 className="lang__subheader">Важно</h3>
            <ul className="lang__ul">
                <li className="lang__li">
                    Error Boundaries **не ловят** ошибки внутри событий,
                    асинхронного кода, setTimeout или серверного рендера.
                </li>
                <li className="lang__li">
                    Используются только классовые компоненты.
                </li>
            </ul>

            <h3 className="lang__subheader">Пример реализации</h3>
            <pre className="lang__body">
                {`import React, { Component } from 'react';

class MyErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Обновляем состояние, чтобы показать запасной UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Можно логировать ошибку на сервер
    console.error('Caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Что-то пошло не так.</h2>;
    }

    return this.props.children;
  }
}

export default MyErrorBoundary;`}
            </pre>

            <h3 className="lang__subheader">Использование</h3>
            <pre className="lang__body">
                {`<MyErrorBoundary>
  <SomeComponent />
</MyErrorBoundary>`}
            </pre>

            <h3 className="lang__subheader">
                Пример с несколькими Error Boundaries
            </h3>
            <p className="lang__body">
                Можно оборачивать разные части приложения в отдельные Error
                Boundaries, чтобы ошибки не влияли на другие разделы.
            </p>

            <pre className="lang__body">
                {`<MyErrorBoundary>
  <Header />
</MyErrorBoundary>
<AnotherErrorBoundary>
  <Content />
</AnotherErrorBoundary>`}
            </pre>
        </div>
    );
}
