export default function ConditionalTypesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="conditional-types">
                Conditional Types (Условные типы)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Conditional Types</strong> позволяют выбирать один
                    тип или другой в зависимости от условия. Синтаксис:
                </p>
            </div>

            <pre className="lang__body">{`T extends U ? X : Y`}</pre>

            <div className="lang__body">
                <p>
                    Если <strong>T</strong> является подтипом <strong>U</strong>
                    , возвращается <strong>X</strong>, иначе <strong>Y</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Простой пример</h4>

            <pre className="lang__body">
                {`type CheckString<T> = T extends string ? "yes" : "no";

type A = CheckString<string>; // "yes"
type B = CheckString<number>; // "no"`}
            </pre>

            <h4 className="lang__h4">Использование с Generic</h4>

            <pre className="lang__body">
                {`function process<T>(value: T): T extends string ? string : number {
    return (typeof value === "string" ? value.toUpperCase() : 0) as any;
}

const str = process("hello"); // string
const num = process(123);     // number`}
            </pre>

            <h4 className="lang__h4">Conditional Types + keyof</h4>

            <pre className="lang__body">
                {`type User = { id: number; name: string; active: boolean };

type StringKeys<T> = {
    [K in keyof T]: T[K] extends string ? K : never
}[keyof T];

type UserStringKeys = StringKeys<User>; // "name"`}
            </pre>

            <h4 className="lang__h4">
                Exclude / Extract через Conditional Types
            </h4>

            <pre className="lang__body">
                {`type Status = "loading" | "success" | "error";

// Exclude реализован как условный тип
type NonErrorStatus = Exclude<Status, "error">; // "loading" | "success"

// Extract реализован как условный тип
type ErrorStatus = Extract<Status, "error" | "loading">; // "loading" | "error"`}
            </pre>

            <h4 className="lang__h4">
                Conditional Types с Generic и массивами
            </h4>

            <pre className="lang__body">
                {`type ElementType<T> = T extends (infer U)[] ? U : T;

type A = ElementType<number[]>; // number
type B = ElementType<string>;   // string`}
            </pre>

            <h4 className="lang__h4">Distributive Conditional Types</h4>

            <pre className="lang__body">
                {`type ToArray<T> = T extends any ? T[] : never;

type A = ToArray<string | number>; // string[] | number[]`}
            </pre>

            <h4 className="lang__h4">Преимущества Conditional Types</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяют строить сложные типы на основе условий
                </li>
                <li className="lang__li">
                    Основа для большинства Utility Types TypeScript
                </li>
                <li className="lang__li">
                    Позволяют безопасно работать с Generics и union types
                </li>
                <li className="lang__li">
                    Снижают дублирование и повышают читаемость кода
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Conditional Types идеально подходят
                для создания универсальных и безопасных типов, особенно в
                библиотеках, API и Generic-функциях.
            </div>
        </>
    );
}
