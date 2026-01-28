export default function NarrowingTS() {
    return (
        <>
            <h3 className="lang__subheader" id="narrowing">
                Narrowing / Type Guards (Сужение типов)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Narrowing</strong> — это процесс, когда TypeScript
                    уточняет (сужает) тип переменной в определённом блоке кода.
                    Это особенно важно для
                    <strong>union types</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Простое сужение через typeof</h4>

            <pre className="lang__body">
                {`function printValue(value: string | number) {
    if (typeof value === "string") {
        console.log("String:", value.toUpperCase());
    } else {
        console.log("Number:", value.toFixed(2));
    }
}`}
            </pre>

            <h4 className="lang__h4">Сужение через instanceof</h4>

            <pre className="lang__body">
                {`class User {
    name: string;
    constructor(name: string) { this.name = name; }
}

class Admin extends User {
    role: string;
    constructor(name: string, role: string) {
        super(name);
        this.role = role;
    }
}

function printUser(u: User) {
    if (u instanceof Admin) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}
            </pre>

            <h4 className="lang__h4">
                Сужение через проверку наличия свойства (in)
            </h4>

            <pre className="lang__body">
                {`interface User { name: string }
interface Admin { name: string; role: string }

function print(u: User | Admin) {
    if ("role" in u) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}
            </pre>

            <h4 className="lang__h4">Сужение через литеральные типы</h4>

            <pre className="lang__body">
                {`type Status = "loading" | "success" | "error";

function handleStatus(s: Status) {
    if (s === "loading") {
        console.log("Loading...");
    } else if (s === "success") {
        console.log("Success!");
    } else {
        console.log("Error!");
    }
}`}
            </pre>

            <h4 className="lang__h4">Пользовательские type guards</h4>

            <pre className="lang__body">
                {`interface User { name: string }
interface Admin { name: string; role: string }

function isAdmin(u: User | Admin): u is Admin {
    return (u as Admin).role !== undefined;
}

function print(u: User | Admin) {
    if (isAdmin(u)) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}
            </pre>

            <h4 className="lang__h4">Narrowing через условие truthy/falsy</h4>

            <pre className="lang__body">
                {`function greet(name: string | null) {
    if (name) {
        console.log("Hello", name);
    } else {
        console.log("Hello, guest");
    }
}`}
            </pre>

            <h4 className="lang__h4">Narrowing через switch</h4>

            <pre className="lang__body">
                {`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.size ** 2;
    }
}`}
            </pre>

            <h4 className="lang__h4">Преимущества Narrowing</h4>

            <ul className="lang__ul">
                <li className="lang__li">Безопасная работа с union types</li>
                <li className="lang__li">
                    Минимизация ошибок доступа к свойствам
                </li>
                <li className="lang__li">Чистый и читаемый код</li>
                <li className="lang__li">
                    Позволяет писать кастомные type guards
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Всегда уточняй тип переменной перед
                обращением к свойствам или вызовом методов, особенно для union
                типов.
            </div>
        </>
    );
}
