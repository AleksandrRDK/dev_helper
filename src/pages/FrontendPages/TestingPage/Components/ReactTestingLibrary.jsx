export default function ReactTestingLibrary({ scrollToId }) {
    const NAV_ITEMS = [
        { id: 'installation', label: 'Установка' },
        { id: 'render-screen', label: 'render / screen' },
        { id: 'get-query-find', label: 'getBy / queryBy / findBy' },
        { id: 'priority', label: 'Приоритет поиска' },
        { id: 'user-actions', label: 'Действия пользователя' },
        { id: 'async', label: 'Async / waitFor' },
        { id: 'matchers', label: 'Matchers / jest-dom' },
        { id: 'mocking', label: 'Mock / API' },
    ];
    return (
        <section className="lang__section">
            <h2 className="lang__header" id="rtl">
                React Testing Library — Полная шпаргалка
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

            {/* 1. Установка */}
            <h3 className="lang__subheader" id="installation">
                Установка
            </h3>
            <pre className="lang__body">{`
  npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
		`}</pre>

            {/* 2. render и screen */}
            <h3 className="lang__subheader" id="render-screen">
                render и screen
            </h3>
            <pre className="lang__body">{`
  import { render, screen } from "@testing-library/react";

  const Hello = () => <h1>Hello world</h1>;

  test("renders hello text", () => {
	render(<Hello />);
	expect(screen.getByText("Hello world")).toBeInTheDocument();
  });
		`}</pre>
            <div className="lang__text">❗ Полезно:</div>
            <div className="lang__text">
                <code>screen.debug()</code> — покажет текущий DOM,{' '}
            </div>
            <div className="lang__text">
                <code>screen.logTestingPlaygroundURL()</code> — даст ссылку для
                быстрого поиска селекторов
            </div>

            {/* 3. getBy / queryBy / findBy */}
            <h3 className="lang__subheader" id="get-query-find">
                getBy / queryBy / findBy
            </h3>
            <div className="lang__table">
                <table>
                    <thead>
                        <tr>
                            <th>Метод</th>
                            <th>Когда использовать</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">getBy</th>
                            <td>Элемент обязан быть в DOM</td>
                        </tr>
                        <tr>
                            <th scope="row">queryBy</th>
                            <td>Элемент может отсутствовать</td>
                        </tr>
                        <tr>
                            <th scope="row">findBy</th>
                            <td>Асинхронный поиск</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre className="lang__body">{`
  screen.getByText("Submit");   // ❌ упадёт, если нет
  screen.queryByText("Submit"); // ✅ вернёт null
  await screen.findByText("Submit"); // ⏳ ждёт появления
		`}</pre>
            <div className="lang__text">
                ✔️ queryBy — когда проверяем, что элемента НЕТ
            </div>

            {/* 4. Приоритет поиска элементов */}
            <h3 className="lang__subheader" id="priority">
                Приоритет поиска элементов (🔥 на собесе)
            </h3>
            <ul className="lang__ul">
                <li className="lang__li">getByRole</li>
                <li className="lang__li">getByLabelText</li>
                <li className="lang__li">getByPlaceholderText</li>
                <li className="lang__li">getByText</li>
                <li className="lang__li">
                    getByTestId ❌ (только в крайнем случае)
                </li>
            </ul>
            <h4 className="lang__h4">Пример getByRole</h4>
            <pre className="lang__body">{`
  <button>Save</button>
  screen.getByRole("button", { name: "Save" });
		`}</pre>

            {/* 5. Действия пользователя */}
            <h3 className="lang__subheader" id="user-actions">
                Пользовательские действия
            </h3>
            <h4 className="lang__h4">fireEvent</h4>
            <ul className="lang__ul">
                <li className="lang__li">Синтетический</li>
                <li className="lang__li">Устаревший подход</li>
            </ul>
            <h4 className="lang__h4">userEvent</h4>
            <ul className="lang__ul">
                <li className="lang__li">Имитирует реального пользователя</li>
                <li className="lang__li">Асинхронный</li>
            </ul>
            <pre className="lang__body">{`
  import userEvent from "@testing-library/user-event";

  const user = userEvent.setup();
  await user.click(button);
  await user.type(input, "hello");
		`}</pre>

            {/* 6. Асинхронные действия */}
            <h3 className="lang__subheader" id="async">
                Async / waitFor
            </h3>
            <pre className="lang__body">{`
  await screen.findByText("Loaded"); // ждём появления
  await waitFor(() => expect(screen.queryByText("Loading")).not.toBeInTheDocument()); // ждём исчезновения
  await waitFor(() => expect(button).toBeEnabled()); // ждём состояния
		`}</pre>

            {/* 7. Matchers с jest-dom */}
            <h3 className="lang__subheader" id="matchers">
                Matchers / jest-dom
            </h3>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Matcher</th>
                        <th>Что проверяет</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toBeInTheDocument()</td>
                        <td>Элемент присутствует в DOM</td>
                        <td>
                            <code>expect(el).toBeInTheDocument()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toBeVisible()</td>
                        <td>Элемент видим пользователю</td>
                        <td>
                            <code>expect(el).toBeVisible()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toBeDisabled()</td>
                        <td>Элемент задизейблен</td>
                        <td>
                            <code>expect(button).toBeDisabled()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toBeEnabled()</td>
                        <td>Элемент активен</td>
                        <td>
                            <code>expect(button).toBeEnabled()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveValue(value)</td>
                        <td>Значение input / textarea</td>
                        <td>
                            <code>expect(input).toHaveValue("text")</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toBeChecked()</td>
                        <td>Checkbox / radio отмечен</td>
                        <td>
                            <code>expect(checkbox).toBeChecked()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveTextContent(text)</td>
                        <td>Элемент содержит текст</td>
                        <td>
                            <code>expect(div).toHaveTextContent("Hello")</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveClass(className)</td>
                        <td>У элемента есть CSS-класс</td>
                        <td>
                            <code>expect(div).toHaveClass("active")</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveAttribute(attr, value?)</td>
                        <td>Проверка HTML-атрибута</td>
                        <td>
                            <code>
                                expect(input).toHaveAttribute("type", "email")
                            </code>
                        </td>
                    </tr>
                    <tr>
                        <td>toBeEmptyDOMElement()</td>
                        <td>Элемент пустой</td>
                        <td>
                            <code>expect(div).toBeEmptyDOMElement()</code>
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* 8. Mock / API */}
            <h3 className="lang__subheader" id="mocking">
                Mock / API
            </h3>
            <pre className="lang__body">{`
  // Мок fetch
  global.fetch = jest.fn(() =>
	Promise.resolve({ json: () => Promise.resolve({ data: 123 }) })
  );
  expect(fetch).toHaveBeenCalledWith("/api/data");

  // MSW для мокинга API
  import { rest } from "msw";
  import { setupServer } from "msw/node";

  const server = setupServer(
	rest.get("/api/data", (req, res, ctx) => {
	  return res(ctx.json({ data: 123 }));
	})
  );

  beforeAll(() => server.listen());
  afterAll(() => server.close());
  afterEach(() => server.resetHandlers());
		`}</pre>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Matcher</th>
                        <th>Что проверяет</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>toHaveBeenCalled()</td>
                        <td>Функция была вызвана хотя бы один раз</td>
                        <td>
                            <code>expect(mockFn).toHaveBeenCalled()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveBeenCalledTimes(n)</td>
                        <td>Сколько раз вызвали функцию</td>
                        <td>
                            <code>expect(mockFn).toHaveBeenCalledTimes(2)</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveBeenCalledWith(...args)</td>
                        <td>Функция была вызвана с аргументами</td>
                        <td>
                            <code>
                                expect(mockFn).toHaveBeenCalledWith(1, "test")
                            </code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveBeenLastCalledWith(...args)</td>
                        <td>Аргументы последнего вызова</td>
                        <td>
                            <code>
                                expect(mockFn).toHaveBeenLastCalledWith(2)
                            </code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveBeenNthCalledWith(n, ...args)</td>
                        <td>Аргументы n-го вызова</td>
                        <td>
                            <code>
                                expect(mockFn).toHaveBeenNthCalledWith(1, 10)
                            </code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveReturned()</td>
                        <td>Функция что-то вернула</td>
                        <td>
                            <code>expect(mockFn).toHaveReturned()</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveReturnedWith(value)</td>
                        <td>Функция вернула конкретное значение</td>
                        <td>
                            <code>expect(mockFn).toHaveReturnedWith(42)</code>
                        </td>
                    </tr>
                    <tr>
                        <td>toHaveLastReturnedWith(value)</td>
                        <td>Последнее возвращаемое значение</td>
                        <td>
                            <code>
                                expect(mockFn).toHaveLastReturnedWith("ok")
                            </code>
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* 9. Пример комплексного теста */}
            <h3 className="lang__subheader">Пример комплексного теста</h3>
            <pre className="lang__body">{`
  import { render, screen, waitFor } from "@testing-library/react";
  import userEvent from "@testing-library/user-event";
  import MyForm from "./MyForm";

  test("submit form with async validation", async () => {
	render(<MyForm />);
	const user = userEvent.setup();

	await user.type(screen.getByLabelText(/name/i), "Alex");
	await user.click(screen.getByRole("button", { name: /submit/i }));

	await waitFor(() =>
	  expect(screen.getByText(/success/i)).toBeInTheDocument()
	);
  });
		`}</pre>
        </section>
    );
}
