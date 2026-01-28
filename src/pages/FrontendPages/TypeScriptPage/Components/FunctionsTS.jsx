export default function FunctionsTS() {
    return (
        <>
            <h3 className="lang__subheader" id="functions">
                Функции в TypeScript
            </h3>

            <div className="lang__body">
                <p>
                    TypeScript позволяет строго типизировать функции: параметры,
                    возвращаемые значения и саму сигнатуру функции. Это делает
                    код безопаснее и понятнее.
                </p>
            </div>

            <h4 className="lang__h4">Типизация параметров</h4>

            <pre className="lang__body">
                {`function sum(a: number, b: number) {
    return a + b;
}

sum(1, 2);      // ✅
sum(1, "2");    // ❌`}
            </pre>

            <h4 className="lang__h4">Тип возвращаемого значения</h4>

            <pre className="lang__body">
                {`function multiply(a: number, b: number): number {
    return a * b;
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Обычно TypeScript сам выводит тип возвращаемого значения, но
                    для публичных функций его лучше указывать явно.
                </p>
            </div>

            <h4 className="lang__h4">Стрелочные функции</h4>

            <pre className="lang__body">
                {`const greet = (name: string): string => {
    return "Hello, " + name;
};`}
            </pre>

            <h4 className="lang__h4">Void функции</h4>

            <pre className="lang__body">
                {`function logMessage(message: string): void {
    console.log(message);
}`}
            </pre>

            <h4 className="lang__h4">Необязательные параметры</h4>

            <pre className="lang__body">
                {`function printName(firstName: string, lastName?: string) {
    console.log(firstName, lastName);
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Необязательные параметры всегда должны идти
                    <strong>после обязательных</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Значения по умолчанию</h4>

            <pre className="lang__body">
                {`function setTheme(theme: string = "light") {
    console.log(theme);
}`}
            </pre>

            <h4 className="lang__h4">Rest-параметры</h4>

            <pre className="lang__body">
                {`function sumAll(...numbers: number[]) {
    return numbers.reduce((a, b) => a + b, 0);
}`}
            </pre>

            <h4 className="lang__h4">Функции как типы</h4>

            <pre className="lang__body">
                {`type Callback = (value: number) => void;

const handleValue: Callback = (value) => {
    console.log(value);
};`}
            </pre>

            <h4 className="lang__h4">Перегрузка функций</h4>

            <pre className="lang__body">
                {`function format(value: string): string;
function format(value: number): string;
function format(value: string | number) {
    return String(value);
}`}
            </pre>

            <div className="lang__body">
                <p>
                    Перегрузка позволяет описать
                    <strong>несколько сигнатур</strong>
                    для одной функции.
                </p>
            </div>

            <h4 className="lang__h4">this в функциях</h4>

            <pre className="lang__body">
                {`function sayHello(this: { name: string }) {
    console.log(this.name);
}`}
            </pre>

            <div className="lang__body">
                <p>
                    В TypeScript можно явно типизировать контекст{' '}
                    <strong>this</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Когда типизировать явно</h4>

            <ul className="lang__ul">
                <li className="lang__li">Публичные API</li>
                <li className="lang__li">Callback-функции</li>
                <li className="lang__li">Сложная бизнес-логика</li>
                <li className="lang__li">Экспортируемые функции</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Типизируй входные данные функций
                всегда, а возвращаемое значение — когда функция используется
                извне.
            </div>
        </>
    );
}
