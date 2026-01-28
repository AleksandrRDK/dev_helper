export default function MappedTypesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="mapped-types">
                Mapped Types (Отображаемые типы)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Mapped Types</strong> позволяют создавать новые типы
                    на основе существующих, "проходя" по всем ключам исходного
                    типа. Часто используются вместе с <strong>keyof</strong> и
                    Utility Types.
                </p>
            </div>

            <h4 className="lang__h4">Простой пример</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age: number;
}

// делаем все свойства readonly
type ReadonlyUser = {
    readonly [K in keyof User]: User[K];
};

const user: ReadonlyUser = { id: 1, name: "Alex", age: 25 };
// user.id = 2; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Сделать все свойства optional</h4>

            <pre className="lang__body">
                {`type PartialUser = {
    [K in keyof User]?: User[K];
};

const partial: PartialUser = { name: "Maria" }; // ✅ остальные свойства необязательны`}
            </pre>

            <h4 className="lang__h4">Generic Mapped Type</h4>

            <pre className="lang__body">
                {`type ReadonlyType<T> = {
    readonly [K in keyof T]: T[K];
};

type ReadonlyUserGeneric = ReadonlyType<User>;`}
            </pre>

            <h4 className="lang__h4">Комбинирование с keyof и union types</h4>

            <pre className="lang__body">
                {`type OptionsFlags<T> = {
    [K in keyof T]: boolean;
};

type UserFlags = OptionsFlags<User>;
// { id: boolean; name: boolean; age: boolean }`}
            </pre>

            <h4 className="lang__h4">Удаление или переименование свойств</h4>

            <pre className="lang__body">
                {`type RenameAge<T> = {
    [K in keyof T as K extends "age" ? "years" : K]: T[K];
};

type UserRenamed = RenameAge<User>;
// { id: number; name: string; years: number }`}
            </pre>

            <h4 className="lang__h4">
                Mapped Types с readonly и optional одновременно
            </h4>

            <pre className="lang__body">
                {`type ReadonlyPartial<T> = {
    readonly [K in keyof T]?: T[K];
};

const rp: ReadonlyPartial<User> = { name: "Alex" };
// rp.id = 10; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Utility Types через Mapped Types</h4>

            <div className="lang__body">
                <p>Встроенные типы TypeScript, такие как:</p>
            </div>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>Partial&lt;T&gt;</strong> — делает все свойства
                    необязательными
                </li>
                <li className="lang__li">
                    <strong>Readonly&lt;T&gt;</strong> — делает все свойства
                    readonly
                </li>
                <li className="lang__li">
                    <strong>Pick&lt;T, K&gt;</strong> — выбирает подмножество
                    свойств
                </li>
                <li className="lang__li">
                    <strong>Record&lt;K, T&gt;</strong> — создаёт тип с ключами
                    K и значениями T
                </li>
            </ul>

            <h4 className="lang__h4">Преимущества Mapped Types</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяют создавать новые типы на основе существующих
                </li>
                <li className="lang__li">
                    Мощный инструмент для Generic и Utility Types
                </li>
                <li className="lang__li">
                    Позволяют переименовывать, делать свойства readonly или
                    optional
                </li>
                <li className="lang__li">
                    Повышают читаемость и повторное использование кода
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используйте Mapped Types для
                динамического создания типов, особенно при работе с API, формами
                и конфигурациями.
            </div>
        </>
    );
}
