export default function ExamplesNext() {
    return (
        <>
            <h3 className="lang__subheader" id="examples">
                Примеры кода Next.js
            </h3>

            <h4 className="lang__h4">
                1. Статическая генерация страницы (SSG)
            </h4>
            <pre className="lang__body">{`// pages/posts.js
export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return { props: { posts } };
}

export default function PostsPage({ posts }) {
  return (
    <div>
      <h1>Блог посты</h1>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">2. Серверный рендеринг страницы (SSR)</h4>
            <pre className="lang__body">{`// pages/dashboard.js
export async function getServerSideProps(context) {
  const res = await fetch('https://api.example.com/dashboard');
  const data = await res.json();

  return { props: { data } };
}

export default function Dashboard({ data }) {
  return (
    <div>
      <h1>Панель управления</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">3. Динамические маршруты</h4>
            <pre className="lang__body">{`// pages/blog/[id].js
import { useRouter } from 'next/router';

export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map(post => ({ params: { id: post.id.toString() } }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const post = await res.json();

  return { props: { post } };
}

export default function BlogPost({ post }) {
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">4. API Routes</h4>
            <pre className="lang__body">{`// pages/api/posts.js
let posts = [
  { id: 1, title: 'Первый пост' },
  { id: 2, title: 'Второй пост' }
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(posts);
  } else if (req.method === 'POST') {
    const newPost = req.body;
    posts.push(newPost);
    res.status(201).json(newPost);
  } else {
    res.status(405).json({ message: 'Метод не разрешен' });
  }
}`}</pre>

            <h4 className="lang__h4">5. Клиентская загрузка данных с SWR</h4>
            <pre className="lang__body">{`import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

export default function PostsClient() {
  const { data, error } = useSWR('/api/posts', fetcher);

  if (error) return <div>Ошибка загрузки</div>;
  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>Блог посты (клиент)</h1>
      {data.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">6. Пример навигации с Link и useRouter</h4>
            <pre className="lang__body">{`import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();

  const goToAbout = () => {
    router.push('/about');
  };

  return (
    <nav>
      <Link href="/">Главная</Link> |
      <Link href="/blog/1">Блог 1</Link> |
      <button onClick={goToAbout}>О нас (программно)</button>
    </nav>
  );
}`}</pre>

            <h4 className="lang__h4">Примечания</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    SSG хорошо подходит для статического контента и страниц с
                    SEO.
                </li>
                <li className="lang__li">
                    SSR нужен для страниц с данными, которые часто меняются.
                </li>
                <li className="lang__li">
                    Динамические маршруты помогают создавать блоги, товары,
                    профили пользователей.
                </li>
                <li className="lang__li">
                    API Routes позволяют создавать мини-бэкенд прямо в проекте.
                </li>
                <li className="lang__li">
                    SWR удобен для клиентских запросов и интерактивного
                    контента.
                </li>
            </ul>
        </>
    );
}
