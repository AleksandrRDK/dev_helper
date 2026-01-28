export default function PromisesJS() {
    return (
        <>
            <h3 className="lang__subheader" id="promises">
                Promises / async-await
            </h3>

            <p className="lang__text">
                Promise — объект, представляющий результат асинхронной операции.
                Может находиться в трёх состояниях: <b>pending</b>,{' '}
                <b>fulfilled</b>, <b>rejected</b>.
            </p>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод / Конструктор</th>
                        <th>Что делает</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>new Promise(executor)</td>
                        <td>
                            Создаёт промис. Executor получает resolve и reject
                        </td>
                        <td>{`new Promise((resolve, reject) => resolve(42))`}</td>
                    </tr>
                    <tr>
                        <td>then(onFulfilled)</td>
                        <td>Обрабатывает успешное выполнение</td>
                        <td>{`Promise.resolve(1).then(res => console.log(res))`}</td>
                    </tr>
                    <tr>
                        <td>catch(onRejected)</td>
                        <td>Обрабатывает ошибку</td>
                        <td>{`Promise.reject("err").catch(console.error)`}</td>
                    </tr>
                    <tr>
                        <td>finally(callback)</td>
                        <td>Выполняется всегда, после then/catch</td>
                        <td>{`Promise.resolve(1).finally(() => console.log("done"))`}</td>
                    </tr>
                    <tr>
                        <td>Promise.all</td>
                        <td>
                            Ждёт выполнения всех промисов, если хотя бы один
                            отклонён — отклоняет
                        </td>
                        <td>{`Promise.all([Promise.resolve(1), Promise.resolve(2)])`}</td>
                    </tr>
                    <tr>
                        <td>Promise.race</td>
                        <td>
                            Возвращает первый выполненный промис (успех или
                            ошибка)
                        </td>
                        <td>{`Promise.race([Promise.resolve(1), Promise.reject("err")])`}</td>
                    </tr>
                    <tr>
                        <td>Promise.any</td>
                        <td>
                            Возвращает первый успешный промис, игнорирует ошибки
                        </td>
                        <td>{`Promise.any([Promise.reject("err"), Promise.resolve(2)])`}</td>
                    </tr>
                    <tr>
                        <td>Promise.allSettled</td>
                        <td>
                            Ждёт завершения всех промисов и возвращает их
                            статусы
                        </td>
                        <td>{`Promise.allSettled([Promise.resolve(1), Promise.reject("err")])`}</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Цепочки промисов</h4>
            <p className="lang__text">
                Можно создавать цепочки из нескольких .then() и обрабатывать
                ошибки через .catch(). .finally() выполняется всегда.
            </p>

            <pre className="lang__body">{`Promise.resolve(10)
    .then(val => {
        console.log(val); // 10
        return val * 2;
    })
    .then(val => {
        console.log(val); // 20
        throw new Error("Oops");
    })
    .catch(err => {
        console.error(err.message); // "Oops"
    })
    .finally(() => {
        console.log("Finished"); // всегда выполняется
    });`}</pre>

            <h4 className="lang__h4">
                Пример с Promise.resolve и Promise.reject
            </h4>

            <pre className="lang__body">{`Promise.resolve("Success")
    .then(res => console.log("Resolved:", res));

Promise.reject("Fail")
    .catch(err => console.log("Rejected:", err));`}</pre>

            <h4 className="lang__h4">Async / await</h4>
            <p className="lang__text">
                Синтаксический сахар над промисами. Позволяет писать асинхронный
                код как синхронный.
            </p>

            <pre className="lang__body">{`async function fetchData() {
    try {
        const data = await Promise.resolve([1, 2, 3]);
        console.log("Data:", data);
    } catch (err) {
        console.error(err);
    } finally {
        console.log("Done");
    }
}

fetchData();`}</pre>

            <h4 className="lang__h4">Пояснения к async/await</h4>
            <ul className="lang__list">
                <li>await ожидает выполнения промиса</li>
                <li>try/catch заменяет .then/.catch</li>
                <li>finally работает как обычный finally у промисов</li>
                <li>
                    Если await получает не-промис — сразу возвращает значение
                </li>
            </ul>

            <h3 className="lang__subheader" id="prototype">
                Prototype / __proto__
            </h3>

            <p className="lang__text">
                В JavaScript объекты наследуют свойства друг от друга через{' '}
                <b>прототипную цепочку</b>.
            </p>

            <ul className="lang__list">
                <li>
                    <b>[[Prototype]]</b> — скрытая ссылка на другой объект
                </li>
                <li>
                    <b>__proto__</b> — доступ к [[Prototype]]
                </li>
                <li>
                    <b>prototype</b> — свойство функций-конструкторов
                </li>
            </ul>

            <pre className="lang__body">{`function User(name) {
    this.name = name;
}

User.prototype.sayHi = function () {
    return this.name;
};

const user = new User("Alex");`}</pre>

            <p className="lang__text">
                Когда вызывается <code>user.sayHi()</code>, JS:
                <br />
                1️⃣ ищет метод в объекте
                <br />
                2️⃣ не находит — идёт в prototype
                <br />
                3️⃣ поднимается по цепочке до Object.prototype
            </p>

            <pre className="lang__body">{`function User(name) {
  this.name = name;
}

User.prototype.sayHi = function() {
  return this.name;
};

const u = new User("Alex");
u.sayHi(); // "Alex"`}</pre>
        </>
    );
}
