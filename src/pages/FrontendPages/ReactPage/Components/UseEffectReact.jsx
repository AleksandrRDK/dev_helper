export default function UseEffectReact() {
    return (
        <>
            <h3 className="lang__subheader" id="useEffect">
                useEffect
            </h3>

            <div className="lang__body">
                <strong>useEffect</strong> — это хук для выполнения побочных
                эффектов в функциональных компонентах.
                <br />К побочным эффектам относятся: запросы к API, таймеры,
                подписки, манипуляции с DOM и т.д.
            </div>

            <h4 className="lang__h4">Синтаксис</h4>

            <pre className="lang__body">{`useEffect(() => {
    // код эффекта
    return () => {
        // очистка эффекта (опционально)
    };
}, [dependencies]);`}</pre>

            <h4 className="lang__h4">Пример: компонент с таймером</h4>

            <pre className="lang__body">{`import { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval); // очистка эффекта
    }, []); // пустой массив — эффект выполнится один раз при монтировании

    return <div>{seconds} seconds</div>;
}`}</pre>

            <h4 className="lang__h4">Зависимости (dependencies)</h4>

            <div className="lang__body">
                Массив зависимостей определяет, когда хук будет вызываться
                снова.
            </div>

            <pre className="lang__body">{`useEffect(() => {
    console.log('Count changed:', count);
}, [count]); // выполняется при изменении count`}</pre>

            <h4 className="lang__h4">Эффект без зависимостей</h4>

            <div className="lang__body">
                Если массив зависимостей пустой — эффект выполнится только один
                раз.
            </div>

            <h4 className="lang__h4">Эффект без массива зависимостей</h4>

            <div className="lang__body">
                Если dependencies не указаны — эффект будет выполняться после
                каждого рендера.
            </div>

            <h4 className="lang__h4">Очистка эффекта</h4>

            <div className="lang__body">
                Очистка используется для таймеров, подписок и других ресурсов,
                чтобы избежать утечек памяти.
            </div>

            <pre className="lang__body">{`useEffect(() => {
    const subscription = subscribeToSomething();
    return () => unsubscribe(subscription);
}, []);`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Забыть массив зависимостей → лишние вызовы
                </li>
                <li className="lang__li">
                    Использовать старое значение state без функциональной формы
                </li>
                <li className="lang__li">Не очищать подписки и таймеры</li>
                <li className="lang__li">
                    Вызов useEffect внутри условий или циклов
                </li>
            </ul>
        </>
    );
}
