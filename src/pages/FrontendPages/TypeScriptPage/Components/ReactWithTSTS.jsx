export default function ReactWithTSTS() {
    return (
        <>
            <h3 className="lang__subheader" id="react-with-ts">
                React + TypeScript (Типизация React)
            </h3>

            <div className="lang__body">
                <p>
                    Использование TypeScript в React позволяет строго
                    типизировать:
                </p>
                <ul className="lang__ul">
                    <li className="lang__li">Props компонентов</li>
                    <li className="lang__li">State через useState</li>
                    <li className="lang__li">Контекст (Context)</li>
                    <li className="lang__li">Refs</li>
                    <li className="lang__li">События (Events)</li>
                </ul>
            </div>

            <h4 className="lang__h4">Типизация Props</h4>

            <pre className="lang__body">
                {`interface ButtonProps {
    label: string;
    onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
    return <button onClick={onClick}>{label}</button>;
};`}
            </pre>

            <h4 className="lang__h4">useState с типами</h4>

            <pre className="lang__body">
                {`const [count, setCount] = React.useState<number>(0);

// TypeScript проверяет, что setCount принимает только number
setCount(5);    // ✅
setCount("5");  // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">useRef с типами</h4>

            <pre className="lang__body">
                {`const inputRef = React.useRef<HTMLInputElement>(null);

React.useEffect(() => {
    if (inputRef.current) {
        inputRef.current.focus(); // ✅ inputRef корректно типизирован
    }
}, []);`}
            </pre>

            <h4 className="lang__h4">Типизация событий</h4>

            <pre className="lang__body">
                {`const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
};

<input type="text" onChange={handleChange} />`}
            </pre>

            <h4 className="lang__h4">Типизация Context</h4>

            <pre className="lang__body">
                {`interface AuthContextType {
    user: string | null;
    login: (name: string) => void;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};`}
            </pre>

            <h4 className="lang__h4">Типизация Children</h4>

            <pre className="lang__body">
                {`interface CardProps {
    children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children }) => {
    return <div className="card">{children}</div>;
};`}
            </pre>

            <h4 className="lang__h4">Преимущества TypeScript в React</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Автодополнение и проверка типов для props, state и событий
                </li>
                <li className="lang__li">
                    Снижение ошибок на этапе компиляции
                </li>
                <li className="lang__li">
                    Повышает читаемость и поддержку кода
                </li>
                <li className="lang__li">
                    Позволяет создавать безопасные и масштабируемые компоненты
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Всегда типизируйте props, state и
                события в компонентах React, особенно при работе с большими
                проектами.
            </div>
        </>
    );
}
