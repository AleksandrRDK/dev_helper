export default function ConditionsJS() {
    return (
        <>
            <h3 className="lang__subheader" id="conditions">
                Условия в JavaScript
            </h3>

            <div className="lang__body">
                <strong>Условные конструкции</strong> позволяют выполнять код в
                зависимости от логического выражения (<code>true / false</code>
                ).
            </div>

            {/* if / else */}
            <h4 className="lang__h4">if / else</h4>
            <pre className="lang__body">{`const age = 18;

if (age >= 18) {
    console.log("Доступ разрешён");
} else {
    console.log("Доступ запрещён");
}`}</pre>
            <div className="lang__body">
                Используется, когда условий немного и логика понятна.
            </div>

            {/* else if */}
            <h4 className="lang__h4">else if</h4>
            <pre className="lang__body">{`const score = 75;

if (score >= 90) {
    console.log("A");
} else if (score >= 70) {
    console.log("B");
} else {
    console.log("C");
}`}</pre>

            {/* ternary */}
            <h4 className="lang__h4">Тернарный оператор</h4>
            <pre className="lang__body">{`const isAuth = true;

const message = isAuth
    ? "Пользователь авторизован"
    : "Гость";`}</pre>
            <div className="lang__body">
                Короткая форма <strong>if / else</strong>.
                <br />
                ⚠️ Используй только для <strong>простых условий</strong>.
            </div>

            {/* logical operators */}
            <h4 className="lang__h4">Логические операторы</h4>
            <pre className="lang__body">{`true && false; // false
true || false; // true
!true;         // false`}</pre>
            <div className="lang__body">
                <ul className="lang__ul">
                    <li className="lang__li">
                        <strong>&&</strong> — И
                    </li>
                    <li className="lang__li">
                        <strong>||</strong> — ИЛИ
                    </li>
                    <li className="lang__li">
                        <strong>!</strong> — НЕ
                    </li>
                </ul>
            </div>

            {/* short-circuit */}
            <h4 className="lang__h4">Short-circuit (короткое вычисление)</h4>
            <pre className="lang__body">{`const isAdmin = true;

isAdmin && console.log("Админ");

const name = user.name || "Аноним";`}</pre>
            <div className="lang__body">
                Часто используется в React:
                <br />
                <code>{`condition && <Component />`}</code>
            </div>

            {/* switch */}
            <h4 className="lang__h4">switch / case</h4>
            <pre className="lang__body">{`const role = "admin";

switch (role) {
    case "admin":
        console.log("Полный доступ");
        break;
    case "user":
        console.log("Ограниченный доступ");
        break;
    default:
        console.log("Гость");
}`}</pre>
            <div className="lang__body">
                Используется, когда:
                <ul className="lang__ul">
                    <li className="lang__li">
                        много вариантов одного значения
                    </li>
                    <li className="lang__li">нужно улучшить читаемость</li>
                </ul>
            </div>

            {/* guard clauses */}
            <h4 className="lang__h4">Guard clauses (ранний выход)</h4>
            <pre className="lang__body">{`function checkAccess(user) {
    if (!user) return;
    if (!user.isAdmin) return;

    console.log("Доступ разрешён");
}`}</pre>
            <div className="lang__body">
                Предпочтительный стиль в профессиональном коде:
                <br />
                уменьшает вложенность <strong>if</strong>.
            </div>

            {/* comparison table */}
            <h4 className="lang__h4">Что и когда использовать</h4>
            <table>
                <thead>
                    <tr>
                        <th>Ситуация</th>
                        <th>Решение</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1–2 простых условия</td>
                        <td>if / else</td>
                    </tr>
                    <tr>
                        <td>Простое присваивание</td>
                        <td>Тернарный оператор</td>
                    </tr>
                    <tr>
                        <td>Много вариантов значения</td>
                        <td>switch</td>
                    </tr>
                    <tr>
                        <td>Проверки в начале функции</td>
                        <td>Guard clauses</td>
                    </tr>
                </tbody>
            </table>
            <h4 className="lang__h4">Nullish coalescing (??)</h4>
            <pre className="lang__body">{`const username = null;

const name1 = username || "Гость";   // "Гость"
const name2 = username ?? "Гость";   // "Гость"

const count = 0;
const value = count || 10; // 10 ❌
const safe = count ?? 10;  // 0 ✅`}</pre>

            <div className="lang__body">
                Оператор <strong>??</strong> использует значение справа
                <strong>только если слева null или undefined</strong>.
                <br />
                🔥 Очень важен при работе с API и формами.
            </div>
            <h4 className="lang__h4">Optional chaining (?.)</h4>
            <pre className="lang__body">{`const user = {};

console.log(user.profile?.email); // undefined
console.log(user.orders?.[0]?.price);
console.log(user.getName?.());`}</pre>

            <div className="lang__body">
                Безопасно обращается к вложенным свойствам.
                <br />❌ Без <strong>?.</strong> был бы runtime error.
            </div>
            <h4 className="lang__h4">Логическое присваивание</h4>
            <pre className="lang__body">{`let a = null;
let b = 0;
let c = false;

a ??= 10; // 10
b ||= 5;  // 5
c &&= true; // false`}</pre>

            <div className="lang__body">
                Короткая форма:
                <ul className="lang__ul">
                    <li className="lang__li">
                        <strong>||=</strong> если слева falsy
                    </li>
                    <li className="lang__li">
                        <strong>&&=</strong> если слева truthy
                    </li>
                    <li className="lang__li">
                        <strong>??=</strong> если слева null/undefined
                    </li>
                </ul>
            </div>
            <h4 className="lang__h4">|| vs ??</h4>
            <table>
                <thead>
                    <tr>
                        <th>Значение</th>
                        <th>||</th>
                        <th>??</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>0</td>
                        <td>❌ заменит</td>
                        <td>✅ оставит</td>
                    </tr>
                    <tr>
                        <td>""</td>
                        <td>❌ заменит</td>
                        <td>✅ оставит</td>
                    </tr>
                    <tr>
                        <td>false</td>
                        <td>❌ заменит</td>
                        <td>✅ оставит</td>
                    </tr>
                    <tr>
                        <td>null / undefined</td>
                        <td>✅ заменит</td>
                        <td>✅ заменит</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
