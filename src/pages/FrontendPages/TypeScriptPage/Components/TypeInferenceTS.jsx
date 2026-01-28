export default function TypeInferenceTS() {
    return (
        <>
            <h3 className="lang__subheader" id="type-inference">
                Вывод типов (Type Inference)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Type Inference</strong> — это способность TypeScript
                    автоматически определять типы переменных, функций и
                    выражений
                    <strong> без явного указания типов</strong>.
                </p>
                <p>
                    В большинстве случаев TypeScript сам понимает, с какими
                    типами ты работаешь, и явная аннотация не требуется.
                </p>
            </div>

            <h4 className="lang__h4">Вывод типа переменной</h4>

            <pre className="lang__body">
                {`let count = 10;
// count: number

count = 20;     // ✅
count = "10";   // ❌ ошибка

const name = "Alex";
// name: "Alex" (литеральный тип)`}
            </pre>

            <div className="lang__body">
                <p>
                    TypeScript анализирует начальное значение и
                    <strong> навсегда закрепляет тип</strong> за переменной.
                </p>
            </div>

            <h4 className="lang__h4">let vs const</h4>

            <pre className="lang__body">
                {`let theme = "dark";
// theme: string

const mode = "dark";
// mode: "dark"`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>const</strong> создаёт более узкий (литеральный)
                    тип, потому что значение не может измениться.
                </p>
            </div>

            <h4 className="lang__h4">Вывод типов в функциях</h4>

            <pre className="lang__body">
                {`function sum(a: number, b: number) {
    return a + b;
}

// тип возвращаемого значения: number`}
            </pre>

            <div className="lang__body">
                <p>
                    Если параметры функции типизированы, TypeScript
                    <strong> сам выведет тип возвращаемого значения</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Вывод типов в массивах</h4>

            <pre className="lang__body">
                {`const numbers = [1, 2, 3];
// number[]

numbers.push(4);     // ✅
numbers.push("4");   // ❌`}
            </pre>

            <div className="lang__body">
                <p>
                    Тип массива определяется на основе элементов, которые
                    находятся в нём при инициализации.
                </p>
            </div>

            <h4 className="lang__h4">Вывод типов в объектах</h4>

            <pre className="lang__body">
                {`const user = {
    name: "Alex",
    age: 19,
};

// user: { name: string; age: number }

user.age = 20;       // ✅
user.age = "20";     // ❌`}
            </pre>

            <h4 className="lang__h4">Контекстный вывод типов</h4>

            <pre className="lang__body">
                {`window.addEventListener("click", (event) => {
    event.clientX; // number
    event.clientY; // number
});`}
            </pre>

            <div className="lang__body">
                <p>
                    TypeScript умеет выводить типы <strong>из контекста</strong>
                    , например, из сигнатур функций или API браузера.
                </p>
            </div>

            <h4 className="lang__h4">Когда inference НЕ работает</h4>

            <pre className="lang__body">
                {`let value;
// value: any ❌`}
            </pre>

            <div className="lang__body">
                <p>
                    Если переменная объявлена без значения, TypeScript{' '}
                    <strong>не может вывести тип</strong>и присваивает{' '}
                    <strong>any</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Когда нужно указывать тип явно</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Переменная объявляется без значения
                </li>
                <li className="lang__li">Сложные структуры данных</li>
                <li className="lang__li">Публичные API и функции</li>
                <li className="lang__li">Возвращаемые значения функций</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> доверяй TypeScript вывод типов, но
                всегда типизируй публичные интерфейсы и сложную логику.
            </div>
        </>
    );
}
