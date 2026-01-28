export default function EnumsTS() {
    return (
        <>
            <h3 className="lang__subheader" id="enums">
                Enums (Перечисления)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>Enum</strong> — это способ задать набор именованных
                    констант. Они позволяют ограничить возможные значения и
                    сделать код более читаемым.
                </p>
            </div>

            <h4 className="lang__h4">Числовые enum</h4>

            <pre className="lang__body">
                {`enum Status {
    Loading,
    Success,
    Error,
}

Status.Loading; // 0
Status.Success; // 1`}
            </pre>

            <div className="lang__body">
                <p>
                    По умолчанию значения enum —<strong>числа</strong>, начиная
                    с 0.
                </p>
            </div>

            <h4 className="lang__h4">Явные значения</h4>

            <pre className="lang__body">
                {`enum Status {
    Loading = 1,
    Success = 2,
    Error = 3,
}`}
            </pre>

            <h4 className="lang__h4">Строковые enum</h4>

            <pre className="lang__body">
                {`enum Status {
    Loading = "loading",
    Success = "success",
    Error = "error",
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Строковые enum читаемее и безопаснее, но всё равно
                    компилируются в объект.
                </p>
            </div>

            <h4 className="lang__h4">Использование enum</h4>

            <pre className="lang__body">
                {`function setStatus(status: Status) {
    if (status === Status.Loading) {
        console.log("Загрузка...");
    }
}`}
            </pre>

            <h4 className="lang__h4">Enum в runtime</h4>

            <pre className="lang__body">
                {`console.log(Status);
// { Loading: 0, Success: 1, Error: 2 }`}
            </pre>

            <div className="lang__body">
                <p>
                    Enum <strong>существуют в runtime</strong>, в отличие от
                    type или interface.
                </p>
            </div>

            <h4 className="lang__h4">Минусы enum</h4>

            <ul className="lang__ul">
                <li className="lang__li">Увеличивают размер бандла</li>
                <li className="lang__li">Менее гибкие, чем union типы</li>
                <li className="lang__li">Сложнее tree-shaking</li>
                <li className="lang__li">
                    Могут вести к неожиданному поведению
                </li>
            </ul>

            <h4 className="lang__h4">Альтернатива: Union + const</h4>

            <pre className="lang__body">
                {`const STATUSES = {
    LOADING: "loading",
    SUCCESS: "success",
    ERROR: "error",
} as const;

type Status = typeof STATUSES[keyof typeof STATUSES];`}
            </pre>

            <div className="lang__body">
                <p>Такой подход:</p>
            </div>

            <ul className="lang__ul">
                <li className="lang__li">Не добавляет runtime-кода</li>
                <li className="lang__li">Лучше tree-shaking</li>
                <li className="lang__li">Часто используется в React</li>
            </ul>

            <h4 className="lang__h4">Когда использовать enum</h4>

            <ul className="lang__ul">
                <li className="lang__li">Когда нужен объект в runtime</li>
                <li className="lang__li">В legacy-проектах</li>
                <li className="lang__li">Когда enum используется на бэкенде</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Вывод:</strong> В современных frontend-проектах чаще
                используют <strong>union типы</strong> или
                <strong>const + as const</strong>, а enum применяют осознанно.
            </div>
        </>
    );
}
