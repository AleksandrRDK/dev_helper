export default function BasicTypesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="basic-types">
                Базовые типы TypeScript
            </h3>

            <div className="lang__body">
                <p>
                    TypeScript добавляет типы поверх JavaScript.
                    <strong> Базовые типы</strong> используются для описания
                    примитивных значений и являются основой всей типизации.
                </p>
            </div>

            <h4 className="lang__h4">Основные примитивные типы</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>string</strong> — строки
                </li>
                <li className="lang__li">
                    <strong>number</strong> — числа
                </li>
                <li className="lang__li">
                    <strong>boolean</strong> — true / false
                </li>
                <li className="lang__li">
                    <strong>null</strong> — отсутствие значения
                </li>
                <li className="lang__li">
                    <strong>undefined</strong> — неинициализированное значение
                </li>
            </ul>

            <pre className="lang__body">
                {`let username: string = "Alex";
let age: number = 19;
let isOnline: boolean = true;

let nothing: null = null;
let notDefined: undefined = undefined;`}
            </pre>

            <h4 className="lang__h4">Специальные типы</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>any</strong> — отключает проверку типов
                </li>
                <li className="lang__li">
                    <strong>unknown</strong> — безопасная альтернатива any
                </li>
                <li className="lang__li">
                    <strong>void</strong> — отсутствие возвращаемого значения
                </li>
                <li className="lang__li">
                    <strong>never</strong> — код, который никогда не выполнится
                </li>
            </ul>

            <pre className="lang__body">
                {`let value: any = 10;
value = "text"; // ❌ без ошибок

let safeValue: unknown = 10;
// safeValue.toUpperCase(); ❌ нельзя без проверки

function logMessage(msg: string): void {
    console.log(msg);
}

function throwError(): never {
    throw new Error("Ошибка");
}`}
            </pre>

            <h4 className="lang__h4">Тип object</h4>

            <div className="lang__body">
                <p>
                    Тип <strong>object</strong> описывает любые не-примитивные
                    значения, но <strong>почти не используется напрямую</strong>
                    . Обычно вместо него применяют <strong>interface</strong>{' '}
                    или <strong>type</strong>.
                </p>
            </div>

            <pre className="lang__body">
                {`let user: object = {
    name: "Alex",
    age: 19,
};

// user.name ❌ TS не знает структуру`}
            </pre>

            <h4 className="lang__h4">Вывод</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Используй примитивные типы всегда явно
                </li>
                <li className="lang__li">
                    Избегай <strong>any</strong>
                </li>
                <li className="lang__li">
                    Предпочитай <strong>unknown</strong> вместо any
                </li>
                <li className="lang__li">
                    Для объектов используй interface или type
                </li>
            </ul>
        </>
    );
}
