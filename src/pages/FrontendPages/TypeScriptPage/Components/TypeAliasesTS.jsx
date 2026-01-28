export default function TypeAliasesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="type-aliases">
                Type Alias (Псевдонимы типов)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Type Alias</strong> — это способ дать имя любому
                    типу в TypeScript. Он используется для упрощения,
                    переиспользования и повышения читаемости кода.
                </p>
            </div>

            <h4 className="lang__h4">Создание type alias</h4>

            <pre className="lang__body">
                {`type User = {
    id: number;
    name: string;
    isOnline: boolean;
};`}
            </pre>

            <div className="lang__body">
                <p>
                    После объявления alias можно использовать его
                    <strong> как обычный тип</strong>.
                </p>
            </div>

            <pre className="lang__body">
                {`const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}
            </pre>

            <h4 className="lang__h4">Type alias для примитивов</h4>

            <pre className="lang__body">
                {`type ID = number | string;

let userId: ID;

userId = 10;     // ✅
userId = "10";   // ✅`}
            </pre>

            <div className="lang__body">
                <p>
                    Alias часто используют для объединения
                    <strong> union типов</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Type alias и литеральные типы</h4>

            <pre className="lang__body">
                {`type Theme = "light" | "dark";

const currentTheme: Theme = "dark";`}
            </pre>

            <h4 className="lang__h4">Type alias для функций</h4>

            <pre className="lang__body">
                {`type Callback = (value: number) => void;

const logValue: Callback = (value) => {
    console.log(value);
};`}
            </pre>

            <div className="lang__body">
                <p>Удобно выносить сигнатуры функций в отдельные типы.</p>
            </div>

            <h4 className="lang__h4">Type alias и Intersection</h4>

            <pre className="lang__body">
                {`type User = {
    id: number;
    name: string;
};

type WithTimestamps = {
    createdAt: string;
    updatedAt: string;
};

type FullUser = User & WithTimestamps;`}
            </pre>

            <h4 className="lang__h4">Type alias и Generics</h4>

            <pre className="lang__body">
                {`type ApiResponse<T> = {
    data: T;
    error: string | null;
};

type UserResponse = ApiResponse<User>;`}
            </pre>

            <div className="lang__body">
                <p>
                    Type alias отлично сочетается с <strong>дженериками</strong>
                    .
                </p>
            </div>

            <h4 className="lang__h4">Ограничения type alias</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Нельзя расширять повторным объявлением
                </li>
                <li className="lang__li">Нельзя использовать implements</li>
                <li className="lang__li">Нет декларативного merging</li>
            </ul>

            <pre className="lang__body">
                {`type User = { name: string };
// type User = { age: number }; ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Когда использовать type alias</h4>

            <ul className="lang__ul">
                <li className="lang__li">Union и Intersection типы</li>
                <li className="lang__li">Литеральные типы</li>
                <li className="lang__li">Функциональные типы</li>
                <li className="lang__li">Дженерики</li>
                <li className="lang__li">Utility Types</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Если тип сложный, использует union /
                generics или utility types — почти всегда лучше выбирать{' '}
                <strong>type</strong>.
            </div>
        </>
    );
}
