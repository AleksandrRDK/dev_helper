export default function LiteralTypesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="literal-types">
                Литеральные типы (Literal Types)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Literal Types</strong> — это типы, которые
                    ограничены
                    <strong> конкретным значением</strong> вместо общего типа.
                    Они позволяют создавать более строгую типизацию.
                </p>
            </div>

            <h4 className="lang__h4">Строковые литералы</h4>

            <pre className="lang__body">
                {`let direction: "left" | "right";

direction = "left";  // ✅
direction = "right"; // ✅
direction = "up";    // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Числовые литералы</h4>

            <pre className="lang__body">
                {`let quantity: 1 | 2 | 3;

quantity = 2; // ✅
quantity = 5; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Булевы литералы</h4>

            <pre className="lang__body">
                {`let isVisible: true;

isVisible = true;  // ✅
isVisible = false; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Литеральные типы с union</h4>

            <pre className="lang__body">
                {`type Status = "loading" | "success" | "error";

let state: Status;

state = "loading"; // ✅
state = "done";    // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Использование с const</h4>

            <pre className="lang__body">
                {`const theme = "dark";
// theme: "dark" (литеральный тип)

let currentTheme: "light" | "dark" = theme; // ✅`}
            </pre>

            <div className="lang__body">
                <p>
                    Если переменная объявлена с <strong>const</strong>,
                    TypeScript выводит её литеральный тип.
                </p>
            </div>

            <h4 className="lang__h4">Функции с literal types</h4>

            <pre className="lang__body">
                {`function setDirection(dir: "left" | "right") {
    console.log("Move", dir);
}

setDirection("left");  // ✅
setDirection("up");    // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Типизация через type alias</h4>

            <pre className="lang__body">
                {`type Theme = "light" | "dark";

function setTheme(theme: Theme) {
    console.log(theme);
}

setTheme("dark");  // ✅
setTheme("blue");  // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Комбинация literal + union</h4>

            <pre className="lang__body">
                {`type Status = "pending" | "done" | 0 | 1;

let value: Status;

value = "done"; // ✅
value = 1;      // ✅
value = 2;      // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Преимущества literal types</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Строгая типизация конкретных значений
                </li>
                <li className="lang__li">Отсутствие magic strings / чисел</li>
                <li className="lang__li">Совместимость с union и type alias</li>
                <li className="lang__li">
                    Безопасный API для функций и компонентов
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используй literal types для статичных
                значений, флагов, состояний и параметров функций.
            </div>
        </>
    );
}
