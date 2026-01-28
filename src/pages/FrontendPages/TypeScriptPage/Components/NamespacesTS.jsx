export default function NamespacesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="namespaces">
                Namespaces (Пространства имён)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Namespace</strong> позволяет объединять связанные
                    функции, классы, интерфейсы и константы в одно пространство
                    имён, чтобы не засорять глобальный scope.
                </p>
            </div>

            <h4 className="lang__h4">Создание простого namespace</h4>

            <pre className="lang__body">
                {`namespace MathUtils {
    export function sum(a: number, b: number) {
        return a + b;
    }

    export function multiply(a: number, b: number) {
        return a * b;
    }
}

// Использование
const result = MathUtils.sum(2, 3);       // 5
const product = MathUtils.multiply(2, 3); // 6`}
            </pre>

            <h4 className="lang__h4">Namespace с классами</h4>

            <pre className="lang__body">
                {`namespace Models {
    export class User {
        constructor(public id: number, public name: string) {}
    }
}

const user = new Models.User(1, "Alex");`}
            </pre>

            <h4 className="lang__h4">Вложенные namespaces</h4>

            <pre className="lang__body">
                {`namespace App {
    export namespace Utils {
        export function log(msg: string) {
            console.log(msg);
        }
    }
}

App.Utils.log("Hello"); // Hello`}
            </pre>

            <h4 className="lang__h4">Экспорт и импорт внутри namespaces</h4>

            <pre className="lang__body">
                {`// utils.ts
namespace Utils {
    export function greet(name: string) {
        return "Hello " + name;
    }
}

// main.ts
/// <reference path="utils.ts" />
console.log(Utils.greet("Alex")); // Hello Alex`}
            </pre>

            <h4 className="lang__h4">Когда использовать namespaces</h4>

            <ul className="lang__ul">
                <li className="lang__li">Для старых проектов без ES Modules</li>
                <li className="lang__li">Для глобальных библиотек и пакетов</li>
                <li className="lang__li">
                    Чтобы сгруппировать связанные функции, классы и интерфейсы
                </li>
            </ul>

            <h4 className="lang__h4">Преимущества и ограничения</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    ✅ Организуют код и избегают глобальных конфликтов
                </li>
                <li className="lang__li">
                    ✅ Поддержка вложенных пространств имён
                </li>
                <li className="lang__li">
                    ❌ Современные проекты чаще используют ES Modules вместо
                    namespaces
                </li>
                <li className="lang__li">
                    {
                        '❌ Требуют `<reference path>` при разделении на несколько файлов'
                    }
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> В новых проектах лучше использовать
                модули (import/export), а namespaces оставлять для библиотек и
                старого кода.
            </div>
        </>
    );
}
