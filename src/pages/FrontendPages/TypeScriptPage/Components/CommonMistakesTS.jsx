export default function CommonMistakesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="common-mistakes">
                Common Mistakes (Частые ошибки в TypeScript)
            </h3>

            <div className="lang__body">
                <p>
                    Даже опытные разработчики совершают типичные ошибки в
                    TypeScript. Вот список самых распространённых и как их
                    избегать:
                </p>
            </div>

            <h4 className="lang__h4">
                1. Использование <code>any</code> без необходимости
            </h4>

            <pre className="lang__body">
                {`let data: any;
data = 10;
data = "string"; // ❌ теряется безопасность типов
// Вместо any лучше использовать unknown или конкретные типы`}
            </pre>

            <h4 className="lang__h4">
                2. Игнорирование <code>null</code> и <code>undefined</code>
            </h4>

            <pre className="lang__body">
                {`let name: string;
name = null; // ❌ ошибка с strictNullChecks
// Нужно явно использовать union
let username: string | null = null;`}
            </pre>

            <h4 className="lang__h4">3. Неправильная типизация функций</h4>

            <pre className="lang__body">
                {`function sum(a, b) {
    return a + b; // ❌ a и b имеют any
}

function sumTyped(a: number, b: number): number {
    return a + b; // ✅ правильно типизировано`}
            </pre>

            <h4 className="lang__h4">
                4. Неправильная типизация объектов и массивов
            </h4>

            <pre className="lang__body">
                {`const user = { id: 1, name: "Alex" };
user.age = 25; // ❌ TS выдаст ошибку, если age не описан

const numbers: number[] = [1,2,3];
numbers.push("4"); // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">5. Игнорирование Generic</h4>

            <pre className="lang__body">
                {`function identity(value) {
    return value; // ❌ value имеет any
}

function identityGeneric<T>(value: T): T {
    return value; // ✅ безопасно и универсально
}

const num = identityGeneric(10); // T = number
const str = identityGeneric("hello"); // T = string`}
            </pre>

            <h4 className="lang__h4">6. Не использовать Utility Types</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age: number;
}

// ❌ вручную делаем все свойства optional
type PartialUser = {
    id?: number;
    name?: string;
    age?: number;
};

// ✅ используем встроенный тип
type PartialUser2 = Partial<User>;`}
            </pre>

            <h4 className="lang__h4">
                7. Неправильная работа с <code>readonly</code>
            </h4>

            <pre className="lang__body">
                {`interface Point {
    readonly x: number;
    readonly y: number;
}

const point: Point = { x: 10, y: 20 };
point.x = 15; // ❌ нельзя изменить`}
            </pre>

            <h4 className="lang__h4">8. Игнорирование Discriminated Unions</h4>

            <pre className="lang__body">
                {`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape) {
    if (shape.kind === "circle") return Math.PI * shape.radius ** 2;
    if (shape.kind === "square") return shape.size ** 2;
    // ❌ без проверки всех вариантов TS может не предупредить
}`}
            </pre>

            <h4 className="lang__h4">9. Игнорирование Index Signature</h4>

            <pre className="lang__body">
                {`interface Dict {
    [key: string]: string;
}

const dict: Dict = {};
dict["name"] = "Alex"; // ✅ нужно использовать индексные сигнатуры для динамических ключей
dict[0] = "number";    // ❌ ключи должны быть string`}
            </pre>

            <h4 className="lang__h4">10. Не использовать strict режим</h4>

            <pre className="lang__body">
                {`// tsconfig.json
{
  "compilerOptions": {
    "strict": true // ✅ включает все строгие проверки типов
  }
}`}
            </pre>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Включайте <code>strict</code>,
                избегайте any без необходимости, всегда явно указывайте типы
                функций, props, state и объектов.
            </div>
        </>
    );
}
