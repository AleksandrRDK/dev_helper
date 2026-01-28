export default function ReadonlyTS() {
    return (
        <>
            <h3 className="lang__subheader" id="readonly">
                Readonly (Неизменяемые свойства)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Readonly</strong> — это модификатор, который делает
                    свойства объектов или массивов{' '}
                    <strong>только для чтения</strong>. Любая попытка изменения
                    приведёт к ошибке на этапе компиляции.
                </p>
            </div>

            <h4 className="lang__h4">Readonly свойства объектов</h4>

            <pre className="lang__body">
                {`interface User {
    readonly id: number;
    name: string;
}

const user: User = { id: 1, name: "Alex" };
user.name = "Maria"; // ✅ можно изменить
user.id = 2;         // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Readonly массивы</h4>

            <pre className="lang__body">
                {`const numbers: readonly number[] = [1, 2, 3];

numbers.push(4);    // ❌ ошибка
numbers[0] = 10;    // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Readonly с type alias</h4>

            <pre className="lang__body">
                {`type Point = readonly [number, number];

const point: Point = [10, 20];
point[0] = 30; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Readonly + Generic</h4>

            <pre className="lang__body">
                {`function freezeArray<T>(arr: T[]): ReadonlyArray<T> {
    return arr;
}

const nums = freezeArray([1,2,3]);
nums[0] = 10; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Readonly vs const</h4>

            <div className="lang__body">
                <p>
                    <strong>const</strong> защищает саму переменную от
                    переназначения, а <strong>readonly</strong> — свойства
                    объекта или элементы массива.
                </p>
            </div>

            <pre className="lang__body">
                {`const obj = { id: 1, name: "Alex" };
obj = { id: 2, name: "Maria" }; // ❌ const не позволяет переназначить

interface User {
    readonly id: number;
    name: string;
}

const user: User = { id: 1, name: "Alex" };
user.id = 2; // ❌ readonly запрещает изменение свойства`}
            </pre>

            <h4 className="lang__h4">Преимущества использования Readonly</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Предотвращает случайное изменение данных
                </li>
                <li className="lang__li">Повышает предсказуемость кода</li>
                <li className="lang__li">
                    Работает с объектами, массивами и кортежами
                </li>
                <li className="lang__li">
                    Отлично сочетается с Generic и Utility Types
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используйте readonly всегда, когда
                объект или массив не должен изменяться после создания, особенно
                для props, state и конфигураций.
            </div>
        </>
    );
}
