export default function WeakMapSetJS() {
    return (
        <>
            <h3 className="lang__subheader" id="weakmap-weakset">
                WeakMap / WeakSet
            </h3>

            <p className="lang__text">
                <b>WeakMap</b> — это Map, где ключами могут быть{' '}
                <b>только объекты</b>, и если объект больше нигде не
                используется, он автоматически удаляется сборщиком мусора.
            </p>

            <pre className="lang__body">{`let user = { name: "Alex" };
const wm = new WeakMap();

wm.set(user, "private data");
user = null;`}</pre>

            <p className="lang__text">
                <b>Ключи:</b> только объекты
                <br />
                <b>Значения:</b> любые типы
                <br />❗ Нельзя перебрать, нет size
            </p>

            <hr />

            <p className="lang__text">
                <b>WeakSet</b> — Set, который хранит <b>только объекты</b>и не
                мешает сборке мусора.
            </p>

            <pre className="lang__body">{`let obj = {};
const ws = new WeakSet();

ws.add(obj);
obj = null;`}</pre>

            <p className="lang__text">
                Используется для отслеживания объектов (например: "объект уже
                был обработан")
            </p>
        </>
    );
}
