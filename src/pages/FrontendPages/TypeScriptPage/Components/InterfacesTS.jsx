export default function InterfacesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="interfaces">
                Interfaces (Интерфейсы)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Interface</strong> — это способ описания структуры
                    объекта в TypeScript. Он определяет, какие свойства и методы
                    объект
                    <strong>обязан иметь</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Объявление интерфейса</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    isOnline: boolean;
}`}
            </pre>

            <pre className="lang__body">
                {`const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}
            </pre>

            <h4 className="lang__h4">Необязательные свойства</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age?: number;
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Свойство с <strong>?</strong> может отсутствовать, но если
                    присутствует — должно соответствовать типу.
                </p>
            </div>

            <h4 className="lang__h4">Readonly свойства</h4>

            <pre className="lang__body">
                {`interface User {
    readonly id: number;
    name: string;
}`}
            </pre>

            <pre className="lang__body">{`user.id = 2; // ❌ ошибка`}</pre>

            <h4 className="lang__h4">Методы в интерфейсе</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    greet(): string;
}`}
            </pre>

            <pre className="lang__body">
                {`const user: User = {
    id: 1,
    name: "Alex",
    greet() {
        return "Hello!";
    },
};`}
            </pre>

            <h4 className="lang__h4">Расширение интерфейсов (extends)</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
}

interface Admin extends User {
    role: "admin";
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Интерфейсы отлично подходят для
                    <strong>наследования и расширения</strong>.
                </p>
            </div>

            <h4 className="lang__h4">
                Объединение интерфейсов (Declaration Merging)
            </h4>

            <pre className="lang__body">
                {`interface User {
    name: string;
}

interface User {
    age: number;
}

// User = { name: string; age: number }`}
            </pre>

            <div className="lang__body">
                <p>
                    Это уникальная особенность интерфейсов —
                    <strong>автоматическое объединение</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Интерфейсы и классы</h4>

            <pre className="lang__body">
                {`interface Person {
    name: string;
    greet(): void;
}

class User implements Person {
    constructor(public name: string) {}

    greet() {
        console.log("Hello");
    }
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Классы могут <strong>реализовывать интерфейсы</strong>,
                    гарантируя соблюдение контракта.
                </p>
            </div>

            <h4 className="lang__h4">Interface vs Type</h4>

            <ul className="lang__ul">
                <li className="lang__li">Interface можно расширять</li>
                <li className="lang__li">Interface поддерживает merging</li>
                <li className="lang__li">
                    Type поддерживает union и intersection
                </li>
                <li className="lang__li">Type мощнее для сложных типов</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используй <strong>interface</strong>
                для описания объектов и публичных API, а <strong>type</strong> —
                для сложных и составных типов.
            </div>
        </>
    );
}
