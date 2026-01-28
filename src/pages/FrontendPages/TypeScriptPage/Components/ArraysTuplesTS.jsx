export default function ArraysTuplesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="arrays-tuples">
                Массивы и кортежи (Arrays & Tuples)
            </h3>

            <div className="lang__body">
                <p>
                    TypeScript позволяет строго типизировать коллекции: массивы
                    и кортежи. Это предотвращает ошибки при доступе к элементам
                    и упрощает работу с данными.
                </p>
            </div>

            <h4 className="lang__h4">Массивы</h4>

            <pre className="lang__body">
                {`const numbers: number[] = [1, 2, 3];
const strings: string[] = ["a", "b", "c"];
const booleans: boolean[] = [true, false];`}
            </pre>

            <div className="lang__body">
                <p>
                    Массивы можно типизировать через <strong>[]</strong> или
                    через <strong>{`Array<type>`}</strong>.
                </p>
            </div>

            <pre className="lang__body">
                {`const numbers: Array<number> = [1, 2, 3];`}
            </pre>

            <h4 className="lang__h4">Union в массивах</h4>

            <pre className="lang__body">
                {`const values: (number | string)[] = [1, "two", 3];`}
            </pre>

            <h4 className="lang__h4">Кортежи (Tuples)</h4>

            <div className="lang__body">
                <p>
                    Кортежи — это массивы с фиксированной длиной и определёнными
                    типами элементов.
                </p>
            </div>

            <pre className="lang__body">
                {`const user: [number, string, boolean] = [1, "Alex", true];`}
            </pre>

            <h4 className="lang__h4">
                Часто используемые операции с кортежами
            </h4>

            <pre className="lang__body">
                {`const point: [number, number] = [10, 20];

const x = point[0]; // number
const y = point[1]; // number

point.push(30);     // ✅ (не строгая проверка push в TS)
point[2];           // number | undefined`}
            </pre>

            <h4 className="lang__h4">Readonly массивы и кортежи</h4>

            <pre className="lang__body">
                {`const numbers: readonly number[] = [1, 2, 3];
numbers.push(4); // ❌ ошибка

const tuple: readonly [number, string] = [1, "Alex"];
tuple[0] = 2;    // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Массивы объектов</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
}

const users: User[] = [
    { id: 1, name: "Alex" },
    { id: 2, name: "Maria" },
];`}
            </pre>

            <h4 className="lang__h4">Tuple с объектами</h4>

            <pre className="lang__body">
                {`type UserTuple = [number, string, boolean];

const user1: UserTuple = [1, "Alex", true];`}
            </pre>

            <h4 className="lang__h4">Деструктуризация кортежей</h4>

            <pre className="lang__body">
                {`const point: [number, number] = [10, 20];
const [x, y] = point;`}
            </pre>

            <h4 className="lang__h4">Когда использовать массивы vs кортежи</h4>

            <ul className="lang__ul">
                <li className="lang__li">Массивы — для однотипных данных</li>
                <li className="lang__li">
                    Кортежи — для фиксированных структур (например, координаты,
                    пары значений)
                </li>
                <li className="lang__li">
                    Readonly массивы — для неизменяемых коллекций
                </li>
                <li className="lang__li">
                    Tuple с union — удобно для разных типов на фиксированных
                    позициях
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Кортежи удобны для функций, которые
                возвращают несколько значений фиксированного типа.
            </div>
        </>
    );
}
