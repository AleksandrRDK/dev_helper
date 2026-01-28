export default function LifeCycleRSC() {
    return (
        <>
            <h3 className="lang__subheader" id="rsc-lifecycle">
                Жизненный цикл React Server Components (RSC)
            </h3>
            <p className="lang__body">
                <strong>React Server Components (RSC)</strong> — это компоненты,
                которые выполняются <strong>только на сервере</strong> и не
                отправляют свой JavaScript в браузер.
            </p>
            <p className="lang__body">
                В Next.js 13+{' '}
                <strong>все компоненты по умолчанию — серверные</strong>.
            </p>
            ---
            <h4 className="lang__h4">Общий поток жизненного цикла</h4>
            <pre className="lang__body">{`
Запрос пользователя
        ↓
Server Components выполняются на сервере
        ↓
Данные загружаются (fetch / DB / FS)
        ↓
Формируется RSC payload (не HTML)
        ↓
Отправка результата на клиент
        ↓
Client Components гидратируются
`}</pre>
            ---
            <h4 className="lang__h4">1. Запрос страницы</h4>
            <p className="lang__body">
                Пользователь открывает страницу или переходит по{' '}
                <code>&lt;Link&gt;</code>. Next.js определяет, какие сегменты
                нужно перерендерить.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Полная перезагрузка → сервер</li>
                <li className="lang__li">
                    Клиентская навигация → частичный запрос
                </li>
            </ul>
            ---
            <h4 className="lang__h4">2. Выполнение Server Components</h4>
            <p className="lang__body">
                Все Server Components выполняются <strong>на сервере</strong>.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Можно читать файлы</li>
                <li className="lang__li">Можно обращаться к базе данных</li>
                <li className="lang__li">
                    Можно делать <code>fetch</code>
                </li>
                <li className="lang__li">
                    Можно использовать <code>async / await</code>
                </li>
            </ul>
            <pre className="lang__body">{`// Server Component
export default async function Page() {
  const data = await fetch("https://api.example.com/data");
  return <div>Данные загружены</div>;
}`}</pre>
            ---
            <h4 className="lang__h4">3. Формирование RSC Payload</h4>
            <p className="lang__body">
                Сервер <strong>не отправляет JS компонентов</strong>. Он
                отправляет специальный <strong>RSC payload</strong> — описание
                UI и данных.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Это не HTML</li>
                <li className="lang__li">Это не JSON</li>
                <li className="lang__li">Это внутренний формат React</li>
            </ul>
            ---
            <h4 className="lang__h4">4. Передача на клиент</h4>
            <p className="lang__body">
                Клиент получает RSC payload и собирает UI дерево.
            </p>
            <ul className="lang__ul">
                <li className="lang__li">Без лишнего JS</li>
                <li className="lang__li">Минимальный bundle</li>
            </ul>
            ---
            <h4 className="lang__h4">5. Гидратация Client Components</h4>
            <p className="lang__body">
                Только компоненты с директивой <code>'use client'</code>
                отправляют JS в браузер и проходят гидратацию.
            </p>
            <pre className="lang__body">{`'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`}</pre>
            <ul className="lang__ul">
                <li className="lang__li">Только они интерактивны</li>
                <li className="lang__li">Только они используют хуки</li>
            </ul>
            ---
            <h4 className="lang__h4">6. Повторные навигации</h4>
            <p className="lang__body">При переходах между страницами:</p>
            <ul className="lang__ul">
                <li className="lang__li">Не перезагружается весь документ</li>
                <li className="lang__li">
                    Запрашиваются только изменённые Server Components
                </li>
                <li className="lang__li">
                    Client Components сохраняют состояние
                </li>
            </ul>
            ---
            <h4 className="lang__h4">Связь с кэшированием</h4>
            <p className="lang__body">RSC тесно связаны с кэшированием:</p>
            <ul className="lang__ul">
                <li className="lang__li">
                    <code>fetch</code> может быть закэширован
                </li>
                <li className="lang__li">
                    <code>revalidate</code> управляет обновлением
                </li>
                <li className="lang__li">
                    Серверные компоненты могут быть полностью статическими
                </li>
            </ul>
            ---
            <h4 className="lang__h4">Главные ограничения RSC</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Нельзя использовать useState / useEffect
                </li>
                <li className="lang__li">
                    Нельзя использовать события (onClick)
                </li>
                <li className="lang__li">
                    Нельзя обращаться к window / document
                </li>
            </ul>
            ---
            <h4 className="lang__h4">Как сказать на собеседовании</h4>
            <p className="lang__body">
                React Server Components выполняются на сервере, загружают данные
                и формируют RSC payload. На клиент отправляется только результат
                и JS клиентских компонентов, что уменьшает bundle и ускоряет
                загрузку.
            </p>
        </>
    );
}
