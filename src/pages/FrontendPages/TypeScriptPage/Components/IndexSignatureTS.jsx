export default function IndexSignatureTS() {
    return (
        <>
            <h3 className="lang__subheader" id="index-signature">
                Index Signature (Индексная сигнатура)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Index Signature</strong> позволяет описывать объекты
                    с динамическими ключами, когда точные имена ключей
                    неизвестны заранее. Это особенно полезно для словарей, мапов
                    и динамических свойств.
                </p>
            </div>

            <h4 className="lang__h4">Простой пример</h4>

            <pre className="lang__body">
                {`interface Dictionary {
    [key: string]: string;
}

const dict: Dictionary = {};
dict["hello"] = "world";
dict["foo"] = "bar";`}
            </pre>

            <h4 className="lang__h4">Ограничение типов значений</h4>

            <pre className="lang__body">
                {`interface NumberDictionary {
    [key: string]: number;
}

const scores: NumberDictionary = {};
scores["Alice"] = 10;
scores["Bob"] = 20;
// scores["Charlie"] = "high"; // ❌ ошибка, только number`}
            </pre>

            <h4 className="lang__h4">Ограничение типов ключей</h4>

            <pre className="lang__body">
                {`interface Flags {
    [key: "isOn" | "isOff"]: boolean;
}

const flags: Flags = {
    isOn: true,
    isOff: false,
};
// flags["other"] = true; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Index Signature + другие свойства</h4>

            <pre className="lang__body">
                {`interface User {
    id: number;
    name: string;
    [key: string]: string | number; // динамические ключи
}

const user: User = {
    id: 1,
    name: "Alex",
    age: 25,
    role: "admin"
};`}
            </pre>

            <h4 className="lang__h4">Readonly Index Signature</h4>

            <pre className="lang__body">
                {`interface ReadonlyDict {
    readonly [key: string]: number;
}

const scores: ReadonlyDict = { Alice: 10 };
scores["Alice"] = 20; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Использование с Generic</h4>

            <pre className="lang__body">
                {`interface GenericDict<T> {
    [key: string]: T;
}

const stringDict: GenericDict<string> = { a: "hello", b: "world" };
const numberDict: GenericDict<number> = { x: 1, y: 2 };`}
            </pre>

            <h4 className="lang__h4">Преимущества Index Signature</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Позволяет описывать динамические ключи объектов
                </li>
                <li className="lang__li">
                    Поддерживает строго типизированные значения
                </li>
                <li className="lang__li">
                    Можно комбинировать с обычными свойствами
                </li>
                <li className="lang__li">
                    Работает с readonly и Generic для гибкости
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Используй индексные сигнатуры для
                словарей, динамических объектов и любых структур, где ключи
                заранее неизвестны.
            </div>
        </>
    );
}
