export default function GenericsTS() {
    return (
        <>
            <h3 className="lang__subheader" id="generics">
                Дженерики (Generics)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Generics</strong> позволяют создавать функции,
                    интерфейсы и типы, которые работают с разными типами данных,
                    сохраняя строгую типизацию.
                </p>
            </div>

            <h4 className="lang__h4">Простая generic функция</h4>

            <pre className="lang__body">
                {`function identity<T>(value: T): T {
    return value;
}

const num = identity<number>(42);
const str = identity<string>("hello");`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>T</strong> — это параметр типа. Он может называться
                    любым идентификатором.
                </p>
            </div>

            <h4 className="lang__h4">Generic с type inference</h4>

            <pre className="lang__body">
                {`function identity<T>(value: T): T {
    return value;
}

const num = identity(42);    // TS сам выводит T = number
const str = identity("hi");  // T = string`}
            </pre>

            <h4 className="lang__h4">Generic в интерфейсах</h4>

            <pre className="lang__body">
                {`interface ApiResponse<T> {
    data: T;
    error: string | null;
}

const response: ApiResponse<{ id: number; name: string }> = {
    data: { id: 1, name: "Alex" },
    error: null,
};`}
            </pre>

            <h4 className="lang__h4">Generic в type alias</h4>

            <pre className="lang__body">
                {`type Box<T> = {
    value: T;
};

const box: Box<number> = { value: 100 };`}
            </pre>

            <h4 className="lang__h4">Generic с несколькими параметрами</h4>

            <pre className="lang__body">
                {`function merge<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const result = merge({ id: 1 }, { name: "Alex" });
// result: { id: number; name: string }`}
            </pre>

            <h4 className="lang__h4">Ограничения generic (extends)</h4>

            <pre className="lang__body">
                {`function getLength<T extends { length: number }>(value: T) {
    return value.length;
}

getLength([1,2,3]);      // ✅ 3
getLength("hello");       // ✅ 5
getLength(10);            // ❌ ошибка`}
            </pre>

            <div className="lang__body">
                <p>
                    Ограничения позволяют работать только с типами, у которых
                    есть определённые свойства или методы.
                </p>
            </div>

            <h4 className="lang__h4">Generic в классах</h4>

            <pre className="lang__body">
                {`class Box<T> {
    value: T;
    constructor(value: T) {
        this.value = value;
    }

    getValue(): T {
        return this.value;
    }
}

const numBox = new Box<number>(123);
const strBox = new Box<string>("hello");`}
            </pre>

            <h4 className="lang__h4">Generic в React компонентах</h4>

            <pre className="lang__body">
                {`type ListProps<T> = {
    items: T[];
    renderItem: (item: T) => JSX.Element;
};

function List<T>({ items, renderItem }: ListProps<T>) {
    return <>{items.map(renderItem)}</>;
}

// Использование
<List items={[1,2,3]} renderItem={n => <div>{n}</div>} />`}
            </pre>

            <h4 className="lang__h4">Преимущества generics</h4>

            <ul className="lang__ul">
                <li className="lang__li">Повторное использование кода</li>
                <li className="lang__li">Строгая типизация для любых типов</li>
                <li className="lang__li">
                    Снижение дублирования type alias / интерфейсов
                </li>
                <li className="lang__li">Совместимость с React, API, Redux</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используй generics всегда, когда
                функция, класс или компонент должны быть независимыми от
                конкретного типа, но при этом строго типизированными.
            </div>
        </>
    );
}
