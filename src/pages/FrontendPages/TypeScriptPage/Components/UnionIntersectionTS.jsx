export default function UnionIntersectionTS() {
    return (
        <>
            <h3 className="lang__subheader" id="union-intersection">
                Union и Intersection типы
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Union</strong> и <strong>Intersection</strong> — это
                    базовые инструменты TypeScript для работы с несколькими
                    типами одновременно.
                </p>
            </div>

            <h4 className="lang__h4">Union типы ( | )</h4>

            <div className="lang__body">
                <p>
                    <strong>Union тип</strong> означает, что значение может быть
                    <strong> одним из нескольких типов</strong>.
                </p>
            </div>

            <pre className="lang__body">
                {`let id: number | string;

id = 10;      // ✅
id = "10";    // ✅
id = true;    // ❌`}
            </pre>

            <div className="lang__body">
                <p>Union часто используется для:</p>
            </div>

            <ul className="lang__ul">
                <li className="lang__li">альтернативных типов значений</li>
                <li className="lang__li">API-ответов</li>
                <li className="lang__li">необязательных параметров</li>
            </ul>

            <h4 className="lang__h4">Union и литеральные типы</h4>

            <pre className="lang__body">
                {`type Status = "loading" | "success" | "error";

let state: Status;

state = "loading"; // ✅
state = "done";    // ❌`}
            </pre>

            <div className="lang__body">
                <p>
                    Это один из самых популярных паттернов в TypeScript и React.
                </p>
            </div>

            <h4 className="lang__h4">Проблема Union без проверки</h4>

            <pre className="lang__body">
                {`function printId(id: number | string) {
    // id.toUpperCase(); ❌
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Когда используется union, TypeScript разрешает обращаться
                    <strong> только к общим свойствам</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Сужение Union (Narrowing)</h4>

            <pre className="lang__body">
                {`function printId(id: number | string) {
    if (typeof id === "string") {
        id.toUpperCase(); // string
    } else {
        id.toFixed();     // number
    }
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Для работы с union типами почти всегда используется
                    <strong> сужение типов</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Intersection типы ( & )</h4>

            <div className="lang__body">
                <p>
                    <strong>Intersection</strong> объединяет несколько типов в{' '}
                    <strong>один</strong>. Объект должен содержать{' '}
                    <strong>все свойства</strong>
                    пересекаемых типов.
                </p>
            </div>

            <pre className="lang__body">
                {`type User = {
    id: number;
    name: string;
};

type Admin = {
    role: "admin";
};

type AdminUser = User & Admin;

const admin: AdminUser = {
    id: 1,
    name: "Alex",
    role: "admin",
};`}
            </pre>

            <h4 className="lang__h4">Когда использовать Intersection</h4>

            <ul className="lang__ul">
                <li className="lang__li">расширение существующих типов</li>
                <li className="lang__li">комбинация моделей данных</li>
                <li className="lang__li">props компонентов в React</li>
            </ul>

            <h4 className="lang__h4">Union vs Intersection</h4>

            <pre className="lang__body">
                {`// Union — ИЛИ
type A = { a: number };
type B = { b: string };

type Union = A | B;

// Intersection — И
type Intersection = A & B;`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>Union</strong> — значение может быть
                    <em>одним из</em> типов.
                    <br />
                    <strong>Intersection</strong> — значение должно
                    <em>содержать всё сразу</em>.
                </p>
            </div>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Использовать union без narrowing</li>
                <li className="lang__li">Путать union и intersection</li>
                <li className="lang__li">Слишком большие union типы</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Union — для вариантов, Intersection —
                для расширения и композиции.
            </div>
        </>
    );
}
