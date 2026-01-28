export default function WebStorageJS() {
    return (
        <>
            <h3 className="lang__subheader" id="web-storage">
                Web Storage — localStorage / sessionStorage / другие хранилища
            </h3>

            <p className="lang__text">
                В браузере есть несколько способов хранить данные на клиенте:
            </p>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Хранилище</th>
                        <th>Что делает</th>
                        <th>Особенности</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>localStorage</td>
                        <td>
                            Хранение ключ-значение, сохраняется между сессиями
                        </td>
                        <td>
                            Данные доступны во всех вкладках одного домена,
                            размер ~5-10 МБ
                        </td>
                    </tr>
                    <tr>
                        <td>sessionStorage</td>
                        <td>
                            Хранение ключ-значение, удаляется после закрытия
                            вкладки
                        </td>
                        <td>Доступ только в текущей вкладке, размер ~5 МБ</td>
                    </tr>
                    <tr>
                        <td>Cookies</td>
                        <td>
                            Хранение небольших данных, отправляются на сервер с
                            каждым запросом
                        </td>
                        <td>
                            Макс. размер ~4 КБ, поддержка expires и secure
                            флагов
                        </td>
                    </tr>
                    <tr>
                        <td>IndexedDB</td>
                        <td>
                            База данных на клиенте, позволяет хранить
                            структурированные объекты
                        </td>
                        <td>
                            Подходит для больших объёмов и сложных данных,
                            асинхронный доступ
                        </td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">
                Основные методы localStorage / sessionStorage
            </h4>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод / свойство</th>
                        <th>Что делает</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>setItem(key, value)</td>
                        <td>Сохраняет значение по ключу</td>
                        <td>{`localStorage.setItem("token", "123")`}</td>
                    </tr>
                    <tr>
                        <td>getItem(key)</td>
                        <td>Возвращает значение по ключу</td>
                        <td>{`localStorage.getItem("token")`}</td>
                    </tr>
                    <tr>
                        <td>removeItem(key)</td>
                        <td>Удаляет значение по ключу</td>
                        <td>{`localStorage.removeItem("token")`}</td>
                    </tr>
                    <tr>
                        <td>clear()</td>
                        <td>Очищает все хранилище</td>
                        <td>{`localStorage.clear()`}</td>
                    </tr>
                    <tr>
                        <td>key(index)</td>
                        <td>Возвращает ключ по индексу</td>
                        <td>{`localStorage.key(0)`}</td>
                    </tr>
                    <tr>
                        <td>length</td>
                        <td>Количество элементов в хранилище</td>
                        <td>{`localStorage.length`}</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Примеры использования</h4>

            <pre className="lang__body">{`// localStorage
localStorage.setItem("user", JSON.stringify({ name: "Alex" }));
const user = JSON.parse(localStorage.getItem("user"));
console.log(user.name); // "Alex"
localStorage.removeItem("user");
localStorage.clear();

// sessionStorage
sessionStorage.setItem("sessionId", "abc123");
console.log(sessionStorage.getItem("sessionId"));
sessionStorage.clear();

// Cookies
document.cookie = "token=12345; path=/; max-age=3600; secure";
console.log(document.cookie);

// IndexedDB
const request = indexedDB.open("MyDB", 1);
request.onsuccess = event => console.log("DB opened", event.target.result);
request.onupgradeneeded = event => {
    const db = event.target.result;
    db.createObjectStore("users", { keyPath: "id" });
};`}</pre>

            <p className="lang__text">
                💡 Вывод: localStorage и sessionStorage — для простых
                ключ-значение задач, Cookies — для передачи данных на сервер,
                IndexedDB — для больших структурированных данных на клиенте.
            </p>
        </>
    );
}
