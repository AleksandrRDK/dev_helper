export default function Jest({ scrollToId }) {
    const NAV_ITEMS = [
        { id: 'matchers', label: 'Matchers' },
        { id: 'mock', label: 'Mock / Spy' },
        { id: 'lifecycle', label: 'Lifecycle' },
        { id: 'async', label: 'Async / Errors' },
        { id: 'react', label: 'React / DOM' },
    ];
    return (
        <section className="lang__section">
            <h2 className="lang__header" id="jest">
                JEST — Полная шпаргалка
            </h2>

            <nav className="lang__mini-nav">
                {NAV_ITEMS.map((item, index) => (
                    <>
                        <button
                            key={item.id}
                            onClick={(e) => scrollToId(e, item.id)}
                        >
                            {item.label}
                        </button>
                        {index < NAV_ITEMS.length - 1 && ' | '}
                    </>
                ))}
            </nav>

            {/* 1. Matchers */}
            <h3 className="lang__subheader" id="matchers">
                Базовые Matchers
            </h3>

            {/* Примитивы */}
            <h4 className="lang__h4">Примитивы</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Matcher</th>
                        <th>Когда использовать</th>
                        <th>Что делает</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toBe(value)</td>
                        <td>Для примитивов (number, string, boolean)</td>
                        <td>Строгое сравнение (===)</td>
                    </tr>
                    <tr>
                        <td>toBeTruthy()</td>
                        <td>Когда нужно проверить, что значение истинно</td>
                        <td>Проверяет true-like значение</td>
                    </tr>
                    <tr>
                        <td>toBeFalsy()</td>
                        <td>Когда нужно проверить, что значение ложно</td>
                        <td>Проверяет false-like значение</td>
                    </tr>
                    <tr>
                        <td>toBeNull()</td>
                        <td>Проверка на null</td>
                        <td>Сравнение с null</td>
                    </tr>
                    <tr>
                        <td>toBeUndefined()</td>
                        <td>Проверка на undefined</td>
                        <td>Сравнение с undefined</td>
                    </tr>
                </tbody>
            </table>

            {/* Массивы и строки */}
            <h4 className="lang__h4">Массивы и строки</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Matcher</th>
                        <th>Когда использовать</th>
                        <th>Что делает</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toContain(item)</td>
                        <td>Проверка, что массив содержит элемент</td>
                        <td>Возвращает true, если элемент найден в массиве</td>
                    </tr>
                    <tr>
                        <td>toMatch(regexp)</td>
                        <td>Проверка строки с регулярным выражением</td>
                        <td>Сравнивает строку с регуляркой</td>
                    </tr>
                </tbody>
            </table>

            {/* Числа */}
            <h4 className="lang__h4">Числа</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Matcher</th>
                        <th>Когда использовать</th>
                        <th>Что делает</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toBeCloseTo(number, numDigits?)</td>
                        <td>Для чисел с плавающей точкой</td>
                        <td>
                            Сравнение с округлением, избегает ошибок 0.1 + 0.2
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Объекты */}
            <h4 className="lang__h4">Объекты</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Matcher</th>
                        <th>Когда использовать</th>
                        <th>Что делает</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toEqual(obj)</td>
                        <td>Для объектов и массивов</td>
                        <td>Глубокое сравнение структуры и значений</td>
                    </tr>
                </tbody>
            </table>

            {/* 2. Mock / Spy */}
            <h3 className="lang__subheader" id="mock">
                Mock / Spy
            </h3>
            <pre className="lang__body">{`// Mock функции
const mockFn = jest.fn();
mockFn(1);
mockFn(2);
expect(mockFn).toHaveBeenCalledTimes(2);
expect(mockFn).toHaveBeenCalledWith(1);

// Mock с возвращаемым значением
mockFn.mockReturnValue(10);
expect(mockFn()).toBe(10);

// Mock один раз
mockFn.mockReturnValueOnce(1).mockReturnValueOnce(2);
expect(mockFn()).toBe(1);
expect(mockFn()).toBe(2);

// Spy
const user = { login: () => "ok" };
const spy = jest.spyOn(user, "login");
user.login();
expect(spy).toHaveBeenCalled();
spy.mockReturnValue("mocked");`}</pre>

            {/* 3. Lifecycle */}
            <h3 className="lang__subheader" id="lifecycle">
                Lifecycle
            </h3>
            <pre className="lang__body">{`beforeEach(() => { /* перед каждым тестом */ });
afterEach(() => { jest.clearAllMocks(); /* очищаем моки */ });
beforeAll(() => { /* один раз перед всеми тестами */ });
afterAll(() => { /* один раз после всех тестов */ });`}</pre>

            {/* 4. Async / Errors */}
            <h3 className="lang__subheader" id="async">
                Async / Errors
            </h3>
            <pre className="lang__body">{`// Проверка reject
await expect(Promise.reject("error")).rejects.toBe("error");

// Через try/catch
try {
  await fetchData();
} catch (e) {
  expect(e).toBe("Network error");
}`}</pre>

            {/* 5. React / DOM */}
            <h3 className="lang__subheader" id="react">
                React / DOM
            </h3>
            <pre className="lang__body">{`import { render, screen } from "@testing-library/react";
import Button from "./Button";

test("renders button text", () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText("Click me")).toBeInTheDocument();
});`}</pre>
        </section>
    );
}
