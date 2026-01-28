export default function DeepCopyJS() {
    return (
        <>
            <h3 className="lang__subheader" id="deep-copy">
                Deep Copy
            </h3>

            <pre className="lang__body">{`function deepCopy(value) {
    if (value === null || typeof value !== "object") {
        return value;
    }

    if (Array.isArray(value)) {
        return value.map(deepCopy);
    }

    const result = {};
    for (const key in value) {
        result[key] = deepCopy(value[key]);
    }
    return result;
}`}</pre>

            <p className="lang__text">
                Функция рекурсивно копирует все вложенные объекты и массивы,
                создавая полностью независимую структуру данных.
            </p>

            <pre className="lang__body">{`const a = { x: { y: 1 } };
const b = { ...a };
b.x.y = 2;
console.log(a.x.y); // 2 ❌`}</pre>
        </>
    );
}
