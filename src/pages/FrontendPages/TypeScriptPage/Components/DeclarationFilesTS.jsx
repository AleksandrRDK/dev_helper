export default function DeclarationFilesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="declaration-files">
                Declaration Files (.d.ts) (Файлы объявлений)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Declaration Files</strong> — это файлы с расширением{' '}
                    <code>.d.ts</code>, которые содержат только типы, интерфейсы
                    и объявления модулей, но не выполняемый код. Они нужны для
                    того, чтобы TypeScript понимал структуру библиотек и кода
                    без типов.
                </p>
            </div>

            <h4 className="lang__h4">
                Простой пример: объявление глобальной функции
            </h4>

            <pre className="lang__body">
                {`// globals.d.ts
declare function greet(name: string): void;

// main.ts
greet("Alex"); // TypeScript знает, что greet принимает string`}
            </pre>

            <h4 className="lang__h4">Объявление глобального объекта</h4>

            <pre className="lang__body">
                {`// globals.d.ts
interface Window {
    myLib: {
        version: string;
        init(): void;
    };
}

// main.ts
console.log(window.myLib.version);
window.myLib.init();`}
            </pre>

            <h4 className="lang__h4">Объявление модуля без типов</h4>

            <pre className="lang__body">
                {`// myLib.d.ts
declare module "my-lib" {
    export function greet(name: string): void;
    export const version: string;
}

// main.ts
import { greet, version } from "my-lib";
greet("Alex");
console.log(version);`}
            </pre>

            <h4 className="lang__h4">
                Объявление типов для существующего JS-кода
            </h4>

            <pre className="lang__body">
                {`// utils.js
function sum(a, b) {
    return a + b;
}

// utils.d.ts
declare function sum(a: number, b: number): number;`}
            </pre>

            <h4 className="lang__h4">Файлы типов для npm пакетов</h4>

            <div className="lang__body">
                <p>
                    Если пакет не написан на TypeScript, можно использовать
                    @types:
                </p>
            </div>

            <pre className="lang__body">
                {`npm install --save-dev @types/lodash
import _ from "lodash";
_.map([1,2,3], x => x * 2);`}
            </pre>

            <h4 className="lang__h4">Преимущества Declaration Files</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяют использовать JS-библиотеки в TypeScript безопасно
                </li>
                <li className="lang__li">
                    Обеспечивают автодополнение и проверку типов
                </li>
                <li className="lang__li">
                    Используются для глобальных объектов, функций и модулей
                </li>
                <li className="lang__li">
                    Позволяют описывать интерфейсы для стороннего кода
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Всегда добавляйте файлы{' '}
                <code>.d.ts</code> для JS-библиотек или глобальных объектов,
                чтобы TypeScript мог проверять типы и выдавать подсказки.
            </div>
        </>
    );
}
