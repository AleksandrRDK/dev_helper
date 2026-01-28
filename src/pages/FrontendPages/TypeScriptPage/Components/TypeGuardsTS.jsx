export default function TypeGuardsTS() {
    return (
        <>
            <h3 className="lang__subheader" id="type-guards">
                Type Guards (Проверка типов)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Type Guards</strong> — это конструкции и функции,
                    которые помогают TypeScript точно определить тип переменной
                    в блоке кода. Они позволяют безопасно работать с union types
                    и сложными объектами.
                </p>
            </div>

            <h4 className="lang__h4">Проверка через typeof</h4>

            <pre className="lang__body">
                {`function print(value: string | number) {
    if (typeof value === "string") {
        console.log("String:", value.toUpperCase());
    } else {
        console.log("Number:", value.toFixed(2));
    }
}`}
            </pre>

            <h4 className="lang__h4">Проверка через instanceof</h4>

            <pre className="lang__body">
                {`class User { name: string = ""; }
class Admin extends User { role: string = ""; }

function check(u: User | Admin) {
    if (u instanceof Admin) {
        console.log(u.role);
    } else {
        console.log(u.name);
    }
}`}
            </pre>

            <h4 className="lang__h4">Проверка через "in"</h4>

            <pre className="lang__body">
                {`interface User { name: string }
interface Admin { name: string; role: string }

function check(u: User | Admin) {
    if ("role" in u) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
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

function check(u: User | Admin) {
    if (isAdmin(u)) {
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

            <h4 className="lang__h4">Сужение через null / undefined</h4>

            <pre className="lang__body">
                {`function greet(name: string | null) {
    if (name != null) {
        console.log("Hello", name);
    } else {
        console.log("Hello, guest");
    }
}`}
            </pre>

            <h4 className="lang__h4">Сужение через массивы / объекты</h4>

            <pre className="lang__body">
                {`function process(input: string | string[]) {
    if (Array.isArray(input)) {
        console.log("Array length:", input.length);
    } else {
        console.log("String length:", input.length);
    }
}`}
            </pre>

            <h4 className="lang__h4">Преимущества Type Guards</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяют безопасно работать с union types
                </li>
                <li className="lang__li">
                    Устраняют ошибки доступа к свойствам
                </li>
                <li className="lang__li">
                    Дают гибкость для кастомных проверок
                </li>
                <li className="lang__li">
                    Используются в функциях, классах, React props и API
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используй встроенные проверки
                (typeof, instanceof, in) для простых случаев и пользовательские
                type guards для сложных объектов и union типов.
            </div>
        </>
    );
}
