export default function DataFetchingNext() {
    return (
        <>
            <h3 className="lang__subheader" id="data-fetching">
                Загрузка данных в Next.js
            </h3>

            <p className="lang__body">
                Next.js предоставляет несколько способов получения данных для
                страниц, в зависимости от того, когда и как нужно их загружать.
            </p>

            <h4 className="lang__h4">1. getStaticProps (SSG)</h4>
            <p className="lang__body">
                Статическая генерация. Данные загружаются на этапе сборки
                проекта и страница становится статической.
            </p>
            <pre className="lang__body">{`export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return {
    props: { posts }, // Передается в компонент страницы
    revalidate: 60,   // Перегенерация страницы каждые 60 секунд (ISR)
  };
}

export default function PostsPage({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">2. getServerSideProps (SSR)</h4>
            <p className="lang__body">
                Серверный рендеринг. Данные загружаются на сервере при каждом
                запросе пользователя.
            </p>
            <pre className="lang__body">{`export async function getServerSideProps(context) {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return { props: { posts } };
}

export default function PostsPage({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">
                3. getStaticPaths (для динамических маршрутов)
            </h4>
            <p className="lang__body">
                Используется вместе с <code>getStaticProps</code> для генерации
                динамических маршрутов заранее.
            </p>
            <pre className="lang__body">{`// pages/posts/[id].js
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const post = await res.json();

  return { props: { post } };
}

export default function Post({ post }) {
  return <div>{post.title}</div>;
}`}</pre>

            <h4 className="lang__h4">
                4. Клиентская загрузка данных (SWR / fetch)
            </h4>
            <p className="lang__body">
                Для интерактивного контента можно загружать данные на клиенте,
                например с помощью SWR.
            </p>
            <pre className="lang__body">{`import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

export default function PostsClient() {
  const { data, error } = useSWR('/api/posts', fetcher);

  if (error) return <div>Ошибка загрузки</div>;
  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      {data.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">Сравнение способов</h4>
            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Метод</th>
                        <th>Когда использовать</th>
                        <th>Особенности</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>getStaticProps</td>
                        <td>Страницы с данными, которые редко меняются</td>
                        <td>
                            Статическая генерация, быстрый load, поддержка ISR
                        </td>
                    </tr>
                    <tr>
                        <td>getServerSideProps</td>
                        <td>Динамические страницы, данные меняются часто</td>
                        <td>
                            SSR, данные загружаются на сервере при каждом
                            запросе
                        </td>
                    </tr>
                    <tr>
                        <td>getStaticPaths</td>
                        <td>Динамические маршруты с SSG</td>
                        <td>Генерация всех возможных путей на этапе сборки</td>
                    </tr>
                    <tr>
                        <td>Клиентская загрузка (SWR/fetch)</td>
                        <td>Интерактивный контент, real-time данные</td>
                        <td>
                            Загрузка на клиенте, не блокирует рендер страницы
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
