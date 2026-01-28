export default function AdvantagesNext() {
    return (
        <>
            <h3 className="lang__subheader" id="advantages">
                Преимущества Next.js
            </h3>

            <p className="lang__body">
                Next.js предоставляет множество возможностей, которые делают
                разработку удобнее и проекты более производительными. Рассмотрим
                основные преимущества.
            </p>

            <h4 className="lang__h4">1. Серверный рендеринг (SSR)</h4>
            <p className="lang__body">
                В обычном React все рендерится на стороне клиента. В Next.js
                можно рендерить страницы на сервере, что ускоряет первую
                загрузку и улучшает SEO.
            </p>
            <pre className="lang__body">{`export async function getServerSideProps(context) {
  // Данные будут загружены на сервере при каждом запросе
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return { props: { data } };
}

export default function Page({ data }) {
  return <div>{JSON.stringify(data)}</div>;
}`}</pre>

            <h4 className="lang__h4">2. Статическая генерация (SSG)</h4>
            <p className="lang__body">
                Страницы можно генерировать заранее на этапе сборки, что делает
                сайт максимально быстрым.
            </p>
            <pre className="lang__body">{`export async function getStaticProps() {
  // Данные будут загружены во время сборки проекта
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return { props: { data } };
}

export default function Page({ data }) {
  return <div>{JSON.stringify(data)}</div>;
}`}</pre>

            <h4 className="lang__h4">
                3. Incremental Static Regeneration (ISR)
            </h4>
            <p className="lang__body">
                Позволяет обновлять статические страницы после сборки через
                определённый интервал, не перестраивая весь сайт.
            </p>
            <pre className="lang__body">{`export async function getStaticProps() {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return {
    props: { data },
    revalidate: 60, // обновление страницы раз в 60 секунд
  };
}`}</pre>

            <h4 className="lang__h4">4. Автоматическая маршрутизация</h4>
            <p className="lang__body">
                Файлы в папке <strong>pages</strong> автоматически становятся
                маршрутами. Поддерживаются динамические маршруты, catch-all
                routes и nested routes.
            </p>
            <pre className="lang__body">{`pages/
├─ index.js       // /
├─ about.js       // /about
├─ blog/[id].js   // /blog/1, /blog/2
└─ dashboard/settings.js // /dashboard/settings`}</pre>

            <h4 className="lang__h4">5. Оптимизация изображений</h4>
            <p className="lang__body">
                Next.js предоставляет компонент <code>&lt;Image&gt;</code>,
                который автоматически оптимизирует изображения, lazy-loading и
                поддерживает responsive размеры.
            </p>
            <pre className="lang__body">{`import Image from 'next/image';

export default function MyImage() {
  return (
    <Image
      src="/example.jpg"
      alt="Пример изображения"
      width={600}
      height={400}
    />
  );
}`}</pre>

            <h4 className="lang__h4">6. Производительность и SEO</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    SSR и SSG ускоряют первую загрузку страниц.
                </li>
                <li className="lang__li">
                    Автоматическая оптимизация JavaScript и CSS.
                </li>
                <li className="lang__li">
                    SEO улучшается за счет серверного рендеринга и статических
                    страниц.
                </li>
            </ul>

            <h4 className="lang__h4">7. Поддержка API роутов</h4>
            <p className="lang__body">
                Можно создавать серверные функции прямо в проекте через{' '}
                <strong>pages/api</strong>, без отдельного бэкенда.
            </p>
            <pre className="lang__body">{`// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js API!' });
}`}</pre>
        </>
    );
}
