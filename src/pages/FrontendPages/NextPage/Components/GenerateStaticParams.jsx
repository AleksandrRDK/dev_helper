export default function GenerateStaticParams() {
    return (
        <>
            <h3 className="lang__subheader" id="generate-static-params">
                generateStaticParams — статическая генерация динамических
                маршрутов
            </h3>
            <p className="lang__body">
                <strong>generateStaticParams</strong> используется для
                <strong>предварительной генерации</strong> динамических страниц
                во время билда.
            </p>
            <p className="lang__body">
                Это современная замена <code>getStaticPaths</code> из старого
                <strong>pages router</strong>.
            </p>
            ---
            <h4 className="lang__h4">Когда используется</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Есть динамический маршрут (<code>[id]</code>,{' '}
                    <code>[slug]</code>)
                </li>
                <li className="lang__li">
                    Контент известен заранее (блог, товары, документация)
                </li>
                <li className="lang__li">Нужно максимальное SEO и скорость</li>
            </ul>
            ---
            <h4 className="lang__h4">Пример структуры</h4>
            <pre className="lang__body">{`
app/blog/[slug]/page.js
`}</pre>
            ---
            <h4 className="lang__h4">Базовый пример</h4>
            <pre className="lang__body">{`// app/blog/[slug]/page.js
export async function generateStaticParams() {
  const posts = await fetch("https://api.example.com/posts").then(res => res.json());

  return posts.map(post => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }) {
  return <h1>Пост: {params.slug}</h1>;
}`}</pre>
            <p className="lang__body">
                Next.js во время <strong>build</strong> создаст HTML для каждого{' '}
                <code>slug</code>.
            </p>
            ---
            <h4 className="lang__h4">Что возвращает generateStaticParams</h4>
            <p className="lang__body">
                Функция должна вернуть массив объектов, где ключи соответствуют
                названиям динамических сегментов.
            </p>
            <pre className="lang__body">{`[
  { slug: 'react' },
  { slug: 'nextjs' },
  { slug: 'javascript' }
]`}</pre>
            ---
            <h4 className="lang__h4">Связь с dynamicParams</h4>
            <p className="lang__body">
                По умолчанию Next.js позволяет рендерить{' '}
                <strong>неизвестные</strong>
                параметры динамически.
            </p>
            <p className="lang__body">
                Если нужно разрешить <strong>только</strong> параметры из
                <code>generateStaticParams</code>, используется:
            </p>
            <pre className="lang__body">{`export const dynamicParams = false;`}</pre>
            <ul className="lang__ul">
                <li className="lang__li">
                    <code>false</code> → 404 для неизвестных маршрутов
                </li>
                <li className="lang__li">
                    <code>true</code> (по умолчанию) → SSR для новых параметров
                </li>
            </ul>
            ---
            <h4 className="lang__h4">generateStaticParams + ISR</h4>
            <p className="lang__body">
                Можно сочетать с <code>revalidate</code>.
            </p>
            <pre className="lang__body">{`export const revalidate = 60;

export async function generateStaticParams() {
  return [{ slug: 'news' }];
}`}</pre>
            <p className="lang__body">
                Страница будет обновляться каждые 60 секунд.
            </p>
            ---
            <h4 className="lang__h4">Важно помнить</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Работает только в <strong>Server Components</strong>
                </li>
                <li className="lang__li">
                    Выполняется <strong>на этапе сборки</strong>
                </li>
                <li className="lang__li">
                    Нельзя использовать в <code>'use client'</code>
                </li>
                <li className="lang__li">Отлично для SEO</li>
            </ul>
            ---
            <h4 className="lang__h4">Сравнение со старым подходом</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Pages Router</th>
                        <th>App Router</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>getStaticPaths</td>
                        <td>generateStaticParams</td>
                    </tr>
                    <tr>
                        <td>getStaticProps</td>
                        <td>fetch + RSC</td>
                    </tr>
                </tbody>
            </table>
            ---
            <h4 className="lang__h4">Как сказать на собеседовании</h4>
            <p className="lang__body">
                generateStaticParams используется для предварительной генерации
                динамических страниц на этапе билда. Это современная замена
                getStaticPaths и основа SSG в App Router.
            </p>
        </>
    );
}
