export default function ModulesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="modules">
                Modules (Модули)
            </h3>

            <div className="lang__body">
                <p>
                    В TypeScript модули помогают организовать код, разделяя его
                    на отдельные файлы. Модуль — это любой файл, который
                    экспортирует что-то и/или импортирует что-то.
                </p>
            </div>

            <h4 className="lang__h4">Экспорт переменных, функций, классов</h4>

            <pre className="lang__body">
                {`// user.ts
export const name = "Alex";

export function greet() {
    console.log("Hello", name);
}

export class User {
    constructor(public id: number, public name: string) {}
}`}
            </pre>

            <h4 className="lang__h4">Импорт из другого модуля</h4>

            <pre className="lang__body">
                {`// main.ts
import { name, greet, User } from "./user";

console.log(name); // Alex
greet();           // Hello Alex
const user = new User(1, "Maria");`}
            </pre>

            <h4 className="lang__h4">Экспорт по умолчанию (default)</h4>

            <pre className="lang__body">
                {`// math.ts
export default function sum(a: number, b: number) {
    return a + b;
}

// main.ts
import sum from "./math";

console.log(sum(2, 3)); // 5`}
            </pre>

            <h4 className="lang__h4">Импорт всего как namespace</h4>

            <pre className="lang__body">
                {`// utils.ts
export function log(msg: string) { console.log(msg); }
export const version = "1.0";

// main.ts
import * as Utils from "./utils";

Utils.log("Hello");       // Hello
console.log(Utils.version); // 1.0`}
            </pre>

            <h4 className="lang__h4">Re-export (перепродажа модулей)</h4>

            <pre className="lang__body">
                {`// user.ts
export const name = "Alex";

// index.ts
export * from "./user";

// main.ts
import { name } from "./index";
console.log(name); // Alex`}
            </pre>

            <h4 className="lang__h4">Модули и типы</h4>

            <pre className="lang__body">
                {`// types.ts
export interface User {
    id: number;
    name: string;
}

// main.ts
import { User } from "./types";

const user: User = { id: 1, name: "Alex" };`}
            </pre>

            <h4 className="lang__h4">Преимущества использования модулей</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Организация кода по функциональности
                </li>
                <li className="lang__li">
                    Повторное использование функций, классов и типов
                </li>
                <li className="lang__li">
                    Изоляция области видимости (не засоряет глобальный
                    namespace)
                </li>
                <li className="lang__li">
                    Совместимость с ES Modules и современными сборщиками (Vite,
                    Webpack, etc.)
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Всегда разделяйте код на модули,
                экспортируйте только то, что нужно, и используйте default для
                главного экспорта модуля.
            </div>
        </>
    );
}
