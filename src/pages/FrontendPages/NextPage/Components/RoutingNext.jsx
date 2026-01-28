export default function RoutingNext() {
    return (
        <>
            <h3 className="lang__subheader" id="routing">
                Маршрутизация в Next.js
            </h3>

            <p className="lang__body">
                Next.js предоставляет встроенную маршрутизацию, основанную на
                файловой структуре папки <strong>pages</strong>. Для навигации
                между страницами используется компонент{' '}
                <code>&lt;Link&gt;</code> и хук <code>useRouter</code>.
            </p>

            <h4 className="lang__h4">1. Компонент &lt;Link&gt;</h4>
            <p className="lang__body">
                Для перехода между страницами без перезагрузки используем{' '}
                <code>&lt;Link&gt;</code> из 'next/link'.
            </p>
            <pre className="lang__body">{`import Link from 'next/link';

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Главная</Link>
      <Link href="/about">О нас</Link>
      <Link href="/blog/1">Блог 1</Link>
    </nav>
  );
}`}</pre>

            <h4 className="lang__h4">
                Компонент &lt;Link&gt; с подсветкой активного
            </h4>

            <p className="lang__body">
                Для перехода между страницами без перезагрузки используем{' '}
                <code>&lt;Link&gt;</code> из 'next/link'. Если нужно
                подсвечивать текущий активный пункт меню, компонент должен быть{' '}
                <strong>клиентским</strong>.
            </p>

            <pre className="lang__body">{`'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './Navbar.css'; // например для стилей

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Главная' },
    { href: '/about', label: 'О нас' },
    { href: '/blog/1', label: 'Блог 1' },
  ];

  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: '#eee' }}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          style={{
            textDecoration: pathname === link.href ? 'underline' : 'none',
            color: pathname === link.href ? 'blue' : 'black',
            fontWeight: pathname === link.href ? 'bold' : 'normal'
          }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}`}</pre>

            <ul className="lang__ul">
                <li className="lang__li">
                    Используем <code>next/link</code> для переходов без полной
                    перезагрузки страницы
                </li>
                <li className="lang__li">
                    Для подсветки активного пункта используем{' '}
                    <code>usePathname()</code> из 'next/navigation'
                </li>
                <li className="lang__li">
                    Такой компонент должен быть <code>'use client'</code>,
                    потому что работает с состоянием URL
                </li>
                <li className="lang__li">
                    Пример шапки: горизонтальное меню с отступами и подсветкой
                    текущей страницы
                </li>
            </ul>

            <h4 className="lang__h4">2. useRouter</h4>
            <p className="lang__body">
                Хук <code>useRouter</code> позволяет получать текущий маршрут,
                параметры и выполнять программную навигацию.
            </p>
            <pre className="lang__body">{`import { useRouter } from 'next/router';

export default function BlogPost() {
  const router = useRouter();
  const { id } = router.query; // Получаем динамический параметр

  const goHome = () => {
    router.push('/'); // Программная навигация
  };

  return (
    <div>
      <h1>Блог пост: {id}</h1>
      <button onClick={goHome}>На главную</button>
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">3. Query-параметры</h4>
            <p className="lang__body">
                В Next.js можно передавать параметры через URL, и они будут
                доступны через <code>router.query</code>.
            </p>
            <pre className="lang__body">{`// Переход с query-параметром
<Link href={{ pathname: '/search', query: { q: 'plants' } }}>Поиск растений</Link>

// Получение параметра на странице
import { useRouter } from 'next/router';
const router = useRouter();
const { q } = router.query; // q = 'plants'`}</pre>

            <h4 className="lang__h4">4. Динамические маршруты с Link</h4>
            <p className="lang__body">
                Динамические маршруты легко использовать с{' '}
                <code>&lt;Link&gt;</code>.
            </p>
            <pre className="lang__body">{`// Переход к блогу с id 5
<Link href="/blog/5">Блог 5</Link>

// Или с объектом
<Link href={{ pathname: '/blog/[id]', query: { id: 5 } }}>Блог 5</Link>`}</pre>

            <h4 className="lang__h4">5. Навигация программно</h4>
            <p className="lang__body">
                Через <code>router.push</code> или <code>router.replace</code>{' '}
                можно менять маршрут программно, например, после формы или
                редиректа.
            </p>
            <pre className="lang__body">{`import { useRouter } from 'next/router';

const router = useRouter();

// Переход с добавлением в историю
router.push('/about');

// Переход без добавления в историю (замена текущего URL)
router.replace('/about');`}</pre>

            <h4 className="lang__h4">6. Вложенные маршруты и навигация</h4>
            <p className="lang__body">
                Навигация работает для nested routes так же просто:
            </p>
            <pre className="lang__body">{`// Переход к /dashboard/settings
<Link href="/dashboard/settings">Настройки</Link>`}</pre>

            <h4 className="lang__h4">Примечания</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Используйте <strong>Link</strong> для всех внутренних
                    переходов — это быстрее, чем обычный <code>&lt;a&gt;</code>.
                </li>
                <li className="lang__li">
                    Хук <strong>useRouter</strong> удобен для работы с
                    динамическими маршрутами и query-параметрами.
                </li>
                <li className="lang__li">
                    Программная навигация через <code>router.push</code> полезна
                    для редиректов и действий после событий.
                </li>
            </ul>
        </>
    );
}
