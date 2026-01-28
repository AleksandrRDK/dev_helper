export default function KeyofTS() {
    return (
        <>
            <h3 className="lang__subheader" id="keyof">
                keyof (Ключи объекта как тип)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>keyof</strong> — оператор TypeScript, который
                    возвращает union всех ключей объекта как литеральные типы.
                    Очень полезен для безопасного доступа к свойствам объектов.
                </p>
            </div>

            <h4 className="lang__h4">Простой пример</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age: number;
}

type UserKeys = keyof User;
// "id" | "name" | "age"`}
            </pre>

            <h4 className="lang__h4">Использование keyof с Generic</h4>

            <pre className="lang__body">
                {`function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user = { id: 1, name: "Alex", age: 25 };

const name = getProp(user, "name"); // тип string
const age = getProp(user, "age");   // тип number
// const error = getProp(user, "role"); // ❌ ошибка: "role" нет в ключах User`}
            </pre>

            <h4 className="lang__h4">Keyof с union типов объектов</h4>

            <pre className="lang__body">
                {`type A = { id: number; name: string };
type B = { age: number; name: string };

type Keys = keyof A | keyof B;
// "id" | "name" | "age"`}
            </pre>

            <h4 className="lang__h4">Keyof с keyof typeof</h4>

            <pre className="lang__body">
                {`const ROLES = {
    ADMIN: "admin",
    USER: "user",
    GUEST: "guest"
} as const;

type Role = keyof typeof ROLES;
// "ADMIN" | "USER" | "GUEST"`}
            </pre>

            <h4 className="lang__h4">Применение в Utility Types</h4>

            <div className="lang__body">
                <p>
                    <strong>keyof</strong> используется внутри встроенных утилит
                    TypeScript:
                </p>
            </div>

            <ul className="lang__ul">
                <li className="lang__li">{'Pick<T, K extends keyof T>'}</li>
                <li className="lang__li">{'Omit<T, K extends keyof T>'}</li>
                <li className="lang__li">{'Record<K extends keyof any, T>'}</li>
            </ul>

            <h4 className="lang__h4">
                Безопасный доступ к объекту через keyof
            </h4>

            <pre className="lang__body">
                {`function updateObject<T, K extends keyof T>(obj: T, key: K, value: T[K]) {
    obj[key] = value;
}

const user = { id: 1, name: "Alex", age: 25 };
updateObject(user, "name", "Maria"); // ✅
updateObject(user, "id", 2);         // ✅
// updateObject(user, "role", "admin"); // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Преимущества использования keyof</h4>

            <ul className="lang__ul">
                <li className="lang__li">Безопасный доступ к ключам объекта</li>
                <li className="lang__li">
                    Комбинируется с Generics для гибких функций
                </li>
                <li className="lang__li">Основа многих Utility Types</li>
                <li className="lang__li">
                    Снижает количество магических строк в коде
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используй <strong>keyof</strong>{' '}
                вместе с Generic-функциями и типами, чтобы получить строгую
                проверку ключей объектов.
            </div>
        </>
    );
}
