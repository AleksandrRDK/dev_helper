export default function UtilityTypesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="utility-types">
                Utility Types (Встроенные утилиты TypeScript)
            </h3>

            <div className="lang__body">
                <p>
                    TypeScript предоставляет встроенные типы-утилиты, которые
                    помогают трансформировать существующие типы. Это сокращает
                    дублирование кода и повышает читаемость.
                </p>
            </div>

            <h4 className="lang__h4">{'Partial<T>'}</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age: number;
}

const updateUser: Partial<User> = {
    name: "Alex",
}; // все свойства необязательны`}
            </pre>

            <h4 className="lang__h4">{'Required<T>'}</h4>

            <pre className="lang__body">
                {`interface User {
    id?: number;
    name?: string;
}

const user: Required<User> = {
    id: 1,
    name: "Alex",
}; // все свойства обязательны`}
            </pre>

            <h4 className="lang__h4">{'Readonly<T>'}</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
}

const user: Readonly<User> = { id: 1, name: "Alex" };
user.id = 2; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">{'Pick<T, K>'}</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age: number;
}

type UserPreview = Pick<User, "id" | "name">;

const preview: UserPreview = {
    id: 1,
    name: "Alex",
};`}
            </pre>

            <h4 className="lang__h4">{'Omit<T, K>'}</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age: number;
}

type UserWithoutAge = Omit<User, "age">;

const user: UserWithoutAge = {
    id: 1,
    name: "Alex",
};`}
            </pre>

            <h4 className="lang__h4">{'Record<K, T>'}</h4>

            <pre className="lang__body">
                {`type Roles = "admin" | "user" | "guest";

const permissions: Record<Roles, string[]> = {
    admin: ["read", "write", "delete"],
    user: ["read"],
    guest: [],
};`}
            </pre>

            <h4 className="lang__h4">{'Exclude<T, U>'}</h4>

            <pre className="lang__body">
                {`type Status = "loading" | "success" | "error";

type NonErrorStatus = Exclude<Status, "error">;
// "loading" | "success"`}
            </pre>

            <h4 className="lang__h4">{'Extract<T, U>'}</h4>

            <pre className="lang__body">
                {`type Status = "loading" | "success" | "error";

type ErrorStatus = Extract<Status, "error" | "loading">;
// "loading" | "error"`}
            </pre>

            <h4 className="lang__h4">{'NonNullable<T>'}</h4>

            <pre className="lang__body">
                {`type User = string | null | undefined;

type CleanUser = NonNullable<User>;
// string`}
            </pre>

            <h4 className="lang__h4">{'ReturnType<T>'}</h4>

            <pre className="lang__body">
                {`function getUser() {
    return { id: 1, name: "Alex" };
}

type UserType = ReturnType<typeof getUser>;
// { id: number; name: string }`}
            </pre>

            <h4 className="lang__h4">{'Parameters<T>'}</h4>

            <pre className="lang__body">
                {`function log(message: string, level: number) {}

type Params = Parameters<typeof log>;
// [string, number]`}
            </pre>

            <h4 className="lang__h4">Partial + Generics</h4>

            <pre className="lang__body">
                {`function updateObject<T>(obj: T, fields: Partial<T>): T {
    return { ...obj, ...fields };
}

const user = { id: 1, name: "Alex", age: 25 };
const updated = updateObject(user, { age: 26 });`}
            </pre>

            <h4 className="lang__h4">Когда использовать Utility Types</h4>

            <ul className="lang__ul">
                <li className="lang__li">Для обновления объектов (Partial)</li>
                <li className="lang__li">
                    Для создания API типов (Pick/Omit/Record)
                </li>
                <li className="lang__li">
                    Для работы с optional/nullable свойствами
                </li>
                <li className="lang__li">
                    Для реиспользования существующих интерфейсов
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Utility Types делают код компактным,
                читаемым и безопасным. Часто комбинируются с Generics.
            </div>
        </>
    );
}
