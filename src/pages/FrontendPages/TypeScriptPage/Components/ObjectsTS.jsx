export default function ObjectsTS() {
    return (
        <>
            <h3 className="lang__subheader" id="objects">
                Объекты в TypeScript
            </h3>

            <div className="lang__body">
                <p>
                    В TypeScript объекты можно типизировать с помощью
                    <strong> type alias</strong> или <strong>interface</strong>.
                    Это помогает избежать ошибок и сделать код понятным.
                </p>
            </div>

            <h4 className="lang__h4">Типизация объекта</h4>

            <pre className="lang__body">
                {`const user: { id: number; name: string; isOnline: boolean } = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}
            </pre>

            <h4 className="lang__h4">Type alias для объектов</h4>

            <pre className="lang__body">
                {`type User = {
    id: number;
    name: string;
    isOnline: boolean;
};

const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}
            </pre>

            <h4 className="lang__h4">Interface для объектов</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    isOnline: boolean;
}

const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}
            </pre>

            <h4 className="lang__h4">Необязательные свойства</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    age?: number;
}

const user: User = {
    id: 1,
    name: "Alex",
}; // ✅ age может отсутствовать`}
            </pre>

            <h4 className="lang__h4">Readonly свойства</h4>

            <pre className="lang__body">
                {`interface User {
    readonly id: number;
    name: string;
}

const user: User = { id: 1, name: "Alex" };
user.id = 2; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Объект с индексными подтипами</h4>

            <pre className="lang__body">
                {`interface Scores {
    [key: string]: number;
}

const playerScores: Scores = {
    alice: 10,
    bob: 15,
};`}
            </pre>

            <h4 className="lang__h4">Nested объекты</h4>

            <pre className="lang__body">
                {`interface Address {
    street: string;
    city: string;
}

interface User {
    id: number;
    name: string;
    address: Address;
}

const user: User = {
    id: 1,
    name: "Alex",
    address: {
        street: "Main St",
        city: "NY",
    },
};`}
            </pre>

            <h4 className="lang__h4">Объединение объектов (Intersection)</h4>

            <pre className="lang__body">
                {`type User = {
    id: number;
    name: string;
};

type Timestamps = {
    createdAt: string;
    updatedAt: string;
};

type FullUser = User & Timestamps;

const user: FullUser = {
    id: 1,
    name: "Alex",
    createdAt: "2026-01-15",
    updatedAt: "2026-01-15",
};`}
            </pre>

            <h4 className="lang__h4">Объект как параметр функции</h4>

            <pre className="lang__body">
                {`function printUser(user: User) {
    console.log(user.name, user.id);
}

printUser({ id: 1, name: "Alex" });`}
            </pre>

            <h4 className="lang__h4">Когда типизировать объект явно</h4>

            <ul className="lang__ul">
                <li className="lang__li">Объекты с внешнего API</li>
                <li className="lang__li">Сложные структуры данных</li>
                <li className="lang__li">Nested объекты и массивы</li>
                <li className="lang__li">Poco объекты для React props</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Для объектов выбирай либо{' '}
                <strong>interface</strong>
                (для публичных API и наследования), либо{' '}
                <strong>type alias</strong>
                (для union, intersection или generics).
            </div>
        </>
    );
}
