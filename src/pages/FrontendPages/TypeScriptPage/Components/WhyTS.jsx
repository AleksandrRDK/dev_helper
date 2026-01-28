export default function WhyTS() {
    return (
        <>
            <h3 className="lang__subheader" id="why-ts">
                Зачем нужен TypeScript
            </h3>

            <div className="lang__body">
                <p>
                    <strong>TypeScript</strong> — это надстройка над JavaScript,
                    которая добавляет <strong>статическую типизацию</strong>.
                    Код по-прежнему выполняется как обычный JavaScript, но
                    множество ошибок можно поймать{' '}
                    <strong>ещё на этапе разработки</strong>.
                </p>
            </div>

            <h4 className="lang__h4">Проблемы JavaScript</h4>

            <ul className="lang__ul">
                <li className="lang__li">Ошибки типов во время выполнения</li>
                <li className="lang__li">Слабая самодокументируемость кода</li>
                <li className="lang__li">Опасные и сложные рефакторинги</li>
                <li className="lang__li">
                    Плохие подсказки в больших проектах
                </li>
            </ul>

            <pre className="lang__body">
                {`function sum(a, b) {
    return a + b;
}

sum(5, "10"); // "510" 😬 ошибка проявится только во время выполнения`}
            </pre>

            <h4 className="lang__h4">Что даёт TypeScript</h4>

            <ul className="lang__ul">
                <li className="lang__li">Проверку типов на этапе разработки</li>
                <li className="lang__li">Мощное автодополнение в IDE</li>
                <li className="lang__li">Безопасный рефакторинг</li>
                <li className="lang__li">Явную структуру данных</li>
                <li className="lang__li">Быстрое понимание чужого кода</li>
            </ul>

            <pre className="lang__body">
                {`function sum(a: number, b: number) {
    return a + b;
}

sum(5, "10"); // ❌ ошибка видна сразу в редакторе`}
            </pre>

            <h4 className="lang__h4">Важно помнить</h4>

            <ul className="lang__ul">
                <li className="lang__li">TypeScript не заменяет JavaScript</li>
                <li className="lang__li">В браузере выполняется только JS</li>
                <li className="lang__li">
                    TypeScript компилируется в JavaScript
                </li>
                <li className="lang__li">
                    Типы существуют только во время разработки
                </li>
            </ul>

            <div className="lang__body">
                <strong>💡 Вывод:</strong> TypeScript особенно полезен в средних
                и больших проектах, где важны читаемость, масштабируемость и
                надёжность кода.
            </div>
        </>
    );
}
