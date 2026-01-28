export default function ReactPatternsReact() {
    return (
        <div className="lang__section" id="react-patterns">
            <h2 className="lang__header">React Patterns</h2>

            <p className="lang__body">
                В React существуют общие **паттерны разработки**, которые
                помогают писать чистый, повторно используемый и масштабируемый
                код.
            </p>

            <h3 className="lang__subheader">
                1. Container / Presentational Components
            </h3>
            <p className="lang__body">Разделение компонентов на:</p>
            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>Container</strong> — отвечает за логику и состояние.
                </li>
                <li className="lang__li">
                    <strong>Presentational</strong> — отвечает только за
                    отображение UI.
                </li>
            </ul>

            <pre className="lang__body">
                {`// Presentational
function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

// Container
function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <p>{count}</p>
      <Button label="Increment" onClick={() => setCount(count + 1)} />
    </div>
  );
}`}
            </pre>

            <h3 className="lang__subheader">2. Compound Components</h3>
            <p className="lang__body">
                Позволяют компонентам работать вместе через общий контекст.
            </p>

            <pre className="lang__body">
                {`function Tabs({ children }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  return React.Children.map(children, (child, index) =>
    React.cloneElement(child, { isActive: index === activeIndex, onSelect: () => setActiveIndex(index) })
  );
}

function Tab({ isActive, onSelect, children }) {
  return <button style={{ fontWeight: isActive ? 'bold' : 'normal' }} onClick={onSelect}>{children}</button>;
}

// Использование
<Tabs>
  <Tab>Tab 1</Tab>
  <Tab>Tab 2</Tab>
</Tabs>`}
            </pre>

            <h3 className="lang__subheader">3. Render Props</h3>
            <p className="lang__body">
                Компонент принимает функцию как пропс и рендерит её, передавая
                данные.
            </p>

            <pre className="lang__body">
                {`function MouseTracker({ render }) {
  const [x, setX] = React.useState(0);
  const [y, setY] = React.useState(0);

  React.useEffect(() => {
    const handleMouseMove = e => {
      setX(e.clientX);
      setY(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return render({ x, y });
}

// Использование
<MouseTracker render={({ x, y }) => <p>Mouse at ({x}, {y})</p>} />`}
            </pre>

            <h3 className="lang__subheader">
                4. Higher-Order Components (HOC)
            </h3>
            <p className="lang__body">
                Функция, которая принимает компонент и возвращает новый с
                расширенной функциональностью.
            </p>

            <pre className="lang__body">
                {`function withLogger(WrappedComponent) {
  return function(props) {
    console.log('Props:', props);
    return <WrappedComponent {...props} />;
  };
}

// Использование
const LoggedButton = withLogger(Button);`}
            </pre>

            <h3 className="lang__subheader">5. Custom Hooks</h3>
            <p className="lang__body">
                Позволяют вынести повторяемую логику в отдельные функции.
            </p>

            <pre className="lang__body">
                {`function useCounter(initialValue = 0) {
  const [count, setCount] = React.useState(initialValue);
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  return { count, increment, decrement };
}

// Использование
function Counter() {
  const { count, increment, decrement } = useCounter();
  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}`}
            </pre>

            <p className="lang__body">
                Эти паттерны помогают делать код **чистым, модульным и легко
                поддерживаемым**.
            </p>
        </div>
    );
}
